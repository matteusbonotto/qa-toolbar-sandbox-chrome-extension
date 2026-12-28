import { useState } from "react";
import {
  createVoucher,
  createVoucherCampaign,
  deleteVoucher,
  deleteVoucherCampaign,
  listPlans,
  listVouchers,
  listVoucherCampaigns,
  setVoucherCampaignEnabled,
  setVoucherStatus,
  updateVoucher,
  updateVoucherCampaign,
} from "../lib/api";
import { buildKindFields, normalizeVoucherCode, optionalPositiveInteger, voucherCodeError, type DiscountMode } from "../lib/adminForms";
import { emailDomainsColumn, emailDomainsError, formatEmailDomains, parseEmailDomains } from "../lib/emailDomains";
import { errorMessage } from "../lib/errors";
import type { Voucher, VoucherCampaign, VoucherKind } from "../lib/types";
import { useAsyncData } from "../lib/useAsyncData";

const KIND_LABEL: Record<VoucherKind, string> = {
  discount: "Desconto (Stripe)",
  days: "Dias extras",
  lifetime: "Acesso vitalício",
};

const VOUCHER_STATUS_LABEL: Record<Voucher["status"], string> = {
  available: "Disponível",
  used: "Usado",
  disabled: "Desativado",
};

const EMAIL_DOMAINS_HELP =
  "Domínios de e-mail permitidos: separe por vírgula, sem \"@\" (ex.: mblabs.com.br, bankeiro.com.br). " +
  "Vazio = qualquer e-mail. Com domínios, só resgata quem tem e-mail confirmado exatamente em um deles " +
  "(subdomínios como time.mblabs.com.br precisam ser listados à parte). " +
  "Em campanha restrita por domínio, defina também um limite de resgates: com endereços do tipo " +
  "fulano+1@mblabs.com.br, uma mesma pessoa consegue criar várias contas confirmadas no domínio.";

function valueColumn(row: { kind: VoucherKind; grant_days: number | null; discount_percent_off: number | null; discount_amount_off_minor: number | null }): string {
  if (row.kind === "lifetime") return "Vitalício";
  if (row.kind === "discount") {
    if (row.discount_percent_off) return `Desconto ${row.discount_percent_off}%`;
    if (row.discount_amount_off_minor) return `R$ ${(row.discount_amount_off_minor / 100).toFixed(2).replace(".", ",")} off`;
    return "Desconto";
  }
  return row.grant_days != null ? `${row.grant_days} dias` : "-";
}

function campaignStatusBadge(campaign: VoucherCampaign): { label: string; className: string } {
  if (!campaign.enabled) return { label: "desativada", className: "disabled" };
  if (campaign.expires_at && new Date(campaign.expires_at).getTime() < Date.now()) return { label: "expirada", className: "disabled" };
  if (campaign.maximum_redemptions != null && campaign.redemption_count >= campaign.maximum_redemptions) {
    return { label: "esgotada", className: "used" };
  }
  return { label: "disponível", className: "available" };
}

// Single-use vouchers grant paid access, so a hand-picked word ("BEMVINDO30") can be guessed from a
// dictionary of promo terms (security audit 2026-10-22). 16 symbols from a 32-symbol alphabet = 80
// bits from crypto.getRandomValues; the bit mask keeps it unbiased (256 is a multiple of 32).
const VOUCHER_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function generateVoucherCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  const symbols = [...bytes].map((byte) => VOUCHER_ALPHABET[byte & 31]).join("");
  return `${symbols.slice(0, 4)}-${symbols.slice(4, 8)}-${symbols.slice(8, 12)}-${symbols.slice(12)}`;
}

