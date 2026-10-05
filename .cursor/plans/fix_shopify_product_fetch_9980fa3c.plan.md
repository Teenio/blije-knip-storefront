---
name: Fix Shopify product fetch
overview: Fix assortiment/home showing no products by removing inventory fields from the Storefront list/PDP queries (Buy Button tokens often lack inventory scope), so tagged Active products appear. Keep stock as a separate best-effort call.
todos:
  - id: split-product-fields
    content: Remove inventory from list/PDP GraphQL fields; keep in availability query only
    status: pending
  - id: harden-storefront-fetch
    content: Return data when present despite non-fatal GraphQL errors
    status: pending
  - id: untrack-env
    content: git rm --cached .env so secrets are not tracked
    status: pending
  - id: verify-assortiment
    content: Confirm tagged product shows on /assortiment after restart
    status: pending
isProject: false
---

# Fix Shopify products not appearing

## Problem

Assortiment/home already call the Storefront API via [`.env`](.env) + [`src/lib/shopify.ts`](src/lib/shopify.ts). Your product tags (`showcase:home`, `showcase:assortiment`) and Active status are correct.

The shared `PRODUCT_FIELDS` query includes `totalInventory` and `quantityAvailable`. Buy Button Storefront tokens often **lack inventory scope**. Shopify then returns GraphQL errors; [`storefrontFetch`](src/lib/shopify.ts) treats any `errors` as total failure (`return null`), so [`fetchAllProducts`](src/lib/shopify.ts) yields nothing and the UI stays empty.

```mermaid
flowchart LR
  tags["Tags OK Active OK"] --> query["products query with inventory fields"]
  query --> err["GraphQL errors"]
  err --> empty["UI empty"]
```

## Fix (in [`src/lib/shopify.ts`](src/lib/shopify.ts))

1. **Split field sets**
   - `PRODUCT_LIST_FIELDS` — listing/PDP only: `id`, `handle`, `title`, `description`, `tags`, `availableForSale`, `featuredImage`, `priceRange`, `compareAtPriceRange`, variants with `price` / `compareAtPrice` / `availableForSale` only (**no** `totalInventory` / `quantityAvailable`).
   - Keep inventory **only** inside `fetchProductAvailability` (stock badge).

2. **Use list fields** in `fetchAllProducts` and `fetchProductByHandle`.

3. **Harden `storefrontFetch` slightly** — if `data` is present, return it even when non-fatal `errors` exist (log in `import.meta.env.DEV`). Still return `null` when there is no usable `data`.

4. **Stock badge** — unchanged UX: if availability query fails (no inventory scope), keep showing `Voorraad volgt binnenkort`.

No route/tag changes needed. Your existing tags continue to drive home vs assortiment.

## Also (security, small)

`.env` was committed in a recent commit. `.gitignore` already ignores it. During this fix: `git rm --cached .env` so it stops tracking (file stays locally). Do not put secrets in the repo again.

## Verify

1. Restart `npm run dev`.
2. Open `/assortiment` — tagged product should appear.
3. Home — product appears if it has `showcase:home`.
4. PDP Buy Button still works; stock may stay as fallback until inventory scope exists.
