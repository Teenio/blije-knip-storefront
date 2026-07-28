import { useEffect, useState } from "react";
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
      <p className="mt-3 h-6 w-48 animate-pulse rounded-md bg-brand-green/10" aria-hidden />
    );
  }

  if (status.kind === "fallback") {
    return <p className="mt-3 text-sm font-semibold text-brand-ink/50">{status.message}</p>;
  }

  if (status.kind === "denied") {
    return (
      <p className="mt-3 text-sm font-semibold text-brand-ink/50">
        Voorraadinfo niet beschikbaar
        {import.meta.env.DEV ? (
          <span className="mt-1 block text-xs font-medium text-amber-700/80">
            Dev: enable Headless product inventory permission and refresh VITE_SHOPIFY_STOREFRONT_TOKEN
          </span>
        ) : null}
      </p>
    );
  }

  if (status.kind === "soldOut") {
    return (
      <p className="mt-3 flex items-center gap-2.5 text-base font-bold text-brand-ink/55">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-red-500" aria-hidden />
        Uitverkocht
      </p>
    );
  }

  const label =
    status.quantity != null ? `${status.quantity} beschikbaar` : "Op voorraad";

  return (
    <p className="mt-3 flex items-center gap-2.5 text-base font-bold text-brand-green">
      <span
        className={`h-2.5 w-2.5 shrink-0 rounded-full ${stockDotClass(status.quantity)}`}
        aria-hidden
      />
      {label}
    </p>
  );
}
