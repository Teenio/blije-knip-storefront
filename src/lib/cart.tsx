import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  addCartLines,
  createCart,
  fetchCart,
  removeCartLines,
  updateCartLines,
  type ShopifyCart,
  type ShopifyCartLine,
} from "@/lib/shopify";

const CART_ID_KEY = "blije-knip-cart-id";
export const FREE_SHIPPING_THRESHOLD = 100;

export type WrapVariant = { label: string; variantId: string };

export function getWrapProductId(): string | null {
  const id = (import.meta.env.VITE_SHOPIFY_WRAP_PRODUCT_ID as string | undefined)?.trim();
  return id || null;
}

export function getWrapVariants(): WrapVariant[] {
  const raw = (import.meta.env.VITE_SHOPIFY_WRAP_VARIANTS as string | undefined)?.trim();
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      const list: WrapVariant[] = [];
      for (const [label, value] of Object.entries(parsed)) {
        if (typeof value === "string" && value.trim()) {
          list.push({ label, variantId: value.trim() });
        }
      }
      if (list.length > 0) return list;
    } catch {
      /* fall through to legacy single ID */
    }
  }
  const legacy = (import.meta.env.VITE_SHOPIFY_WRAP_VARIANT_ID as string | undefined)?.trim();
  if (legacy) return [{ label: "Neutraal", variantId: legacy }];
  return [];
}

/** @deprecated Prefer getWrapVariants(); kept for any single-ID callers */
export function getWrapVariantId(): string | null {
  return getWrapVariants()[0]?.variantId ?? null;
}

export function isWrapVariantId(variantId: string, live?: WrapVariant[]): boolean {
  const list = live?.length ? live : getWrapVariants();
  return list.some((v) => v.variantId === variantId);
}

export function findWrapLine(
  lines: ShopifyCartLine[],
  live?: WrapVariant[],
): ShopifyCartLine | undefined {
  return lines.find((line) => isWrapVariantId(line.merchandise.id, live));
}

export function wrapLabelForVariantId(
  variantId: string,
  live?: WrapVariant[],
): string | undefined {
  const list = live?.length ? live : getWrapVariants();
  return list.find((v) => v.variantId === variantId)?.label;
}

type CartContextValue = {
  cart: ShopifyCart | null;
  lines: ShopifyCartLine[];
  subtotal: number;
  itemCount: number;
  checkoutUrl: string | null;
  isOpen: boolean;
  isBusy: boolean;
  open: () => void;
  close: () => void;
  addItem: (variantId: string, quantity?: number) => Promise<boolean>;
  updateQty: (lineId: string, quantity: number) => Promise<void>;
  removeLine: (lineId: string) => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

function parseAmount(amount: string | undefined): number {
  const n = Number(amount);
  return Number.isFinite(n) ? n : 0;
}

function readStoredCartId(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(CART_ID_KEY);
  } catch {
    return null;
  }
}

function storeCartId(id: string | null) {
  if (typeof window === "undefined") return;
  try {
    if (id) localStorage.setItem(CART_ID_KEY, id);
    else localStorage.removeItem(CART_ID_KEY);
  } catch {
    /* ignore */
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<ShopifyCart | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isBusy, setIsBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function hydrate() {
      const id = readStoredCartId();
      if (!id) return;
      const existing = await fetchCart(id);
      if (cancelled) return;
      if (existing) {
        setCart(existing);
      } else {
        storeCartId(null);
      }
    }
    void hydrate();
    return () => {
      cancelled = true;
    };
  }, []);

  const applyCart = useCallback((next: ShopifyCart | null) => {
    setCart(next);
    storeCartId(next?.id ?? null);
  }, []);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(
    async (variantId: string, quantity = 1): Promise<boolean> => {
      setIsBusy(true);
      try {
        let next: ShopifyCart | null;
        if (cart?.id) {
          next = await addCartLines(cart.id, [{ merchandiseId: variantId, quantity }]);
          if (!next) {
            next = await createCart([{ merchandiseId: variantId, quantity }]);
          }
        } else {
          next = await createCart([{ merchandiseId: variantId, quantity }]);
        }
        if (!next) return false;
        applyCart(next);
        setIsOpen(true);
        return true;
      } finally {
        setIsBusy(false);
      }
    },
    [cart?.id, applyCart],
  );

  const updateQty = useCallback(
    async (lineId: string, quantity: number) => {
      if (!cart?.id) return;
      setIsBusy(true);
      try {
        if (quantity < 1) {
          const next = await removeCartLines(cart.id, [lineId]);
          if (next) applyCart(next);
          return;
        }
        const next = await updateCartLines(cart.id, [{ id: lineId, quantity }]);
        if (next) applyCart(next);
      } finally {
        setIsBusy(false);
      }
    },
    [cart?.id, applyCart],
  );

  const removeLine = useCallback(
    async (lineId: string) => {
      if (!cart?.id) return;
      setIsBusy(true);
      try {
        const next = await removeCartLines(cart.id, [lineId]);
        if (next) applyCart(next);
      } finally {
        setIsBusy(false);
      }
    },
    [cart?.id, applyCart],
  );

  const value = useMemo<CartContextValue>(() => {
    const lines = cart?.lines.nodes ?? [];
    return {
      cart,
      lines,
      subtotal: parseAmount(cart?.cost.subtotalAmount.amount),
      itemCount: cart?.totalQuantity ?? 0,
      checkoutUrl: cart?.checkoutUrl ?? null,
      isOpen,
      isBusy,
      open,
      close,
      addItem,
      updateQty,
      removeLine,
    };
  }, [cart, isOpen, isBusy, open, close, addItem, updateQty, removeLine]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
