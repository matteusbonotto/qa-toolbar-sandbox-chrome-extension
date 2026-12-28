import { getDashboardMetrics } from "../lib/api";
import { useAsyncData } from "../lib/useAsyncData";

const METRIC_LABELS: Record<string, string> = {
  monthlyRecurringRevenueByCurrency: "MRR estimado",
  activeSubscriptions: "Assinaturas ativas",
  trialingSubscriptions: "Em trial",
  vouchersRedeemed: "Vouchers resgatados",
  vouchersAvailable: "Vouchers disponíveis",
  activeLicenses: "Licenças ativas",
  qualifiedReferrals: "Indicações qualificadas",
  totalUsers: "Usuários cadastrados",
};

function formatMoneyByCurrency(totals: Record<string, number>): string {
  const entries = Object.entries(totals);
  if (!entries.length) return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(0);
  return entries
    .map(([currency, minor]) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: currency.toUpperCase() }).format(minor / 100))
    .join(" · ");
}

export function DashboardPage() {
  const { data, error, loading } = useAsyncData(getDashboardMetrics);

  return (
    <div>
      <header className="qa-page-head">
        <h1>Dashboard</h1>
        <p>Visão geral de assinaturas, vouchers, licenças e indicações.</p>
      </header>

      {error ? <div className="qa-error">{error}</div> : null}
      {loading ? <div className="qa-empty">Carregando métricas…</div> : null}

      {data ? (
        <div className="qa-metrics-grid">
          {Object.entries(data).map(([key, value]) => (
            <div key={key} className="qa-metric-card">
              <div className="value">{typeof value === "object" ? formatMoneyByCurrency(value) : value}</div>
              <div className="label">{METRIC_LABELS[key] ?? key}</div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
