import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Mail,
  Search,
  Heart,
  ShoppingBasket,
  Menu,
} from "lucide-react";
import { CATEGORY_OPTIONS, categoryLabel, formatPrice } from "@/data/catalog";
import { subscribeToNewsletter } from "@/lib/shopify";
import { useShopifyShowcase } from "@/hooks/use-shopify-products";
import { useCart, FREE_SHIPPING_THRESHOLD } from "@/lib/cart";
import { useFavorites } from "@/lib/favorites";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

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
  { label: "Alle producten", kind: "route", to: "/assortiment", search: {} },
  { label: "Nieuw", kind: "route", to: "/assortiment", search: { badge: "Nieuw", sort: "nieuw" } },
  { label: "Over ons", kind: "route", to: "/over-ons" },
];

const MENU_CATEGORIES = [
  { label: "Actie", search: { badge: "Actie" } },
  ...CATEGORY_OPTIONS.map((value) => ({
    label: categoryLabel(value),
    search: { categorie: [value] },
  })),
] as const;

const menuLinkClass =
  "block px-5 py-3 text-sm font-semibold text-brand-cream transition-colors hover:bg-brand-green-deep";

const TRUST_MESSAGES = [
  `Bestelling boven €${FREE_SHIPPING_THRESHOLD} gratis verzending`,
  "Veilig betalen met Klarna",
  "Gratis ophalen in de winkel",
  "Wekelijks nieuw & unieke items",
] as const;

const TRUST_INTERVAL_MS = 3200;

function scrollToSectionId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function NavLink({
  item,
  className,
  onNavigate,
}: {
  item: NavItem;
  className: string;
  onNavigate?: () => void;
}) {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  if (item.kind === "route") {
    return (
      <Link to={item.to} search={item.search ?? {}} className={className} onClick={onNavigate}>
        {item.label}
      </Link>
    );
  }
  if (item.kind === "external") {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onNavigate}
      >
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
        onNavigate?.();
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

function TrustBanner() {
  const [index, setIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setIndex(0);
      return;
    }
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % TRUST_MESSAGES.length);
    }, TRUST_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const message = TRUST_MESSAGES[index] ?? TRUST_MESSAGES[0];

  return (
    <div
      className="mt-2.5 overflow-hidden rounded-full bg-brand-green-deep px-3 py-2 text-center sm:mt-3"
      aria-live="polite"
    >
      <p
        key={message}
        className={`text-xs font-bold text-brand-cream sm:text-sm ${
          reduceMotion ? "" : "motion-safe:animate-[trustBannerIn_0.45s_ease-out]"
        }`}
      >
        {message}
      </p>
    </div>
  );
}

