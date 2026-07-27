import { useEffect, useState } from "react";
import { fetchProductAvailability, hasShopifyConfig } from "@/lib/shopify";

type Status =
  | { kind: "loading" }
  | { kind: "fallback"; message: string }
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
      <p className="mt-3 h-5 w-44 animate-pulse rounded bg-brand-green/10 text-sm" aria-hidden />
    );
  }

  if (status.kind === "fallback") {
    return <p className="mt-3 text-sm font-semibold text-brand-ink/50">{status.message}</p>;
  }

  if (status.kind === "soldOut") {
    return (
      <p className="mt-3 flex items-center gap-2 text-sm font-bold text-brand-ink/55">
        <span className="h-2 w-2 shrink-0 rounded-full bg-red-500" aria-hidden />
        Uitverkocht
      </p>
    );
  }

  const label =
    status.quantity != null ? `Nog ${status.quantity} op voorraad` : "Op voorraad";

  return (
    <p className="mt-3 flex items-center gap-2 text-sm font-bold text-brand-ink/80">
      <span
        className={`h-2 w-2 shrink-0 rounded-full ${stockDotClass(status.quantity)}`}
        aria-hidden
      />
      {label}
    </p>
  );
}
