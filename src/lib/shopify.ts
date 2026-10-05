const STORE_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN as string | undefined;
const STOREFRONT_TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN as string | undefined;
const API_VERSION = "2025-01";

export type ProductAvailability = {
  availableForSale: boolean;
  quantityAvailable: number | null;
  /** True when Storefront token lacks inventory scope (quantity fields ACCESS_DENIED). */
  inventoryAccessDenied?: boolean;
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
  images?: {
    nodes: Array<{ url: string; altText?: string | null }>;
  };
  priceRange: {
    minVariantPrice: { amount: string; currencyCode: string };
  };
  compareAtPriceRange?: {
    minVariantPrice: { amount: string; currencyCode: string };
  } | null;
  variants?: {
    nodes: Array<{
      id: string;
      title?: string;
      availableForSale: boolean;
      quantityAvailable?: number | null;
      price: { amount: string };
      compareAtPrice?: { amount: string } | null;
    }>;
  };
};

export type ShopifyCartLine = {
  id: string;
  quantity: number;
  cost: { totalAmount: { amount: string; currencyCode: string } };
  merchandise: {
    id: string;
    title: string;
    image?: { url: string; altText?: string | null } | null;
    price: { amount: string; currencyCode: string };
    product: { title: string; handle: string };
  };
};

export type ShopifyCart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    subtotalAmount: { amount: string; currencyCode: string };
    totalAmount: { amount: string; currencyCode: string };
  };
  lines: { nodes: ShopifyCartLine[] };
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
  const result = await storefrontFetchResult<T>(query, variables);
  return result.data;
}

