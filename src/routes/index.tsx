import { createFileRoute, Link, useRouterState } from "@tanstack/react-router";
import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import {
  Sparkles,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Tag,
  Dices,
  Palette,
  Blocks,
  PartyPopper,
  BadgeCheck,
  Car,
  Baby,
  Shirt,
  Flower2,
  Puzzle,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import { Footer, Header } from "@/components/site-chrome";
import { ProductCard } from "@/components/product-card";
import { useShopifyShowcase } from "@/hooks/use-shopify-products";
import {
  CATEGORY_OPTIONS,
  categoryLabel,
  productBadges,
  type Product,
} from "@/data/catalog";
import { GOOGLE_REVIEWS } from "@/data/google-reviews";
import { FAQ_ITEMS } from "@/data/faq";
import { AverageStars } from "@/components/product-reviews";
import { useAutoScroll, type AutoScrollMode } from "@/hooks/use-auto-scroll";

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
    <div id="home" className="bg-page min-h-screen text-brand-ink">
      <Header />
      <main>
        <HeroBanner />
        <Categories id="assortiment" />
        <PromoTiles id="acties" />
        <RecommendedForYou />
        <BrandsCarousel />
        <ProductCarousel id="nieuw" />
        <GoogleReviewsCarousel />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}

/* ---------- Hero banner ---------- */
const HERO_SLIDES = [
  {
    id: "speelgoed",
    image: "/images/hero-banner.jpg",
    mobileImage: "/images/hero-banner-mobile.jpg",
    imagePosition: "object-center",
    mobileImagePosition: "object-center",
    headline: "Spelen, ontdekken en genieten!",
    support: "Bij De Blije Knip vind je altijd iets leuks!",
    /** Soft illustrated scene can float; photos stay sharp without it */
    floatScene: false,
    busyPhoto: true,
    goldOverlay: true,
  },
  {
    id: "prijzen",
    image: "/images/hero-banner-prijzen.jpg",
    mobileImage: "/images/hero-banner-prijzen-mobile.jpg",
    imagePosition: "object-center",
    mobileImagePosition: "object-center",
    headline: "Altijd scherp geprijsd",
    support: "Voor jong én oud — speelgoed voor kids én leuks voor volwassenen",
    floatScene: false,
    busyPhoto: false,
    goldOverlay: false,
  },
] as const;

const HERO_PRODUCT_HANDLE = "woody-speelstad-blokken-etc-in-ton";
const HERO_SWIPE_THRESHOLD = 40;
const HERO_BLANK_PIXEL = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
const heroLinkClass =
  "relative flex touch-pan-y select-none flex-col sm:block sm:min-h-[32rem] lg:min-h-[min(72vh,38rem)]";

function HeroSlideLink({
  slide,
  children,
  onClick,
  onPointerDown,
  onPointerUp,
  onPointerCancel,
}: {
  slide: (typeof HERO_SLIDES)[number];
  children: ReactNode;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  onPointerDown?: (e: PointerEvent<HTMLAnchorElement>) => void;
  onPointerUp?: (e: PointerEvent<HTMLAnchorElement>) => void;
  onPointerCancel?: (e: PointerEvent<HTMLAnchorElement>) => void;
}) {
  const swipeProps = { onClick, onPointerDown, onPointerUp, onPointerCancel };

  if (slide.goldOverlay) {
    return (
      <Link
        to="/assortiment"
        search={{ categorie: ["Bordspellen"] }}
        aria-label={slide.headline}
        className={heroLinkClass}
        draggable={false}
        {...swipeProps}
      >
        {children}
      </Link>
    );
  }

  return (
    <Link
      to="/product/$id"
      params={{ id: HERO_PRODUCT_HANDLE }}
      aria-label={slide.headline}
      className={heroLinkClass}
      draggable={false}
      {...swipeProps}
    >
      {children}
    </Link>
  );
}

const HERO_AUTO_MS = 6000;

