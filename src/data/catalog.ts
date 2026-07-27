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
  tag?: string;
  /** Shopify Admin / Buy Button product id (numeric string) */
  shopifyProductId?: string;
  /** First available variant GID for Storefront Cart */
  variantId?: string;
  description?: string;
  showAssortiment?: boolean;
  showHome?: boolean;
};

export type ShowcaseKey = "home" | "assortiment";

export const CATEGORY_OPTIONS = [
  "LEGO®",
  "Pokémon",
  "Funko Pop",
  "Labubu",
  "Knuffels",
  "Squishy",
  "Poppen",
  "Sleutelhangers",
  "Verrassingspakketten",
  "Overig",
] as const;

export const AGE_OPTIONS = [
  "0 – 2 jaar",
  "3 – 5 jaar",
  "6 – 8 jaar",
  "9 – 12 jaar",
  "12+ jaar",
  "Volwassenen",
] as const;

const PLACEHOLDER_IMAGE = "/images/hero-dumpling.png";

export type ParsedShopifyTags = {
  showAssortiment: boolean;
  showHome: boolean;
  category: string;
  age: string;
  tag?: string;
};

function tagValue(tags: string[], prefix: string): string | undefined {
  const lower = prefix.toLowerCase();
  for (const t of tags) {
    if (t.toLowerCase().startsWith(lower)) {
      const colon = t.indexOf(":");
      return colon >= 0 ? t.slice(colon + 1).trim() : undefined;
    }
  }
  return undefined;
}

export function parseShopifyTags(tags: string[]): ParsedShopifyTags {
  const normalized = tags.map((t) => t.trim());
  const lower = normalized.map((t) => t.toLowerCase());

  return {
    showAssortiment: lower.includes("showcase:assortiment"),
    showHome: lower.includes("showcase:home"),
    category: tagValue(normalized, "categorie:") || "Overig",
    age: tagValue(normalized, "leeftijd:") || "Volwassenen",
    tag: tagValue(normalized, "badge:"),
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
    new Set([...(featured ? [featured] : []), ...fromGallery, PLACEHOLDER_IMAGE].filter(Boolean)),
  );
  // Drop placeholder if we have real images
  const realImages =
    images.length > 1 ? images.filter((url) => url !== PLACEHOLDER_IMAGE) : images;

  return {
    id: node.handle,
    name: node.title,
    price,
    oldPrice: compareAt > price ? compareAt : undefined,
    image: realImages[0] || PLACEHOLDER_IMAGE,
    images: realImages,
    category: parsed.category,
    age: parsed.age,
    tag: parsed.tag,
    shopifyProductId: numericIdFromGid(node.id),
    variantId: variant?.id,
    description: node.description?.trim() || undefined,
    showAssortiment: parsed.showAssortiment,
    showHome: parsed.showHome,
  };
}

export function filterByShowcase(products: Product[], showcase: ShowcaseKey): Product[] {
  if (showcase === "home") return products.filter((p) => p.showHome);
  return products.filter((p) => p.showAssortiment);
}

const POPULAR_BADGES = new Set(["populair", "trend", "bestseller"]);

/** Same category; prefer Populair/Trend badges; exclude current. Cap at limit. */
export function getSimilarProducts(all: Product[], current: Product, limit = 8): Product[] {
  const pool = all.filter(
    (p) => p.id !== current.id && p.showAssortiment && p.category === current.category,
  );
  const ranked = [...pool].sort((a, b) => {
    const aPop = a.tag && POPULAR_BADGES.has(a.tag.toLowerCase()) ? 0 : 1;
    const bPop = b.tag && POPULAR_BADGES.has(b.tag.toLowerCase()) ? 0 : 1;
    return aPop - bPop;
  });
  return ranked.slice(0, limit);
}

export const formatPrice = (n: number): string => `€${n.toFixed(2).replace(".", ",")}`;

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
      return copy.reverse();
    case "relevantie":
    default:
      return copy;
  }
}
