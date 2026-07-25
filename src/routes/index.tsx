import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef } from "react";
import {
  Sparkles,
  Gamepad2,
  Gift,
  MapPin,
  ArrowRight,
  Star,
  ChevronLeft,
  ChevronRight,
  Baby,
  Puzzle,
  Palette,
  Car,
  Crown,
  Dices,
  Blocks,
  Flame,
  PartyPopper,
  Tag,
} from "lucide-react";
import { Footer, Header, TopBar } from "@/components/site-chrome";
import { ProductCard } from "@/components/product-card";
import { useShopifyShowcase } from "@/hooks/use-shopify-products";

export const Route = createFileRoute("/")({
  component: Index,
});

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
              <Link
                to="/assortiment"
                search={{ sort: "nieuw" }}
                className="inline-flex items-center gap-2 rounded-full border-2 border-brand-gold/40 px-6 py-3.5 text-base font-bold text-brand-cream transition-colors hover:border-brand-gold hover:bg-brand-green-deep/40"
              >
                Bekijk nieuw
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div className="relative rotate-2 overflow-hidden rounded-[2rem] border-4 border-brand-gold bg-brand-cream p-3 shadow-2xl transition-transform hover:rotate-0">
              <span className="absolute left-5 top-5 z-10 inline-flex items-center gap-1.5 rounded-full bg-brand-green px-3 py-1 text-xs font-bold text-brand-gold shadow-md">
                <PartyPopper className="h-3.5 w-3.5" /> Nieuw binnen
              </span>
              <img
                src="/images/hero-dumpling.png"
                alt="Schattige dumpling sleutelhangers"
                className="aspect-square w-full rounded-[1.5rem] bg-white object-contain"
              />
              <div className="flex items-end justify-between gap-3 px-3 pb-2 pt-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-ink/60">
                    Dumpling sleutelhanger
                  </p>
                  <p className="font-display text-3xl font-black text-brand-green">€3,99</p>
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
  { icon: Sparkles, title: "Nieuw", tint: "gold", desc: "Vers binnen", sort: "nieuw" as const },
  {
    icon: Crown,
    title: "Voor de fans",
    tint: "green",
    desc: "Merch & collectibles",
    param: "Funko Pop",
  },
  {
    icon: Blocks,
    title: "LEGO®",
    tint: "gold",
    desc: "Bouwen & verzamelen",
    image: "/images/categories/lego.png",
    param: "LEGO®",
  },
  {
    icon: Gamepad2,
    title: "Pokémon",
    tint: "green",
    desc: "Boosters & TCG",
    image: "/images/categories/pokemon.png",
    param: "Pokémon",
  },
  {
    icon: Crown,
    title: "Max Verstappen",
    tint: "green",
    desc: "Funko Pop & fanshop",
    image: "/images/categories/max-verstappen.png",
    param: "Funko Pop",
  },
  {
    icon: Sparkles,
    title: "Labubu",
    tint: "gold",
    desc: "Pop Mart & blind box",
    image: "/images/categories/labubu.png",
    param: "Labubu",
  },
  { icon: Puzzle, title: "Puzzels", tint: "sky", desc: "Voor jong & oud" },
  { icon: Car, title: "Voertuigen", tint: "gold", desc: "Auto's & meer" },
  { icon: Palette, title: "Creatief", tint: "green", desc: "Knutselen & tekenen" },
  { icon: Dices, title: "Spellen", tint: "sky", desc: "Familiefavorieten" },
  { icon: Baby, title: "Baby & Peuter", tint: "gold", desc: "0 – 3 jaar", param: "Poppen" },
];