function HeroBanner() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const slide = HERO_SLIDES[index] ?? HERO_SLIDES[0];
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion || HERO_SLIDES.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, HERO_AUTO_MS);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion]);

  const go = (next: number) => {
    setIndex((next + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const onHeroPointerDown = (e: PointerEvent<HTMLAnchorElement>) => {
    setPaused(true);
    pointerStart.current = { x: e.clientX, y: e.clientY };
    swiped.current = false;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Some pointers cannot be captured; swipe still uses start and end coordinates.
    }
  };

  const onHeroPointerUp = (e: PointerEvent<HTMLAnchorElement>) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    setPaused(false);
    if (!start || HERO_SLIDES.length < 2) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) < HERO_SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) return;
    swiped.current = true;
    if (dx < 0) go(index + 1);
    else go(index - 1);
  };

  const onHeroPointerCancel = () => {
    pointerStart.current = null;
    setPaused(false);
  };

  const onHeroClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!swiped.current) return;
    e.preventDefault();
    e.stopPropagation();
    swiped.current = false;
  };

  return (
    <section className="relative overflow-hidden border-b border-brand-green/10 bg-transparent">
      <SectionAccents items={ACCENTS_HERO_SHELL} />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div
          className={`relative flex flex-col overflow-hidden rounded-[2.25rem] shadow-[0_18px_50px_-28px_rgba(42,74,52,0.35)] ring-1 ring-brand-gold/25 sm:min-h-[32rem] sm:block lg:min-h-[min(72vh,38rem)] ${
            slide.goldOverlay ? "bg-[#120e0a]" : "bg-brand-cream"
          }`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onPointerDown={() => setPaused(true)}
          onPointerUp={() => setPaused(false)}
        >
          <HeroSlideLink
            slide={slide}
            onClick={onHeroClick}
            onPointerDown={onHeroPointerDown}
            onPointerUp={onHeroPointerUp}
            onPointerCancel={onHeroPointerCancel}
          >
          {/* Desktop scenes — skipped on phones so the unused crop is not downloaded */}
          {HERO_SLIDES.map((s, i) => (
            <picture key={s.id}>
              <source media="(max-width: 639px)" srcSet={HERO_BLANK_PIXEL} />
              <img
                src={s.image}
                alt=""
                aria-hidden
                draggable={false}
                className={`pointer-events-none absolute inset-0 hidden h-full w-full object-cover transition-opacity duration-700 sm:block ${s.imagePosition} ${
                  i === index ? "opacity-100" : "opacity-0"
                } ${i === index && s.floatScene && !reduceMotion ? "motion-safe:animate-[heroSceneFloat_7s_ease-in-out_infinite]" : ""}`}
              />
            </picture>
          ))}
          <span className="sr-only">Speelgoed van De Blije Knip</span>

          {/* Soft left veil — dark for the gold Hitster photo, cream for the second slide */}
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-0 hidden sm:block ${
              slide.goldOverlay
                ? "bg-gradient-to-r from-black/75 via-black/40 to-transparent via-40%"
                : "bg-gradient-to-r from-brand-cream/55 via-brand-cream/15 to-transparent via-35%"
            }`}
          />

          {/* Accents — mostly desktop / non-colliding */}
          <Heart
            aria-hidden
            className="pointer-events-none absolute left-[24%] top-[16%] z-20 hidden h-6 w-6 fill-current text-brand-gold/75 motion-safe:animate-[heroHeartFloat_2.8s_ease-in-out_infinite] sm:block"
          />
          <Heart
            aria-hidden
            className="pointer-events-none absolute left-[30%] top-[26%] z-20 hidden h-3.5 w-3.5 text-brand-green/45 motion-safe:animate-[heroHeartFloat_3.1s_ease-in-out_infinite] motion-safe:[animation-delay:350ms] sm:block"
          />
          <Heart
            aria-hidden
            className="pointer-events-none absolute left-[40%] top-[22%] z-20 hidden h-5 w-5 fill-current text-brand-green/40 motion-safe:animate-[heroHeartFloat_3.4s_ease-in-out_infinite] motion-safe:[animation-delay:500ms] sm:block"
          />
          <Heart
            aria-hidden
            className="pointer-events-none absolute left-[28%] top-[58%] z-20 hidden h-5 w-5 text-brand-gold/55 motion-safe:animate-[heroHeartFloat_2.9s_ease-in-out_infinite] motion-safe:[animation-delay:700ms] sm:block"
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
            className="pointer-events-none absolute left-[44%] top-[18%] z-20 hidden h-5 w-5 text-brand-gold/55 motion-safe:animate-pulse sm:block"
          />
          <Sparkles
            aria-hidden
            className="pointer-events-none absolute bottom-[24%] left-[26%] z-20 hidden h-3.5 w-3.5 text-brand-gold/45 motion-safe:animate-pulse motion-safe:[animation-delay:450ms] sm:block"
          />
          <Sparkles
            aria-hidden
            className="pointer-events-none absolute right-[22%] top-[42%] z-20 hidden h-4 w-4 text-brand-gold/40 motion-safe:animate-pulse motion-safe:[animation-delay:700ms] md:block"
          />

          {/* Copy — open overlay like original bunny hero */}
          <div
            key={slide.id}
            className="relative z-10 flex flex-col items-center px-5 pb-5 pt-6 text-center motion-safe:animate-[heroRise_0.55s_ease-out] sm:absolute sm:inset-0 sm:h-full sm:min-h-[32rem] sm:max-w-xl sm:items-start sm:justify-center sm:px-10 sm:pb-10 sm:pt-10 sm:text-left lg:min-h-[min(72vh,38rem)] lg:max-w-2xl lg:px-14 lg:py-16"
          >
            <Heart
              aria-hidden
              className="mb-2 h-4 w-4 fill-current text-brand-gold/55 motion-safe:animate-[heroHeartFloat_2.8s_ease-in-out_infinite] sm:hidden"
            />
            <h1
              className={`font-hero text-[2.15rem] font-bold leading-[1.08] sm:text-6xl lg:text-7xl xl:text-8xl ${
                slide.goldOverlay
                  ? "text-[#f3d57a] drop-shadow-[0_2px_14px_rgba(0,0,0,0.75)]"
                  : `text-brand-green ${
                      slide.busyPhoto ? "drop-shadow-[0_2px_12px_rgba(250,247,240,0.9)]" : ""
                    }`
              }`}
            >
              {slide.headline}
            </h1>
            <p
              className={`mx-auto mt-3 max-w-sm text-sm font-semibold sm:mx-0 sm:mt-5 sm:max-w-md sm:text-xl ${
                slide.goldOverlay
                  ? "text-brand-cream drop-shadow-[0_1px_10px_rgba(0,0,0,0.7)]"
                  : `text-brand-ink ${
                      slide.busyPhoto ? "drop-shadow-[0_1px_8px_rgba(250,247,240,0.95)]" : ""
                    }`
              }`}
            >
              {slide.support}
            </p>
          </div>

          {/* Mobile image band */}
          <div className="relative aspect-[5/4] w-full shrink-0 sm:hidden">
            {HERO_SLIDES.map((s, i) => (
              <picture key={s.id}>
                <source media="(min-width: 640px)" srcSet={HERO_BLANK_PIXEL} />
                <img
                  src={s.mobileImage}
                  alt=""
                  aria-hidden
                  draggable={false}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${s.mobileImagePosition} ${
                    i === index ? "opacity-100" : "opacity-0"
                  }`}
                />
              </picture>
            ))}
            <Heart
              aria-hidden
              className="pointer-events-none absolute left-[8%] top-[14%] h-4 w-4 fill-current text-brand-gold/50 motion-safe:animate-[heroHeartFloat_3s_ease-in-out_infinite]"
            />
            <Sparkles
              aria-hidden
              className="pointer-events-none absolute right-[12%] top-[18%] h-3.5 w-3.5 text-brand-gold/45 motion-safe:animate-pulse"
            />
          </div>
          </HeroSlideLink>

          {/* Controls */}
          <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 sm:bottom-6 sm:left-auto sm:right-6 sm:translate-x-0">
            <div className="hidden gap-2 sm:flex">
              <button
                type="button"
                aria-label="Vorige slide"
                onClick={() => go(index - 1)}
                className="grid h-10 w-10 place-items-center rounded-full border border-brand-green/20 bg-brand-cream/90 text-brand-green shadow-sm backdrop-blur-sm transition-colors hover:bg-brand-green hover:text-brand-cream"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Volgende slide"
                onClick={() => go(index + 1)}
                className="grid h-10 w-10 place-items-center rounded-full border border-brand-green/20 bg-brand-cream/90 text-brand-green shadow-sm backdrop-blur-sm transition-colors hover:bg-brand-green hover:text-brand-cream"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-brand-cream/90 px-3 py-2 shadow-sm ring-1 ring-brand-green/10 backdrop-blur-sm">
              {HERO_SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Ga naar slide ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === index ? "w-6 bg-brand-green" : "w-2.5 bg-brand-green/30 hover:bg-brand-green/50"
                  }`}
                />
              ))}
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

const ACCENTS_BRANDS: AccentItem[] = [
  { kind: "sparkle", className: "left-[4%] top-[12%] h-3.5 w-3.5 text-brand-gold/40", delay: "150ms" },
  { kind: "heart", className: "left-[6%] top-[38%] h-3.5 w-3.5 text-brand-green/35", filled: true, delay: "300ms", duration: "3s" },
  { kind: "heart", className: "left-[3%] bottom-[12%] h-3 w-3 text-brand-gold/30", delay: "450ms", duration: "2.8s" },
  { kind: "sparkle", className: "right-[4%] top-[14%] h-4 w-4 text-brand-gold/35", delay: "220ms" },
  { kind: "heart", className: "right-[6%] top-[40%] hidden h-3.5 w-3.5 text-brand-green/30 sm:block", delay: "500ms", duration: "3.2s" },
  { kind: "sparkle", className: "right-[5%] bottom-[12%] hidden h-3 w-3 text-brand-gold/28 md:block", delay: "380ms" },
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

const ACCENTS_FAQ: AccentItem[] = [
  { kind: "sparkle", className: "left-[4%] top-[12%] h-3.5 w-3.5 text-brand-gold/40", delay: "200ms" },
  { kind: "heart", className: "left-[6%] top-[40%] h-3.5 w-3.5 text-brand-green/35", filled: true, delay: "350ms", duration: "3s" },
  { kind: "heart", className: "right-[5%] top-[16%] h-4 w-4 text-brand-gold/35", delay: "150ms", duration: "2.8s" },
  { kind: "sparkle", className: "right-[7%] bottom-[18%] hidden h-3 w-3 text-brand-gold/30 sm:block", delay: "450ms" },
];

/** Shared marquee crawl speed (px per frame) for categories, products, reviews. */
const MARQUEE_SPEED = 0.55;

/* ---------- Reusable Carousel ---------- */
function Carousel({
  title,
  eyebrow,
  children,
  id,
  autoScroll = false,
  autoScrollMode = "step",
  marqueeSpeed,
  accents,
}: {
  title: string;
  eyebrow?: string;
  children: ReactNode;
  id?: string;
  autoScroll?: boolean;
  autoScrollMode?: AutoScrollMode;
  /** Marquee pixels per frame; higher = faster. */
  marqueeSpeed?: number;
  accents?: AccentItem[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isMarquee = autoScroll && autoScrollMode === "marquee";
  const { pause, resume, resumeSoon } = useAutoScroll(ref, autoScroll, {
    mode: autoScrollMode,
    pxPerFrame: marqueeSpeed,
    loop: isMarquee,
  });
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };
  const items = Children.toArray(children);
  const track = isMarquee
    ? [
        ...items,
        ...items.map((child, i) =>
          isValidElement(child)
            ? cloneElement(child as ReactElement<{ "aria-hidden"?: boolean }>, {
                key: `loop-${String((child as ReactElement).key ?? i)}`,
                "aria-hidden": true,
              })
            : child,
        ),
      ]
    : items;
  return (
    <section
      id={id}
      className="relative scroll-mt-28 overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      onMouseEnter={pause}
      onMouseLeave={resumeSoon}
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
          onPointerCancel={resumeSoon}
          className={`-mx-4 flex gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5 ${
            isMarquee
              ? "snap-none scroll-auto"
              : "snap-x snap-mandatory scroll-smooth"
          }`}
        >
          {track}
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
  Voertuigen: Car,
  Babys: Baby,
  Jongens: Shirt,
  Meiden: Flower2,
  Puzzels: Puzzle,
  Educatief: GraduationCap,
};

const CATEGORY_IMAGES: Record<string, string> = {
  Bordspellen: "/images/categories/bordspellen.jpg",
  Poppen: "/images/categories/poppen.jpg",
  Knutsel: "/images/categories/knutsel.jpg",
  "Houten speelgoed": "/images/categories/houten-speelgoed.jpg",
  Knuffels: "/images/categories/knuffels.jpg",
  Squishy: "/images/categories/squishy.jpg",
  Voertuigen: "/images/categories/voertuigen.jpg",
  Babys: "/images/categories/babys.jpg",
  Jongens: "/images/categories/jongens.jpg",
  Meiden: "/images/categories/meiden.jpg",
  Puzzels: "/images/categories/puzzels.jpg",
  Educatief: "/images/categories/educatief.jpg",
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
  ...CATEGORY_OPTIONS.map((param) => ({
    icon: CATEGORY_ICONS[param] ?? Tag,
    title: categoryLabel(param),
    param,
    image: CATEGORY_IMAGES[param],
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
      autoScroll
      autoScrollMode="marquee"
      marqueeSpeed={MARQUEE_SPEED}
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
    image: "/images/promo/nieuw-binnen.jpg",
    /** Square portrait — bias slightly up so face + toy stay in frame */
    objectPosition: "object-[center_30%]",
    search: { badge: "Nieuw", sort: "nieuw" as const },
  },
  {
    eyebrow: "Seizoen",
    title: "Feestdagen",
    desc: "Cadeaus & decoratie",
    image: "/images/promo/feestdagen.jpg",
    /** Keep boys + train in frame (subjects sit lower in the photo) */
    objectPosition: "object-[center_70%]",
    search: { badge: "Feestdagen" },
  },
];

function PromoTiles({ id }: { id?: string }) {
  return (
    <section id={id} className="relative scroll-mt-28 overflow-hidden px-4 py-8 sm:px-6 lg:px-8">
      <SectionAccents items={ACCENTS_PROMOS} />
      <div className="relative z-10 mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
        {PROMOS.map(({ eyebrow, title, desc, image, objectPosition, search }) => (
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
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover ${objectPosition} transition-transform duration-500 group-hover:scale-105`}
            />
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-4/5 bg-gradient-to-t from-brand-green-deep via-brand-green-deep/70 to-transparent"
            />
            <div className="relative">
              <span className="inline-block rounded-full bg-brand-cream/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-cream/90 backdrop-blur-sm">
                {eyebrow}
              </span>
              <h3 className="mt-3 font-hero text-3xl font-bold leading-tight text-brand-cream drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] sm:text-4xl">
                {title}
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-brand-cream/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)]">
                {desc}
              </p>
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

