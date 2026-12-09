import { Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Heart, ShoppingBasket } from "lucide-react";
import { formatPrice, productBadges, type Product } from "@/data/catalog";
import { ProductBadgeSlider } from "@/components/product-badge-slider";
import { useFavorites } from "@/lib/favorites";

const CYCLE_MS = 3000;

export function ProductCard({ product, className = "" }: { product: Product; className?: string }) {
  const { name, price, oldPrice, image } = product;
  const badges = productBadges(product);
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(product.id);

  const gallery = useMemo(
    () => (product.images?.length ? product.images : [image]).filter(Boolean),
    [product.images, image],
  );
  const multi = gallery.length > 1;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    setIndex(0);
  }, [product.id]);

  useEffect(() => {
    if (!multi || paused || reduceMotion) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % gallery.length);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [multi, paused, reduceMotion, gallery.length]);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-3xl border-2 border-brand-green/10 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-gold hover:shadow-xl ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Link
        to="/product/$id"
        params={{ id: product.id }}
        className="relative block aspect-square overflow-hidden bg-white"
      >
        {gallery.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={name}
            loading={i === 0 ? "lazy" : "eager"}
            className={`absolute inset-0 h-full w-full object-contain p-3 transition-opacity duration-500 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        {badges.length > 0 ? (
          <div className="absolute left-3 top-3 z-10">
            <ProductBadgeSlider badges={badges} shape="pill" />
          </div>
        ) : null}
        <button
          type="button"
          aria-label={saved ? "Verwijder uit favorieten" : "Toevoegen aan favorieten"}
          aria-pressed={saved}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite({
              id: product.id,
              name: product.name,
              price: product.price,
              image: product.image,
            });
          }}
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-brand-cream text-brand-green shadow-md transition-colors hover:bg-brand-gold hover:text-brand-gold-foreground"
        >
          <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
        </button>
        {multi && !reduceMotion ? (
          <div
            aria-hidden
            className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 gap-1.5"
          >
            {gallery.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 w-1.5 rounded-full transition-colors ${
                  i === index ? "bg-brand-green" : "bg-brand-green/25"
                }`}
              />
            ))}
          </div>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <Link
          to="/product/$id"
          params={{ id: product.id }}
          className="line-clamp-2 min-h-[2.75rem] text-sm font-bold text-brand-ink transition-colors hover:text-brand-green"
        >
          {name}
        </Link>
        <div className="mt-3 flex items-end justify-between">
          <div className="flex items-baseline gap-2">
            {oldPrice && (
              <span className="text-xs font-bold text-brand-ink/40 line-through">
                {formatPrice(oldPrice)}
              </span>
            )}
            <span className="font-display text-2xl font-black text-brand-green">
              {formatPrice(price)}
            </span>
          </div>
          <button
            type="button"
            aria-label="In winkelmand"
            className="grid h-10 w-10 place-items-center rounded-full bg-brand-green text-brand-gold transition-all hover:-translate-y-0.5 hover:bg-brand-green-deep"
          >
            <ShoppingBasket className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