export function Header() {
  const [query, setQuery] = useState("");
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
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
    const onPointerDown = (e: PointerEvent) => {
      if (!searchWrapRef.current?.contains(e.target as Node)) {
        setSuggestionsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSuggestionsOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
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
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
          <div className="flex items-center justify-start">
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <button
                type="button"
                aria-label="Menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(true)}
                className="grid h-11 w-11 place-items-center rounded-full text-brand-green transition-colors hover:bg-brand-green-soft sm:h-10 sm:w-10"
              >
                <Menu className="h-5 w-5" />
              </button>
              <SheetContent
                side="left"
                className="w-[min(20rem,88vw)] overflow-y-auto border-brand-green-deep bg-brand-green p-0 text-brand-cream sm:max-w-sm [&>button]:text-brand-cream [&>button]:opacity-100 [&>button]:ring-offset-brand-green [&>button]:hover:opacity-80"
              >
                <SheetHeader className="border-b border-brand-cream/20 px-5 py-5 pr-12 text-left">
                  <SheetTitle className="font-display text-xl font-black text-brand-cream">
                    Menu
                  </SheetTitle>
                  <SheetDescription className="sr-only">
                    Categorieën en pagina’s van De Blije Knip
                  </SheetDescription>
                </SheetHeader>
                <nav className="flex flex-col divide-y divide-brand-cream/15" aria-label="Hoofdmenu">
                  {NAV.map((item) => (
                    <NavLink
                      key={item.label}
                      item={item}
                      className={menuLinkClass}
                      onNavigate={() => setMenuOpen(false)}
                    />
                  ))}
                </nav>
                <div className="border-t border-brand-cream/25">
                  <p className="px-5 pb-2 pt-4 text-xs font-black uppercase tracking-wider text-brand-gold">
                    Categorieën
                  </p>
                  <nav className="flex flex-col divide-y divide-brand-cream/15" aria-label="Categorieën">
                    {MENU_CATEGORIES.map((item) => (
                      <Link
                        key={item.label}
                        to="/assortiment"
                        search={item.search}
                        className={menuLinkClass}
                        onClick={() => setMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <Link to="/" className="flex items-center justify-center">
            <img
              src="/images/logo-de-blije-knip.png"
              alt="De Blije Knip"
              className="h-10 w-auto sm:h-14"
            />
          </Link>

          <div className="flex items-center justify-end gap-2">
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

        {/* Search bar */}
        <div ref={searchWrapRef} className="relative mt-2 sm:mt-3">
            <form
              onSubmit={submitSearch}
              className="flex items-center gap-2 rounded-full border-2 border-brand-green bg-brand-cream px-3 py-2 shadow-[0_4px_0_-1px_var(--brand-green-deep)] focus-within:ring-2 focus-within:ring-brand-gold sm:px-4 sm:py-2.5"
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
                className="absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-2xl border border-brand-green/15 bg-brand-cream shadow-lg"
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
                              {product.description?.trim() || categoryLabel(product.category)}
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

        <TrustBanner />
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
      className="relative grid h-11 w-11 place-items-center rounded-full text-brand-green transition-colors hover:bg-brand-green-soft sm:h-10 sm:w-10"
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

function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  return (
    <div className="mt-12 border-t border-brand-cream/10 pt-8">
      <h4 className="font-display text-lg font-black text-brand-gold">Nieuwsbrief</h4>
      <p className="mt-2 max-w-xl text-sm font-semibold text-brand-cream/70">
        Schrijf je in voor acties, nieuw speelgoed en extra’s.{" "}
        <Link to="/privacy" className="text-brand-gold underline-offset-2 hover:underline">
          Privacybeleid
        </Link>
      </p>
      {status === "done" ? (
        <p className="mt-4 text-sm font-bold text-brand-gold" role="status">
          {message}
        </p>
      ) : (
        <form
          className="mt-4 flex max-w-xl flex-col gap-3 sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault();
            setStatus("loading");
            setMessage("");
            void subscribeToNewsletter(email).then((result) => {
              if (result.ok) {
                setStatus("done");
                setMessage("Je bent aangemeld voor de nieuwsbrief.");
                setEmail("");
                return;
              }
              setStatus("error");
              setMessage(result.error ?? "Aanmelden is even niet mogelijk.");
            });
          }}
        >
          <label className="sr-only" htmlFor="newsletter-email">
            E-mailadres
          </label>
          <input
            id="newsletter-email"
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Je e-mailadres"
            className="min-w-0 flex-1 rounded-full border border-brand-cream/20 bg-brand-green px-4 py-2.5 text-sm font-semibold text-brand-cream placeholder:text-brand-cream/45 focus:border-brand-gold focus:outline-none"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex items-center justify-center rounded-full bg-brand-gold px-5 py-2.5 text-sm font-black text-brand-gold-foreground transition-colors hover:bg-brand-gold/90 disabled:opacity-60"
          >
            {status === "loading" ? "Bezig…" : "Aanmelden"}
          </button>
        </form>
      )}
      {status === "error" ? (
        <p className="mt-3 text-sm font-semibold text-brand-gold" role="alert">
          {message}
        </p>
      ) : null}
    </div>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="currentColor"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
    </svg>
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
                {
                  Icon: Instagram,
                  label: "Instagram",
                  href: "https://www.instagram.com/deblijeknip/",
                },
                {
                  Icon: Facebook,
                  label: "Facebook",
                  href: "https://www.facebook.com/p/De-blije-knip-61583423251165/?locale=nl_NL",
                },
                {
                  Icon: TikTokIcon,
                  label: "TikTok",
                  href: "https://www.tiktok.com/@deblijeknip",
                },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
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

        <NewsletterSignup />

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
