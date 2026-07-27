import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function ProductGallery({
  images,
  alt,
  badge,
}: {
  images: string[];
  alt: string;
  badge?: string;
}) {
  const list = images.length ? images : ["/images/hero-dumpling.png"];
  const [index, setIndex] = useState(0);
  const current = list[Math.min(index, list.length - 1)]!;

  const prev = () => setIndex((i) => (i - 1 + list.length) % list.length);
  const next = () => setIndex((i) => (i + 1) % list.length);

  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl border-2 border-brand-green/10 bg-white">
        {badge && (
          <span className="absolute left-4 top-4 z-10 rounded-md bg-brand-gold px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-brand-gold-foreground">
            {badge}
          </span>
        )}
        <img src={current} alt={alt} className="aspect-square w-full object-contain p-4 sm:p-6" />
      </div>

      {list.length > 1 && (
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            aria-label="Vorige afbeelding"
            onClick={prev}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-brand-green/15 text-brand-green hover:border-brand-gold"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {list.map((url, i) => (
              <button
                key={`${url}-${i}`}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-white ${
                  i === index ? "border-brand-green" : "border-brand-green/10 hover:border-brand-gold"
                }`}
              >
                <img src={url} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Volgende afbeelding"
            onClick={next}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-brand-green/15 text-brand-green hover:border-brand-gold"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
