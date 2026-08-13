import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { BadgeCheck, Star } from "lucide-react";
import { getFeaturedGoogleReviews } from "@/data/google-reviews";
import { useAutoScroll } from "@/hooks/use-auto-scroll";

/** Filled / half / empty stars from a 0–5 average. */
export function AverageStars({
  average,
  size = "sm",
}: {
  average: number;
  size?: "sm" | "md";
}) {
  const cls = size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";

  return (
    <div className="flex items-center gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = average - i;
        if (fill >= 0.75) {
          return <Star key={i} className={`${cls} fill-brand-gold text-brand-gold`} />;
        }
        if (fill >= 0.25) {
          return (
            <span key={i} className={`relative inline-block ${cls}`}>
              <Star className={`${cls} text-brand-ink/20`} />
              <span className="absolute inset-0 overflow-hidden" style={{ width: "50%" }}>
                <Star className={`${cls} fill-brand-gold text-brand-gold`} />
              </span>
            </span>
          );
        }
        return <Star key={i} className={`${cls} text-brand-ink/20`} />;
      })}
    </div>
  );
}

export function ProductReviews() {
  const reviews = getFeaturedGoogleReviews(4);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const { pause, resume, resumeSoon } = useAutoScroll(scrollerRef, true);

  return (
    <section
      className="mt-12 border-t border-brand-green/10 pt-10"
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-black text-brand-green sm:text-3xl">Reviews</h2>
          <p className="mt-2 text-sm font-semibold text-brand-ink/50">
            Google-reviews van de winkel
          </p>
        </div>
        <Link
          to="/"
          hash="google-reviews"
          className="text-sm font-bold text-brand-green underline-offset-2 hover:underline"
        >
          Meer reviews
        </Link>
      </div>
      <div
        ref={scrollerRef}
        onPointerDown={pause}
        onPointerUp={resumeSoon}
        className="mt-5 -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((r) => (
          <article
            key={r.name}
            className="w-64 shrink-0 snap-start rounded-2xl border-2 border-brand-green/10 bg-white/80 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-0.5 sm:w-72"
          >
            <AverageStars average={r.rating} />
            <p className="mt-2 line-clamp-4 text-sm font-medium leading-relaxed text-brand-ink/75">
              {r.text}
            </p>
            <p className="mt-2 text-xs font-bold uppercase tracking-wider text-brand-green">
              {r.name}
            </p>
            <p className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-brand-ink/45">
              <BadgeCheck className="h-3.5 w-3.5 text-brand-green" aria-label="Google-review" />
              Google · {r.when}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
