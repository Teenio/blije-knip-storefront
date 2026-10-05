---
name: Shopify product page
overview: Set up a new Shopify store as inventory/checkout source of truth, add a branded product detail page on this TanStack storefront, show remaining stock under the product image, and embed Shopify Buy Button for cart + hosted checkout.
todos:
  - id: shopify-setup-docs
    content: Document Shopify store setup steps + .env.example for domain/Storefront token
    status: pending
  - id: product-route
    content: Extend catalog Product with shopify IDs + description; add /product/$id route with branded PDP layout
    status: pending
  - id: stock-badge
    content: Add shopify.ts + StockBadge under product image (quantityAvailable)
    status: pending
  - id: buy-button
    content: Embed Shopify Buy Button on PDP for add-to-cart + hosted checkout
    status: pending
  - id: card-links
    content: Point ProductCard links to /product/$id
    status: pending
isProject: false
---

# Shopify-backed product page (Buy Button)

## Goal
- Custom product page on this site (branded look).
- Shopify owns stock (physical shop + online stay in sync).
- Under the product image: live “Nog X op voorraad”.
- Buy via **Shopify Buy Button** → Shopify cart/checkout (your choice: fast).

```mermaid
flowchart LR
  catalog["Local catalog + shopifyVariantId"] --> pdp["/product/$id page"]
  pdp --> stock["Storefront API quantityAvailable"]
  pdp --> buy["Buy Button embed"]
  buy --> checkout["Shopify hosted checkout"]
  checkout --> inv["Shopify inventory decrements"]
```

## Phase 0 — Shopify account (manual, you / the client)

Do this in Shopify before wiring live buttons:

1. Create a Shopify store (trial is fine for the prototype).
2. Settings → **Shipping and delivery**, **Payments** (test mode ok).
3. Settings → **Locations**: one location e.g. “Winkel Krommenie” (POS/in-store stock can use the same location later).
4. Add products with **Track quantity** enabled; set stock counts.
5. Sales channels: enable **Buy Button** (Online Store can stay off if this custom site is the storefront).
6. Apps / Settings → **Develop apps** (or Headless):
   - Create a custom app with **Storefront API** access.
   - Scopes: at least `unauthenticated_read_product_listings` and `unauthenticated_read_product_inventory` (needed for remaining quantity).
   - Copy **Storefront API access token** + shop domain (`xxx.myshopify.com`).
7. For each product, open Buy Button → generate button, note **product/variant IDs** (or use Admin product IDs).

Document domain + token in `.env` (never commit secrets):

```bash
VITE_SHOPIFY_STORE_DOMAIN=your-shop.myshopify.com
VITE_SHOPIFY_STOREFRONT_TOKEN=shpat_or_storefront_token_here
```

## Phase 1 — Product detail page (this codebase)

### Route
Add [src/routes/product/$id.tsx](src/routes/product/$id.tsx) (TanStack file route → `/product/:id`).

Layout (match brand: cream/green/gold, reuse `TopBar` / `Header` / `Footer` from [src/components/site-chrome.tsx](src/components/site-chrome.tsx)):

- Left / top: large product image.
- **Directly under the image**: stock line, e.g. `Nog 7 op voorraad` / `Uitverkocht` (from Shopify).
- Right: title, price, short description, Buy Button mount point.
- Breadcrumb: Home → Assortiment → Product.

### Catalog link to Shopify
Extend [src/data/catalog.ts](src/data/catalog.ts) `Product` with:

```ts
shopifyProductId?: string;   // Buy Button / GID or numeric id
shopifyVariantId?: string;   // preferred for checkout
description?: string;
```

Wire 1–2 real Shopify products once the store exists; until then use placeholders and mock stock in dev.

### Cards → PDP
Update [src/components/product-card.tsx](src/components/product-card.tsx) so image/title link to `/product/$id` instead of only `/assortiment`.

## Phase 2 — Live stock under the image

Add a small client helper [src/lib/shopify.ts](src/lib/shopify.ts):

- `fetchProductAvailability(productId)` via Storefront API GraphQL (`product` → `variant` → `quantityAvailable` / `availableForSale`).
- Used only for the stock badge (not for building a custom cart).

UI component `StockBadge` under the image:

- Loading skeleton → `Nog {n} op voorraad` (green) or `Uitverkocht` (muted).
- If env vars missing (local before Shopify): show `Voorraad volgt binnenkort` so the page still demos.

## Phase 3 — Buy Button + checkout

On the PDP, mount Shopify’s **Buy Button JS**:

- Script from Shopify CDN + init with shop domain + storefront access token (Buy Button channel) **or** the embed snippet Shopify generates per product.
- Mount into a `div` ref (e.g. `#product-buy-button`).
- Button style tweaked toward brand green/gold where the Buy Button UI allows.
- Checkout stays on Shopify (`checkout.shopify.com`) — inventory decrements automatically after purchase.

Cart icon in the header stays visual for now (Buy Button has its own cart); full header-cart sync is out of scope unless you ask later.

## Phase 4 — Verify

- PDP opens from assortment cards.
- Stock line updates from Shopify when token/domain are set.
- Buy Button adds to cart and reaches Shopify checkout.
- After a test order, Shopify Admin inventory drops.

## Scope notes
- Shopify is source of truth for stock; local catalog keeps presentation (images, tags, filters).
- Physical store: sell via Shopify POS against the same location later so online + in-store share counts.
- No full custom cart UI in this plan (Buy Button handles it, as requested).
