import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ChevronRight, SlidersHorizontal, X, RotateCcw } from "lucide-react";
import { Footer, Header } from "@/components/site-chrome";
import { ProductCard } from "@/components/product-card";
import { CatalogStatusMessage } from "@/components/catalog-status";
import {
  AGE_OPTIONS,
  CATEGORY_OPTIONS,
  categoryLabel,
  SORT_OPTIONS,
  sortProducts,
  type Product,
  type SortKey,
} from "@/data/catalog";
import { useShopifyShowcase } from "@/hooks/use-shopify-products";
import { hasShopifyConfig } from "@/lib/shopify";

type AssortSearch = {
  categorie?: string[];
  leeftijd?: string[];
  min?: number;
  max?: number;
  sort?: SortKey;
  badge?: string;
  merk?: string;
  q?: string;
};

const SORT_KEYS: SortKey[] = ["relevantie", "prijs-op", "prijs-af", "nieuw"];
const PAGE_SIZE = 12;

function toStringArray(v: unknown): string[] {
  if (Array.isArray(v)) return v.filter((x): x is string => typeof x === "string");
  if (typeof v === "string" && v.length > 0) return [v];
  return [];
}

function toNum(v: unknown): number | undefined {
  const n = typeof v === "string" ? Number(v) : typeof v === "number" ? v : NaN;
  return Number.isFinite(n) ? n : undefined;
}

function toBadge(v: unknown): string | undefined {
  if (typeof v === "string" && v.trim().length > 0) return v.trim();
  return undefined;
}

export const Route = createFileRoute("/assortiment")({
  validateSearch: (search: Record<string, unknown>): AssortSearch => {
    const out: AssortSearch = {};
    const categorie = toStringArray(search.categorie);
    const leeftijd = toStringArray(search.leeftijd);
    const min = toNum(search.min);
    const max = toNum(search.max);
    const sort = search.sort as SortKey;
    const badge = toBadge(search.badge);
    const merk = toBadge(search.merk);
    const q = toBadge(search.q); // trim non-empty string
    if (categorie.length) out.categorie = categorie;
    if (leeftijd.length) out.leeftijd = leeftijd;
    if (min !== undefined) out.min = min;
    if (max !== undefined) out.max = max;
    if (SORT_KEYS.includes(sort) && sort !== "relevantie") out.sort = sort;
    if (badge) out.badge = badge;
    if (merk) out.merk = merk;
    if (q) out.q = q;
    return out;
  },
  component: AssortimentPage,
});

function AssortimentPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { products: catalog, isLoading, isError, error } = useShopifyShowcase("assortiment");

  const categorie = search.categorie ?? [];
  const leeftijd = search.leeftijd ?? [];
  const sort = search.sort ?? "relevantie";
  const badge = search.badge;
  const merk = search.merk;
  const q = search.q?.trim() ?? "";

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [minInput, setMinInput] = useState(search.min?.toString() ?? "");
  const [maxInput, setMaxInput] = useState(search.max?.toString() ?? "");

  const setSearch = (patch: Partial<AssortSearch>) => {
    navigate({ search: (prev) => ({ ...prev, ...patch }) });
  };

  const toggleCategory = (value: string) => {
    const next = categorie.includes(value)
      ? categorie.filter((v) => v !== value)
      : [...categorie, value];
    // Clear sticky badge/sort so browsing categories shows the full category set.
    setSearch({
      categorie: next.length ? next : undefined,
      badge: undefined,
      merk: undefined,
      sort: undefined,
    });
  };

  const toggleValue = (key: "categorie" | "leeftijd", value: string) => {
    if (key === "categorie") {
      toggleCategory(value);
      return;
    }
    const next = leeftijd.includes(value)
      ? leeftijd.filter((v) => v !== value)
      : [...leeftijd, value];
    setSearch({ leeftijd: next.length ? next : undefined });
  };

  const clearBadgeFilter = () => {
    setSearch({ badge: undefined, sort: undefined });
  };

  const clearMerkFilter = () => {
    setSearch({ merk: undefined });
  };

  const applyPrice = () => {
    setSearch({ min: toNum(minInput), max: toNum(maxInput) });
  };

  const clearAll = () => {
    setMinInput("");
    setMaxInput("");
    navigate({ search: {} });
  };

  const badgeFiltered = useMemo(() => {
    if (!badge) return catalog;
    const needle = badge.toLowerCase();
    return catalog.filter((p) => {
      const labels = p.tags?.length ? p.tags : p.tag ? [p.tag] : [];
      return labels.some((t) => t.toLowerCase() === needle);
    });
  }, [catalog, badge]);

  const merkFiltered = useMemo(() => {
    if (!merk) return badgeFiltered;
    const needle = merk.toLowerCase();
    return badgeFiltered.filter((p) => p.brand?.toLowerCase() === needle);
  }, [badgeFiltered, merk]);

  const queryFiltered = useMemo(() => {
    if (!q) return merkFiltered;
    const needle = q.toLowerCase();
    return merkFiltered.filter((p) => p.name.toLowerCase().includes(needle));
  }, [merkFiltered, q]);

  const brandOptions = useMemo(() => {
    const set = new Set<string>();
    for (const p of catalog) {
      if (p.brand?.trim()) set.add(p.brand.trim());
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, "nl"));
  }, [catalog]);

  // Products passing every filter EXCEPT age (used for live age counts).
  const preAge = useMemo(
    () => filterProducts(queryFiltered, { categorie, min: search.min, max: search.max }),
    [queryFiltered, categorie, search.min, search.max],
  );

  const filtered = useMemo(
    () =>
      sortProducts(
        preAge.filter((p) => !leeftijd.length || leeftijd.includes(p.age)),
        sort,
      ),
    [preAge, leeftijd, sort],
  );

  const ageCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const age of AGE_OPTIONS) counts[age] = preAge.filter((p) => p.age === age).length;
    return counts;
  }, [preAge]);

  const activeCount =
    categorie.length +
    leeftijd.length +
    (search.min != null || search.max != null ? 1 : 0) +
    (badge ? 1 : 0) +
    (merk ? 1 : 0) +
    (q ? 1 : 0);

  // Reset to first page whenever the result set changes.
  useEffect(() => {
    setPage(1);
  }, [filtered.length, sort, badge, merk, q]);

  // Smooth land at top when opening/changing filtered assortiment views.
  const categorieKey = categorie.join("\0");
  const leeftijdKey = leeftijd.join("\0");
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [badge, merk, sort, q, categorieKey, leeftijdKey, search.min, search.max]);

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileFiltersOpen]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const heading =
    q
      ? `Zoekresultaten`
      : merk
        ? merk
        : categorie.length
          ? categorie.map(categoryLabel).join(" · ")
          : badge
            ? badge
            : "Alle producten";

  const sidebar = (
    <FilterSidebar
      categorie={categorie}
      leeftijd={leeftijd}
      brandOptions={brandOptions}
      merk={merk}
      ageCounts={ageCounts}
      minInput={minInput}
      maxInput={maxInput}
      onMinChange={setMinInput}
      onMaxChange={setMaxInput}
      onApplyPrice={applyPrice}
      onToggle={toggleValue}
      onSelectMerk={(value) =>
        setSearch({
          merk: value,
          badge: undefined,
          sort: undefined,
        })
      }
      onClear={clearAll}
      activeCount={activeCount}
    />
  );

  return (
    <div className="bg-page min-h-screen text-brand-ink">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-brand-ink/60">
          <Link to="/" className="hover:text-brand-green">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className={categorie.length === 1 ? "" : "text-brand-green"}>Assortiment</span>
          {categorie.length === 1 && (
            <>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-brand-green">{categoryLabel(categorie[0])}</span>
            </>
          )}
        </nav>

        <div className="mt-4 grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Sidebar (desktop) */}
          <aside className="hidden lg:block">{sidebar}</aside>

          {/* Results */}
          <section>
            <div className="flex flex-col gap-4 border-b border-brand-green/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="font-display text-3xl font-black text-brand-green sm:text-4xl">
                  {heading}
                </h1>
                <p className="mt-1 text-sm font-semibold text-brand-ink/60">
                  {filtered.length} {filtered.length === 1 ? "artikel" : "artikelen"}
                </p>
                {q ? (
                  <p className="mt-2 inline-flex flex-wrap items-center gap-2 text-sm font-semibold text-brand-ink/70">
                    <span className="rounded-full bg-brand-green-soft px-3 py-1 text-brand-green">
                      Zoekopdracht: “{q}”
                    </span>
                    <button
                      type="button"
                      onClick={() => setSearch({ q: undefined })}
                      className="text-xs font-bold text-brand-green underline-offset-2 hover:underline"
                    >
                      Wissen
                    </button>
                  </p>
                ) : null}
                {badge ? (
                  <p className="mt-2 inline-flex flex-wrap items-center gap-2 text-sm font-semibold text-brand-ink/70">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-gold-soft px-3 py-1 text-brand-gold-foreground">
                      Filter: {badge}
                      <button
                        type="button"
                        aria-label={`Verwijder filter ${badge}`}
                        onClick={clearBadgeFilter}
                        className="grid h-5 w-5 place-items-center rounded-full text-brand-gold-foreground/80 transition-colors hover:bg-brand-gold/30 hover:text-brand-gold-foreground"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </span>
                    <button
                      type="button"
                      onClick={clearBadgeFilter}
                      className="text-xs font-bold text-brand-green underline-offset-2 hover:underline"
                    >
                      Wissen
                    </button>
                  </p>
                ) : null}
                {merk ? (
                  <p className="mt-2 inline-flex flex-wrap items-center gap-2 text-sm font-semibold text-brand-ink/70">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-soft px-3 py-1 text-brand-green">
                      Merk: {merk}
                      <button
                        type="button"
                        aria-label={`Verwijder merkfilter ${merk}`}
                        onClick={clearMerkFilter}
                        className="grid h-5 w-5 place-items-center rounded-full text-brand-green/80 transition-colors hover:bg-brand-green/15 hover:text-brand-green"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </span>
                    <button
                      type="button"
                      onClick={clearMerkFilter}
                      className="text-xs font-bold text-brand-green underline-offset-2 hover:underline"
                    >
                      Wissen
                    </button>
                  </p>
                ) : null}
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-brand-green px-4 py-2 text-sm font-bold text-brand-green lg:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {activeCount > 0 && (
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-gold text-[11px] text-brand-gold-foreground">
                      {activeCount}
                    </span>
                  )}
                </button>
                <label className="flex items-center gap-2 text-sm font-semibold text-brand-ink/70">
                  <span className="hidden sm:inline">Sorteren:</span>
                  <select
                    value={sort}
                    onChange={(e) =>
                      setSearch({
                        sort:
                          e.target.value === "relevantie" ? undefined : (e.target.value as SortKey),
                      })
                    }
                    className="rounded-full border-2 border-brand-green bg-brand-cream px-4 py-2 text-sm font-bold text-brand-green focus:outline-none focus:ring-2 focus:ring-brand-gold"
                  >
                    {SORT_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            {/* Category pills — multi-select; clears sticky badge when browsing */}
            <div className="mt-5 flex flex-wrap gap-2">
              <PillButton
                active={categorie.length === 0}
                onClick={() => setSearch({ categorie: undefined })}
              >
                Alles
              </PillButton>
              {CATEGORY_OPTIONS.map((cat) => (
                <PillButton
                  key={cat}
                  active={categorie.includes(cat)}
                  onClick={() => toggleCategory(cat)}
                >
                  {categoryLabel(cat)}
                </PillButton>
              ))}
            </div>

            {/* Grid */}
            {!hasShopifyConfig() || isLoading || isError || catalog.length === 0 ? (
              <div className="mt-6">
                <CatalogStatusMessage
                  isLoading={isLoading}
                  isError={isError}
                  error={error instanceof Error ? error : null}
                  empty={!isLoading && !isError && catalog.length === 0}
                  emptyHint="Voeg in Shopify de tag showcase:assortiment toe aan producten (plus categorie:… / leeftijd:…)."
                />
              </div>
            ) : pageItems.length > 0 ? (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                {pageItems.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="mt-10 rounded-3xl border-2 border-dashed border-brand-green/20 bg-brand-green-soft/40 p-12 text-center">
                <p className="font-display text-xl font-black text-brand-green">
                  Geen producten gevonden
                </p>
                <p className="mt-2 text-sm font-semibold text-brand-ink/60">
                  Probeer je filters aan te passen.
                </p>
                <button
                  onClick={clearAll}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-green px-5 py-2.5 text-sm font-bold text-brand-gold"
                >
                  <RotateCcw className="h-4 w-4" /> Wis filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    onClick={() => setPage(n)}
                    className={`grid h-10 w-10 place-items-center rounded-full text-sm font-bold transition-colors ${
                      n === currentPage
                        ? "bg-brand-green text-brand-gold"
                        : "border-2 border-brand-green/20 text-brand-green hover:border-brand-gold"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />

      {/* Mobile filter drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-brand-ink/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-sm overflow-y-auto bg-brand-cream p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-xl font-black text-brand-green">Filteren</span>
              <button
                aria-label="Sluiten"
                onClick={() => setMobileFiltersOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full bg-brand-green text-brand-gold"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {sidebar}
          </div>
        </div>
      )}
    </div>
  );
}

function filterProducts(
  list: Product[],
  { categorie, min, max }: { categorie: string[]; min?: number; max?: number },
): Product[] {
  return list.filter((p) => {
    if (categorie.length && !categorie.includes(p.category)) return false;
    if (min != null && p.price < min) return false;
    if (max != null && p.price > max) return false;
    return true;
  });
}

function FilterSidebar({
  categorie,
  leeftijd,
  brandOptions,
  merk,
  ageCounts,
  minInput,
  maxInput,
  onMinChange,
  onMaxChange,
  onApplyPrice,
  onToggle,
  onSelectMerk,
  onClear,
  activeCount,
}: {
  categorie: string[];
  leeftijd: string[];
  brandOptions: string[];
  merk?: string;
  ageCounts: Record<string, number>;
  minInput: string;
  maxInput: string;
  onMinChange: (v: string) => void;
  onMaxChange: (v: string) => void;
  onApplyPrice: () => void;
  onToggle: (key: "categorie" | "leeftijd", value: string) => void;
  onSelectMerk: (value: string | undefined) => void;
  onClear: () => void;
  activeCount: number;
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-black text-brand-green">Filteren</h2>
        {activeCount > 0 && (
          <button
            onClick={onClear}
            className="inline-flex items-center gap-1 text-xs font-bold text-brand-ink/60 hover:text-brand-green"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Wissen
          </button>
        )}
      </div>

      {/* Price */}
      <FilterBlock title="Prijs">
        <div className="flex items-center gap-2">
          <PriceInput value={minInput} placeholder="min" onChange={onMinChange} />
          <span className="text-brand-ink/40">-</span>
          <PriceInput value={maxInput} placeholder="max" onChange={onMaxChange} />
        </div>
        <button
          onClick={onApplyPrice}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand-green hover:text-brand-green-deep"
        >
          Filteren <ChevronRight className="h-4 w-4" />
        </button>
      </FilterBlock>

      {/* Category */}
      <FilterBlock title="Categorie">
        <ul className="space-y-2">
          {CATEGORY_OPTIONS.map((cat) => (
            <li key={cat}>
              <CheckRow
                label={categoryLabel(cat)}
                checked={categorie.includes(cat)}
                onChange={() => onToggle("categorie", cat)}
              />
            </li>
          ))}
        </ul>
      </FilterBlock>

      {brandOptions.length > 0 ? (
        <FilterBlock title="Merk">
          <ul className="space-y-2">
            <li>
              <CheckRow
                label="Alle merken"
                checked={!merk}
                onChange={() => onSelectMerk(undefined)}
              />
            </li>
            {brandOptions.map((brand) => (
              <li key={brand}>
                <CheckRow
                  label={brand}
                  checked={merk?.toLowerCase() === brand.toLowerCase()}
                  onChange={() =>
                    onSelectMerk(
                      merk?.toLowerCase() === brand.toLowerCase() ? undefined : brand,
                    )
                  }
                />
              </li>
            ))}
          </ul>
        </FilterBlock>
      ) : null}

      {/* Age */}
      <FilterBlock title="Leeftijd">
        <ul className="space-y-2">
          {AGE_OPTIONS.map((age) => (
            <li key={age}>
              <CheckRow
                label={age}
                count={ageCounts[age]}
                checked={leeftijd.includes(age)}
                onChange={() => onToggle("leeftijd", age)}
              />
            </li>
          ))}
        </ul>
      </FilterBlock>
    </div>
  );
}

function FilterBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border-2 border-brand-green/10 bg-card p-4 shadow-sm">
      <h3 className="mb-3 font-display text-base font-black text-brand-ink">{title}</h3>
      {children}
    </div>
  );
}

function PriceInput({
  value,
  placeholder,
  onChange,
}: {
  value: string;
  placeholder: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-1 rounded-xl border-2 border-brand-green/20 bg-brand-cream px-3 py-2 focus-within:border-brand-gold">
      <span className="text-sm font-bold text-brand-ink/50">€</span>
      <input
        type="number"
        inputMode="decimal"
        min={0}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full min-w-0 bg-transparent text-sm font-semibold text-brand-ink placeholder:text-brand-ink/40 focus:outline-none"
      />
    </div>
  );
}

function CheckRow({
  label,
  checked,
  count,
  onChange,
}: {
  label: string;
  checked: boolean;
  count?: number;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-brand-ink/80 hover:text-brand-green">
      <span
        className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 transition-colors ${
          checked ? "border-brand-green bg-brand-green text-brand-gold" : "border-brand-green/30"
        }`}
      >
        {checked && (
          <svg
            viewBox="0 0 12 12"
            className="h-3 w-3"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path d="M2.5 6.5L5 9l4.5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
      <span className="flex-1">{label}</span>
      {count !== undefined && (
        <span className="text-xs font-bold text-brand-ink/40">({count})</span>
      )}
    </label>
  );
}

function PillButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border-2 px-4 py-1.5 text-sm font-bold transition-all ${
        active
          ? "border-brand-gold bg-brand-gold text-brand-gold-foreground"
          : "border-brand-green/15 bg-brand-gold-soft/60 text-brand-green hover:border-brand-gold"
      }`}
    >
      {children}
    </button>
  );
}
