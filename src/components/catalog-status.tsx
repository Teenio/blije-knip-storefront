import { Link } from "@tanstack/react-router";
import { hasShopifyConfig } from "@/lib/shopify";

export function CatalogStatusMessage({
  isLoading,
  isError,
  error,
  empty,
  emptyHint = "Voeg in Shopify de tag showcase:assortiment of showcase:home toe aan producten.",
}: {
  isLoading?: boolean;
  isError?: boolean;
  error?: Error | null;
  empty?: boolean;
  emptyHint?: string;
}) {
  if (!hasShopifyConfig()) {
    return (
      <div className="rounded-3xl border-2 border-brand-green/15 bg-white/70 px-6 py-10 text-center">
        <p className="font-display text-xl font-black text-brand-green">
          Shopify niet geconfigureerd
        </p>
        <p className="mt-2 text-sm font-semibold text-brand-ink/60">
          Zet VITE_SHOPIFY_STORE_DOMAIN en VITE_SHOPIFY_STOREFRONT_TOKEN in je .env bestand.
        </p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="rounded-3xl border-2 border-brand-green/10 bg-white/50 px-6 py-10 text-center">
        <p className="text-sm font-bold text-brand-ink/50">Producten laden…</p>
      </div>
    );
  }

  if (isError) {
    const notConfigured = error?.message === "SHOPIFY_NOT_CONFIGURED";
    return (
      <div className="rounded-3xl border-2 border-brand-green/15 bg-white/70 px-6 py-10 text-center">
        <p className="font-display text-xl font-black text-brand-green">
          {notConfigured ? "Shopify niet geconfigureerd" : "Producten konden niet worden geladen"}
        </p>
        <p className="mt-2 text-sm font-semibold text-brand-ink/60">
          {notConfigured
            ? "Controleer je .env Shopify-instellingen."
            : "Controleer je Storefront-token en of producten gepubliceerd zijn naar het verkoopkanaal."}
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full bg-brand-green px-5 py-2.5 text-sm font-bold text-brand-gold"
        >
          Terug naar home
        </Link>
      </div>
    );
  }

  if (empty) {
    return (
      <div className="rounded-3xl border-2 border-dashed border-brand-green/20 bg-white/40 px-6 py-10 text-center">
        <p className="font-display text-xl font-black text-brand-green">Nog geen producten</p>
        <p className="mt-2 text-sm font-semibold text-brand-ink/60">{emptyHint}</p>
      </div>
    );
  }

  return null;
}
