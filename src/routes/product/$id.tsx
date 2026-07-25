import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Footer, Header, TopBar } from "@/components/site-chrome";
import { StockBadge } from "@/components/stock-badge";
import { ShopifyBuyButton } from "@/components/shopify-buy-button";
import { CatalogStatusMessage } from "@/components/catalog-status";
import { formatPrice } from "@/data/catalog";
import { useShopifyProductByHandle } from "@/hooks/use-shopify-products";
import { hasShopifyConfig } from "@/lib/shopify";

export const Route = createFileRoute("/product/$id")({
  component: ProductPage,
});

function ProductPage() {
  const { id } = Route.useParams();
  const { data: product, isLoading, isError, error } = useShopifyProductByHandle(id);

  if (!hasShopifyConfig() || isLoading || isError) {
    return (
      <div className="min-h-screen bg-brand-cream text-brand-ink">
        <TopBar />
        <Header />
        <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <CatalogStatusMessage
            isLoading={isLoading}
            isError={isError}
            error={error instanceof Error ? error : null}
          />
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-brand-cream text-brand-ink">
        <TopBar />
        <Header />
        <main className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
          <h1 className="font-display text-3xl font-black text-brand-green">
            Product niet gevonden
          </h1>
          <p className="mt-3 text-sm font-semibold text-brand-ink/60">
            Dit artikel staat niet in Shopify of is niet beschikbaar voor de storefront.
          </p>
          <Link
            to="/assortiment"
            className="mt-8 inline-flex rounded-full bg-brand-green px-6 py-3 text-sm font-bold text-brand-gold transition-colors hover:bg-brand-green-deep"
          >
            Terug naar assortiment
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-cream text-brand-ink">
      <TopBar />
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-brand-ink/60">
          <Link to="/" className="hover:text-brand-green">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/assortiment" className="hover:text-brand-green">
            Assortiment
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-brand-green">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <div className="overflow-hidden rounded-3xl border-2 border-brand-green/10 bg-white shadow-sm">
              <img
                src={product.image}
                alt={product.name}
                className="aspect-square w-full object-cover"
              />
            </div>
            <StockBadge shopifyProductId={product.shopifyProductId} />
          </div>

          <div>
            {product.tag && (
              <span className="inline-block rounded-full bg-brand-gold px-3 py-1 text-[10px] font-black uppercase tracking-wider text-brand-gold-foreground">
                {product.tag}
              </span>
            )}
            <h1 className="mt-3 font-display text-3xl font-black text-brand-green sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 text-sm font-semibold text-brand-ink/55">
              {product.category}
              {product.age ? ` · ${product.age}` : null}
            </p>

            <div className="mt-5 flex items-baseline gap-3">
              {product.oldPrice != null && (
                <span className="text-lg font-bold text-brand-ink/35 line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
              <span className="font-display text-4xl font-black text-brand-green">
                {formatPrice(product.price)}
              </span>
            </div>

            {product.description && (
              <p className="mt-6 max-w-prose text-base font-medium leading-relaxed text-brand-ink/75">
                {product.description}
              </p>
            )}

            <div className="mt-8">
              <ShopifyBuyButton shopifyProductId={product.shopifyProductId} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
