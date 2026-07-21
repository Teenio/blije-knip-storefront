import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import {
  Sparkles,
  Gamepad2,
  Gift,
  Shuffle,
  Menu,
  X,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Music2,
  ArrowRight,
  Star,
  Search,
  Heart,
  ShoppingBasket,
  User,
  Truck,
  Store,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Baby,
  Puzzle,
  Rocket,
  Palette,
  Car,
  Crown,
  Dices,
  Blocks,
  Cake,
  Flame,
  PartyPopper,
  Tag,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

const NAV = [
  { label: "Categorieën", href: "#assortiment" },
  { label: "Nieuw", href: "#nieuw" },
  { label: "Acties", href: "#acties" },
  { label: "Leeftijden", href: "#leeftijden" },
  { label: "Verrassingspakketten", href: "#verrassingspakketten" },
  { label: "Winkel", href: "#contact" },
];

function Index() {
  return (
    <div id="home" className="min-h-screen bg-brand-cream text-brand-ink">
      <TopBar />
      <Header />
      <main>
        <HeroBanner />
        <Categories id="assortiment" />
        <PromoTiles id="acties" />
        <ProductCarousel id="nieuw" />
        <AgeFilters id="leeftijden" />
        <Surprise />
      </main>
      <Footer />
    </div>
  );
}

/* ---------- Top utility bar ---------- */
function TopBar() {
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

/* ---------- Header with search ---------- */
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-brand-green/10 bg-brand-cream/90 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 md:grid-cols-[auto_minmax(0,1fr)_auto]">
          <a href="#home" className="flex min-w-0 items-center gap-2">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-green text-brand-gold">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="truncate font-display text-2xl font-black tracking-tight text-brand-green">
              De Blije Knip
            </span>
          </a>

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
            <IconBtn label="Favorieten"><Heart className="h-5 w-5" /></IconBtn>
            <IconBtn label="Account"><User className="h-5 w-5" /></IconBtn>
            <IconBtn label="Winkelmand" badge="0"><ShoppingBasket className="h-5 w-5" /></IconBtn>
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

/* ---------- Hero banner (webshop style) ---------- */
function HeroBanner() {
  return (
    <section className="px-4 pt-6 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border-4 border-brand-gold bg-brand-green p-6 sm:p-10 lg:p-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-brand-gold/25 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-brand-gold/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute right-8 top-8 hidden animate-pulse text-brand-gold md:block"
        >
          <Sparkles className="h-8 w-8" />
        </div>

        <div className="relative grid items-center gap-8 md:grid-cols-[1.15fr_1fr]">
          <div className="animate-fade-in text-center md:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-green-deep/50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-gold">
              <PartyPopper className="h-3.5 w-3.5" /> Nieuw deze week
            </span>
            <h1 className="mt-5 font-display text-4xl font-black leading-[1.05] text-brand-gold sm:text-5xl lg:text-6xl">
              Ontdek de leukste verrassingen bij De Blije Knip!
            </h1>
            <p className="mt-5 text-lg font-semibold text-brand-cream/90 sm:text-xl">
              Speelgoed, trends & Vinted verrassingspakketten — vers uit Krommenie.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <a
                href="#verrassingspakketten"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-gold px-7 py-4 text-base font-bold text-brand-gold-foreground shadow-[0_8px_0_-2px_var(--brand-green-deep)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_0_-2px_var(--brand-green-deep)] active:translate-y-0 active:shadow-[0_2px_0_-1px_var(--brand-green-deep)]"
              >
                Bekijk verrassingspakketten
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#nieuw"
                className="inline-flex items-center gap-2 rounded-full border-2 border-brand-gold/40 px-6 py-3.5 text-base font-bold text-brand-cream transition-colors hover:border-brand-gold hover:bg-brand-green-deep/40"
              >
                Bekijk nieuw
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div className="relative rotate-2 rounded-[2rem] border-4 border-brand-gold bg-brand-cream p-6 shadow-2xl transition-transform hover:rotate-0">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-brand-green px-3 py-1 text-xs font-bold text-brand-gold">
                  Verrassing
                </span>
                <Gift className="h-6 w-6 text-brand-green" />
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[Gamepad2, Sparkles, Star, Gift, Shuffle, Music2].map((Icon, i) => (
                  <div
                    key={i}
                    className="grid aspect-square place-items-center rounded-2xl bg-brand-green-soft text-brand-green transition-transform hover:-translate-y-1"
                  >
                    <Icon className="h-7 w-7" />
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-end justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-ink/60">Vanaf</p>
                  <p className="font-display text-3xl font-black text-brand-green">€2,79</p>
                  <p className="text-xs font-semibold text-brand-ink/60">per 100 gram</p>
                </div>
                <div className="rounded-full bg-brand-gold px-3 py-1.5 text-xs font-bold text-brand-gold-foreground">
                  Nieuw!
                </div>
              </div>
            </div>
            <div
              aria-hidden
              className="absolute -bottom-4 -left-4 -z-10 h-full w-full -rotate-3 rounded-[2rem] bg-brand-green-deep/40"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Reusable Carousel ---------- */
function Carousel({
  title,
  eyebrow,
  children,
  id,
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };
  return (
    <section id={id} className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div className="min-w-0">
            {eyebrow && (
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-green-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-green">
                {eyebrow}
              </span>
            )}
            <h2 className="mt-2 font-display text-3xl font-black text-brand-green sm:text-4xl">
              {title}
            </h2>
          </div>
          <div className="hidden shrink-0 gap-2 sm:flex">
            <button
              aria-label="Vorige"
              onClick={() => scroll(-1)}
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-brand-green bg-brand-cream text-brand-green transition-colors hover:bg-brand-green hover:text-brand-gold"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              aria-label="Volgende"
              onClick={() => scroll(1)}
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-brand-green bg-brand-cream text-brand-green transition-colors hover:bg-brand-green hover:text-brand-gold"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div
          ref={ref}
          className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5"
        >
          {children}
        </div>
      </div>
    </section>
  );
}

/* ---------- Category carousel ---------- */
const CATEGORIES = [
  { icon: Tag, title: "Actie!", tint: "sky", desc: "Elke week nieuwe deals" },
  { icon: Sparkles, title: "Nieuw", tint: "gold", desc: "Vers binnen" },
  { icon: Crown, title: "Voor de fans", tint: "green", desc: "Merch & collectibles" },
  { icon: Blocks, title: "LEGO®", tint: "gold", desc: "Bouwen & verzamelen" },
  { icon: Gamepad2, title: "Pokémon", tint: "green", desc: "Boosters & TCG" },
  { icon: Puzzle, title: "Puzzels", tint: "sky", desc: "Voor jong & oud" },
  { icon: Car, title: "Voertuigen", tint: "gold", desc: "Auto's & meer" },
  { icon: Palette, title: "Creatief", tint: "green", desc: "Knutselen & tekenen" },
  { icon: Dices, title: "Spellen", tint: "sky", desc: "Familiefavorieten" },
  { icon: Baby, title: "Baby & Peuter", tint: "gold", desc: "0 – 3 jaar" },
];

function Categories({ id }: { id?: string }) {
  const tintMap: Record<string, string> = {
    sky: "bg-brand-green-soft text-brand-green",
    gold: "bg-brand-gold text-brand-gold-foreground",
    green: "bg-brand-green text-brand-gold",
  };
  return (
    <Carousel id={id} eyebrow="Ons assortiment" title="De populaire categorieën speelgoed">
      {CATEGORIES.map(({ icon: Icon, title, tint, desc }) => (
        <a
          key={title}
          href="#"
          className="group flex w-40 shrink-0 snap-start flex-col items-center text-center sm:w-48"
        >
          <div
            className={`grid aspect-square w-full place-items-center rounded-3xl border-2 border-brand-green/10 shadow-sm transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-brand-gold group-hover:shadow-xl ${tintMap[tint]}`}
          >
            <Icon className="h-14 w-14" />
          </div>
          <h3 className="mt-3 font-display text-lg font-black text-brand-green">{title}</h3>
          <p className="text-xs font-semibold text-brand-ink/60">{desc}</p>
        </a>
      ))}
    </Carousel>
  );
}

/* ---------- Promo tiles ---------- */
const PROMOS = [
  {
    eyebrow: "Pre-order",
    title: "Nieuwe releases",
    desc: "Nintendo Switch 2 & meer",
    Icon: Rocket,
  },
  {
    eyebrow: "Als eerste",
    title: "Trend Alert",
    desc: "De nieuwste rages & squishies",
    Icon: Flame,
  },
  {
    eyebrow: "Vakantie tips",
    title: "Speelplezier",
    desc: "Voor thuis en onderweg",
    Icon: Cake,
  },
];

function PromoTiles({ id }: { id?: string }) {
  return (
    <section id={id} className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
        {PROMOS.map(({ eyebrow, title, desc, Icon }) => (
          <a
            key={title}
            href="#"
            className="group relative overflow-hidden rounded-[2rem] border-4 border-brand-gold bg-brand-gold-soft p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-8"
          >
            <div
              aria-hidden
              className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-brand-cream/60 transition-transform duration-500 group-hover:scale-110"
            />
            <div className="relative">
              <span className="inline-block rounded-full bg-brand-green px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-gold">
                {eyebrow}
              </span>
              <h3 className="mt-3 font-display text-2xl font-black leading-tight text-brand-ink sm:text-3xl">
                {title}
              </h3>
              <p className="mt-2 text-sm font-semibold text-brand-ink/70">{desc}</p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-green px-4 py-2 text-sm font-bold text-brand-gold shadow-[0_4px_0_-1px_var(--brand-green-deep)] transition-all group-hover:-translate-y-0.5">
                Shop nu
                <ArrowRight className="h-4 w-4" />
              </div>
            </div>
            <Icon
              aria-hidden
              className="absolute bottom-4 right-6 h-20 w-20 text-brand-green/20 transition-transform duration-500 group-hover:rotate-6"
            />
          </a>
        ))}
      </div>
    </section>
  );
}

/* ---------- Recommended product carousel ---------- */
const PRODUCTS = [
  { name: "Pokémon TCG Booster Bundle", price: "19,99", tag: "Populair", Icon: Gamepad2 },
  { name: "LEGO® Creator Set 31145", price: "34,99", tag: "Nieuw", Icon: Blocks },
  { name: "Squishy Mega Pack", price: "12,99", tag: "Trend", Icon: Sparkles },
  { name: "Vinted Verrassingspakket", price: "2,79", tag: "Per 100g", Icon: Gift },
  { name: "Puzzel 500 stukjes", price: "14,99", tag: "Familie", Icon: Puzzle },
  { name: "Bordspel Familie Editie", price: "24,99", oldPrice: "29,99", tag: "Sale", Icon: Dices },
  { name: "Knutselset XL", price: "17,50", tag: "Creatief", Icon: Palette },
  { name: "Racebaan Speelset", price: "29,99", tag: "Actie", Icon: Car },
];

function ProductCarousel({ id }: { id?: string }) {
  return (
    <Carousel id={id} eyebrow="Aanbevolen voor jou" title="Nieuw & populair in de winkel">
      {PRODUCTS.map(({ name, price, oldPrice, tag, Icon }) => (
        <article
          key={name}
          className="group flex w-56 shrink-0 snap-start flex-col overflow-hidden rounded-3xl border-2 border-brand-green/10 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-gold hover:shadow-xl sm:w-64"
        >
          <div className="relative grid aspect-square place-items-center bg-brand-green-soft">
            <Icon className="h-20 w-20 text-brand-green transition-transform duration-300 group-hover:scale-110" />
            <span className="absolute left-3 top-3 rounded-full bg-brand-gold px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-brand-gold-foreground">
              {tag}
            </span>
            <button
              aria-label="Toevoegen aan favorieten"
              className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-brand-cream text-brand-green shadow-md transition-colors hover:bg-brand-gold hover:text-brand-gold-foreground"
            >
              <Heart className="h-4 w-4" />
            </button>
          </div>
          <div className="flex flex-1 flex-col p-4">
            <h3 className="line-clamp-2 min-h-[2.75rem] text-sm font-bold text-brand-ink">
              {name}
            </h3>
            <div className="mt-3 flex items-end justify-between">
              <div className="flex items-baseline gap-2">
                {oldPrice && (
                  <span className="text-xs font-bold text-brand-ink/40 line-through">
                    €{oldPrice}
                  </span>
                )}
                <span className="font-display text-2xl font-black text-brand-green">
                  €{price}
                </span>
              </div>
              <button
                aria-label="In winkelmand"
                className="grid h-10 w-10 place-items-center rounded-full bg-brand-green text-brand-gold transition-all hover:-translate-y-0.5 hover:bg-brand-green-deep"
              >
                <ShoppingBasket className="h-4 w-4" />
              </button>
            </div>
          </div>
        </article>
      ))}
    </Carousel>
  );
}

/* ---------- Age filters carousel ---------- */
const AGES = [
  "0 – 12 maanden",
  "12 – 18 maanden",
  "1,5 – 3 jaar",
  "3 – 4 jaar",
  "4 – 6 jaar",
  "6 – 8 jaar",
  "8 – 10 jaar",
  "10 – 12 jaar",
  "12+ jaar",
  "Volwassenen",
];

function AgeFilters({ id }: { id?: string }) {
  return (
    <section id={id} className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-green-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-green">
              Shop op leeftijd
            </span>
            <h2 className="mt-2 font-display text-3xl font-black text-brand-green sm:text-4xl">
              Leeftijden
            </h2>
          </div>
        </div>
        <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {AGES.map((age) => (
            <a
              key={age}
              href="#"
              className="group flex shrink-0 snap-start items-center gap-2 rounded-2xl border-2 border-brand-green/15 bg-brand-gold-soft/60 px-6 py-4 text-sm font-black text-brand-green transition-all hover:-translate-y-0.5 hover:border-brand-gold hover:bg-brand-gold"
            >
              <Star className="h-4 w-4 text-brand-gold-foreground/70 group-hover:text-brand-gold-foreground" />
              {age}
              <Star className="h-4 w-4 text-brand-gold-foreground/70 group-hover:text-brand-gold-foreground" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Surprise (kept) ---------- */
function Surprise() {
  return (
    <section id="verrassingspakketten" className="px-4 pb-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2.5rem] border-4 border-brand-gold bg-brand-green-soft p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-gold/30 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-brand-green/20 blur-3xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-gold-foreground">
                <Gift className="h-3.5 w-3.5" /> Bestseller
              </span>
              <h2 className="mt-5 font-display text-3xl font-black leading-tight text-brand-green sm:text-4xl lg:text-5xl">
                Onze Bekende Verrassingspakketten!
              </h2>
              <p className="mt-5 max-w-xl text-base font-semibold leading-relaxed text-brand-ink/80 sm:text-lg">
                Scoor jouw ongeopende Vinted pakket. Een geweldige ervaring voor jezelf of als
                uniek cadeau!{" "}
                <span className="text-brand-green">Slechts €2,79 per 100 gram.</span>
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand-green px-7 py-4 text-base font-bold text-brand-gold shadow-[0_8px_0_-2px_var(--brand-green-deep)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_0_-2px_var(--brand-green-deep)] active:translate-y-0 active:shadow-[0_2px_0_-1px_var(--brand-green-deep)]"
                >
                  Kom langs in de winkel
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              <p className="mt-6 text-xs font-semibold italic text-brand-ink/60">
                Let op: Geen retouren op verrassingspakketten.
              </p>
            </div>

            <div className="relative">
              <div className="rounded-3xl border-4 border-brand-green bg-brand-cream p-8 text-center shadow-xl transition-transform hover:-rotate-1">
                <Gift className="mx-auto h-16 w-16 text-brand-green" />
                <p className="mt-4 font-display text-6xl font-black text-brand-green">€2,79</p>
                <p className="mt-1 text-sm font-bold uppercase tracking-wider text-brand-ink/60">
                  per 100 gram
                </p>
                <div className="mt-6 h-px w-full bg-brand-green/10" />
                <p className="mt-4 text-sm font-semibold text-brand-ink/70">
                  Vinted verrassingspakketten — altijd ongeopend, altijd spannend.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer id="contact" className="bg-brand-green-deep text-brand-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-gold text-brand-gold-foreground">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="font-display text-2xl font-black text-brand-gold">
                De Blije Knip
              </span>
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
