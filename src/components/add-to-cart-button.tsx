import { useState } from "react";
import { Check, Minus, Plus, ShoppingBasket } from "lucide-react";
import { useCart } from "@/lib/cart";

export function AddToCartButton({
  variantId,
  disabled,
}: {
  variantId?: string;
  disabled?: boolean;
}) {
  const { addItem, isBusy } = useCart();
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canAdd = Boolean(variantId) && !disabled && !isBusy;

  async function handleAdd() {
    if (!variantId || !canAdd) return;
    setError(null);
    const ok = await addItem(variantId, qty);
    if (!ok) {
      setError("Kon niet toevoegen. Probeer opnieuw.");
      return;
    }
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <div className="w-full max-w-md">
      <div className="flex items-stretch gap-3">
        <div className="inline-flex items-center rounded-full border-2 border-brand-green/20 bg-white shadow-sm">
          <button
            type="button"
            aria-label="Minder"
            disabled={qty <= 1}
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="grid h-12 w-11 place-items-center text-brand-green transition-colors hover:text-brand-green-deep disabled:opacity-30"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-8 text-center text-sm font-black text-brand-ink">{qty}</span>
          <button
            type="button"
            aria-label="Meer"
            onClick={() => setQty((q) => q + 1)}
            className="grid h-12 w-11 place-items-center text-brand-green transition-colors hover:text-brand-green-deep"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          disabled={!canAdd}
          onClick={() => void handleAdd()}
          className={`group relative flex min-w-0 flex-1 items-center justify-center gap-2 overflow-hidden rounded-full bg-brand-green px-5 py-3 text-sm font-bold text-brand-gold shadow-[0_4px_0_0_var(--brand-green-deep)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-green-deep hover:shadow-[0_6px_0_0_var(--brand-green-deep)] active:translate-y-0.5 active:shadow-[0_2px_0_0_var(--brand-green-deep)] disabled:translate-y-0 disabled:opacity-50 disabled:shadow-none ${
            justAdded ? "animate-pulse ring-2 ring-brand-gold ring-offset-2 ring-offset-brand-cream" : ""
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-4 w-4" />
              Toegevoegd
            </>
          ) : (
            <>
              <ShoppingBasket className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
              In winkelmand
            </>
          )}
        </button>
      </div>
      {!variantId && (
        <p className="mt-2 text-xs font-semibold text-brand-ink/50">Koopknop volgt binnenkort</p>
      )}
      {error && <p className="mt-2 text-xs font-semibold text-red-700">{error}</p>}
    </div>
  );
}
