import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Menu,
  X,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Music2,
  Search,
  Heart,
  ShoppingBasket,
  User,
  Truck,
  Store,
  BadgeCheck,
} from "lucide-react";
import { useCart } from "@/lib/cart";

export const STORE_MAPS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Heiligeweg+95B,+1561+DG+Krommenie";

type NavItem =
  | { label: string; kind: "hash"; href: string }
  | { label: string; kind: "route"; to: "/assortiment"; search?: { badge?: string } }
  | { label: string; kind: "external"; href: string };

export const NAV: NavItem[] = [
  { label: "Categorieën", kind: "hash", href: "/#assortiment" },
  { label: "Nieuw", kind: "route", to: "/assortiment", search: { badge: "Nieuw" } },
  { label: "Acties", kind: "hash", href: "/#acties" },
  { label: "Leeftijden", kind: "hash", href: "/#leeftijden" },
  { label: "Verrassingspakketten", kind: "hash", href: "/#verrassingspakketten" },
];

const navLinkClass =
  "rounded-full px-4 py-1.5 text-sm font-bold text-brand-ink/80 transition-colors hover:bg-brand-green-soft hover:text-brand-green";

const navMobileClass =
  "rounded-xl px-3 py-2.5 text-sm font-bold text-brand-ink/80 hover:bg-brand-green-soft hover:text-brand-green";

function NavLink({
  item,
  className,
  onNavigate,
}: {
  item: NavItem;
  className: string;
  onNavigate?: () => void;
}) {
  if (item.kind === "route") {
    return (
      <Link to={item.to} search={item.search} className={className} onClick={onNavigate}>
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
    <a href={item.href} className={className} onClick={onNavigate}>
      {item.label}
    </a>
  );
}

export function TopBar() {
  const items = [
    { Icon: Truck, text: "Bestelling boven €50 gratis verzending" },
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
  const [open, setOpen] = useState(false);
  const { open: openCart, itemCount } = useCart();
  return (
    <header className="sticky top-0 z-40 border-b border-brand-green/10 bg-brand-cream/90 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 md:grid-cols-[auto_minmax(0,1fr)_auto]">
          <Link to="/" className="flex min-w-0 items-center">
            <img
              src="/images/logo-de-blije-knip.png"
              alt="De Blije Knip"
              className="h-12 w-auto sm:h-14"
            />
          </Link>

          {/* Search bar */}
          <div className="col-span-2 order-3 md:order-none md:col-span-1">
            <label className="flex items-center gap-2 rounded-full border-2 border-brand-green bg-brand-cream px-4 py-2.5 shadow-[0_4px_0_-1px_var(--brand-green-deep)] focus-within:ring-2 focus-within:ring-brand-gold md:mx-6">
              <Search className="h-4 w-4 shrink-0 text-brand-green" />
              <input
                type="search"
                placeholder="Ik ben op zoek naar..."
                className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-brand-ink placeholder:text-brand-ink/50 focus:outline-none"
              />
              <button className="hidden rounded-full bg-brand-gold px-4 py-1 text-xs font-bold text-brand-gold-foreground sm:inline-flex">
                Zoek
              </button>
            </label>
          </div>

          <div className="flex items-center gap-2">
            <IconBtn label="Favorieten">
              <Heart className="h-5 w-5" />
            </IconBtn>
            <IconBtn label="Account">
              <User className="h-5 w-5" />
            </IconBtn>
            <IconBtn
              label="Winkelmand"
              badge={itemCount > 0 ? String(itemCount > 99 ? "99+" : itemCount) : undefined}
              onClick={openCart}
            >
              <ShoppingBasket className="h-5 w-5" />
            </IconBtn>
            <button
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className="ml-1 grid h-10 w-10 place-items-center rounded-full bg-brand-green text-brand-gold md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Nav row */}
        <nav className="mt-3 hidden items-center gap-1 overflow-x-auto md:flex">
          {NAV.map((n) => (
            <NavLink key={n.label} item={n} className={navLinkClass} />
          ))}
        </nav>
      </div>

      {open && (
        <div className="border-t border-brand-green/10 bg-brand-cream md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {NAV.map((n) => (
              <NavLink
                key={n.label}
                item={n}
                className={navMobileClass}
                onNavigate={() => setOpen(false)}
              />
            ))}
          </div>
        </div>
      )}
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
      className="relative grid h-10 w-10 place-items-center rounded-full text-brand-green transition-colors hover:bg-brand-green-soft"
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
                  Ma – Vr: 10:00 – 18:00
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
              Blijf op de hoogte van nieuwe pakketten en trends!
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-brand-cream/10 pt-6 text-xs font-semibold text-brand-cream/60 sm:flex-row">
          <p>© {new Date().getFullYear()} De Blije Knip — Krommenie</p>
          <p>Met liefde gemaakt voor alle speelvogels.</p>
        </div>
      </div>
    </footer>
  );
}
