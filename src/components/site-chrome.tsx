import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Music2,
  Mail,
  Search,
  Heart,
  ShoppingBasket,
  Truck,
  Store,
  BadgeCheck,
} from "lucide-react";
import { formatPrice } from "@/data/catalog";
import { useShopifyShowcase } from "@/hooks/use-shopify-products";
import { useCart, FREE_SHIPPING_THRESHOLD } from "@/lib/cart";
import { useFavorites } from "@/lib/favorites";

export const STORE_MAPS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Heiligeweg+95B,+1561+DG+Krommenie";

type NavItem =
  | { label: string; kind: "hash"; hash: string }
  | {
      label: string;
      kind: "route";
      to: "/assortiment" | "/over-ons";
      search?: { badge?: string; sort?: "nieuw" };
    }
  | { label: string; kind: "external"; href: string };

export const NAV: NavItem[] = [
  { label: "Categorieën", kind: "route", to: "/assortiment", search: {} },
  { label: "Nieuw", kind: "route", to: "/assortiment", search: { badge: "Nieuw", sort: "nieuw" } },
  { label: "Over ons", kind: "route", to: "/over-ons" },
];

const navLinkClass =
  "rounded-full px-4 py-1.5 text-sm font-bold text-brand-ink/80 transition-colors hover:bg-brand-green-soft hover:text-brand-green";

function scrollToSectionId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function NavLink({ item, className }: { item: NavItem; className: string }) {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  if (item.kind === "route") {
    return (
      <Link to={item.to} search={item.search ?? {}} className={className}>
        {item.label}
      </Link>
    );
  }
  if (item.kind === "external") {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
        {item.label}
      </a>
    );
  }
  return (
    <a
      href={`/#${item.hash}`}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        if (pathname === "/") {
          scrollToSectionId(item.hash);
          window.history.replaceState(null, "", `/#${item.hash}`);
          return;
        }
        void navigate({ to: "/", hash: item.hash });
      }}
    >
      {item.label}
    </a>
  );
}

