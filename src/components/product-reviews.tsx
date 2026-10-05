import { Star } from "lucide-react";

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

export function ProductReviews({ productName }: { productName?: string }) {
  return (
    <section className="mt-12 border-t border-brand-green/10 pt-10">
      <h2 className="font-display text-2xl font-black text-brand-green sm:text-3xl">Reviews</h2>
      <p className="mt-2 text-sm font-semibold text-brand-ink/50">
        {productName
          ? `Nog geen reviews voor ${productName}.`
          : "Nog geen reviews voor dit product."}
      </p>
    </section>
  );
}
