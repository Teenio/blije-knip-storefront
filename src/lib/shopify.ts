const STORE_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN as string | undefined;
const STOREFRONT_TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN as string | undefined;
const API_VERSION = "2025-01";

export type ProductAvailability = {
  availableForSale: boolean;
  quantityAvailable: number | null;
};

export type ShopifyProductNode = {
  id: string;
  handle: string;
  title: string;
  description: string;
  tags: string[];
  availableForSale: boolean;
  totalInventory?: number | null;
  featuredImage?: { url: string; altText?: string | null } | null;
  priceRange: {
    minVariantPrice: { amount: string; currencyCode: string };
  };
  compareAtPriceRange?: {
    minVariantPrice: { amount: string; currencyCode: string };
  } | null;
  variants?: {
    nodes: Array<{
      availableForSale: boolean;
      quantityAvailable?: number | null;
      price: { amount: string };
      compareAtPrice?: { amount: string } | null;
    }>;
  };
};

type GraphQLResponse<T> = {
  data?: T;
  errors?: Array<{ message: string }>;
};

export function hasShopifyConfig(): boolean {
  return Boolean(STORE_DOMAIN?.trim() && STOREFRONT_TOKEN?.trim());
}

export function getShopifyConfig(): { domain: string; storefrontAccessToken: string } | null {
  if (!hasShopifyConfig()) return null;
  return {
    domain: STORE_DOMAIN!.replace(/^https?:\/\//, "").replace(/\/$/, ""),
    storefrontAccessToken: STOREFRONT_TOKEN!.trim(),
  };
}

export function toProductGid(productId: string): string {
  if (productId.startsWith("gid://")) return productId;
  return `gid://shopify/Product/${productId}`;
}

export function numericIdFromGid(gid: string): string {
  const parts = gid.split("/");
  return parts[parts.length - 1] ?? gid;
}

export async function storefrontFetch<T>(
  query: string,
  variables?: Record<string, unknown>,
): Promise<T | null> {
  const config = getShopifyConfig();
  if (!config) return null;

  try {
    const res = await fetch(`https://${config.domain}/api/${API_VERSION}/graphql.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": config.storefrontAccessToken,
      },
      body: JSON.stringify({ query, variables }),
    });

    if (!res.ok) return null;

    const json = (await res.json()) as GraphQLResponse<T>;
    if (json.errors?.length && import.meta.env.DEV) {
      console.warn("[shopify] GraphQL errors:", json.errors);
    }
    // Prefer usable data even when Shopify returns non-fatal field errors.
    if (json.data != null) return json.data;
    return null;
  } catch {
    return null;
  }
}

/** Listing / PDP fields — no inventory (Buy Button tokens often lack that scope). */
const PRODUCT_LIST_FIELDS = `
  id
  handle
  title
  description
  tags
  availableForSale
  featuredImage {
    url
    altText
  }
  priceRange {
    minVariantPrice {
      amount
      currencyCode
    }
  }
  compareAtPriceRange {
    minVariantPrice {
      amount
      currencyCode
    }
  }
  variants(first: 25) {
    nodes {
      availableForSale
      price {
        amount
      }
      compareAtPrice {
        amount
      }
    }
  }
`;

/**
 * Fetches all products from the Storefront API (paginated).
 */
export async function fetchAllProducts(): Promise<ShopifyProductNode[] | null> {
  if (!hasShopifyConfig()) return null;

  const query = `
    query AllProducts($first: Int!, $after: String) {
      products(first: $first, after: $after) {
        pageInfo {
          hasNextPage
          endCursor
        }
        nodes {
          ${PRODUCT_LIST_FIELDS}
        }
      }
    }
  `;

  type ProductsPage = {
    products: {
      pageInfo: { hasNextPage: boolean; endCursor: string | null };
      nodes: ShopifyProductNode[];
    };
  };

  const products: ShopifyProductNode[] = [];
  let after: string | null = null;
  let hasNextPage = true;

  while (hasNextPage) {
    const data: ProductsPage | null = await storefrontFetch<ProductsPage>(query, {
      first: 50,
      after,
    });

    if (!data?.products) return products.length ? products : null;

    products.push(...data.products.nodes);
    hasNextPage = data.products.pageInfo.hasNextPage;
    after = data.products.pageInfo.endCursor;
  }

  return products;
}

export async function fetchProductByHandle(handle: string): Promise<ShopifyProductNode | null> {
  if (!hasShopifyConfig()) return null;

  const query = `
    query ProductByHandle($handle: String!) {
      product(handle: $handle) {
        ${PRODUCT_LIST_FIELDS}
      }
    }
  `;

  const data = await storefrontFetch<{ product: ShopifyProductNode | null }>(query, { handle });
  return data?.product ?? null;
}

/**
 * Fetches live availability for a Shopify product via the Storefront API.
 */
export async function fetchProductAvailability(
  shopifyProductId: string,
): Promise<ProductAvailability | null> {
  const query = `
    query ProductAvailability($id: ID!) {
      product(id: $id) {
        availableForSale
        totalInventory
        variants(first: 25) {
          nodes {
            availableForSale
            quantityAvailable
          }
        }
      }
    }
  `;

  const data = await storefrontFetch<{
    product: {
      availableForSale: boolean;
      totalInventory?: number | null;
      variants?: {
        nodes: Array<{
          availableForSale: boolean;
          quantityAvailable?: number | null;
        }>;
      };
    } | null;
  }>(query, { id: toProductGid(shopifyProductId) });

  if (!data?.product) return null;

  const product = data.product;
  const variants = product.variants?.nodes ?? [];
  const variantQty = variants.reduce<number | null>((sum, v) => {
    if (v.quantityAvailable == null) return sum;
    return (sum ?? 0) + v.quantityAvailable;
  }, null);

  const quantityAvailable =
    typeof product.totalInventory === "number" ? product.totalInventory : variantQty;

  return {
    availableForSale: product.availableForSale,
    quantityAvailable,
  };
}
