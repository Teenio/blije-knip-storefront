---
name: Customer Account API
overview: Enable Shopify Customer Accounts in Admin, then wire OAuth PKCE login/logout into this storefront so the header Account button opens Shopify login and an /account page shows profile + recent orders.
todos:
  - id: shopify-admin-prereqs
    content: "Document/verify Shopify Admin: Customer accounts + Headless Client ID, callback, JS origin"
    status: pending
  - id: customer-auth-lib
    content: Add customer-account.ts PKCE auth + GraphQL helper + env vars
    status: pending
  - id: customer-provider
    content: Add CustomerProvider and wrap root
    status: pending
  - id: account-routes
    content: Add /account and /account/callback routes with profile + orders
    status: pending
  - id: wire-header-account
    content: Wire header Account button to login or /account
    status: pending
isProject: false
---

# Shopify Customer Account API

## Do you need to activate on Shopify?

**Yes — required.** Code alone is not enough. Before login works you must:

1. **Settings → Customer accounts** → enable **Customer accounts** (new customer accounts, not classic-only).
2. Install/open the **Headless** sales channel (you likely already use it for the Storefront token).
3. Open your storefront → **Customer Account API settings**:
   - Client type: **Public** (this Vite app exposes `VITE_` keys client-side; PKCE is the correct flow).
   - Copy the **Client ID**.
   - Add **Callback URL(s)** e.g. `https://<your-domain>/account/callback` (and a tunnel URL for local HTTPS — Shopify rejects plain `localhost` / `http`).
   - Add **Javascript origin(s)** for your site origin(s).
   - Optional **Logout URL**: `https://<your-domain>/account`.

Official guide: [Getting started with the Customer Account API](https://shopify.dev/docs/storefronts/headless/building-with-the-customer-account-api/getting-started).

## App behavior (MVP)

- Header **Account** icon: not logged in → start Shopify login; logged in → go to `/account`.
- `/account`: show customer name/email, recent orders, **Uitloggen**.
- `/account/callback`: finish OAuth, store tokens, redirect to `/account`.
- Locale hint `nl` on the authorize URL for Dutch login UX.

```mermaid
sequenceDiagram
  participant User
  participant Storefront
  participant ShopifyAuth
  participant CustomerAPI
  User->>Storefront: Click Account
  Storefront->>ShopifyAuth: Redirect authorize plus PKCE
  ShopifyAuth->>User: Login or signup
  ShopifyAuth->>Storefront: Redirect /account/callback?code
  Storefront->>ShopifyAuth: Exchange code for tokens
  Storefront->>CustomerAPI: Query customer and orders
  CustomerAPI->>Storefront: Profile data
```

## Implementation

### 1. Env

Extend [`.env.example`](.env.example) (and local `.env`):

- `VITE_SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID` — from Headless Customer Account API settings
- `VITE_PUBLIC_ORIGIN` — canonical site origin used to build callback URL (e.g. production HTTPS URL or ngrok URL)

Reuse existing `VITE_SHOPIFY_STORE_DOMAIN`.

### 2. Auth module

Add [`src/lib/customer-account.ts`](src/lib/customer-account.ts):

- Discover OpenID config from `https://{shopDomain}/.well-known/openid-configuration`
- PKCE helpers (`code_verifier` / S256 `code_challenge`)
- `startLogin()` → save verifier/state in `sessionStorage`, redirect to authorization endpoint with scopes `openid email customer-account-api:full`
- `handleCallback(code, state)` → token exchange, persist access + refresh tokens (e.g. `sessionStorage`)
- `refreshIfNeeded()`, `logout()` (Shopify logout endpoint + clear local tokens)
- `customerFetch(query)` → GraphQL against discovered Customer Account API endpoint with `Authorization: Bearer …`

### 3. React context

Add [`src/lib/customer.tsx`](src/lib/customer.tsx) `CustomerProvider`:

- Expose `{ customer, isLoggedIn, login, logout, isLoading }`
- On mount, if token exists, query `customer { id firstName lastName emailAddress { emailAddress } }` (field names per current Customer Account API schema)
- Wrap app next to `CartProvider` in [`src/routes/__root.tsx`](src/routes/__root.tsx)

### 4. Routes

- [`src/routes/account/callback.tsx`](src/routes/account/callback.tsx) — parse `code`/`state`, exchange, navigate to `/account`
- [`src/routes/account/index.tsx`](src/routes/account/index.tsx) — if logged out, prompt/login; if logged in, profile + short order list (`orders(first: 10)`)

### 5. Header

In [`src/components/site-chrome.tsx`](src/components/site-chrome.tsx), wire Account `IconBtn` `onClick`: `login()` or `navigate({ to: "/account" })`.

### 6. Branding

Match existing cream/green account page styles; Dutch copy (“Inloggen”, “Mijn account”, “Uitloggen”, “Geen bestellingen”).

## Out of scope for this pass

- Favorieten
- Attaching Storefront cart buyer identity to the customer (can follow later)
- Confidential-client / server-only token storage

## Verify

1. Complete Shopify Admin steps and put Client ID + origin in `.env`.
2. Click Account → Shopify login → return to `/account` with name/email.
3. Logout clears session; Account starts login again.
4. Place a test order as that customer (or use an existing one) and confirm it appears under orders.