/** Like storefrontFetch, but also returns GraphQL errors (for inventory scope checks). */
export async function storefrontFetchResult<T>(
  query: string,
  variables?: Record<string, unknown>,
): Promise<{ data: T | null; errors: Array<{ message: string }> }> {
  const config = getShopifyConfig();
  if (!config) return { data: null, errors: [] };

  try {
    const res = await fetch(`https://${config.domain}/api/${API_VERSION}/graphql.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": config.storefrontAccessToken,
      },
      body: JSON.stringify({ query, variables }),
    });

    if (!res.ok) return { data: null, errors: [] };

    const json = (await res.json()) as GraphQLResponse<T>;
    const errors = json.errors ?? [];
    if (errors.length && import.meta.env.DEV) {
      console.warn("[shopify] GraphQL errors:", errors);
    }
    // Prefer usable data even when Shopify returns non-fatal field errors.
    return { data: json.data ?? null, errors };
  } catch {
    return { data: null, errors: [] };
  }
}

function isInventoryAccessDenied(errors: Array<{ message: string }>): boolean {
  if (!errors.length) return false;
  const blob = errors.map((e) => e.message).join(" ").toLowerCase();
  return (
    blob.includes("quantityavailable") ||
    blob.includes("totalinventory") ||
    blob.includes("unauthenticated_read_product_inventory")
  );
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
  images(first: 8) {
    nodes {
      url
      altText
    }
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
      id
      title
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

const CART_FIELDS = `
  id
  checkoutUrl
  totalQuantity
  cost {
    subtotalAmount {
      amount
      currencyCode
    }
    totalAmount {
      amount
      currencyCode
    }
  }
  lines(first: 100) {
    nodes {
      id
      quantity
      cost {
        totalAmount {
          amount
          currencyCode
        }
      }
      merchandise {
        ... on ProductVariant {
          id
          title
          image {
            url
            altText
          }
          price {
            amount
            currencyCode
          }
          product {
            title
            handle
          }
        }
      }
    }
  }
`;

type CartUserError = { field?: string[] | null; message: string };

function cartFromPayload(
  cart: ShopifyCart | null | undefined,
  userErrors?: CartUserError[] | null,
): ShopifyCart | null {
  if (userErrors?.length && import.meta.env.DEV) {
    console.warn("[shopify] cart userErrors:", userErrors);
  }
  return cart ?? null;
}

export async function createCart(
  lines: Array<{ merchandiseId: string; quantity: number }>,
): Promise<ShopifyCart | null> {
  const mutation = `
    mutation CartCreate($lines: [CartLineInput!]) {
      cartCreate(input: { lines: $lines }) {
        cart { ${CART_FIELDS} }
        userErrors { field message }
      }
    }
  `;
  const data = await storefrontFetch<{
    cartCreate: { cart: ShopifyCart | null; userErrors: CartUserError[] };
  }>(mutation, { lines });
  return cartFromPayload(data?.cartCreate?.cart, data?.cartCreate?.userErrors);
}

export async function fetchCart(cartId: string): Promise<ShopifyCart | null> {
  const query = `
    query Cart($id: ID!) {
      cart(id: $id) { ${CART_FIELDS} }
    }
  `;
  const data = await storefrontFetch<{ cart: ShopifyCart | null }>(query, { id: cartId });
  return data?.cart ?? null;
}

export async function addCartLines(
  cartId: string,
  lines: Array<{ merchandiseId: string; quantity: number }>,
): Promise<ShopifyCart | null> {
  const mutation = `
    mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart { ${CART_FIELDS} }
        userErrors { field message }
      }
    }
  `;
  const data = await storefrontFetch<{
    cartLinesAdd: { cart: ShopifyCart | null; userErrors: CartUserError[] };
  }>(mutation, { cartId, lines });
  return cartFromPayload(data?.cartLinesAdd?.cart, data?.cartLinesAdd?.userErrors);
}

export async function updateCartLines(
  cartId: string,
  lines: Array<{ id: string; quantity: number }>,
): Promise<ShopifyCart | null> {
  const mutation = `
    mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
        cart { ${CART_FIELDS} }
        userErrors { field message }
      }
    }
  `;
  const data = await storefrontFetch<{
    cartLinesUpdate: { cart: ShopifyCart | null; userErrors: CartUserError[] };
  }>(mutation, { cartId, lines });
  return cartFromPayload(data?.cartLinesUpdate?.cart, data?.cartLinesUpdate?.userErrors);
}

export async function removeCartLines(
  cartId: string,
  lineIds: string[],
): Promise<ShopifyCart | null> {
  const mutation = `
    mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart { ${CART_FIELDS} }
        userErrors { field message }
      }
    }
  `;
  const data = await storefrontFetch<{
    cartLinesRemove: { cart: ShopifyCart | null; userErrors: CartUserError[] };
  }>(mutation, { cartId, lineIds });
  return cartFromPayload(data?.cartLinesRemove?.cart, data?.cartLinesRemove?.userErrors);
}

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
 * Prefers `totalInventory`; falls back to summing variant `quantityAvailable`.
 * Returns `quantityAvailable: null` when inventory is not tracked / not exposed.
 * Sets `inventoryAccessDenied` when the token lacks inventory scope.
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

  const { data, errors } = await storefrontFetchResult<{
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

  const inventoryAccessDenied = isInventoryAccessDenied(errors);
  if (inventoryAccessDenied && import.meta.env.DEV) {
    console.warn(
      "[shopify] Inventory fields denied. Enable Headless Storefront permission " +
        "`unauthenticated_read_product_inventory` / product inventory, then refresh the public token in .env.",
      errors,
    );
  }

  if (!data?.product) {
    if (inventoryAccessDenied) {
      return {
        availableForSale: true,
        quantityAvailable: null,
        inventoryAccessDenied: true,
      };
    }
    return null;
  }

  const product = data.product;
  const variants = product.variants?.nodes ?? [];

  let quantityAvailable: number | null = null;
  if (typeof product.totalInventory === "number" && Number.isFinite(product.totalInventory)) {
    quantityAvailable = Math.max(0, Math.floor(product.totalInventory));
  } else {
    let sum: number | null = null;
    for (const v of variants) {
      if (typeof v.quantityAvailable !== "number" || !Number.isFinite(v.quantityAvailable)) {
        continue;
      }
      sum = (sum ?? 0) + Math.max(0, Math.floor(v.quantityAvailable));
    }
    quantityAvailable = sum;
  }

  const availableForSale =
    product.availableForSale && (quantityAvailable == null || quantityAvailable > 0);

  return {
    availableForSale,
    quantityAvailable: inventoryAccessDenied ? null : quantityAvailable,
    inventoryAccessDenied: inventoryAccessDenied || undefined,
  };
}

export async function fetchWrapVariants(
  productId: string,
): Promise<Array<{ label: string; variantId: string }>> {
  if (!hasShopifyConfig() || !productId.trim()) return [];

  const query = `
    query WrapProductVariants($id: ID!) {
      product(id: $id) {
        variants(first: 25) {
          nodes {
            id
            title
            availableForSale
            selectedOptions {
              name
              value
            }
          }
        }
      }
    }
  `;

  const data = await storefrontFetch<{
    product: {
      variants?: {
        nodes: Array<{
          id: string;
          title: string;
          availableForSale: boolean;
          selectedOptions?: Array<{ name: string; value: string }>;
        }>;
      };
    } | null;
  }>(query, { id: toProductGid(productId) });

  const nodes = data?.product?.variants?.nodes ?? [];
  const list: Array<{ label: string; variantId: string }> = [];
  for (const node of nodes) {
    if (!node.availableForSale) continue;
    const optionLabel = node.selectedOptions?.find((o) => o.value && o.value !== "Default Title")
      ?.value;
    const label =
      optionLabel && optionLabel !== "Default Title" ? optionLabel : node.title.replace(/\s*\/\s*/g, " · ");
    if (label === "Default Title") continue;
    list.push({ label, variantId: node.id });
  }
  return list;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function subscribeToNewsletter(
  email: string,
): Promise<{ ok: boolean; error?: string }> {
  const trimmed = email.trim();
  if (!EMAIL_RE.test(trimmed)) {
    return { ok: false, error: "Vul een geldig e-mailadres in." };
  }

  const domain = STORE_DOMAIN?.replace(/^https?:\/\//, "").replace(/\/$/, "").trim();
  if (!domain) {
    return { ok: false, error: "Aanmelden is even niet mogelijk." };
  }

  const body = new URLSearchParams({
    form_type: "customer",
    utf8: "✓",
    "contact[email]": trimmed,
    "contact[tags]": "newsletter",
    "contact[accepts_marketing]": "true",
  });

  try {
    await fetch(`https://${domain}/contact`, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    return { ok: true };
  } catch {
    return { ok: false, error: "Aanmelden is even niet mogelijk. Probeer het later opnieuw." };
  }
}

