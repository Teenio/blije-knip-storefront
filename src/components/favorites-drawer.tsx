import { Link } from "@tanstack/react-router";
import { Heart, X } from "lucide-react";
import { formatPrice } from "@/data/catalog";
import { useFavorites } from "@/lib/favorites";

export function FavoritesDrawer() {
  const { isOpen, close, items, removeFavorite } = useFavorites();

  return (
    <div
      className={`fixed inset-0 z-50 ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        aria-label="Sluit favorieten"
        onClick={close}
        className={`absolute inset-0 bg-brand-ink/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Favorieten"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-brand-cream shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-brand-green/10 px-5 py-4">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-brand-green" />
            <h2 className="font-display text-xl font-black text-brand-green">Favorieten</h2>
          </div>
          <button
            type="button"
            aria-label="Sluiten"
            onClick={close}
            className="grid h-10 w-10 place-items-center rounded-full text-brand-green transition-colors hover:bg-brand-green-soft"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <Heart className="h-12 w-12 text-brand-green/30" />
            <p className="text-sm font-semibold text-brand-ink/60">Nog geen favorieten.</p>
            <Link
              to="/assortiment"
              onClick={close}
              className="rounded-full bg-brand-green px-5 py-2.5 text-sm font-bold text-brand-gold transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Naar assortiment
            </Link>
          </div>
        ) : (
          <ul className="flex-1 space-y-3 overflow-y-auto px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex gap-3 rounded-2xl border border-brand-green/10 bg-white/80 p-3"
              >
                <Link
                  to="/product/$id"
                  params={{ id: item.id }}
                  onClick={close}
                  className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white"
                >
                  <img src={item.image} alt="" className="h-full w-full object-contain p-1" />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link
                    to="/product/$id"
                    params={{ id: item.id }}
                    onClick={close}
                    className="line-clamp-2 text-sm font-bold text-brand-ink hover:text-brand-green"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-sm font-black text-brand-green">
                    {formatPrice(item.price)}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeFavorite(item.id)}
                    className="mt-2 text-xs font-bold text-brand-ink/45 underline-offset-2 hover:text-brand-green hover:underline"
                  >
                    Verwijder
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </div>
  );
}
