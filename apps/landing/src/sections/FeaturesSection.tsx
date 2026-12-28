import { useId, useMemo, useState, type CSSProperties } from "react";
import { featureGroups, type FeatureRole } from "../data/featureGroups";
import { useI18n } from "../i18n/I18nProvider";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";

type RoleFilter = "all" | FeatureRole;
const ROLE_FILTERS: RoleFilter[] = ["all", "qa", "dev", "automation", "demo"];
// Collapsed list length with no filter: enough to show the range without a 17k px phone page.
const COLLAPSED_COUNT = 8;

// Accent-insensitive match ("automacao" finds "Automação").
function normalize(value: string): string {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function FeaturesSection() {
  const { t } = useI18n();
  const [role, setRole] = useState<RoleFilter>("all");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const searchId = useId();
  const statusId = useId();

  const allItems = useMemo(
    () => featureGroups.flatMap((group) => group.items.map((item) => ({ ...item, group: group.key }))),
    [],
  );

  const filtered = useMemo(() => {
    const needle = normalize(query.trim());
    return allItems.filter((item) => {
      if (role !== "all" && !item.roles.includes(role)) return false;
      if (!needle) return true;
      const text = t.features.items[item.key]!;
      const group = t.features.groups[item.group]!;
      return normalize(`${text.title} ${text.short} ${text.details} ${group.title}`).includes(needle);
    });
  }, [allItems, role, query, t]);

  const isFiltering = role !== "all" || query.trim() !== "";
  const visible = isFiltering || expanded ? filtered : filtered.slice(0, COLLAPSED_COUNT);

  function clearFilters() {
    setRole("all");
    setQuery("");
  }

  return (
    <section className="qts-section qts-zone-tint" data-tone="ice" id="ferramentas" aria-labelledby="qts-features-title">
      <div className="qts-container">
        <Reveal className="qts-section-head">
          <h2 id="qts-features-title">{t.features.title(allItems.length)}</h2>
          <p className="qts-section-head-lead">{t.features.lead}</p>
        </Reveal>

        <div className="qts-tool-filters">
          <div className="qts-tool-roles" role="group" aria-label={t.features.roleLabel}>
            {ROLE_FILTERS.map((option) => (
              <button
                key={option}
                type="button"
                className="qts-chip"
                aria-pressed={role === option}
                onClick={() => setRole(option)}
              >
                {t.features.roles[option]}
              </button>
            ))}
          </div>
          <div className="qts-tool-search">
            <label htmlFor={searchId} className="qts-sr-only">{t.features.searchLabel}</label>
            <Icon name="search" className="qts-tool-search-icon" />
            <input
              id={searchId}
              type="search"
              value={query}
              placeholder={t.features.searchPlaceholder}
              autoComplete="off"
              aria-describedby={statusId}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <p id={statusId} className="qts-tool-count" role="status">
            {t.features.results(filtered.length)}
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="qts-tool-empty">
            <p>{t.features.empty(query.trim() || t.features.roles[role])}</p>
            <button type="button" className="qts-btn qts-btn-ghost" onClick={clearFilters}>
              {t.features.clearFilters}
            </button>
          </div>
        ) : (
          <Reveal as="div" className="qts-tool-list-wrap">
          <ul className="qts-tool-list">
            {visible.map((item, index) => {
              const text = t.features.items[item.key]!;
              return (
                <li key={item.key} className="qts-tool" style={{ "--i": index % COLLAPSED_COUNT } as CSSProperties}>
                  <details>
                    <summary>
                      <span className="qts-tool-icon">
                        <Icon name={item.icon} />
                      </span>
                      <span className="qts-tool-heading">
                        <strong>{text.title}</strong>
                        <span>{text.short}</span>
                      </span>
                      <Icon name="chevronDown" className="qts-tool-chevron" />
                    </summary>
                    <p className="qts-tool-details">{text.details}</p>
                    <p className="qts-tool-group">{t.features.groups[item.group]!.title}</p>
                  </details>
                </li>
              );
            })}
          </ul>
          </Reveal>
        )}

        {!isFiltering && filtered.length > COLLAPSED_COUNT ? (
          <button
            type="button"
            className="qts-btn qts-btn-ghost qts-tool-more"
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? t.features.showLess : t.features.showAll(filtered.length)}
          </button>
        ) : null}
      </div>
    </section>
  );
}
