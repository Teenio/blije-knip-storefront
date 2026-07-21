import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBasket } from "lucide-react";
import { formatPrice, type Product } from "@/data/catalog";

export function ProductCard({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  const { name, price, oldPrice, tag, image, category } = product;
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-3xl border-2 border-brand-green/10 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-gold hover:shadow-xl ${className}`}
    >
      <Link
        to="/assortiment"
        search={{ categorie: [category] }}
        className="relative block aspect-square overflow-hidden bg-white"
      >
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {tag && (
          <span className="absolute left-3 top-3 rounded-full bg-brand-gold px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-brand-gold-foreground">
            {tag}
          </span>
        )}
        <button
          type="button"
          aria-label="Toevoegen aan favorieten"
          onClick={(e) => e.preventDefault()}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-brand-cream text-brand-green shadow-md transition-colors hover:bg-brand-gold hover:text-brand-gold-foreground"
        >
          <Heart className="h-4 w-4" />
        </button>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <Link
          to="/assortiment"
          search={{ categorie: [category] }}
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
