import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  Sparkles,
  ArrowRight,
  Star,
  ChevronLeft,
  ChevronRight,
  Baby,
  Puzzle,
  Blocks,
  PartyPopper,
  Tag,
  Dices,
  Palette,
  BadgeCheck,
  Mail,
} from "lucide-react";
import { Footer, Header, TopBar } from "@/components/site-chrome";
import { ProductCard } from "@/components/product-card";
import { useShopifyShowcase } from "@/hooks/use-shopify-products";
import { AGE_OPTIONS, formatPrice, type Product } from "@/data/catalog";
import { GOOGLE_REVIEWS } from "@/data/google-reviews";
import { AverageStars } from "@/components/product-reviews";
import { useAutoScroll } from "@/hooks/use-auto-scroll";
import { subscribeToNewsletter } from "@/lib/shopify";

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
        <AgeFilters id="leeftijden" />
        <RecommendedForYou />
        <PromoTiles id="acties" />
        <ProductCarousel id="nieuw" />
        <GoogleReviewsCarousel />
        <NewsletterSignup />
      </main>
      <Footer />
    </div>
  );
}

/* ---------- Hero banner (webshop style) ---------- */
const HERO_SLIDE_MS = 5000;

function HeroBanner() {
  const { products } = useShopifyShowcase("home", 6);
  const slides = products;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;
  const current = count > 0 ? slides[Math.min(index, count - 1)]! : null;
  const isLive = products.length > 0;

  useEffect(() => {
    setIndex(0);
  }, [products.length]);

  useEffect(() => {
    if (count <= 1 || paused) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, HERO_SLIDE_MS);
    return () => window.clearInterval(id);
  }, [count, paused]);

  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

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
              Speelgoed en trends — vers uit Krommenie.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <Link
                to="/assortiment"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-gold px-7 py-4 text-base font-bold text-brand-gold-foreground shadow-[0_8px_0_-2px_var(--brand-green-deep)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_0_-2px_var(--brand-green-deep)] active:translate-y-0 active:shadow-[0_2px_0_-1px_var(--brand-green-deep)]"
              >
                Bekijk assortiment
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/assortiment"
                search={{ sort: "nieuw" }}
                className="inline-flex items-center gap-2 rounded-full border-2 border-brand-gold/40 px-6 py-3.5 text-base font-bold text-brand-cream transition-colors hover:border-brand-gold hover:bg-brand-green-deep/40"
              >
                Bekijk nieuw
              </Link>
            </div>
          </div>

          <div
            className="relative mx-auto w-full max-w-sm md:max-w-none"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative rotate-2 overflow-hidden rounded-[2rem] border-4 border-brand-gold bg-brand-cream p-3 shadow-2xl transition-transform hover:rotate-0">
              {current ? (
                <>
                  <span className="absolute left-5 top-5 z-10 inline-flex items-center gap-1.5 rounded-full bg-brand-green px-3 py-1 text-xs font-bold text-brand-gold shadow-md">
                    <PartyPopper className="h-3.5 w-3.5" /> Nieuw binnen
                  </span>

                  {count > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Vorige"
                        onClick={prev}
                        className="absolute left-3 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border-2 border-brand-green/20 bg-brand-cream/95 text-brand-green shadow-md transition-colors hover:border-brand-gold"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Volgende"
                        onClick={next}
                        className="absolute right-3 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border-2 border-brand-green/20 bg-brand-cream/95 text-brand-green shadow-md transition-colors hover:border-brand-gold"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}

                  <HeroProductSlide product={current} isLive={isLive} slideKey={current.id} />

                  {count > 1 && (
                    <div className="mt-2 flex justify-center gap-1.5 pb-1">
                      {slides.map((p, i) => (
                        <button
                          key={p.id}
                          type="button"
                          aria-label={`Slide ${i + 1}`}
                          aria-current={i === index}
                          onClick={() => setIndex(i)}
                          className={`h-2 rounded-full transition-all ${
                            i === index
                              ? "w-5 bg-brand-green"
                              : "w-2 bg-brand-green/25 hover:bg-brand-green/50"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="grid aspect-square w-full place-items-center rounded-[1.5rem] bg-white">
                  <p className="text-sm font-bold text-brand-ink/45">Laden…</p>
                </div>
              )}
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

function HeroProductSlide({
  product,
  isLive,
  slideKey,
}: {
  product: Product;
  isLive: boolean;
  slideKey: string;
}) {
  const badge = product.tag || "Nieuw!";
  const body = (
    <>
      <img
        key={slideKey}
        src={product.image}
        alt={product.name}
        className="aspect-square w-full rounded-[1.5rem] bg-white object-contain transition-opacity duration-500"
      />
      <div className="flex items-end justify-between gap-3 px-3 pb-2 pt-4">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold uppercase tracking-wider text-brand-ink/60">
            {product.name}
          </p>
          <p className="font-display text-3xl font-black text-brand-green">
            {formatPrice(product.price)}
          </p>
        </div>
        <div className="shrink-0 rounded-full bg-brand-gold px-3 py-1.5 text-xs font-bold text-brand-gold-foreground">
          {badge}
        </div>
      </div>
    </>
  );

  if (!isLive) return <div className="animate-in fade-in duration-500">{body}</div>;

  return (
    <Link
      to="/product/$id"
      params={{ id: product.id }}
      className="block transition-opacity duration-500"
    >
      {body}
    </Link>
  );
}

/* ---------- Reusable Carousel ---------- */
function Carousel({
  title,
  eyebrow,
  children,
  id,
  autoScroll = false,
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  id?: string;
  autoScroll?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { pause, resume, resumeSoon } = useAutoScroll(ref, autoScroll);
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };
  return (
    <section
      id={id}
      className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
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
          onPointerDown={pause}
          onPointerUp={resumeSoon}
          className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5"
        >
          {children}
        </div>
      </div>
    </section>
  );
}

/* ---------- Category carousel ---------- */
type CategoryTile = {
  icon: typeof Tag;
  title: string;
  tint: string;
  desc: string;
  image?: string;
  param?: string;
  sort?: "nieuw";
};

const CATEGORIES: CategoryTile[] = [
  { icon: Tag, title: "Actie!", tint: "sky", desc: "Elke week nieuwe deals" },
  { icon: Sparkles, title: "Nieuw", tint: "gold", desc: "Vers binnen", sort: "nieuw" as const },
  {
    icon: Dices,
    title: "Bordspellen",
    tint: "gold",
    desc: "Spelplezier voor thuis",
    param: "Bordspellen",
  },
  {
    icon: PartyPopper,
    title: "Poppen",
    tint: "sky",
    desc: "Poppen & speelgoedvrienden",
    param: "Poppen",
  },
  {
    icon: Palette,
    title: "Knutsel",
    tint: "green",
    desc: "Creatief aan de slag",
    param: "Knutsel",
  },
  {
    icon: Blocks,
    title: "Houten speelgoed",
    tint: "gold",
    desc: "Duurzaam & klassiek",
    param: "Houten speelgoed",
  },
  { icon: Puzzle, title: "Puzzels", tint: "sky", desc: "Voor jong & oud" },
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
    desc: "Nieuwe trading items & hot drops",
    image: "/images/promo/trend-alert.png",
  },
  {
    eyebrow: "Seizoen",
    title: "Feestdagen",
    desc: "Cadeaus & decoratie",
    image: "/images/promo/feestdagen.png",
  },
];

function PromoTiles({ id }: { id?: string }) {
  return (
    <section id={id} className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
        {PROMOS.map(({ eyebrow, title, desc, image }) => (
          <Link
            key={title}
            to="/assortiment"
            className="group relative flex min-h-[16rem] flex-col justify-end overflow-hidden rounded-[2rem] border-4 border-brand-gold p-6 text-brand-cream transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-8"
          >
            <img
              src={image}
              alt={title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-brand-green-deep/85 via-brand-green-deep/35 to-transparent"
            />
            <div className="relative">
              <span className="inline-block rounded-full bg-brand-green/70 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-gold backdrop-blur-sm">
                {eyebrow}
              </span>
              <div className="mt-3 rounded-2xl bg-brand-green/55 px-3 py-2 backdrop-blur-sm">
                <h3 className="font-display text-2xl font-black leading-tight text-brand-gold sm:text-3xl">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-brand-gold/90">{desc}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ---------- Recommended for you ---------- */
function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i]!;
    copy[i] = copy[j]!;
    copy[j] = tmp;
  }
  return copy;
}

function RecommendedForYou() {
  const { products, isLoading, isError } = useShopifyShowcase("assortiment");
  const productKey = products.map((p) => p.id).join("|");
  const picks = useMemo(
    () => shuffleArray(products).slice(0, 8),
    // Shuffle once per product set (ids), not every render
    // eslint-disable-next-line react-hooks/exhaustive-deps -- products array is new each render
    [productKey],
  );

  if (isLoading) {
    return (
      <section className="px-4 py-6 sm:px-6 lg:px-8">
        <p className="mx-auto max-w-7xl text-sm font-semibold text-brand-ink/45">
          Producten laden…
        </p>
      </section>
    );
  }

  if (isError || picks.length === 0) {
    return null;
  }

  return (
    <Carousel eyebrow="Voor jou" title="Aanbevolen voor jou">
      {picks.map((product) => (
        <div key={product.id} className="w-56 shrink-0 snap-start sm:w-64">
          <ProductCard product={product} />
        </div>
      ))}
    </Carousel>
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
          {AGE_OPTIONS.map((age) => (
            <Link
              key={age}
              to="/assortiment"
              search={{ leeftijd: [age] }}
              className="group flex shrink-0 snap-start items-center gap-2 rounded-2xl border-2 border-brand-green/15 bg-brand-gold-soft/60 px-6 py-4 text-sm font-black text-brand-green transition-all hover:-translate-y-0.5 hover:border-brand-gold hover:bg-brand-gold"
            >
              <Star className="h-4 w-4 text-brand-gold-foreground/70 group-hover:text-brand-gold-foreground" />
              {age}
              <Star className="h-4 w-4 text-brand-gold-foreground/70 group-hover:text-brand-gold-foreground" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Nieuwsbrief ---------- */
function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError(null);
    setBusy(true);
    const result = await subscribeToNewsletter(email);
    setBusy(false);
    if (result.ok) {
      setSuccess(true);
      setEmail("");
    } else {
      setError(result.error ?? "Aanmelden is even niet mogelijk.");
    }
  };

  return (
    <section id="nieuwsbrief" className="px-4 pb-24 sm:px-6 lg:px-8">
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
                <Mail className="h-3.5 w-3.5" /> Nieuwsbrief
              </span>
              <h2 className="mt-5 font-display text-3xl font-black leading-tight text-brand-green sm:text-4xl lg:text-5xl">
                Korting en nieuws in je inbox
              </h2>
              <p className="mt-5 max-w-xl text-base font-semibold leading-relaxed text-brand-ink/80 sm:text-lg">
                Schrijf je in met je e-mail en blijf als eerste op de hoogte van acties, nieuw
                speelgoed en extra’s.
              </p>

              {success ? (
                <p className="mt-8 text-base font-bold text-brand-green">
                  Gelukt! Je bent aangemeld.
                </p>
              ) : (
                <form onSubmit={(e) => void onSubmit(e)} className="mt-8 space-y-3">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
                    <label className="sr-only" htmlFor="newsletter-email">
                      E-mailadres
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="jouw@email.nl"
                      value={email}
                      disabled={busy}
                      onChange={(ev) => setEmail(ev.target.value)}
                      className="h-14 min-w-0 flex-1 rounded-full border-2 border-brand-green/20 bg-white px-5 text-sm font-semibold text-brand-ink placeholder:text-brand-ink/40 focus:border-brand-green focus:outline-none disabled:opacity-60"
                    />
                    <button
                      type="submit"
                      disabled={busy}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-green px-7 py-4 text-base font-bold text-brand-gold shadow-[0_8px_0_-2px_var(--brand-green-deep)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_0_-2px_var(--brand-green-deep)] active:translate-y-0 active:shadow-[0_2px_0_-1px_var(--brand-green-deep)] disabled:opacity-60"
                    >
                      {busy ? "Bezig…" : "Aanmelden"}
                      {!busy ? (
                        <ArrowRight className="h-4 w-4" />
                      ) : null}
                    </button>
                  </div>
                  {error ? (
                    <p className="text-sm font-semibold text-red-700">{error}</p>
                  ) : null}
                  <p className="text-xs font-semibold text-brand-ink/55">
                    Door je aan te melden ontvang je e-mails van De Blije Knip. Zie ons{" "}
                    <Link
                      to="/privacy"
                      className="text-brand-green underline-offset-2 hover:underline"
                    >
                      privacybeleid
                    </Link>
                    .
                  </p>
                </form>
              )}
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-3xl border-4 border-brand-green bg-brand-cream shadow-xl">
                <img
                  src="/images/winkel-heiligeweg.webp"
                  alt="De Blije Knip aan de Heiligeweg 95B in Krommenie"
                  className="aspect-square w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GoogleReviewsCarousel() {
  return (
    <Carousel id="google-reviews" eyebrow="Google-reviews" title="Wat klanten zeggen" autoScroll>
      {GOOGLE_REVIEWS.map((r) => (
        <article
          key={r.name}
          className="flex w-72 shrink-0 snap-start flex-col rounded-3xl border-2 border-brand-green/10 bg-white p-5 shadow-sm transition-transform duration-300 hover:-translate-y-1 sm:w-80"
        >
          <AverageStars average={r.rating} size="md" />
          <p className="mt-4 flex-1 text-sm font-semibold leading-relaxed text-brand-ink/80">
            {r.text}
          </p>
          <p className="mt-4 text-sm font-bold text-brand-green">{r.name}</p>
          <p className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-brand-ink/45">
            <BadgeCheck className="h-3.5 w-3.5 text-brand-green" aria-label="Google-review" />
            Google · {r.when}
          </p>
        </article>
      ))}
    </Carousel>
  );
}