export function TopBar() {
  const items = [
    { Icon: Truck, text: `Bestelling boven €${FREE_SHIPPING_THRESHOLD} gratis verzending` },
    { Icon: Store, text: "Gratis ophalen in de winkel" },
    { Icon: BadgeCheck, text: "Wekelijks nieuw & unieke items" },
  ];
  return (
    <div className="hidden bg-brand-green-deep text-brand-cream md:block">
      <div className="mx-auto flex max-w-7xl items-center px-6 py-2 text-xs font-semibold lg:px-8">
        <ul className="flex w-full items-center justify-between gap-4">
          {items.map(({ Icon, text }) => (
            <li key={text} className="flex items-center gap-2">
              <Icon className="h-3.5 w-3.5 animate-bounce text-brand-gold [animation-duration:2s]" />
              <span className="text-brand-cream/85">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Header() {
  const [query, setQuery] = useState("");
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const { open: openCart, itemCount } = useCart();
  const { open: openFavorites, count: favoriteCount } = useFavorites();
  const navigate = useNavigate();
  const { products } = useShopifyShowcase("assortiment");
  const routerSearch = useRouterState({
    select: (s) => s.location.search as { q?: string },
  });
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const trimmedQuery = query.trim();
  const suggestions = useMemo(() => {
    if (!trimmedQuery) return [];
    const q = trimmedQuery.toLowerCase();
    return products.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 6);
  }, [products, trimmedQuery]);

  useEffect(() => {
    if (pathname.startsWith("/assortiment") && typeof routerSearch.q === "string") {
      setQuery(routerSearch.q);
    }
  }, [pathname, routerSearch.q]);

  useEffect(() => {
    if (!suggestionsOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!searchWrapRef.current?.contains(e.target as Node)) {
        setSuggestionsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSuggestionsOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [suggestionsOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSuggestionsOpen(false);
    const trimmed = query.trim();
    void navigate({
      to: "/assortiment",
      search: (prev) => ({
        ...prev,
        q: trimmed || undefined,
      }),
    });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-brand-green/10 bg-brand-cream/90 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-2 sm:px-6 sm:py-3 lg:px-8">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 sm:gap-3 md:grid-cols-[auto_minmax(0,1fr)_auto]">
          <Link to="/" className="flex min-w-0 items-center">
            <img
              src="/images/logo-de-blije-knip.png"
              alt="De Blije Knip"
              className="h-10 w-auto sm:h-14"
            />
          </Link>

          {/* Search bar */}
          <div
            ref={searchWrapRef}
            className="relative col-span-2 order-3 md:order-none md:col-span-1"
          >
            <form
              onSubmit={submitSearch}
              className="flex items-center gap-2 rounded-full border-2 border-brand-green bg-brand-cream px-3 py-2 shadow-[0_4px_0_-1px_var(--brand-green-deep)] focus-within:ring-2 focus-within:ring-brand-gold sm:px-4 sm:py-2.5 md:mx-6"
            >
              <Search className="h-4 w-4 shrink-0 text-brand-green" aria-hidden />
              <input
                type="search"
                name="q"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSuggestionsOpen(e.target.value.trim().length > 0);
                }}
                onFocus={() => {
                  if (trimmedQuery) setSuggestionsOpen(true);
                }}
                placeholder="Ik ben op zoek naar..."
                aria-label="Zoeken op productnaam"
                aria-expanded={suggestionsOpen && trimmedQuery.length > 0}
                aria-controls="search-suggestions"
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-brand-ink placeholder:text-brand-ink/50 focus:outline-none"
              />
              <button
                type="submit"
                className="hidden rounded-full bg-brand-gold px-4 py-1 text-xs font-bold text-brand-gold-foreground sm:inline-flex"
              >
                Zoek
              </button>
            </form>

            {suggestionsOpen && trimmedQuery.length > 0 && (
              <div
                id="search-suggestions"
                role="listbox"
                className="absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-2xl border border-brand-green/15 bg-brand-cream shadow-lg md:left-6 md:right-6"
              >
                {suggestions.length === 0 ? (
                  <p className="px-4 py-3 text-sm font-semibold text-brand-ink/60">
                    Geen producten gevonden
                  </p>
                ) : (
                  <ul className="max-h-[min(20rem,50vh)] divide-y divide-brand-green/10 overflow-y-auto">
                    {suggestions.map((product) => (
                      <li key={product.id} role="option">
                        <Link
                          to="/product/$id"
                          params={{ id: product.id }}
                          onClick={() => setSuggestionsOpen(false)}
                          className="flex items-center gap-3 px-3 py-2.5 transition-colors hover:bg-brand-green-soft/60"
                        >
                          <img
                            src={product.image}
                            alt=""
                            className="h-12 w-12 shrink-0 rounded-lg bg-white object-contain p-0.5"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-bold text-brand-ink">
                              {product.name}
                            </p>
                            <p className="line-clamp-2 text-xs font-medium text-brand-ink/55">
                              {product.description?.trim() || product.category}
                            </p>
                          </div>
                          <span className="shrink-0 text-sm font-bold text-brand-green">
                            {formatPrice(product.price)}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <IconBtn
              label="Favorieten"
              badge={
                favoriteCount > 0
                  ? String(favoriteCount > 99 ? "99+" : favoriteCount)
                  : undefined
              }
              onClick={openFavorites}
            >
              <Heart className={`h-5 w-5 ${favoriteCount > 0 ? "fill-current" : ""}`} />
            </IconBtn>
            <IconBtn
              label="Winkelmand"
              badge={itemCount > 0 ? String(itemCount > 99 ? "99+" : itemCount) : undefined}
              onClick={openCart}
            >
              <ShoppingBasket className="h-5 w-5" />
            </IconBtn>
          </div>
        </div>

        {/* Nav row — horizontal scroll on phones */}
        <nav className="-mx-4 mt-3 flex items-center gap-1 overflow-x-auto px-4 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          {NAV.map((n) => (
            <NavLink key={n.label} item={n} className={`${navLinkClass} shrink-0`} />
          ))}
        </nav>
      </div>
    </header>
  );
}

function IconBtn({
  children,
  label,
  badge,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  badge?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="relative grid h-9 w-9 place-items-center rounded-full text-brand-green transition-colors hover:bg-brand-green-soft sm:h-10 sm:w-10"
    >
      {children}
      {badge && (
        <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand-gold px-0.5 text-[10px] font-black text-brand-gold-foreground">
          {badge}
        </span>
      )}
    </button>
  );
}

export const PAYMENT_METHODS = [
  { name: "Visa", src: "/images/payments/visa.jpg" },
  { name: "Mastercard", src: "/images/payments/mastercard.jpg" },
  { name: "Maestro", src: "/images/payments/maestro.jpg" },
  { name: "Apple Pay", src: "/images/payments/apple-pay.jpg" },
  { name: "Google Pay", src: "/images/payments/google-pay.jpg" },
  { name: "Klarna", src: "/images/payments/klarna.jpg" },
] as const;

export function PaymentMethodsBadges({
  label = "Betaalmethoden",
  size = "md",
  tone = "footer",
  className = "",
}: {
  label?: string;
  size?: "sm" | "md";
  tone?: "footer" | "page";
  className?: string;
}) {
  const tile =
    size === "sm"
      ? "h-9 w-9 rounded-md p-0.5"
      : "h-10 w-10 rounded-lg p-1";
  const labelClass =
    tone === "footer"
      ? "text-center text-xs font-bold uppercase tracking-wider text-brand-gold sm:text-left"
      : "text-xs font-bold uppercase tracking-wider text-brand-ink/55";
  const listAlign =
    tone === "footer"
      ? "justify-center sm:justify-start"
      : "justify-start";
  const ringClass =
    tone === "footer" ? "ring-brand-cream/15" : "ring-brand-green/10";

  return (
    <div className={className}>
      <p className={labelClass}>{label}</p>
      <ul
        className={`mt-2.5 flex flex-wrap items-center gap-2 ${listAlign}`}
        aria-label={label}
      >
        {PAYMENT_METHODS.map(({ name, src }) => (
          <li key={name}>
            <img
              src={src}
              alt={name}
              width={size === "sm" ? 36 : 40}
              height={size === "sm" ? 36 : 40}
              loading="lazy"
              decoding="async"
              className={`${tile} bg-white object-contain shadow-sm ring-1 ${ringClass}`}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="bg-brand-green-deep text-brand-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="inline-flex items-center rounded-2xl bg-brand-cream px-3 py-2">
              <img
                src="/images/logo-de-blije-knip.png"
                alt="De Blije Knip"
                className="h-14 w-auto"
              />
            </div>
            <p className="mt-4 text-sm font-semibold leading-relaxed text-brand-cream/70">
              De gezelligste speelgoedwinkel van Krommenie. Voor jong, oud en alles daartussenin.
            </p>
            <p className="mt-4 text-sm font-semibold text-brand-cream/80">
              KvK: 98358073
            </p>
            <a
              href="mailto:deblijeknip@hotmail.com"
              className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-brand-cream/80 transition-colors hover:text-brand-gold"
            >
              <Mail className="h-4 w-4 shrink-0 text-brand-gold" />
              deblijeknip@hotmail.com
            </a>
          </div>

          <div>
            <h4 className="font-display text-lg font-black text-brand-gold">Adres</h4>
            <div className="mt-4 flex items-start gap-3 text-sm font-semibold text-brand-cream/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
              <p>
                Heiligeweg 95B
                <br />
                1561 DG Krommenie
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-black text-brand-gold">Openingstijden</h4>
            <ul className="mt-4 space-y-1.5 text-sm font-semibold text-brand-cream/80">
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
                <span>
                  Ma: 12:00 – 18:00
                  <br />
                  Di – Vr: 10:00 – 18:00
                  <br />
                  Zaterdag: 10:00 – 17:00
                  <br />
                  Zondag: Gesloten
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-black text-brand-gold">Volg ons</h4>
            <div className="mt-4 flex gap-3">
              {[
                { Icon: Instagram, label: "Instagram" },
                { Icon: Facebook, label: "Facebook" },
                { Icon: Music2, label: "TikTok" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border-2 border-brand-gold/30 text-brand-gold transition-all hover:-translate-y-0.5 hover:border-brand-gold hover:bg-brand-gold hover:text-brand-gold-foreground"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <p className="mt-6 text-xs font-semibold text-brand-cream/60">
              Blijf op de hoogte van nieuwe producten en trends!
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-brand-cream/10 pt-6">
          <PaymentMethodsBadges className="mb-6" />

          <div className="flex flex-col items-center justify-between gap-3 text-xs font-semibold text-brand-cream/60 sm:flex-row">
            <p>© {new Date().getFullYear()} De Blije Knip — Krommenie</p>
            <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <Link
                to="/retourbeleid"
                className="transition-colors hover:text-brand-gold"
              >
                Retourbeleid
              </Link>
              <Link to="/privacy" className="transition-colors hover:text-brand-gold">
                Privacy
              </Link>
              <Link
                to="/algemene-voorwaarden"
                className="transition-colors hover:text-brand-gold"
              >
                Algemene voorwaarden
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
