import type { ShopifyProductNode } from "@/lib/shopify";
import { numericIdFromGid } from "@/lib/shopify";

export type Product = {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  images?: string[];
  category: string;
  age: string;
  /** First badge (convenience); prefer `tags` for multi-badge UI */
  tag?: string;
  /** All Shopify `badge:…` labels */
  tags?: string[];
  /** Shopify `merk:…` brand label */
  brand?: string;
  /** Shopify Admin / Buy Button product id (numeric string) */
  shopifyProductId?: string;
  /** First available variant GID for Storefront Cart */
  variantId?: string;
  /** Shopify product-level sellability from listing API */
  availableForSale: boolean;
  description?: string;
  /** ISO publish timestamp from Shopify Storefront API */
  publishedAt?: string;
  showAssortiment?: boolean;
  showHome?: boolean;
};

export type ShowcaseKey = "home" | "assortiment";

export const CATEGORY_OPTIONS = [
  "Bordspellen",
  "Poppen",
  "Knutsel",
  "Houten speelgoed",
  "Knuffels",
  "Squishy",
  "Voertuigen",
  "Babys",
  "Jongens",
  "Meiden",
  "Puzzels",
  "Educatief",
] as const;

/** Visible category name. Shopify tags and URLs keep the raw value, such as Babys. */
export function categoryLabel(category: string): string {
  return category === "Babys" ? "Baby's" : category;
}

export const AGE_OPTIONS = ["0+", "3+", "6+", "9+", "12+", "Volwassenen"] as const;

/** Previous `leeftijd:` values still map onto the plus labels. */
const AGE_ALIASES: Record<string, (typeof AGE_OPTIONS)[number]> = {
  "0 – 2 jaar": "0+",
  "3 – 5 jaar": "3+",
  "6 – 8 jaar": "6+",
  "9 – 12 jaar": "9+",
  "12+ jaar": "12+",
};

function normalizeAge(raw: string | undefined): string {
  if (!raw) return "Volwassenen";
  const trimmed = raw.trim().replace(/\s+/g, " ");
  if ((AGE_OPTIONS as readonly string[]).includes(trimmed)) return trimmed;
  const dashed = trimmed.replace(/\s*-\s*/g, " – ");
  return AGE_ALIASES[trimmed] ?? AGE_ALIASES[dashed] ?? trimmed;
}

const PLACEHOLDER_IMAGE = "";

export type ParsedShopifyTags = {
  showAssortiment: boolean;
  showHome: boolean;
  category: string;
  age: string;
  brand?: string;
  tag?: string;
  tags: string[];
};

function tagValues(tags: string[], prefix: string): string[] {
  const lower = prefix.toLowerCase();
  const out: string[] = [];
  for (const t of tags) {
    if (!t.toLowerCase().startsWith(lower)) continue;
    const colon = t.indexOf(":");
    if (colon < 0) continue;
    const value = t.slice(colon + 1).trim();
    if (value) out.push(value);
  }
  return out;
}

function tagValue(tags: string[], prefix: string): string | undefined {
  return tagValues(tags, prefix)[0];
}

export function parseShopifyTags(tags: string[]): ParsedShopifyTags {
  const normalized = tags.map((t) => t.trim());
  const lower = normalized.map((t) => t.toLowerCase());
  const badges = tagValues(normalized, "badge:");

  return {
    showAssortiment: lower.includes("showcase:assortiment"),
    showHome: lower.includes("showcase:home"),
    category: tagValue(normalized, "categorie:") || "Overig",
    age: normalizeAge(tagValue(normalized, "leeftijd:")),
    brand: tagValue(normalized, "merk:"),
    tags: badges,
    tag: badges[0],
  };
}

function parseAmount(amount: string | undefined): number {
  const n = Number(amount);
  return Number.isFinite(n) ? n : 0;
}