/* ---------- Brands showcase ---------- */
const BRANDS = [
  { name: "SES Creative", image: "/images/brands/ses-creative.jpg" },
  { name: "Jumbo", image: "/images/brands/jumbo.png" },
  { name: "Disney", image: "/images/brands/disney.png" },
  { name: "Totum", image: "/images/brands/totum.png" },
  { name: "BLDR", image: "/images/brands/bldr.png" },
  { name: "Woodyland", image: "/images/brands/woodyland.png" },
  { name: "Toi-Toys", image: "/images/brands/toi-toys.png" },
  { name: "Squishmallows", image: "/images/brands/squishmallows.png" },
  { name: "Craft Blocks", image: "/images/brands/craft-blocks.webp" },
] as const;

function BrandsCarousel() {
  return (
    <Carousel
      eyebrow="Merken"
      title="Merken in onze winkel"
      autoScroll
      autoScrollMode="marquee"
      marqueeSpeed={MARQUEE_SPEED}
      accents={ACCENTS_BRANDS}
    >
      {BRANDS.map(({ name, image }) => (
        <Link
          key={name}
          to="/assortiment"
          search={{ merk: name }}
          aria-label={name}
          className="flex h-24 w-36 shrink-0 snap-start items-center justify-center transition-transform duration-300 hover:-translate-y-1 sm:h-28 sm:w-44"
        >
          <img
            src={image}
            alt={name}
            loading="lazy"
            decoding="async"
            className="max-h-full max-w-full object-contain object-center"
          />
        </Link>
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

function GoogleReviewsCarousel() {
  return (
    <Carousel
      id="google-reviews"
      eyebrow="Google-reviews"
      title="Wat klanten zeggen"
      autoScroll
      autoScrollMode="marquee"
      marqueeSpeed={MARQUEE_SPEED}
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
            Google-review
          </p>
        </article>
      ))}
    </Carousel>
  );
}

/* ---------- FAQ ---------- */
function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="relative scroll-mt-28 overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <SectionAccents items={ACCENTS_FAQ} />
      <div className="relative z-10 mx-auto max-w-3xl">
        <div className="mb-8 text-center sm:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-green-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-green">
            Veelgestelde vragen
          </span>
          <h2 className="mt-2 font-display text-3xl font-black text-brand-green sm:text-4xl">
            Handig om te weten
          </h2>
        </div>

        <ul className="space-y-3">
          {FAQ_ITEMS.map(({ id, question, answer, link }) => {
            const open = openId === id;
            return (
              <li key={id}>
                <div className="overflow-hidden rounded-2xl border border-brand-green/15 bg-brand-cream/80">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`faq-panel-${id}`}
                    id={`faq-trigger-${id}`}
                    onClick={() => setOpenId(open ? null : id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-brand-green-soft/40"
                  >
                    <span className="font-display text-base font-bold text-brand-green sm:text-lg">
                      {question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-brand-green transition-transform duration-300 ${
                        open ? "rotate-180" : ""
                      }`}
                      aria-hidden
                    />
                  </button>
                  <div
                    id={`faq-panel-${id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${id}`}
                    hidden={!open}
                    className="border-t border-brand-green/10 px-5 pb-4 pt-3"
                  >
                    <p className="text-sm font-semibold leading-relaxed text-brand-ink/80 sm:text-base">
                      {answer}
                    </p>
                    {link ? (
                      <Link
                        to={link.to}
                        className="mt-3 inline-flex text-sm font-bold text-brand-green underline-offset-2 hover:underline"
                      >
                        {link.label}
                      </Link>
                    ) : null}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
