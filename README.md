# De Blije Knip — storefront

Custom storefront for **De Blije Knip** (toy shop). Built further in **[Cursor](https://cursor.com)** with a live **Shopify** catalog (Storefront API + Buy Button checkout).

## What we built

- **Homepage** — branded hero, category tiles, promo imagery, carousel of Shopify products tagged `showcase:home`
- **Assortiment** (`/assortiment`) — filters + live products tagged `showcase:assortiment`
- **Product page** (`/product/:handle`) — stock badge + Shopify Buy Button
- **Shared chrome** — top bar, header/footer, brand logo
- **CI** — GitHub Actions for lint / TypeScript / build (no Hostinger deploy in Actions)

Hosting target: **Hostinger**. Vercel is only for optional PR previews.

## Shopify auto-sync (live-only)

The site shows **only live Shopify products**. There is no demo catalog fallback.

After you add a product (manually or via **CSV import**):

1. Set status **Active**
2. Publish to **Buy Button** / **Headless** sales channel
3. Add tags so it appears in the right place:

| Tag | Effect |
|-----|--------|
| `showcase:assortiment` | Show in `/assortiment` |
| `showcase:home` | Show in homepage “Nieuw & populair” |
| `categorie:LEGO®` | Category filter (use your filter names) |
| `leeftijd:6 – 8 jaar` | Age filter |
| `badge:Nieuw` | Card badge |

Without `showcase:assortiment` or `showcase:home`, the product stays in Shopify only and does **not** appear on the website.

CSV tip: include a **Tags** column (comma-separated), e.g.  
`showcase:assortiment, showcase:home, categorie:Pokémon, leeftijd:6 – 8 jaar, badge:Nieuw`

Product URLs use the Shopify **handle**: `/product/your-product-handle`.

### Env setup

Copy `.env.example` to `.env` (never commit `.env`):

```bash
VITE_SHOPIFY_STORE_DOMAIN=your-shop.myshopify.com
VITE_SHOPIFY_STOREFRONT_TOKEN=your_storefront_access_token
```

Use the **public Storefront API token** from Buy Button or Headless (not a Dev Dashboard automation token).

## Stack

- TanStack Start + TanStack Router + TanStack Query
- React 19 + TypeScript
- Vite + Tailwind CSS
- Shopify Storefront API + Buy Button SDK

## Local development

```sh
git clone https://github.com/Teenio/blije-knip-storefront.git
cd blije-knip-storefront
cp .env.example .env   # fill in Shopify values
npm i
npm run dev
```

| Command           | What it does      |
| ----------------- | ----------------- |
| `npm run dev`     | Local dev server  |
| `npm run build`   | Production build  |
| `npm run preview` | Preview the build |
| `npm run lint`    | ESLint            |

## Project layout

```text
src/
  routes/                 # home, assortiment, product/$id
  components/             # chrome, cards, buy button, stock badge
  hooks/use-shopify-products.ts
  data/catalog.ts         # types, tag parsing, mapping
  lib/shopify.ts          # Storefront API client
public/images/
.github/workflows/
.env.example
```

## Deploy note

Build with `npm run build`, deploy to Hostinger, and set the same `VITE_SHOPIFY_*` vars in the build environment. GitHub Actions is for quality checks only.
