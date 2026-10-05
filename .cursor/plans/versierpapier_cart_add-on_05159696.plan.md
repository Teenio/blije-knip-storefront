---
name: Versierpapier cart add-on
overview: Add an optional €0,50 versierpapier checkbox in the cart drawer that adds/removes a Shopify product line before checkout.
todos:
  - id: wrap-env
    content: Add VITE_SHOPIFY_WRAP_VARIANT_ID (given GID) to .env and .env.example
    status: completed
  - id: wrap-cart-ui
    content: Add wrap checkbox + add/remove logic in cart-drawer
    status: completed
isProject: false
---

# Versierpapier (+ €0,50) cart option

## Approach

Checkout stays on Shopify. The option lives in the **winkelmand** (cart drawer): a checkbox that adds or removes a dedicated Shopify product line so the €0,50 charge appears at checkout automatically.

**Wrap variant GID (confirmed):**

`gid://shopify/ProductVariant/58719862128985`

```mermaid
flowchart LR
  admin[Shopify Versierpapier variant] --> env[VITE_SHOPIFY_WRAP_VARIANT_ID]
  env --> drawer[Cart drawer checkbox]
  drawer -->|checked| add[addItem variant qty 1]
  drawer -->|unchecked| remove[removeLine]
  add --> checkout[Shopify checkout with line]
```

## 1. Shopify Admin

Product/variant already exists. Confirm it is:

- Priced **€0,50**
- Published to the **Headless** sales channel
- **Not** tagged `showcase:assortiment` (so it stays out of the shop grid)

## 2. Env

Add to [`.env`](.env) and [`.env.example`](.env.example):

```bash
VITE_SHOPIFY_WRAP_VARIANT_ID=gid://shopify/ProductVariant/58719862128985
```

If unset, the checkbox is hidden (no broken UI). Restart the dev server after changing `.env`.

## 3. Cart drawer UI

In [`src/components/cart-drawer.tsx`](src/components/cart-drawer.tsx), above the subtotal / Afrekenen block (only when cart has at least one non-wrap line):

- Checkbox: **“Versierpapier (+ €0,50)”**
- Checked state = cart already contains a line whose `merchandise.id` equals `gid://shopify/ProductVariant/58719862128985`
- On toggle on → `addItem(wrapVariantId, 1)`
- On toggle off → `removeLine(wrapLineId)`
- Disable while `isBusy`

Show the wrap line in the cart list as a compact row without +/- (qty stays 1).

## 4. Cart helpers (small)

In [`src/lib/cart.tsx`](src/lib/cart.tsx) (or inline in the drawer):

- `getWrapVariantId()` from `import.meta.env.VITE_SHOPIFY_WRAP_VARIANT_ID`
- `findWrapLine(lines)` by `merchandise.id`
- Reuse existing `addItem` / `removeLine` — no new Shopify mutations

Subtotal and free-shipping bar already include all lines; no special math needed.

## 5. Copy / styling

Match cart styles (green/cream): bordered toggle row with short helper text, e.g. “Laat je bestelling inpakken met versierpapier.”

## Verify

1. Add a normal product → open cart → check Versierpapier → see +€0,50 and line in cart.
2. Uncheck → line removed, subtotal drops.
3. Afrekenen → Shopify checkout shows Versierpapier at €0,50.
4. Without env var → checkbox not shown.
