// Real Postgres (PGlite, WASM, no Docker) built from supabase/schema.sql or from every migration
// replayed in order, with minimal stand-ins for the Supabase-only pieces. Shared by the SQL
// regression tests in this folder.
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");

let PGlite;
let pgcrypto;
try {
  ({ PGlite } = await import("@electric-sql/pglite"));
  ({ pgcrypto } = await import("@electric-sql/pglite/contrib/pgcrypto"));
} catch (error) {
  throw new Error(`@electric-sql/pglite is not installed (run npm install at the repo root): ${error.message}`);
}

// Minimal stand-ins for what a Supabase project provides before schema.sql/migrations run.
const SUPABASE_PREAMBLE = `
create role anon nologin;
create role authenticated nologin;
create role service_role nologin bypassrls;
create schema auth;
create schema extensions;
create schema realtime;
grant usage on schema auth, extensions to anon, authenticated, service_role;
create extension pgcrypto schema extensions;
create table auth.users (
  id uuid primary key default gen_random_uuid(),
  email text,
  email_confirmed_at timestamptz,
  email_change text default '',
  reauthentication_token text,
  reauthentication_sent_at timestamptz,
  last_sign_in_at timestamptz,
  raw_user_meta_data jsonb default '{}'::jsonb,
  raw_app_meta_data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
create function auth.role() returns text language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claim.role', true), ''), 'anon') $$;
create function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb $$;
create table realtime.messages (id bigserial primary key, topic text, extension text, event text, payload jsonb);
create function realtime.topic() returns text language sql stable as $$ select current_setting('realtime.topic', true) $$;
`;

export async function buildDatabase(source) {
  const db = new PGlite({ extensions: { pgcrypto } });
  await db.exec(SUPABASE_PREAMBLE);
  if (source === "schema.sql") {
    await db.exec(readFileSync(join(ROOT, "supabase", "schema.sql"), "utf8"));
  } else {
    const dir = join(ROOT, "supabase", "migrations");
    for (const file of readdirSync(dir).filter((name) => name.endsWith(".sql")).sort()) {
      try {
        await db.exec(readFileSync(join(dir, file), "utf8"));
      } catch (error) {
        throw new Error(`migration ${file} failed: ${error.message}`);
      }
    }
  }
  return db;
}

export async function rpcError(promise) {
  try {
    await promise;
  } catch (error) {
    return error.message;
  }
  return null;
}

