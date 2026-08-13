import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Gift, Minus, Plus, ShoppingBasket, Truck, X } from "lucide-react";
import { formatPrice } from "@/data/catalog";
import {
  findWrapLine,
  FREE_SHIPPING_THRESHOLD,
  getWrapProductId,
  getWrapVariants,
  isWrapVariantId,
  useCart,
  wrapLabelForVariantId,
  type WrapVariant,
} from "@/lib/cart";
import { fetchWrapVariants } from "@/lib/shopify";

function FreeShippingBar({ subtotal }: { subtotal: number }) {
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD);
  const reached = remaining <= 0;

  return (
    <div className="rounded-2xl border border-brand-green/10 bg-brand-green-soft/40 px-4 py-3">
      <div className="flex items-center gap-2 text-sm font-bold text-brand-green">
        <Truck className="h-4 w-4 shrink-0" />
        {reached ? (
          <span>Je hebt gratis verzending!</span>
        ) : (
          <span>Nog {formatPrice(remaining)} tot gratis verzending</span>
        )}
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-brand-cream">
        <div
          className="h-full rounded-full bg-brand-gold transition-[width] duration-500 ease-out"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
    </div>
  );
}

export function CartDrawer() {
  const {
    isOpen,
    close,
    lines,
    subtotal,
    itemCount,
    checkoutUrl,
    isBusy,
    addItem,
    updateQty,
    removeLine,
  } = useCart();

  const [liveWrapVariants, setLiveWrapVariants] = useState<WrapVariant[]>(() => getWrapVariants());
  const [wrapOn, setWrapOn] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const productId = getWrapProductId();
    if (!productId) return;
    let cancelled = false;
    void fetchWrapVariants(productId)
      .then((list) => {
        if (cancelled || list.length === 0) return;
        setLiveWrapVariants(list);
      })
      .catch(() => {
        /* keep env JSON / legacy ID fallback */
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  const wrapVariants = liveWrapVariants.length > 0 ? liveWrapVariants : getWrapVariants();
  const defaultWrapVariantId = wrapVariants[0]?.variantId ?? null;
  const wrapLine = findWrapLine(lines, wrapVariants);
  const selectedWrapVariantId = wrapLine?.merchandise.id ?? defaultWrapVariantId;
  const hasNonWrapItems = lines.some((line) => !isWrapVariantId(line.merchandise.id, wrapVariants));
  const showWrapOption = wrapVariants.length > 0 && hasNonWrapItems;
  const wrapEnabled = wrapOn || Boolean(wrapLine);
  const showStylePicker = showWrapOption && wrapVariants.length > 1 && wrapEnabled;

  const toggleWrap = async () => {
    if (!defaultWrapVariantId || isBusy) return;
    if (wrapEnabled) {
      setWrapOn(false);
      if (wrapLine) await removeLine(wrapLine.id);
    } else {
      setWrapOn(true);
      await addItem(selectedWrapVariantId ?? defaultWrapVariantId, 1);
    }
  };

  const selectWrapStyle = async (variantId: string) => {
    if (isBusy || !variantId) return;
    if (wrapLine?.merchandise.id === variantId) return;
    setWrapOn(true);
    if (wrapLine) {
      await removeLine(wrapLine.id);
    }
    await addItem(variantId, 1);
  };

  return (
    <div
      className={`fixed inset-0 z-50 ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        aria-label="Sluit winkelmand"
        onClick={close}
        className={`absolute inset-0 bg-brand-ink/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Winkelmand"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-brand-cream shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-brand-green/10 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBasket className="h-5 w-5 text-brand-green" />
            <h2 className="font-display text-xl font-black text-brand-green">
              Winkelmand
              {itemCount > 0 ? (
                <span className="ml-2 text-base font-bold text-brand-ink/50">({itemCount})</span>
              ) : null}
            </h2>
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

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <ShoppingBasket className="h-12 w-12 text-brand-green/30" />
            <p className="text-sm font-semibold text-brand-ink/60">Je winkelmand is leeg</p>
            <Link
              to="/assortiment"
              onClick={close}
              className="rounded-full bg-brand-green px-5 py-2.5 text-sm font-bold text-brand-gold transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Naar assortiment
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              {lines.map((line) => {
                const isWrap = isWrapVariantId(line.merchandise.id, wrapVariants);
                const title = line.merchandise.product.title;
                const motifLabel = isWrap
                  ? wrapLabelForVariantId(line.merchandise.id, wrapVariants) ??
                    (line.merchandise.title !== "Default Title" ? line.merchandise.title : null)
                  : null;
                const variantLabel =
                  !isWrap &&
                  line.merchandise.title &&
                  line.merchandise.title !== "Default Title"
                    ? line.merchandise.title
                    : null;
                const image = line.merchandise.image?.url;
                const lineTotal = Number(line.cost.totalAmount.amount);

                if (isWrap) {
                  return (
                    <li
                      key={line.id}
                      className="flex items-center gap-3 rounded-2xl border border-brand-gold/30 bg-brand-gold-soft/40 p-3"
                    >
                      <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-brand-cream text-brand-green">
                        <Gift className="h-6 w-6" aria-hidden />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-brand-ink">{title}</p>
                        {motifLabel ? (
                          <p className="text-xs font-semibold text-brand-ink/55">{motifLabel}</p>
                        ) : null}
                        <p className="text-sm font-black text-brand-green">
                          {formatPrice(lineTotal)}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void removeLine(line.id)}
                        className="text-xs font-bold text-brand-ink/45 underline-offset-2 hover:text-brand-green hover:underline disabled:opacity-40"
                      >
                        Verwijder
                      </button>
                    </li>
                  );
                }

                return (
                  <li
                    key={line.id}
                    className="flex gap-3 rounded-2xl border border-brand-green/10 bg-white/80 p-3"
                  >
                    <Link
                      to="/product/$id"
                      params={{ id: line.merchandise.product.handle }}
                      onClick={close}
                      className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white"
                    >
                      {image ? (
                        <img src={image} alt="" className="h-full w-full object-contain p-1" />
                      ) : null}
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link
                        to="/product/$id"
                        params={{ id: line.merchandise.product.handle }}
                        onClick={close}
                        className="line-clamp-2 text-sm font-bold text-brand-ink hover:text-brand-green"
                      >
                        {title}
                      </Link>
                      {variantLabel ? (
                        <p className="mt-0.5 text-xs font-semibold text-brand-ink/45">
                          {variantLabel}
                        </p>
                      ) : null}
                      <p className="mt-1 text-sm font-black text-brand-green">
                        {formatPrice(lineTotal)}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-full border-2 border-brand-green/15 bg-white">
                          <button
                            type="button"
                            aria-label="Minder"
                            disabled={isBusy}
                            onClick={() => void updateQty(line.id, line.quantity - 1)}
                            className="grid h-8 w-8 place-items-center text-brand-green disabled:opacity-40"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-6 text-center text-sm font-bold">{line.quantity}</span>
                          <button
                            type="button"
                            aria-label="Meer"
                            disabled={isBusy}
                            onClick={() => void updateQty(line.id, line.quantity + 1)}
                            className="grid h-8 w-8 place-items-center text-brand-green disabled:opacity-40"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void removeLine(line.id)}
                          className="text-xs font-bold text-brand-ink/45 underline-offset-2 hover:text-brand-green hover:underline disabled:opacity-40"
                        >
                          Verwijder
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="space-y-4 border-t border-brand-green/10 bg-white/60 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {showWrapOption ? (
                <div
                  className={`rounded-2xl border-2 border-brand-green/15 bg-brand-cream px-4 py-3 ${
                    isBusy ? "opacity-60" : ""
                  }`}
                >
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={wrapEnabled}
                      disabled={isBusy}
                      onChange={() => void toggleWrap()}
                      className="mt-1 h-4 w-4 accent-brand-green"
                    />
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 text-sm font-bold text-brand-ink">
                        <Gift className="h-4 w-4 shrink-0 text-brand-green" aria-hidden />
                        Versierpapier (+ €0,50)
                      </span>
                      <span className="mt-0.5 block text-xs font-semibold text-brand-ink/55">
                        Laat je bestelling inpakken met versierpapier.
                      </span>
                    </span>
                  </label>
                  {showStylePicker ? (
                    <fieldset className="mt-3 border-t border-brand-green/10 pt-3">
                      <legend className="text-xs font-bold uppercase tracking-wider text-brand-ink/50">
                        Motief
                      </legend>
                      <div className="mt-2 flex flex-col gap-2">
                        {wrapVariants.map(({ label, variantId }) => (
                          <label
                            key={variantId}
                            className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-brand-ink"
                          >
                            <input
                              type="radio"
                              name="wrap-motif"
                              value={variantId}
                              checked={selectedWrapVariantId === variantId}
                              disabled={isBusy}
                              onChange={() => void selectWrapStyle(variantId)}
                              className="accent-brand-green"
                            />
                            {label}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  ) : null}
                </div>
              ) : null}

              <FreeShippingBar subtotal={subtotal} />
              <div className="flex items-center justify-between text-sm font-bold">
                <span className="text-brand-ink/60">Subtotaal</span>
                <span className="font-display text-xl font-black text-brand-ink">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <button
                type="button"
                disabled={!checkoutUrl || isBusy}
                onClick={() => {
                  if (checkoutUrl) window.location.href = checkoutUrl;
                }}
                className="w-full rounded-full bg-brand-green px-6 py-3.5 text-sm font-bold text-brand-gold shadow-md transition-all duration-200 hover:bg-brand-green-deep hover:shadow-lg active:scale-[0.98] disabled:opacity-50"
              >
                Afrekenen
              </button>
              <button
                type="button"
                onClick={close}
                className="w-full text-center text-sm font-bold text-brand-ink/55 transition-colors hover:text-brand-green"
              >
                Verder winkelen
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