export function mapShopifyProduct(node: ShopifyProductNode): Product {
  const parsed = parseShopifyTags(node.tags ?? []);
  const variants = node.variants?.nodes ?? [];
  const variant = variants.find((v) => v.availableForSale) ?? variants[0];
  const price = parseAmount(variant?.price?.amount ?? node.priceRange.minVariantPrice.amount);
  const compareAt = parseAmount(
    variant?.compareAtPrice?.amount ?? node.compareAtPriceRange?.minVariantPrice?.amount,
  );

  const fromGallery = (node.images?.nodes ?? []).map((img) => img.url).filter(Boolean);
  const featured = node.featuredImage?.url;
  const images = Array.from(
    new Set([...(featured ? [featured] : []), ...fromGallery].filter(Boolean)),
  );

  return {
    id: node.handle,
    name: node.title,
    price,
    oldPrice: compareAt > price ? compareAt : undefined,
    image: images[0] || PLACEHOLDER_IMAGE,
    images,
    category: parsed.category,
    age: parsed.age,
    brand: parsed.brand,
    tag: parsed.tag,
    tags: parsed.tags.length ? parsed.tags : undefined,
    shopifyProductId: numericIdFromGid(node.id),
    variantId: variant?.id,
    availableForSale: Boolean(node.availableForSale),
    description: node.description?.trim() || undefined,
    publishedAt: node.publishedAt || undefined,
    showAssortiment: parsed.showAssortiment,
    showHome: parsed.showHome,
  };
}

export function filterByShowcase(products: Product[], showcase: ShowcaseKey): Product[] {
  if (showcase === "home") return products.filter((p) => p.showHome);
  return products.filter((p) => p.showAssortiment);
}

const POPULAR_BADGES = new Set(["populair", "trend", "bestseller"]);

export function productBadges(product: Pick<Product, "tag" | "tags">): string[] {
  if (product.tags?.length) return product.tags;
  return product.tag ? [product.tag] : [];
}

/** Same category; prefer Populair/Trend badges; exclude current. Cap at limit. */
export function getSimilarProducts(all: Product[], current: Product, limit = 8): Product[] {
  const pool = all.filter(
    (p) => p.id !== current.id && p.showAssortiment && p.category === current.category,
  );
  const hasPopular = (p: Product) =>
    productBadges(p).some((t) => POPULAR_BADGES.has(t.toLowerCase()));
  const ranked = [...pool].sort((a, b) => {
    const aPop = hasPopular(a) ? 0 : 1;
    const bPop = hasPopular(b) ? 0 : 1;
    return aPop - bPop;
  });
  return ranked.slice(0, limit);
}

export const formatPrice = (n: number): string => `€${n.toFixed(2).replace(".", ",")}`;

/** Shopify tag: `badge:Alleen in de winkel` */
export function isStoreExclusiveBadge(tag?: string | null): boolean {
  return tag?.trim().toLowerCase() === "alleen in de winkel";
}

export function isStoreExclusiveProduct(product: Pick<Product, "tag" | "tags">): boolean {
  return productBadges(product).some((t) => isStoreExclusiveBadge(t));
}

export function productBadgeClassName(tag?: string | null, shape: "pill" | "rounded" = "pill"): string {
  const radius = shape === "pill" ? "rounded-full" : "rounded-md";
  if (isStoreExclusiveBadge(tag)) {
    return `${radius} bg-brand-green px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-brand-gold`;
  }
  return `${radius} bg-brand-gold px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-brand-gold-foreground`;
}

export type SortKey = "relevantie" | "prijs-op" | "prijs-af" | "nieuw";

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "relevantie", label: "Relevantie" },
  { value: "prijs-op", label: "Prijs: laag - hoog" },
  { value: "prijs-af", label: "Prijs: hoog - laag" },
  { value: "nieuw", label: "Nieuwste" },
];

export function sortProducts(list: Product[], sort?: SortKey): Product[] {
  const copy = [...list];
  switch (sort) {
    case "prijs-op":
      return copy.sort((a, b) => a.price - b.price);
    case "prijs-af":
      return copy.sort((a, b) => b.price - a.price);
    case "nieuw":
      return copy.sort((a, b) => {
        const aTime = a.publishedAt ? Date.parse(a.publishedAt) : 0;
        const bTime = b.publishedAt ? Date.parse(b.publishedAt) : 0;
        return bTime - aTime;
      });
    case "relevantie":
    default:
      return copy;
  }
}