export function VouchersPage() {
  const plans = useAsyncData(listPlans);
  const vouchers = useAsyncData(listVouchers);
  const campaigns = useAsyncData(listVoucherCampaigns);

  const [voucherCode, setVoucherCode] = useState("");
  const [voucherLabel, setVoucherLabel] = useState("");
  const [voucherKind, setVoucherKind] = useState<VoucherKind>("days");
  const [voucherPlanId, setVoucherPlanId] = useState("");
  const [voucherGrantDays, setVoucherGrantDays] = useState("");
  const [voucherDiscountMode, setVoucherDiscountMode] = useState<DiscountMode>("percent");
  const [voucherDiscountValue, setVoucherDiscountValue] = useState("");
  const [voucherEmailDomains, setVoucherEmailDomains] = useState("");
  const [voucherBusy, setVoucherBusy] = useState(false);
  const [voucherFormError, setVoucherFormError] = useState<string | null>(null);
  const [editingVoucherId, setEditingVoucherId] = useState<string | null>(null);
  // Only the hash is stored, so this is the founder's one chance to copy the code just created.
  const [voucherCreatedCode, setVoucherCreatedCode] = useState<string | null>(null);

  const [campaignCode, setCampaignCode] = useState("");
  const [campaignLabel, setCampaignLabel] = useState("");
  const [campaignKind, setCampaignKind] = useState<VoucherKind>("days");
  const [campaignPlanId, setCampaignPlanId] = useState("");
  const [campaignGrantDays, setCampaignGrantDays] = useState("30");
  const [campaignDiscountMode, setCampaignDiscountMode] = useState<DiscountMode>("percent");
  const [campaignDiscountValue, setCampaignDiscountValue] = useState("");
  const [campaignMaxRedemptions, setCampaignMaxRedemptions] = useState("");
  const [campaignEmailDomains, setCampaignEmailDomains] = useState("");
  const [campaignBusy, setCampaignBusy] = useState(false);
  const [campaignFormError, setCampaignFormError] = useState<string | null>(null);
  const [editingCampaignId, setEditingCampaignId] = useState<string | null>(null);
  const [campaignCreatedCode, setCampaignCreatedCode] = useState<string | null>(null);

  function resetVoucherForm() {
    setEditingVoucherId(null);
    setVoucherCode("");
    setVoucherLabel("");
    setVoucherKind("days");
    setVoucherPlanId("");
    setVoucherGrantDays("");
    setVoucherDiscountMode("percent");
    setVoucherDiscountValue("");
    setVoucherEmailDomains("");
  }

  function resetCampaignForm() {
    setEditingCampaignId(null);
    setCampaignCode("");
    setCampaignLabel("");
    setCampaignKind("days");
    setCampaignPlanId("");
    setCampaignGrantDays("30");
    setCampaignDiscountMode("percent");
    setCampaignDiscountValue("");
    setCampaignMaxRedemptions("");
    setCampaignEmailDomains("");
  }

  async function handleCreateVoucher(event: React.FormEvent) {
    event.preventDefault();
    if (voucherBusy) return;
    setVoucherCreatedCode(null);
    const codeError = editingVoucherId ? null : voucherCodeError(voucherCode);
    const built = buildKindFields({
      label: voucherLabel, kind: voucherKind, planId: voucherPlanId, grantDays: voucherGrantDays,
      discountMode: voucherDiscountMode, discountValue: voucherDiscountValue,
    }, 3650);
    const parsedDomains = parseEmailDomains(voucherEmailDomains);
    const formError = codeError ?? ("error" in built ? built.error : null) ?? emailDomainsError(parsedDomains);
    if (formError || "error" in built) {
      setVoucherFormError(formError);
      return;
    }
    setVoucherBusy(true);
    setVoucherFormError(null);
    try {
      const input = {
        ...built.fields,
        expiresAt: null,
        allowedEmailDomains: parsedDomains.domains,
      };
      const code = normalizeVoucherCode(voucherCode);
      if (editingVoucherId) await updateVoucher(editingVoucherId, input);
      else await createVoucher({ code, ...input });
      resetVoucherForm();
      if (!editingVoucherId) setVoucherCreatedCode(code);
      vouchers.reload();
    } catch (err) {
      setVoucherFormError(errorMessage(err));
    } finally {
      setVoucherBusy(false);
    }
  }

  async function handleCreateCampaign(event: React.FormEvent) {
    event.preventDefault();
    if (campaignBusy) return;
    setCampaignCreatedCode(null);
    const codeError = editingCampaignId ? null : voucherCodeError(campaignCode);
    const built = buildKindFields({
      label: campaignLabel, kind: campaignKind, planId: campaignPlanId, grantDays: campaignGrantDays,
      discountMode: campaignDiscountMode, discountValue: campaignDiscountValue,
    }, 36500);
    const limit = optionalPositiveInteger(campaignMaxRedemptions, 1_000_000);
    const parsedDomains = parseEmailDomains(campaignEmailDomains);
    const formError = codeError ?? ("error" in built ? built.error : null)
      ?? ("error" in limit ? `Limite de resgates: ${limit.error}` : null) ?? emailDomainsError(parsedDomains);
    if (formError || "error" in built || "error" in limit) {
      setCampaignFormError(formError);
      return;
    }
    setCampaignBusy(true);
    setCampaignFormError(null);
    try {
      const input = {
        ...built.fields,
        maximumRedemptions: limit.value,
        expiresAt: null,
        allowedEmailDomains: parsedDomains.domains,
      };
      const code = normalizeVoucherCode(campaignCode);
      if (editingCampaignId) await updateVoucherCampaign(editingCampaignId, input);
      else await createVoucherCampaign({ code, ...input });
      resetCampaignForm();
      if (!editingCampaignId) setCampaignCreatedCode(code);
      campaigns.reload();
    } catch (err) {
      setCampaignFormError(errorMessage(err));
    } finally {
      setCampaignBusy(false);
    }
  }

  function startEditVoucher(voucher: Voucher) {
    setEditingVoucherId(voucher.id);
    setVoucherCode("");
    setVoucherLabel(voucher.label);
    setVoucherKind(voucher.kind);
    setVoucherPlanId(voucher.plan_id ?? "");
    setVoucherGrantDays(voucher.grant_days ? String(voucher.grant_days) : "");
    setVoucherDiscountMode(voucher.discount_amount_off_minor ? "amount" : "percent");
    setVoucherDiscountValue(
      voucher.discount_percent_off ? String(voucher.discount_percent_off)
        : voucher.discount_amount_off_minor ? (voucher.discount_amount_off_minor / 100).toFixed(2) : "",
    );
    setVoucherEmailDomains(formatEmailDomains(voucher.allowed_email_domains));
  }

  function startEditCampaign(campaign: VoucherCampaign) {
    setEditingCampaignId(campaign.id);
    setCampaignCode("");
    setCampaignLabel(campaign.label);
    setCampaignKind(campaign.kind);
    setCampaignPlanId(campaign.plan_id ?? "");
    setCampaignGrantDays(campaign.grant_days ? String(campaign.grant_days) : "30");
    setCampaignDiscountMode(campaign.discount_amount_off_minor ? "amount" : "percent");
    setCampaignDiscountValue(
      campaign.discount_percent_off ? String(campaign.discount_percent_off)
        : campaign.discount_amount_off_minor ? (campaign.discount_amount_off_minor / 100).toFixed(2) : "",
    );
    setCampaignMaxRedemptions(campaign.maximum_redemptions ? String(campaign.maximum_redemptions) : "");
    setCampaignEmailDomains(formatEmailDomains(campaign.allowed_email_domains));
  }

  return (
    <div>
      <header className="qa-page-head">
        <h1>Vouchers</h1>
        <p>
          Vouchers de uso único (código &rarr; um resgate) e campanhas de múltiplo resgate. Cada
          código tem um tipo explícito: <strong>desconto</strong> (leva ao checkout do Stripe com o
          valor já reduzido), <strong>dias extras</strong> (concede acesso por N dias direto, sem
          Stripe) ou <strong>vitalício</strong> (concede acesso permanente direto, sem Stripe).
        </p>
      </header>

      <div className="qa-card">
        <h2>Voucher de uso único</h2>
        {voucherFormError ? <div className="qa-error" role="alert">{voucherFormError}</div> : null}
        {voucherCreatedCode ? <div className="qa-alert" role="status">Voucher criado. Copie o código agora, ele não pode ser exibido de novo: <code>{voucherCreatedCode}</code></div> : null}
        <form className="qa-form-row" onSubmit={handleCreateVoucher}>
          <input aria-label="Código do voucher" disabled={Boolean(editingVoucherId)} placeholder={editingVoucherId ? "Código preservado (hash)" : "Código (use Gerar para um código seguro)"} value={voucherCode} onChange={(e) => setVoucherCode(e.target.value)} />
          {editingVoucherId ? null : <button type="button" className="qa-btn" onClick={() => setVoucherCode(generateVoucherCode())}>Gerar código seguro</button>}
          <input aria-label="Rótulo" placeholder="Rótulo" value={voucherLabel} onChange={(e) => setVoucherLabel(e.target.value)} />
          <select aria-label="Tipo de voucher" value={voucherKind} onChange={(e) => setVoucherKind(e.target.value as VoucherKind)}>
            <option value="days">{KIND_LABEL.days}</option>
            <option value="lifetime">{KIND_LABEL.lifetime}</option>
            <option value="discount">{KIND_LABEL.discount}</option>
          </select>
          <select aria-label="Plano" value={voucherPlanId} onChange={(e) => setVoucherPlanId(e.target.value)}>
            <option value="">{voucherKind === "discount" ? "Qualquer plano (o cliente escolhe no checkout)" : "Plano…"}</option>
            {(plans.data ?? []).map((plan) => (
              <option key={plan.id} value={plan.id}>
                {plan.name}
              </option>
            ))}
          </select>
          {voucherKind === "days" ? (
            <input aria-label="Dias concedidos" placeholder="Dias concedidos" value={voucherGrantDays} onChange={(e) => setVoucherGrantDays(e.target.value)} />
          ) : null}
          {voucherKind === "lifetime" ? (
            <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>Acesso permanente, sem data de expiração.</span>
          ) : null}
          {voucherKind === "discount" ? (
            <>
              <select aria-label="Modo de desconto" value={voucherDiscountMode} onChange={(e) => setVoucherDiscountMode(e.target.value as DiscountMode)}>
                <option value="percent">Percentual (%)</option>
                <option value="amount">Valor fixo (R$, só vale em pagamento em reais)</option>
              </select>
              <input
                aria-label="Valor do desconto"
                placeholder={voucherDiscountMode === "percent" ? "Ex.: 20" : "Ex.: 20,00"}
                value={voucherDiscountValue}
                onChange={(e) => setVoucherDiscountValue(e.target.value)}
              />
            </>
          ) : null}
          <input
            aria-label="Domínios de e-mail permitidos"
            aria-describedby="voucher-email-domains-help"
            placeholder="Domínios de e-mail permitidos (opcional)"
            value={voucherEmailDomains}
            onChange={(e) => setVoucherEmailDomains(e.target.value)}
          />
          <button type="submit" className="qa-btn primary" disabled={voucherBusy}>
            {editingVoucherId ? "Salvar edição" : "+ Criar"}
          </button>
          {editingVoucherId ? <button type="button" className="qa-btn" onClick={resetVoucherForm}>Cancelar</button> : null}
        </form>
        <p id="voucher-email-domains-help" style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{EMAIL_DOMAINS_HELP}</p>

        {vouchers.error ? <div className="qa-error">{vouchers.error}</div> : null}
        {!vouchers.loading && !(vouchers.data ?? []).length ? <div className="qa-empty">Nenhum voucher ainda.</div> : null}
        {(vouchers.data ?? []).length ? (
          <table className="qa-table">
            <thead>
              <tr>
                <th>Rótulo</th>
                <th>Status</th>
                <th>Tipo / valor</th>
                <th>E-mails permitidos</th>
                <th>Criado em</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {(vouchers.data ?? []).map((voucher) => (
                <tr key={voucher.id}>
                  <td>{voucher.label}</td>
                  <td>
                    <span className={`qa-badge ${voucher.status}`}>{VOUCHER_STATUS_LABEL[voucher.status]}</span>
                  </td>
                  <td>{valueColumn(voucher)}</td>
                  <td>{emailDomainsColumn(voucher.allowed_email_domains)}</td>
                  <td>{new Date(voucher.created_at).toLocaleDateString("pt-BR")}</td>
                  <td>
                    <button type="button" className="qa-btn" onClick={() => startEditVoucher(voucher)}>Editar</button>{" "}
                    {voucher.status !== "used" ? (
                      <button
                        type="button"
                        className="qa-btn danger"
                        onClick={() => setVoucherStatus(voucher.id, voucher.status === "disabled" ? "available" : "disabled").then(vouchers.reload).catch((err) => setVoucherFormError(errorMessage(err)))}
                      >
                        {voucher.status === "disabled" ? "Reativar" : "Desativar"}
                      </button>
                    ) : null}
                    <button type="button" className="qa-btn danger" style={{ marginLeft: 6 }} onClick={() => { if (window.confirm("Excluir este voucher? O código não poderá ser recuperado.")) void deleteVoucher(voucher.id).then(vouchers.reload).catch((err) => setVoucherFormError(errorMessage(err))); }}>Excluir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : null}
      </div>

      <div className="qa-card">
        <h2>Campanha de múltiplo resgate</h2>
        <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginTop: -6 }}>
          Ex.: código <code>ACESSOBETA26</code>, tipo dias extras, 90 dias, limite de resgates 5:
          as primeiras 5 pessoas que aplicarem o código ganham 90 dias de acesso; a 6ª tentativa
          é recusada e a campanha aparece como "esgotada" abaixo.
        </p>
        {campaignFormError ? <div className="qa-error" role="alert">{campaignFormError}</div> : null}
        {campaignCreatedCode ? <div className="qa-alert" role="status">Campanha criada. Copie o código agora, ele não pode ser exibido de novo: <code>{campaignCreatedCode}</code></div> : null}
        <form className="qa-form-row" onSubmit={handleCreateCampaign}>
          <input aria-label="Código da campanha" disabled={Boolean(editingCampaignId)} placeholder={editingCampaignId ? "Código preservado (hash)" : "Código (ex.: LANCAMENTO20)"} value={campaignCode} onChange={(e) => setCampaignCode(e.target.value)} />
          <input aria-label="Rótulo" placeholder="Rótulo" value={campaignLabel} onChange={(e) => setCampaignLabel(e.target.value)} />
          <select aria-label="Tipo de voucher" value={campaignKind} onChange={(e) => setCampaignKind(e.target.value as VoucherKind)}>
            <option value="days">{KIND_LABEL.days}</option>
            <option value="lifetime">{KIND_LABEL.lifetime}</option>
            <option value="discount">{KIND_LABEL.discount}</option>
          </select>
          <select aria-label="Plano" value={campaignPlanId} onChange={(e) => setCampaignPlanId(e.target.value)}>
            <option value="">{campaignKind === "discount" ? "Qualquer plano (o cliente escolhe no checkout)" : "Plano…"}</option>
            {(plans.data ?? []).map((plan) => (
              <option key={plan.id} value={plan.id}>
                {plan.name}
              </option>
            ))}
          </select>
          {campaignKind === "days" ? (
            <input aria-label="Dias concedidos" placeholder="Dias concedidos" value={campaignGrantDays} onChange={(e) => setCampaignGrantDays(e.target.value)} />
          ) : null}
          {campaignKind === "lifetime" ? (
            <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>Acesso permanente, sem data de expiração.</span>
          ) : null}
          {campaignKind === "discount" ? (
            <>
              <select aria-label="Modo de desconto" value={campaignDiscountMode} onChange={(e) => setCampaignDiscountMode(e.target.value as DiscountMode)}>
                <option value="percent">Percentual (%)</option>
                <option value="amount">Valor fixo (R$, só vale em pagamento em reais)</option>
              </select>
              <input
                aria-label="Valor do desconto"
                placeholder={campaignDiscountMode === "percent" ? "Ex.: 20" : "Ex.: 20,00"}
                value={campaignDiscountValue}
                onChange={(e) => setCampaignDiscountValue(e.target.value)}
              />
            </>
          ) : null}
          <input aria-label="Limite de resgates" placeholder="Limite de resgates (vazio = ilimitado)" value={campaignMaxRedemptions} onChange={(e) => setCampaignMaxRedemptions(e.target.value)} />
          <input
            aria-label="Domínios de e-mail permitidos"
            aria-describedby="campaign-email-domains-help"
            placeholder="Domínios de e-mail permitidos (opcional)"
            value={campaignEmailDomains}
            onChange={(e) => setCampaignEmailDomains(e.target.value)}
          />
          <button type="submit" className="qa-btn primary" disabled={campaignBusy}>
            {editingCampaignId ? "Salvar edição" : "+ Criar"}
          </button>
          {editingCampaignId ? <button type="button" className="qa-btn" onClick={resetCampaignForm}>Cancelar</button> : null}
        </form>
        <p id="campaign-email-domains-help" style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{EMAIL_DOMAINS_HELP}</p>

        {campaigns.error ? <div className="qa-error">{campaigns.error}</div> : null}
        {!campaigns.loading && !(campaigns.data ?? []).length ? <div className="qa-empty">Nenhuma campanha ainda.</div> : null}
        {(campaigns.data ?? []).length ? (
          <table className="qa-table">
            <thead>
              <tr>
                <th>Rótulo</th>
                <th>Status</th>
                <th>Tipo / valor</th>
                <th>E-mails permitidos</th>
                <th>Resgates</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {(campaigns.data ?? []).map((campaign) => {
                const badge = campaignStatusBadge(campaign);
                return (
                  <tr key={campaign.id}>
                    <td>{campaign.label}</td>
                    <td>
                      <span className={`qa-badge ${badge.className}`}>{badge.label}</span>
                    </td>
                    <td>{valueColumn(campaign)}</td>
                    <td>{emailDomainsColumn(campaign.allowed_email_domains)}</td>
                    <td>
                      {campaign.redemption_count}
                      {campaign.maximum_redemptions ? ` / ${campaign.maximum_redemptions}` : ""}
                    </td>
                    <td>
                      <button type="button" className="qa-btn" onClick={() => startEditCampaign(campaign)}>Editar</button>{" "}
                      <button
                        type="button"
                        className="qa-btn danger"
                        onClick={() => setVoucherCampaignEnabled(campaign.id, !campaign.enabled).then(campaigns.reload).catch((err) => setCampaignFormError(errorMessage(err)))}
                      >
                        {campaign.enabled ? "Desativar" : "Reativar"}
                      </button>
                      {campaign.redemption_count === 0 ? <button type="button" className="qa-btn danger" style={{ marginLeft: 6 }} onClick={() => { if (window.confirm("Excluir esta campanha sem resgates?")) void deleteVoucherCampaign(campaign.id).then(campaigns.reload).catch((err) => setCampaignFormError(errorMessage(err))); }}>Excluir</button> : null}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : null}
      </div>
    </div>
  );
}
