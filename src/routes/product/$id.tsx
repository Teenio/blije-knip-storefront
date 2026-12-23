import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, Heart, Truck, Store, RotateCcw } from "lucide-react";
import { Footer, Header, PaymentMethodsBadges, TopBar } from "@/components/site-chrome";
import { StockBadge } from "@/components/stock-badge";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { CatalogStatusMessage } from "@/components/catalog-status";
import { ProductGallery } from "@/components/product-gallery";
import { ProductReviews } from "@/components/product-reviews";
import { ProductCard } from "@/components/product-card";
import { formatPrice, getSimilarProducts, isStoreExclusiveProduct, productBadges, type Product } from "@/data/catalog";
import { useShopifyProductByHandle, useShopifyProducts } from "@/hooks/use-shopify-products";
import { hasShopifyConfig } from "@/lib/shopify";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/cart";
import { useFavorites } from "@/lib/favorites";

export const Route = createFileRoute("/product/$id")({
  component: ProductPage,
});

const USPS = [
  { Icon: Store, text: "Gratis ophalen in de winkel" },
  { Icon: Truck, text: `Bestelling boven €${FREE_SHIPPING_THRESHOLD} gratis verzending` },
  {
    Icon: RotateCcw,
    text: "Binnen 14 dagen retourneren",
    href: "/retourbeleid" as const,
  },
];

function ProductPage() {
  const { id } = Route.useParams();
  const { data: product, isLoading, isError, error } = useShopifyProductByHandle(id);
  const { data: allProducts = [] } = useShopifyProducts();
  const { isFavorite, toggleFavorite } = useFavorites();

  if (!hasShopifyConfig() || isLoading || isError) {
    return (
      <div className="bg-page min-h-screen text-brand-ink">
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
      <div className="bg-page min-h-screen text-brand-ink">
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

  const gallery = product.images?.length ? product.images : [product.image];
  const similar = getSimilarProducts(allProducts, product, 8);
  const storeExclusive = isStoreExclusiveProduct(product);
  const usps = storeExclusive
    ? USPS.filter(({ text }) => !text.toLowerCase().includes("verzending"))
    : USPS;
  const saved = isFavorite(product.id);

  return (
    <div className="bg-page min-h-screen text-brand-ink">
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
          <span className="max-w-[12rem] truncate text-brand-green sm:max-w-none sm:whitespace-normal">
            {product.name}
          </span>
        </nav>

        {/* Main: gallery + details */}
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-start motion-safe:animate-[pdpIn_0.45s_ease-out]">
          <div className="rounded-3xl shadow-[0_12px_40px_-18px_rgba(31,92,58,0.35)]">
            <ProductGallery
              images={gallery}
              alt={product.name}
              badges={productBadges(product)}
            />
          </div>

          <div>
            <h1 className="font-display text-3xl font-black leading-tight text-brand-green sm:text-4xl">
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
              <span className="font-display text-4xl font-black text-brand-ink">
                {formatPrice(product.price)}
              </span>
            </div>

            <ul className="mt-6 space-y-2.5 rounded-2xl border-2 border-brand-green/10 bg-white/70 p-4 shadow-sm">
              {usps.map((usp) => {
                const { Icon, text } = usp;
                const href = "href" in usp ? usp.href : undefined;
                return (
                  <li
                    key={text}
                    className="flex items-center gap-2.5 text-sm font-semibold text-brand-ink/80"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-brand-green" />
                    {href ? (
                      <Link
                        to={href}
                        className="text-brand-green underline-offset-2 hover:underline"
                      >
                        {text}
                      </Link>
                    ) : (
                      text
                    )}
                  </li>
                );
              })}
            </ul>
            <StockBadge shopifyProductId={product.shopifyProductId} />

            <div className="mt-6 flex items-stretch gap-3">
              <div className="min-w-0 flex-1">
                <AddToCartButton variantId={product.variantId} />
              </div>
              <button
                type="button"
                aria-label={saved ? "Verwijder uit favorieten" : "Toevoegen aan favorieten"}
                aria-pressed={saved}
                onClick={() =>
                  toggleFavorite({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                  })
                }
                className="grid h-12 w-12 shrink-0 place-items-center self-start rounded-full border-2 border-brand-green/20 bg-white text-brand-green shadow-sm transition-colors hover:border-brand-gold hover:bg-brand-gold hover:text-brand-gold-foreground"
              >
                <Heart className={`h-5 w-5 ${saved ? "fill-current" : ""}`} />
              </button>
            </div>
            {storeExclusive ? (
              <p className="mt-2 text-sm font-semibold text-brand-green">
                Alleen ophalen in de winkel
              </p>
            ) : null}

            <PaymentMethodsBadges
              label="Veilig betalen"
              size="sm"
              tone="page"
              className="mt-5"
            />

            <div className="mt-8 border-t border-brand-green/10 pt-6">
              <h2 className="font-display text-xl font-black text-brand-green sm:text-2xl">
                Omschrijving
              </h2>
              {product.description ? (
                <p className="mt-3 whitespace-pre-line text-sm font-medium leading-relaxed text-brand-ink/75 sm:text-base">
                  {stripHtml(product.description)}
                </p>
              ) : (
                <p className="mt-3 text-sm font-semibold text-brand-ink/50">
                  Geen omschrijving beschikbaar.
                </p>
              )}
            </div>
          </div>
        </div>

        <ProductReviews productName={product.name} />

        <SimilarProducts products={similar} />
      </main>

      <Footer />
    </div>
  );
}

function SimilarProducts({ products }: { products: Product[] }) {
  if (!products.length) return null;

  return (
    <section className="mt-12 border-t border-brand-green/10 pt-10 pb-8">
      <h2 className="font-display text-2xl font-black text-brand-green sm:text-3xl">
        Vergelijkbare producten
      </h2>
      <p className="mt-2 text-sm font-semibold text-brand-ink/50">
        Uit dezelfde categorie — populair eerst
      </p>
      <div className="mt-6 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {products.map((p) => (
          <div key={p.id} className="w-56 shrink-0 snap-start sm:w-64">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}

function stripHtml(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}
