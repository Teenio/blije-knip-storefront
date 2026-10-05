import { useQuery } from "@tanstack/react-query";
import {
  filterByShowcase,
  mapShopifyProduct,
  type Product,
  type ShowcaseKey,
} from "@/data/catalog";
import { fetchAllProducts, fetchProductByHandle, hasShopifyConfig } from "@/lib/shopify";

export const shopifyProductsQueryKey = ["shopify-products"] as const;

async function loadMappedProducts(): Promise<Product[]> {
  if (!hasShopifyConfig()) {
    throw new Error("SHOPIFY_NOT_CONFIGURED");
  }
  const nodes = await fetchAllProducts();
  if (nodes == null) {
    throw new Error("SHOPIFY_FETCH_FAILED");
  }
  return nodes.map(mapShopifyProduct);
}

export function useShopifyProducts() {
  return useQuery({
    queryKey: shopifyProductsQueryKey,
    queryFn: loadMappedProducts,
    staleTime: 60_000,
    retry: 1,
    enabled: hasShopifyConfig(),
  });
}

export function useShopifyShowcase(showcase: ShowcaseKey, limit?: number) {
  const query = useShopifyProducts();
  const products = query.data ? filterByShowcase(query.data, showcase) : [];
  return {
    ...query,
    products: limit != null ? products.slice(0, limit) : products,
  };
}

export function useShopifyProductByHandle(handle: string) {
  return useQuery({
    queryKey: ["shopify-product", handle],
    queryFn: async (): Promise<Product | null> => {
      if (!hasShopifyConfig()) {
        throw new Error("SHOPIFY_NOT_CONFIGURED");
      }
      const node = await fetchProductByHandle(handle);
      if (!node) return null;
      return mapShopifyProduct(node);
    },
    staleTime: 60_000,
    enabled: Boolean(handle) && hasShopifyConfig(),
    retry: 1,
  });
}
