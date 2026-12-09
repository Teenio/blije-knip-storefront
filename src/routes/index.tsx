import { createFileRoute, Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useMemo, useRef } from "react";
import {
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Tag,
  Dices,
  Palette,
  Blocks,
  PartyPopper,
  BadgeCheck,
  type LucideIcon,
} from "lucide-react";
import { Footer, Header, STORE_MAPS_URL, TopBar } from "@/components/site-chrome";
import { ProductCard } from "@/components/product-card";
import { useShopifyShowcase } from "@/hooks/use-shopify-products";
import {
  CATEGORY_OPTIONS,
  productBadges,
  type Product,
} from "@/data/catalog";
import { GOOGLE_REVIEWS } from "@/data/google-reviews";
import { AverageStars } from "@/components/product-reviews";
import { useAutoScroll } from "@/hooks/use-auto-scroll";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const hash = useRouterState({ select: (s) => s.location.hash });

  useEffect(() => {
    const id = hash.replace(/^#/, "");
    if (!id) return;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <div id="home" className="min-h-screen bg-brand-cream text-brand-ink">
      <TopBar />
      <Header />
      <main>
        <HeroBanner />
        <Categories id="assortiment" />
        <PromoTiles id="acties" />
        <RecommendedForYou />
        <ProductCarousel id="nieuw" />
        <GoogleReviewsCarousel />
        <AboutUs />
      </main>
      <Footer />
    </div>
  );
}

/* ---------- Hero banner ---------- */
function HeroBanner() {
  return (
    <section className="relative overflow-hidden border-b border-brand-green/10 bg-brand-cream">
      <SectionAccents items={ACCENTS_HERO_SHELL} />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="relative min-h-[28rem] overflow-hidden rounded-[2.25rem] bg-brand-cream shadow-[0_18px_50px_-28px_rgba(42,74,52,0.35)] ring-1 ring-brand-gold/25 sm:min-h-[32rem] lg:min-h-[min(72vh,38rem)]">
          <img
            src="/images/hero-banner.jpg"
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover object-[78%_center] motion-safe:animate-[heroSceneFloat_7s_ease-in-out_infinite] sm:object-[72%_center] lg:object-[68%_center]"
          />
          <span className="sr-only">Speelgoed van De Blije Knip</span>

          {/* Subtle left fade only — art already leaves cream space */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-cream/55 via-transparent to-transparent sm:bg-gradient-to-r sm:from-brand-cream/50 sm:via-brand-cream/10 sm:to-transparent sm:via-35%"
          />

          {/* Dense bridging hearts + sparkles */}
          <Heart
            aria-hidden
            className="pointer-events-none absolute left-[10%] top-[12%] z-20 h-5 w-5 fill-current text-brand-gold/75 motion-safe:animate-[heroHeartFloat_2.8s_ease-in-out_infinite] sm:left-[24%] sm:top-[16%] sm:h-6 sm:w-6"
          />
          <Heart
            aria-hidden
            className="pointer-events-none absolute left-[18%] top-[28%] z-20 h-3.5 w-3.5 text-brand-green/45 motion-safe:animate-[heroHeartFloat_3.1s_ease-in-out_infinite] motion-safe:[animation-delay:350ms] sm:left-[30%] sm:top-[26%]"
          />
          <Heart
            aria-hidden
            className="pointer-events-none absolute left-[38%] top-[18%] z-20 h-4 w-4 fill-current text-brand-green/40 motion-safe:animate-[heroHeartFloat_3.4s_ease-in-out_infinite] motion-safe:[animation-delay:500ms] sm:left-[40%] sm:top-[22%] sm:h-5 sm:w-5"
          />
          <Heart
            aria-hidden
            className="pointer-events-none absolute left-[14%] top-[52%] z-20 h-4 w-4 text-brand-gold/55 motion-safe:animate-[heroHeartFloat_2.9s_ease-in-out_infinite] motion-safe:[animation-delay:700ms] sm:left-[28%] sm:top-[58%] sm:h-5 sm:w-5"
          />
          <Heart
            aria-hidden
            className="pointer-events-none absolute left-[32%] top-[62%] z-20 h-3 w-3 fill-current text-brand-green/35 motion-safe:animate-[heroHeartFloat_3.3s_ease-in-out_infinite] motion-safe:[animation-delay:200ms] sm:left-[36%] sm:top-[68%]"
          />
          <Heart
            aria-hidden
            className="pointer-events-none absolute right-[30%] top-[12%] z-20 hidden h-5 w-5 fill-current text-brand-gold/50 motion-safe:animate-[heroHeartFloat_2.6s_ease-in-out_infinite] motion-safe:[animation-delay:180ms] md:block"
          />
          <Heart
            aria-hidden
            className="pointer-events-none absolute right-[18%] top-[28%] z-20 hidden h-3.5 w-3.5 text-brand-green/40 motion-safe:animate-[heroHeartFloat_3s_ease-in-out_infinite] motion-safe:[animation-delay:600ms] md:block"
          />
          <Heart
            aria-hidden
            className="pointer-events-none absolute bottom-[16%] right-[24%] z-20 hidden h-4 w-4 fill-current text-brand-gold/40 motion-safe:animate-[heroHeartFloat_3.5s_ease-in-out_infinite] motion-safe:[animation-delay:400ms] lg:block"
          />
          <Sparkles
            aria-hidden
            className="pointer-events-none absolute left-[42%] top-[36%] z-20 h-4 w-4 text-brand-gold/55 motion-safe:animate-pulse sm:left-[44%] sm:top-[18%] sm:h-5 sm:w-5"
          />
          <Sparkles
            aria-hidden
            className="pointer-events-none absolute bottom-[20%] left-[16%] z-20 h-3.5 w-3.5 text-brand-gold/45 motion-safe:animate-pulse motion-safe:[animation-delay:450ms] sm:bottom-[24%] sm:left-[26%]"
          />
          <Sparkles
            aria-hidden
            className="pointer-events-none absolute right-[22%] top-[42%] z-20 hidden h-4 w-4 text-brand-gold/40 motion-safe:animate-pulse motion-safe:[animation-delay:700ms] md:block"
          />

          <div className="relative z-10 flex h-full min-h-[28rem] max-w-xl flex-col justify-start px-6 pb-10 pt-10 text-center sm:min-h-[32rem] sm:justify-center sm:px-10 sm:text-left lg:min-h-[min(72vh,38rem)] lg:max-w-2xl lg:px-14 lg:py-16">
            <h1 className="font-hero text-[2.65rem] font-bold leading-[1.05] text-brand-green motion-safe:animate-[heroRise_0.7s_ease-out] sm:text-6xl lg:text-7xl xl:text-8xl">
              Spelen, ontdekken en genieten!
            </h1>
            <p className="mx-auto mt-4 max-w-md text-base font-semibold text-brand-ink/75 motion-safe:animate-[heroRise_0.75s_ease-out] motion-safe:[animation-delay:80ms] motion-safe:[animation-fill-mode:both] sm:mx-0 sm:mt-5 sm:text-xl">
              Bij De Blije Knip vind je altijd iets leuks!
            </p>
            <div className="mt-7 flex justify-center motion-safe:animate-[heroRise_0.8s_ease-out] motion-safe:[animation-delay:140ms] motion-safe:[animation-fill-mode:both] sm:mt-9 sm:justify-start">
              <Link
                to="/assortiment"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-green px-9 py-4 text-base font-bold text-brand-cream shadow-[0_12px_28px_-8px_rgba(42,74,52,0.55)] transition-all hover:-translate-y-0.5 hover:bg-brand-green-deep hover:shadow-[0_16px_34px_-8px_rgba(42,74,52,0.6)] active:translate-y-0"
              >
                Shop nu
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Floating section accents ---------- */
type AccentItem = {
  kind: "heart" | "sparkle";
  className: string;
  filled?: boolean;
  delay?: string;
  duration?: string;
};

function SectionAccents({ items }: { items: AccentItem[] }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {items.map((item, i) => {
        const Icon = item.kind === "heart" ? Heart : Sparkles;
        const motion =
          item.kind === "heart"
            ? `motion-safe:animate-[heroHeartFloat_${item.duration ?? "3s"}_ease-in-out_infinite]`
            : "motion-safe:animate-pulse";
        return (
          <Icon
            key={i}
            className={`absolute ${item.className} ${motion}${item.filled ? " fill-current" : ""}`}
            style={item.delay ? { animationDelay: item.delay } : undefined}
          />
        );
      })}
    </div>
  );
}

const ACCENTS_HERO_SHELL: AccentItem[] = [
  { kind: "heart", className: "left-[2%] top-[8%] h-4 w-4 text-brand-gold/40", filled: true, duration: "2.8s" },
  { kind: "sparkle", className: "left-[6%] top-[42%] hidden h-3.5 w-3.5 text-brand-gold/35 sm:block", delay: "300ms" },
  { kind: "heart", className: "left-[3%] bottom-[10%] h-3 w-3 text-brand-green/35", delay: "500ms", duration: "3.2s" },
  { kind: "heart", className: "right-[2%] top-[12%] h-3.5 w-3.5 text-brand-green/40", filled: true, delay: "200ms", duration: "3s" },
  { kind: "sparkle", className: "right-[5%] top-[48%] hidden h-4 w-4 text-brand-gold/35 md:block", delay: "450ms" },
  { kind: "heart", className: "right-[3%] bottom-[8%] h-4 w-4 text-brand-gold/40", delay: "650ms", duration: "2.7s" },
  { kind: "sparkle", className: "left-[48%] top-[4%] hidden h-3 w-3 text-brand-gold/30 lg:block", delay: "150ms" },
  { kind: "heart", className: "left-[50%] bottom-[3%] hidden h-3.5 w-3.5 text-brand-green/30 md:block", filled: true, delay: "400ms", duration: "3.4s" },
];

const ACCENTS_CATEGORIES: AccentItem[] = [
  { kind: "heart", className: "left-[3%] top-[12%] h-4 w-4 text-brand-gold/45", filled: true, duration: "2.9s" },
  { kind: "sparkle", className: "left-[8%] top-[38%] h-3.5 w-3.5 text-brand-gold/35", delay: "250ms" },
  { kind: "heart", className: "left-[5%] bottom-[14%] h-3 w-3 text-brand-green/30", delay: "200ms", duration: "3.4s" },
  { kind: "sparkle", className: "right-[5%] top-[16%] hidden h-4 w-4 text-brand-gold/40 sm:block", delay: "400ms" },
  { kind: "heart", className: "right-[8%] top-[42%] hidden h-3.5 w-3.5 text-brand-green/35 md:block", delay: "550ms", duration: "3.1s" },
  { kind: "heart", className: "right-[4%] bottom-[12%] hidden h-4 w-4 text-brand-gold/35 sm:block", filled: true, delay: "600ms", duration: "3.2s" },
  { kind: "sparkle", className: "left-[46%] top-[8%] hidden h-3 w-3 text-brand-gold/30 lg:block", delay: "100ms" },
  { kind: "heart", className: "right-[42%] bottom-[8%] hidden h-3 w-3 text-brand-green/25 md:block", delay: "700ms", duration: "2.6s" },
];

const ACCENTS_PROMOS: AccentItem[] = [
  { kind: "heart", className: "left-[2%] top-[8%] h-5 w-5 text-brand-gold/40", filled: true, duration: "3s" },
  { kind: "sparkle", className: "left-[7%] top-[40%] h-3.5 w-3.5 text-brand-gold/35", delay: "200ms" },
  { kind: "heart", className: "left-[4%] bottom-[10%] h-3.5 w-3.5 text-brand-green/35", delay: "450ms", duration: "3.3s" },
  { kind: "sparkle", className: "left-[48%] top-[6%] hidden h-4 w-4 text-brand-gold/35 md:block", delay: "350ms" },
  { kind: "heart", className: "left-[47%] bottom-[6%] hidden h-3 w-3 text-brand-green/30 lg:block", filled: true, delay: "550ms", duration: "2.9s" },
  { kind: "heart", className: "right-[3%] top-[12%] h-3.5 w-3.5 text-brand-green/35", delay: "500ms", duration: "2.8s" },
  { kind: "sparkle", className: "right-[6%] top-[44%] hidden h-3.5 w-3.5 text-brand-gold/30 sm:block", delay: "150ms" },
  { kind: "heart", className: "right-[5%] bottom-[8%] hidden h-4 w-4 text-brand-gold/35 sm:block", filled: true, delay: "250ms", duration: "3.3s" },
  { kind: "sparkle", className: "left-[6%] bottom-[22%] h-3 w-3 text-brand-gold/28", delay: "700ms" },
];

const ACCENTS_RECOMMENDED: AccentItem[] = [
  { kind: "sparkle", className: "left-[4%] top-[12%] h-4 w-4 text-brand-gold/40", delay: "200ms" },
  { kind: "heart", className: "left-[7%] top-[36%] h-3.5 w-3.5 text-brand-green/35", filled: true, delay: "350ms", duration: "3s" },
  { kind: "heart", className: "left-[3%] bottom-[12%] h-3 w-3 text-brand-gold/35", delay: "100ms", duration: "2.7s" },
  { kind: "sparkle", className: "right-[4%] top-[14%] h-3.5 w-3.5 text-brand-gold/35", delay: "450ms" },
  { kind: "heart", className: "right-[6%] top-[40%] hidden h-4 w-4 text-brand-green/35 sm:block", filled: true, delay: "450ms", duration: "3.1s" },
  { kind: "heart", className: "right-[5%] bottom-[10%] hidden h-3.5 w-3.5 text-brand-gold/30 md:block", delay: "600ms", duration: "3.4s" },
  { kind: "sparkle", className: "left-[44%] top-[6%] hidden h-3 w-3 text-brand-gold/28 lg:block", delay: "280ms" },
  { kind: "heart", className: "right-[38%] bottom-[6%] hidden h-3 w-3 text-brand-green/25 md:block", delay: "500ms", duration: "2.8s" },
];

const ACCENTS_PRODUCTS: AccentItem[] = [
  { kind: "heart", className: "right-[3%] top-[10%] h-4 w-4 text-brand-gold/45", filled: true, duration: "2.8s" },
  { kind: "sparkle", className: "right-[7%] top-[34%] h-3.5 w-3.5 text-brand-gold/35", delay: "220ms" },
  { kind: "heart", className: "right-[5%] bottom-[12%] h-3.5 w-3.5 text-brand-green/30", delay: "300ms", duration: "3.5s" },
  { kind: "sparkle", className: "left-[4%] top-[14%] hidden h-3.5 w-3.5 text-brand-gold/35 sm:block", delay: "500ms" },
  { kind: "heart", className: "left-[6%] top-[42%] hidden h-4 w-4 text-brand-green/35 md:block", filled: true, delay: "180ms", duration: "3.1s" },
  { kind: "sparkle", className: "left-[3%] bottom-[16%] hidden h-4 w-4 text-brand-gold/30 md:block", delay: "650ms" },
  { kind: "heart", className: "left-[8%] bottom-[8%] h-3 w-3 text-brand-gold/28", delay: "400ms", duration: "2.6s" },
  { kind: "sparkle", className: "left-[48%] top-[8%] hidden h-3 w-3 text-brand-gold/28 lg:block", delay: "320ms" },
  { kind: "heart", className: "right-[42%] bottom-[8%] hidden h-3.5 w-3.5 text-brand-green/25 sm:block", delay: "550ms", duration: "3.3s" },
];

const ACCENTS_REVIEWS: AccentItem[] = [
  { kind: "heart", className: "left-[3%] top-[14%] h-3.5 w-3.5 text-brand-gold/40", filled: true, duration: "3.2s" },
  { kind: "sparkle", className: "left-[7%] top-[40%] h-3 w-3 text-brand-gold/32", delay: "250ms" },
  { kind: "heart", className: "left-[4%] bottom-[12%] h-3.5 w-3.5 text-brand-green/30", delay: "400ms", duration: "2.9s" },
  { kind: "sparkle", className: "right-[4%] top-[12%] h-4 w-4 text-brand-gold/35", delay: "400ms" },
  { kind: "heart", className: "right-[7%] top-[38%] hidden h-3.5 w-3.5 text-brand-green/35 sm:block", filled: true, delay: "150ms", duration: "3s" },
  { kind: "heart", className: "right-[5%] bottom-[14%] hidden h-3 w-3 text-brand-green/30 sm:block", delay: "550ms", duration: "2.9s" },
  { kind: "sparkle", className: "left-[46%] top-[6%] hidden h-3.5 w-3.5 text-brand-gold/28 md:block", delay: "300ms" },
  { kind: "heart", className: "right-[40%] bottom-[8%] hidden h-3 w-3 text-brand-gold/28 lg:block", delay: "600ms", duration: "3.4s" },
];

const ACCENTS_ABOUT: AccentItem[] = [
  { kind: "heart", className: "left-[3%] top-[8%] h-4 w-4 text-brand-gold/45", filled: true, duration: "3s" },
  { kind: "sparkle", className: "left-[6%] top-[28%] h-3.5 w-3.5 text-brand-gold/35", delay: "200ms" },
  { kind: "heart", className: "left-[4%] bottom-[14%] h-3.5 w-3.5 text-brand-green/35", delay: "450ms", duration: "3.4s" },
  { kind: "sparkle", className: "left-[8%] bottom-[6%] hidden h-3 w-3 text-brand-gold/30 sm:block", delay: "100ms" },
  { kind: "sparkle", className: "right-[4%] top-[10%] hidden h-4 w-4 text-brand-gold/40 sm:block", delay: "300ms" },
  { kind: "heart", className: "right-[6%] top-[32%] h-3.5 w-3.5 text-brand-green/35", delay: "500ms", duration: "2.8s" },
  { kind: "sparkle", className: "right-[5%] bottom-[18%] h-3.5 w-3.5 text-brand-gold/35", delay: "600ms" },
  { kind: "heart", className: "right-[8%] bottom-[6%] hidden h-3 w-3 text-brand-gold/30 md:block", filled: true, delay: "200ms", duration: "2.7s" },
  { kind: "heart", className: "left-[42%] top-[4%] hidden h-3.5 w-3.5 text-brand-green/28 lg:block", delay: "350ms", duration: "3.1s" },
];

/* ---------- Reusable Carousel ---------- */
function Carousel({
  title,
  eyebrow,
  children,
  id,
  autoScroll = false,
  accents,
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  id?: string;
  autoScroll?: boolean;
  accents?: AccentItem[];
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
      className="relative scroll-mt-28 overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      {accents ? <SectionAccents items={accents} /> : null}
      <div className="relative z-10 mx-auto max-w-7xl">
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
              className="grid h-11 w-11 place-items-center rounded-full border border-brand-green/25 bg-brand-cream text-brand-green transition-colors hover:bg-brand-green hover:text-brand-cream"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              aria-label="Volgende"
              onClick={() => scroll(1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-brand-green/25 bg-brand-cream text-brand-green transition-colors hover:bg-brand-green hover:text-brand-cream"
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

/* ---------- Category circles ---------- */
type CategoryTile = {
  icon: LucideIcon;
  title: string;
  param?: string;
  sort?: "nieuw";
  badge?: string;
  image?: string;
};

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Bordspellen: Dices,
  Poppen: PartyPopper,
  Knutsel: Palette,
  "Houten speelgoed": Blocks,
  Knuffels: Heart,
  Squishy: Sparkles,
};

const CATEGORY_IMAGES: Record<string, string> = {
  Bordspellen: "/images/categories/bordspellen.webp",
  Poppen: "/images/categories/poppen.jpg",
  Knutsel: "/images/categories/knutsel.jpg",
  "Houten speelgoed": "/images/categories/houten-speelgoed.jpg",
  Knuffels: "/images/categories/knuffels.jpg",
  Squishy: "/images/categories/squishy.jpg",
};

const CATEGORIES: CategoryTile[] = [
  {
    icon: Tag,
    title: "Actie",
    badge: "Actie",
    image: "/images/categories/actie.jpg",
  },
  {
    icon: Sparkles,
    title: "Nieuw",
    sort: "nieuw",
    badge: "Nieuw",
    image: "/images/categories/nieuw.jpg",
  },
  ...CATEGORY_OPTIONS.map((title) => ({
    icon: CATEGORY_ICONS[title] ?? Tag,
    title,
    param: title,
    image: CATEGORY_IMAGES[title],
  })),
];

const PREFERRED_BADGES = new Set(["populair", "trend", "bestseller"]);

function pickShowcaseProduct(
  products: Product[],
  opts: { category?: string; badge?: string },
): Product | undefined {
  let pool = products.filter((p) => Boolean(p.image));
  if (opts.category) {
    pool = pool.filter((p) => p.category === opts.category);
  }
  if (opts.badge) {
    const needle = opts.badge.toLowerCase();
    const withBadge = pool.filter((p) =>
      productBadges(p).some((t) => t.toLowerCase() === needle),
    );
    if (withBadge.length > 0) pool = withBadge;
    else if (!opts.category) return undefined;
  }
  if (pool.length === 0) return undefined;

  const ranked = [...pool].sort((a, b) => {
    const aPop = productBadges(a).some((t) => PREFERRED_BADGES.has(t.toLowerCase())) ? 0 : 1;
    const bPop = productBadges(b).some((t) => PREFERRED_BADGES.has(t.toLowerCase())) ? 0 : 1;
    return aPop - bPop;
  });
  return ranked[0];
}

function Categories({ id }: { id?: string }) {
  const { products } = useShopifyShowcase("assortiment");

  return (
    <Carousel
      id={id}
      eyebrow="Ons assortiment"
      title="De populaire categorieën speelgoed"
      accents={ACCENTS_CATEGORIES}
    >
      {CATEGORIES.map(({ icon: Icon, title, param, sort, badge, image }, index) => {
        const match = pickShowcaseProduct(products, {
          category: param,
          badge,
        });
        const circleImage = image ?? match?.image;
        const search = param
          ? { categorie: [param] }
          : badge || sort
            ? {
                ...(badge ? { badge } : {}),
                ...(sort ? { sort } : {}),
              }
            : {};
        const floatDelay = `${(index % 5) * 0.35}s`;

        return (
          <Link
            key={title}
            to="/assortiment"
            search={search}
            className="group flex w-28 shrink-0 snap-start flex-col items-center text-center sm:w-32"
          >
            <div
              className="grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-brand-gold-soft/70 shadow-sm ring-1 ring-brand-green/10 transition-all duration-300 motion-safe:animate-[categoryFloat_3.2s_ease-in-out_infinite] group-hover:-translate-y-1.5 group-hover:bg-brand-gold-soft group-hover:shadow-md group-hover:[animation-play-state:paused] sm:h-28 sm:w-28"
              style={{ animationDelay: floatDelay }}
            >
              {circleImage ? (
                <img
                  src={circleImage}
                  alt=""
                  loading="lazy"
                  className="h-full w-full scale-[1.35] object-cover object-center transition-transform duration-300 group-hover:scale-[1.45]"
                />
              ) : (
                <Icon className="h-10 w-10 text-brand-green" />
              )}
            </div>
            <h3 className="mt-3 text-sm font-bold text-brand-ink transition-colors group-hover:text-brand-green sm:text-base">
              {title}
            </h3>
          </Link>
        );
      })}
    </Carousel>
  );
}

/* ---------- Promo tiles ---------- */
const PROMOS = [
  {
    eyebrow: "Nieuw binnen",
    title: "Nieuw in de winkel",
    desc: "Wekelijks nieuwe items",
    image: "/images/promo/nieuw-binnen.png",
    search: { badge: "Nieuw", sort: "nieuw" as const },
  },
  {
    eyebrow: "Seizoen",
    title: "Feestdagen",
    desc: "Cadeaus & decoratie",
    image: "/images/promo/feestdagen.jpg",
    search: { badge: "Feestdagen" },
  },
];

function PromoTiles({ id }: { id?: string }) {
  return (
    <section id={id} className="relative scroll-mt-28 overflow-hidden px-4 py-8 sm:px-6 lg:px-8">
      <SectionAccents items={ACCENTS_PROMOS} />
      <div className="relative z-10 mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
        {PROMOS.map(({ eyebrow, title, desc, image, search }) => (
          <Link
            key={title}
            to="/assortiment"
            search={search}
            className="group relative flex min-h-[16rem] flex-col justify-end overflow-hidden rounded-[2rem] border border-brand-green/15 p-6 text-brand-cream shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8"
          >
            <img
              src={image}
              alt={title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-brand-green-deep/90 via-brand-green-deep/45 to-transparent"
            />
            <div className="relative">
              <span className="inline-block rounded-full bg-brand-cream/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-cream/90 backdrop-blur-sm">
                {eyebrow}
              </span>
              <h3 className="mt-3 font-display text-2xl font-black leading-tight text-brand-cream sm:text-3xl">
                {title}
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-brand-cream/85">{desc}</p>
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
    <Carousel eyebrow="Voor jou" title="Aanbevolen voor jou" accents={ACCENTS_RECOMMENDED}>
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
      <section id={id} className="scroll-mt-28 px-4 py-6 sm:px-6 lg:px-8">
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
    <Carousel
      id={id}
      eyebrow="Aanbevolen voor jou"
      title="Nieuw & populair in de winkel"
      accents={ACCENTS_PRODUCTS}
    >
      {products.map((product) => (
        <div key={product.id} className="w-56 shrink-0 snap-start sm:w-64">
          <ProductCard product={product} />
        </div>
      ))}
    </Carousel>
  );
}

/* ---------- Over ons ---------- */
function AboutUs() {
  return (
    <section id="over-ons" className="relative scroll-mt-28 overflow-hidden px-4 pb-24 sm:px-6 lg:px-8">
      <SectionAccents items={ACCENTS_ABOUT} />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-brand-green/15 bg-brand-green-soft p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-gold-soft/60 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-brand-green/15 blur-3xl"
          />
          <Heart
            aria-hidden
            className="pointer-events-none absolute right-10 top-10 hidden h-5 w-5 text-brand-gold/50 motion-safe:animate-[heroHeartFloat_3s_ease-in-out_infinite] md:block"
          />
          <Sparkles
            aria-hidden
            className="pointer-events-none absolute bottom-10 left-10 hidden h-4 w-4 text-brand-gold/40 motion-safe:animate-pulse sm:block"
          />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-green px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-cream">
              Over ons
            </span>
            <h2 className="mt-5 font-display text-3xl font-black leading-tight text-brand-green sm:text-4xl lg:text-5xl">
              Welkom bij De Blije Knip!
            </h2>

            <div className="mt-8 flex justify-center sm:justify-start">
              <figure className="flex w-36 flex-col items-center text-center sm:w-40">
                <div className="overflow-hidden rounded-full border-4 border-brand-cream shadow-lg ring-2 ring-brand-green/15">
                  <img
                    src="/images/about/irene.jpg"
                    alt="Irene van De Blije Knip"
                    className="h-36 w-36 object-cover sm:h-40 sm:w-40"
                  />
                </div>
                <figcaption className="mt-3">
                  <p className="font-display text-lg font-black text-brand-green">Irene</p>
                  <p className="text-xs font-semibold text-brand-ink/55">Eigenaresse</p>
                </figcaption>
              </figure>
            </div>

            <div className="mt-10 max-w-3xl space-y-4 text-base font-semibold leading-relaxed text-brand-ink/80 sm:text-lg">
              <p>Wat ontzettend leuk dat je een kijkje neemt in mijn webshop!</p>
              <p>
                Mijn naam is Irene en in november 2025 besloot ik mijn droom achterna te gaan. Met
                heel veel enthousiasme, een flinke dosis lef en natuurlijk ook een beetje gezonde
                spanning opende ik de deuren van De Blije Knip in Krommenie.
              </p>
              <p>
                Wat begon als een droom, is inmiddels een winkel geworden waar ik iedere dag met
                veel liefde en plezier aan werk. Ik vind het heerlijk om mensen blij te maken, mee
                te denken en steeds weer op zoek te gaan naar leuke, bijzondere én betaalbare
                producten.
              </p>
              <p>
                Maar De Blije Knip is meer dan alleen de fysieke winkel! Ook online wil ik je
                verrassen met een leuk en steeds wisselend assortiment.
              </p>
              <p>
                Goed om te weten: het assortiment in de webshop kan anders zijn dan wat je in de
                winkel vindt. Online ontdek je namelijk ook producten die niet in de fysieke winkel
                verkrijgbaar zijn. Zo valt er op beide plekken steeds iets nieuws te ontdekken!
              </p>
              <p>
                Of je nu op zoek bent naar speelgoed, een origineel cadeautje of gewoon iets leuks
                voor jezelf: ik hoop dat je hier iets vindt waar je blij van wordt.
              </p>
              <p>
                Achter De Blije Knip staat geen groot bedrijf, maar gewoon ik. Met heel veel liefde,
                enthousiasme en persoonlijke aandacht.
              </p>
              <div className="pt-2 text-brand-green">
                <p>Veel shopplezier!</p>
                <p className="mt-3">Liefs,</p>
                <p className="font-display text-xl font-black">Irene</p>
                <p className="text-sm font-bold text-brand-ink/60">De Blije Knip</p>
              </div>
            </div>

            <figure className="mt-10">
              <a
                href={STORE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-auto block w-full max-w-md overflow-hidden rounded-3xl border border-brand-green/15 bg-brand-cream shadow-sm transition-shadow hover:shadow-md sm:max-w-lg"
              >
                <img
                  src="/images/about/storefront.jpg"
                  alt="De Blije Knip winkelpui in Krommenie"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-contain"
                />
              </a>
              <figcaption className="mt-3 text-center text-sm font-semibold text-brand-ink/65">
                Onze winkel in Krommenie — Heiligeweg 95B
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

function GoogleReviewsCarousel() {
  return (
    <Carousel
      id="google-reviews"
      eyebrow="Google-reviews"
      title="Wat klanten zeggen"
      autoScroll
      accents={ACCENTS_REVIEWS}
    >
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
