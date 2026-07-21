import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Sparkles,
  Menu,
  X,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Music2,
  Star,
  Search,
  Heart,
  ShoppingBasket,
  User,
  Truck,
  Store,
  BadgeCheck,
} from "lucide-react";

export const NAV = [
  { label: "Categorieën", href: "/#assortiment" },
  { label: "Nieuw", href: "/#nieuw" },
  { label: "Acties", href: "/#acties" },
  { label: "Leeftijden", href: "/#leeftijden" },
  { label: "Verrassingspakketten", href: "/#verrassingspakketten" },
  { label: "Winkel", href: "/#contact" },
];

export function TopBar() {
  const items = [
    { Icon: Truck, text: "Op werkdagen besteld, dezelfde dag klaar in Krommenie" },
    { Icon: Store, text: "Gratis ophalen in de winkel" },
    { Icon: BadgeCheck, text: "Wekelijks nieuw & unieke items" },
  ];
  return (
    <div className="hidden bg-brand-green-deep text-brand-cream md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-2 text-xs font-semibold lg:px-8">
        <ul className="flex items-center gap-6">
          {items.map(({ Icon, text }) => (
            <li key={text} className="flex items-center gap-2">
              <Icon className="h-3.5 w-3.5 text-brand-gold" />
              <span className="text-brand-cream/85">{text}</span>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1 text-brand-gold">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star key={i} className="h-3 w-3 fill-brand-gold" />
          ))}
          <span className="ml-1 font-bold text-brand-cream/85">4,9 · Google</span>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-brand-green/10 bg-brand-cream/90 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 md:grid-cols-[auto_minmax(0,1fr)_auto]">
          <Link to="/" className="flex min-w-0 items-center gap-2">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-green text-brand-gold">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="truncate font-display text-2xl font-black tracking-tight text-brand-green">
              De Blije Knip
            </span>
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
            <IconBtn label="Winkelmand" badge="0">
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
            <a
              key={n.href}
              href={n.href}
              className="rounded-full px-4 py-1.5 text-sm font-bold text-brand-ink/80 transition-colors hover:bg-brand-green-soft hover:text-brand-green"
            >
              {n.label}
            </a>
          ))}
        </nav>
      </div>

      {open && (
        <div className="border-t border-brand-green/10 bg-brand-cream md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-bold text-brand-ink/80 hover:bg-brand-green-soft hover:text-brand-green"
              >
                {n.label}
              </a>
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
}: {
  children: React.ReactNode;
  label: string;
  badge?: string;
}) {
  return (
    <button
      aria-label={label}
      className="relative grid h-10 w-10 place-items-center rounded-full text-brand-green transition-colors hover:bg-brand-green-soft"
    >
      {children}
      {badge && (
        <span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-brand-gold text-[10px] font-black text-brand-gold-foreground">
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
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-gold text-brand-gold-foreground">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="font-display text-2xl font-black text-brand-gold">De Blije Knip</span>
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
