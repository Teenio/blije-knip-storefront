import { useEffect, useState, type ReactNode } from "react";
import { fetchProductAvailability, hasShopifyConfig } from "@/lib/shopify";

type Status =
  | { kind: "loading" }
  | { kind: "fallback"; message: string }
  | { kind: "denied" }
  | { kind: "inStock"; quantity: number | null }
  | { kind: "soldOut" };

function stockDotClass(quantity: number | null): string {
  if (quantity == null) return "bg-emerald-500";
  if (quantity >= 10) return "bg-emerald-500";
  if (quantity >= 4) return "bg-amber-400";
  return "bg-red-500";
}

function StockRow({
  children,
  tone = "default",
}: {
  children: ReactNode;
  tone?: "default" | "soldOut" | "muted";
}) {
  const toneClass =
    tone === "soldOut"
      ? "border-red-200 bg-red-50/80 text-brand-ink/55"
      : tone === "muted"
        ? "border-brand-green/10 bg-brand-cream/80 text-brand-ink/50"
        : "border-brand-green/20 bg-brand-green-soft/50 text-brand-green";

  return (
    <div
      className={`mt-3 flex items-center gap-2.5 rounded-2xl border-2 px-4 py-3 text-base font-bold ${toneClass}`}
    >
      {children}
    </div>
  );
}

export function StockBadge({ shopifyProductId }: { shopifyProductId?: string }) {
  const [status, setStatus] = useState<Status>({ kind: "loading" });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!shopifyProductId) {
        setStatus({ kind: "fallback", message: "Voorraad volgt binnenkort" });
        return;
      }
      if (!hasShopifyConfig()) {
        setStatus({ kind: "fallback", message: "Voorraad volgt binnenkort" });
        return;
      }

      setStatus({ kind: "loading" });
      const result = await fetchProductAvailability(shopifyProductId);
      if (cancelled) return;

      if (!result) {
        setStatus({ kind: "fallback", message: "Voorraad volgt binnenkort" });
        return;
      }

      if (result.inventoryAccessDenied) {
        setStatus({ kind: "denied" });
        return;
      }

      if (!result.availableForSale || result.quantityAvailable === 0) {
        setStatus({ kind: "soldOut" });
        return;
      }

      setStatus({ kind: "inStock", quantity: result.quantityAvailable });
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [shopifyProductId]);

  if (status.kind === "loading") {
    return (
      <div className="mt-3 h-12 w-full max-w-xs animate-pulse rounded-2xl bg-brand-green/10" aria-hidden />
    );
  }

  if (status.kind === "fallback") {
    return (
      <StockRow tone="muted">
        <span>{status.message}</span>
      </StockRow>
    );
  }

  if (status.kind === "denied") {
    return (
      <StockRow tone="muted">
        <span>
          Voorraadinfo niet beschikbaar
          {import.meta.env.DEV ? (
            <span className="mt-1 block text-xs font-medium text-amber-700/80">
              Dev: enable Headless product inventory permission and refresh
              VITE_SHOPIFY_STOREFRONT_TOKEN
            </span>
          ) : null}
        </span>
      </StockRow>
    );
  }

  if (status.kind === "soldOut") {
    return (
      <StockRow tone="soldOut">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-red-500" aria-hidden />
        Uitverkocht
      </StockRow>
    );
  }

  const label =
    status.quantity != null ? `Nog ${status.quantity} beschikbaar` : "Op voorraad";
  const lowStock =
    status.quantity != null && status.quantity >= 1 && status.quantity < 10;

  return (
    <StockRow>
      <span
        className={`h-2.5 w-2.5 shrink-0 rounded-full ${stockDotClass(status.quantity)}${
          lowStock
            ? " motion-safe:animate-[stockHeartbeat_1.4s_ease-in-out_infinite]"
            : ""
        }`}
        aria-hidden
      />
      {label}
    </StockRow>
  );
}
