import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductBadgeSlider } from "@/components/product-badge-slider";

const SWIPE_THRESHOLD = 40;

export function ProductGallery({
  images,
  alt,
  badge,
  badges,
}: {
  images: string[];
  alt: string;
  badge?: string;
  badges?: string[];
}) {
  const list = images.filter(Boolean);
  const [index, setIndex] = useState(0);
  const current = list.length ? list[Math.min(index, list.length - 1)]! : null;
  const badgeList = badges?.length ? badges : badge ? [badge] : [];
  const pointerStartX = useRef<number | null>(null);

  const prev = () => {
    if (list.length < 2) return;
    setIndex((i) => (i - 1 + list.length) % list.length);
  };
  const next = () => {
    if (list.length < 2) return;
    setIndex((i) => (i + 1) % list.length);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (list.length < 2) return;
    pointerStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current == null || list.length < 2) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD) return;
    if (delta < 0) next();
    else prev();
  };

  const onPointerCancel = () => {
    pointerStartX.current = null;
  };

  return (
    <div>
      <div
        className="relative touch-pan-y overflow-hidden rounded-3xl border-2 border-brand-green/10 bg-white"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      >
        {badgeList.length > 0 ? (
          <div className="pointer-events-none absolute left-4 top-4 z-10">
            <ProductBadgeSlider badges={badgeList} shape="rounded" />
          </div>
        ) : null}
        {current ? (
          <img
            src={current}
            alt={alt}
            draggable={false}
            className="aspect-square w-full select-none object-contain p-4 sm:p-6"
          />
        ) : (
          <div className="grid aspect-square w-full place-items-center bg-brand-cream/60">
            <p className="text-sm font-semibold text-brand-ink/40">Geen afbeelding</p>
          </div>
        )}
      </div>

      {list.length > 1 && (
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            aria-label="Vorige afbeelding"
            onClick={prev}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-brand-green/15 text-brand-green hover:border-brand-gold sm:h-9 sm:w-9"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {list.map((url, i) => (
              <button
                key={`${url}-${i}`}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-white p-1 ${
                  i === index ? "border-brand-green" : "border-brand-green/10 hover:border-brand-gold"
                }`}
              >
                <img
                  src={url}
                  alt=""
                  draggable={false}
                  className="h-full w-full select-none object-contain"
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Volgende afbeelding"
            onClick={next}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-brand-green/15 text-brand-green hover:border-brand-gold sm:h-9 sm:w-9"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
