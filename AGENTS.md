# De Blije Knip storefront

Custom storefront (TanStack Start + Vite + Shopify Storefront API). Development happens in Cursor, not Lovable.

## Catalog

- Products come live from Shopify. Tags: `showcase:assortiment`, `showcase:home`, `categorie:…`, `leeftijd:…`, `badge:…`.
- Wrap styles load from the Versierpapier product (`VITE_SHOPIFY_WRAP_PRODUCT_ID`); env JSON is fallback.

## Shipping

- Storefront free-shipping threshold is `FREE_SHIPPING_THRESHOLD` in `src/lib/cart.tsx` (€100). Shopify shipping rates are configured in Admin.

## Git

- Do not force-push or rebase/amend commits that are already on the remote unless the user asks.