function Categories({ id }: { id?: string }) {
  const tintMap: Record<string, string> = {
    sky: "bg-brand-green-soft text-brand-green",
    gold: "bg-brand-gold text-brand-gold-foreground",
    green: "bg-brand-green text-brand-gold",
  };
  return (
    <Carousel id={id} eyebrow="Ons assortiment" title="De populaire categorieën speelgoed">
      {CATEGORIES.map(({ icon: Icon, title, tint, desc, image, param, sort }) => (
        <Link
          key={title}
          to="/assortiment"
          search={param ? { categorie: [param] } : sort ? { sort } : {}}
          className="group flex w-40 shrink-0 snap-start flex-col items-center text-center sm:w-48"
        >
          <div
            className={`grid aspect-square w-full place-items-center overflow-hidden rounded-3xl border-2 border-brand-green/10 shadow-sm transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-brand-gold group-hover:shadow-xl ${image ? "bg-white" : tintMap[tint]}`}
          >
            {image ? (
              <img
                src={image}
                alt={title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <Icon className="h-14 w-14" />
            )}
          </div>
          <h3 className="mt-3 font-display text-lg font-black text-brand-green">{title}</h3>
          <p className="text-xs font-semibold text-brand-ink/60">{desc}</p>
        </Link>
      ))}
    </Carousel>
  );
}

/* ---------- Promo tiles ---------- */
const PROMOS = [
  {
    eyebrow: "Vers binnen",
    title: "Nieuw in de winkel",
    desc: "Wekelijks nieuwe items",
    image: "/images/promo/nieuw-binnen.png",
  },
  {
    eyebrow: "Als eerste",
    title: "Trend Alert",
    desc: "De nieuwste rages & squishies",
    Icon: Flame,
  },
  {
    eyebrow: "Seizoen",
    title: "Feestdagen",
    desc: "Cadeaus & decoratie",
    image: "/images/promo/kerst.png",
  },
];

function PromoTiles({ id }: { id?: string }) {
  return (
    <section id={id} className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
        {PROMOS.map(({ eyebrow, title, desc, Icon, image }) => (
          <Link
            key={title}
            to="/assortiment"
            className={`group relative flex min-h-[16rem] flex-col justify-end overflow-hidden rounded-[2rem] border-4 border-brand-gold p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-8 ${
              image ? "text-brand-cream" : "bg-brand-gold-soft text-brand-ink"
            }`}
          >
            {image ? (
              <>
                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-brand-green-deep/90 via-brand-green-deep/40 to-transparent"
                />
              </>
            ) : (
              <div
                aria-hidden
                className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-brand-cream/60 transition-transform duration-500 group-hover:scale-110"
              />
            )}
            <div className="relative">
              <span className="inline-block rounded-full bg-brand-green px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-gold">
                {eyebrow}
              </span>
              <h3
                className={`mt-3 font-display text-2xl font-black leading-tight sm:text-3xl ${
                  image ? "text-brand-cream" : "text-brand-ink"
                }`}
              >
                {title}
              </h3>
              <p
                className={`mt-2 text-sm font-semibold ${
                  image ? "text-brand-cream/85" : "text-brand-ink/70"
                }`}
              >
                {desc}
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-green px-4 py-2 text-sm font-bold text-brand-gold shadow-[0_4px_0_-1px_var(--brand-green-deep)] transition-all group-hover:-translate-y-0.5">
                Shop nu
                <ArrowRight className="h-4 w-4" />
              </div>
            </div>
            {!image && Icon && (
              <Icon
                aria-hidden
                className="absolute bottom-4 right-6 h-20 w-20 text-brand-green/20 transition-transform duration-500 group-hover:rotate-6"
              />
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ---------- Recommended product carousel ---------- */
function ProductCarousel({ id }: { id?: string }) {
  const { products, isLoading, isError } = useShopifyShowcase("home", 8);

  // Hide entirely until there is at least one live showcase:home product.
  if (isLoading) {
    return (
      <section id={id} className="px-4 py-6 sm:px-6 lg:px-8">
        <p className="mx-auto max-w-7xl text-sm font-semibold text-brand-ink/45">
          Producten laden…
        </p>
      </section>
    );
  }

  if (isError || products.length === 0) {
    return null;
  }

  return (
    <Carousel id={id} eyebrow="Aanbevolen voor jou" title="Nieuw & populair in de winkel">
      {products.map((product) => (
        <div key={product.id} className="w-56 shrink-0 snap-start sm:w-64">
          <ProductCard product={product} />
        </div>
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
                Onze Bekende Mysterypakketten!
              </h2>
              <p className="mt-5 max-w-xl text-base font-semibold leading-relaxed text-brand-ink/80 sm:text-lg">
                Scoor jouw ongeopende Vinted- of bol.com-retourpakket. Een geweldige ervaring voor
                jezelf of als uniek cadeau!{" "}
                <span className="text-brand-green">Slechts €2,79 per 100 gram.</span>
              </p>
              <p className="mt-4 flex items-center gap-2 text-sm font-bold text-brand-ink/70">
                <MapPin className="h-4 w-4 shrink-0 text-brand-green" />
                Kom snuffelen tussen de pakketten — Heiligeweg 95B, Krommenie.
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
                Let op: Geen retouren op mysterypakketten.
              </p>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-3xl border-4 border-brand-green bg-brand-cream shadow-xl transition-transform hover:-rotate-1">
                <img
                  src="/images/mystery-pakketten.png"
                  alt="Mysterypakketten campagne bij De Blije Knip — Heiligeweg 95B Krommenie"
                  className="aspect-square w-full object-cover"
                />
                <div className="flex items-center justify-between gap-3 px-5 py-4">
                  <p className="text-sm font-bold text-brand-ink/70">Vanaf</p>
                  <p className="font-display text-3xl font-black text-brand-green">
                    €2,79 <span className="text-sm font-bold text-brand-ink/60">/ 100g</span>
                  </p>
                </div>
              </div>
              <span className="absolute -left-3 -top-3 rotate-[-6deg] rounded-full bg-brand-gold px-4 py-1.5 text-xs font-black uppercase tracking-wider text-brand-gold-foreground shadow-lg">
                Mysterypakketten!
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
