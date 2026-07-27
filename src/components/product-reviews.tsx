import { Star } from "lucide-react";

export const PLACEHOLDER_REVIEWS = [
  {
    name: "Lisa",
    rating: 5,
    text: "Super leuk product, snel klaar om op te halen in de winkel. Aanrader!",
  },
  {
    name: "Mark",
    rating: 4,
    text: "Mooie kwaliteit en leuk voor een cadeautje. Kom zeker terug.",
  },
  {
    name: "Sanne",
    rating: 5,
    text: "De kids zijn er blij mee. Fijne service van De Blije Knip.",
  },
];

export function getPlaceholderReviewSummary(): { average: number; count: number } {
  const count = PLACEHOLDER_REVIEWS.length;
  const average =
    count === 0
      ? 0
      : PLACEHOLDER_REVIEWS.reduce((sum, r) => sum + r.rating, 0) / count;
  return { average, count };
}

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
  return (
    <section className="mt-12 border-t border-brand-green/10 pt-10">
      <h2 className="font-display text-2xl font-black text-brand-green sm:text-3xl">Reviews</h2>
      <p className="mt-2 text-sm font-semibold text-brand-ink/50">
        Voorbeeldreviews — live klantreviews volgen later.
      </p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-3">
        {PLACEHOLDER_REVIEWS.map((r) => (
          <li
            key={r.name}
            className="rounded-2xl border-2 border-brand-green/10 bg-white/80 p-5 shadow-sm"
          >
            <AverageStars average={r.rating} />
            <p className="mt-3 text-sm font-semibold leading-relaxed text-brand-ink/75">{r.text}</p>
            <p className="mt-3 text-xs font-bold uppercase tracking-wider text-brand-green">
              {r.name}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
