// Regression tests, against the REAL SQL in PGlite (schema.sql and replayed migrations), for:
//   B-0006: a chargeback revocation was undone by the next sync_stripe_subscription (subscription or
//           invoice event), giving paid access back while the dispute was still open.
//   B-0008: api_rate_limits and audit_logs were never cleaned.
//
// Usage: node --test scripts/backend-security/test-dispute-and-retention.mjs

import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { buildDatabase, rpcError } from "./pglite-db.mjs";

for (const source of ["schema.sql", "migrations"]) {
  describe(`dispute revocation and retention cleanup (${source})`, () => {
    let db;
    let planId;
    let clock = 1_000;

    async function newUser(email) {
      return (await db.query("insert into auth.users (email) values ($1) returning id", [email])).rows[0].id;
    }
    const sync = (userId, subId, status = "active") => db.query(
      `select public.sync_stripe_subscription($1, $2, $3, 'price_test', $4, 'monthly', now(), now() + interval '30 days',
        false, null, $5) as applied`,
      [userId, planId, subId, status, ++clock],
    );
    const dispute = async (userId, disputeId, status, eventCreated = ++clock) => (await db.query(
      "select public.record_stripe_dispute($1, $2, 'ch_test', $3, 'fraudulent', 1900, 'BRL', $4) as blocked",
      [userId, disputeId, status, eventCreated],
    )).rows[0].blocked;
    const grant = async (userId, subId) => (await db.query(
      "select revoked_at, expires_at from public.entitlement_grants where user_id = $1 and source = 'subscription' and source_reference = $2",
      [userId, subId],
    )).rows[0];

    before(async () => {
      db = await buildDatabase(source);
      planId = (await db.query(
        `insert into public.plans (key, name) values ('release-manager', 'Release Manager')
         on conflict (key) do update set name = excluded.name returning id`,
      )).rows[0].id;
    });

    after(async () => {
      await db?.close();
    });

    test("B-0006 scenario: an open dispute survives the next subscription sync; winning it restores access", async () => {
      const user = await newUser("buyer@example.test");
      await sync(user, "sub_open");
      assert.equal((await grant(user, "sub_open")).revoked_at, null, "paid access before the dispute");

      assert.equal(await dispute(user, "dp_open", "needs_response"), true);
      const revoked = (await grant(user, "sub_open")).revoked_at;
      assert.ok(revoked, "charge.dispute.created revokes the subscription grant");

      // customer.subscription.updated / invoice.* arrive after the chargeback: this used to re-grant.
      await db.query("update public.entitlement_grants set expires_at = now() where user_id = $1", [user]);
      assert.equal((await sync(user, "sub_open")).rows[0].applied, true);
      const afterSync = await grant(user, "sub_open");
      assert.ok(afterSync.revoked_at, "sync must not clear revoked_at while the dispute is open");
      assert.ok(afterSync.expires_at > new Date(Date.now() + 29 * 86_400_000), "period is still kept up to date");

      assert.equal(await dispute(user, "dp_open", "won"), false);
      await sync(user, "sub_open");
      assert.equal((await grant(user, "sub_open")).revoked_at, null, "won dispute: normal sync restores access");
    });

    test("a lost dispute keeps access revoked", async () => {
      const user = await newUser("lost@example.test");
      await sync(user, "sub_lost");
      await dispute(user, "dp_lost", "needs_response");
      assert.equal(await dispute(user, "dp_lost", "lost"), true);
      await sync(user, "sub_lost");
      assert.ok((await grant(user, "sub_lost")).revoked_at);
    });

    test("an older dispute event delivered late does not reopen a closed dispute (or vice versa)", async () => {
      const user = await newUser("late@example.test");
      await sync(user, "sub_late");
      const createdAt = ++clock;
      const closedAt = ++clock;
      assert.equal(await dispute(user, "dp_late", "won", closedAt), false);
      assert.equal(await dispute(user, "dp_late", "needs_response", createdAt), false, "stale event ignored");
      await sync(user, "sub_late");
      assert.equal((await grant(user, "sub_late")).revoked_at, null);
    });

    test("one won dispute does not release a user who still has another open dispute", async () => {
      const user = await newUser("two@example.test");
      await sync(user, "sub_two");
      await dispute(user, "dp_twoA", "needs_response");
      await dispute(user, "dp_twoB", "under_review");
      await dispute(user, "dp_twoA", "won");
      await sync(user, "sub_two");
      assert.ok((await grant(user, "sub_two")).revoked_at);
    });

    test("inquiry closed without chargeback releases; an unknown future status fails closed", async () => {
      const inquiry = await newUser("inquiry@example.test");
      await sync(inquiry, "sub_inquiry");
      await dispute(inquiry, "dp_inquiry", "warning_needs_response");
      assert.ok((await grant(inquiry, "sub_inquiry")).revoked_at);
      assert.equal(await dispute(inquiry, "dp_inquiry", "warning_closed"), false);
      await sync(inquiry, "sub_inquiry");
      assert.equal((await grant(inquiry, "sub_inquiry")).revoked_at, null);

      const unknown = await newUser("unknown@example.test");
      await sync(unknown, "sub_unknown");
      assert.equal(await dispute(unknown, "dp_unknown", "some_new_status"), true);
      await sync(unknown, "sub_unknown");
      assert.ok((await grant(unknown, "sub_unknown")).revoked_at);
    });

    test("record_stripe_dispute validates input and is audited", async () => {
      const user = await newUser("audit@example.test");
      assert.equal(await rpcError(dispute(user, "not a dispute id", "lost")), "invalid_dispute");
      assert.equal(await rpcError(dispute(null, "dp_x", "lost")), "invalid_dispute");
      await dispute(user, "dp_audit", "needs_response");
      const { rows } = await db.query("select count(*)::int as n from public.audit_logs where action = 'billing.dispute_recorded' and target_id = 'dp_audit'");
      assert.equal(rows[0].n, 1);
    });

    test("API roles cannot read disputes nor call the new security definer functions", async () => {
      for (const role of ["anon", "authenticated"]) {
        const { rows } = await db.query(
          `select has_table_privilege($1, 'public.payment_disputes', 'select') as t,
                  has_function_privilege($1, 'public.record_stripe_dispute(uuid, text, text, text, text, bigint, text, bigint)', 'execute') as r,
                  has_function_privilege($1, 'public.purge_expired_operational_rows()', 'execute') as p`,
          [role],
        );
        assert.deepEqual(rows[0], { t: false, r: false, p: false }, role);
      }
      const { rows } = await db.query("select relrowsecurity from pg_class where oid = 'public.payment_disputes'::regclass");
      assert.equal(rows[0].relrowsecurity, true);
    });

    test("B-0008: purge removes rate-limit windows older than 1 day and audit logs older than 5 years only", async () => {
      const hash = (n) => String(n).repeat(64).slice(0, 64);
      await db.query(
        `insert into public.api_rate_limits (key_hash, window_started_at) values
          ($1, now() - interval '25 hours'), ($2, now() - interval '23 hours'), ($3, now())`,
        [hash(1), hash(2), hash(3)],
      );
      await db.query(
        `insert into public.audit_logs (action, target_type, created_at) values
          ('test.very_old', 'test', now() - interval '5 years 1 day'),
          ('test.one_year', 'test', now() - interval '1 year'),
          ('test.recent', 'test', now())`,
      );
      const { rows } = await db.query("select public.purge_expired_operational_rows() as result");
      assert.deepEqual(rows[0].result, { apiRateLimits: 1, auditLogs: 1 });
      const left = await db.query("select key_hash from public.api_rate_limits where key_hash = any($1) order by key_hash", [[hash(1), hash(2), hash(3)]]);
      assert.deepEqual(left.rows.map((row) => row.key_hash), [hash(2), hash(3)]);
      const audit = await db.query("select action from public.audit_logs where target_type = 'test' order by action");
      assert.deepEqual(audit.rows.map((row) => row.action), ["test.one_year", "test.recent"]);
    });
  });
}
