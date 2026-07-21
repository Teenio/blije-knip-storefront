
# De Blije Knip — Landing Page

Build a single, polished, fully responsive landing page in Dutch at `/`, replacing the placeholder in `src/routes/index.tsx`. Green primary + gold accent, off-white background, playful bold typography.

## Design tokens (src/styles.css)
- Add semantic tokens: `--brand-green` (rich deep green, e.g. `oklch(0.42 0.13 155)`), `--brand-green-deep` (darker for headers), `--brand-gold` (vibrant gold `oklch(0.82 0.17 85)`), `--brand-gold-foreground` (deep green), `--brand-cream` (off-white background `oklch(0.985 0.01 100)`).
- Register in `@theme inline` as `--color-brand-green`, `--color-brand-gold`, `--color-brand-cream`, etc. so `bg-brand-green`, `text-brand-gold` utilities work.
- Load a playful bold display font via `<link>` in `__root.tsx` head: **Fraunces** (display, for logo + headlines) + **Nunito** (body). Register as `--font-display` and `--font-sans` in `@theme`.
- Update `__root.tsx` head: real title/description/OG in Dutch ("De Blije Knip — Speelgoedwinkel in Krommenie").

## Page structure (`src/routes/index.tsx`)
Single-file page composed inline (small helper components in same file):

1. **Sticky header** — cream background, green logo wordmark "De Blije Knip" in display font, nav links (Home, Assortiment, Verrassingspakketten, Contact) as smooth-scroll anchors to sections on the page, gold CTA button on right ("Bekijk pakketten"). Mobile: hamburger toggling a slide-down menu.
2. **Hero** — full-width green section, rounded-bottom corners, gold headline "Ontdek de leukste verrassingen bij De Blije Knip!", cream subheadline, large gold pill CTA "Bekijk Onze Verrassingspakketten" with hover lift + subtle scale. Decorative floating shapes (rounded blobs / sparkle icons from lucide) with gentle animation.
3. **Category grid** (`#assortiment`) — section heading, 3 cards on `md+`, stacked on mobile. Each card: rounded-3xl, cream bg, gold border on hover, lucide icon in gold circle, title, description. Hover: translate-y + shadow.
4. **Verrassingspakketten highlight** (`#verrassingspakketten`) — standout band with thick gold border + soft green tint background, big display title, body copy, price badge "€2,79 / 100g" in gold, small muted disclaimer, gold CTA.
5. **Footer** (`#contact`) — deep green background, cream text, 3 columns (Adres, Openingstijden placeholder mon-sat times, Volg ons with social icon placeholders from lucide: Instagram, Facebook, TikTok). Bottom bar with copyright in Dutch.

## Interactions
- Buttons: `transition-all`, hover scale 1.03, active scale 0.98, shadow shift.
- Cards: hover translate-y-[-4px], border color transition to gold.
- Hero decorations: use existing `animate-fade-in` and a slow `animate-pulse` on accents.
- Smooth scroll via `scroll-behavior: smooth` on html.

## Copy
All strings in Dutch, using the exact headings/descriptions/prices/disclaimer from the request. Address: Heiligeweg 95B, Krommenie 1561DG. Placeholder openingstijden (Ma–Za) and social links (`#`).

## Files touched
- `src/styles.css` — add brand tokens, font family tokens, smooth-scroll.
- `src/routes/__root.tsx` — Dutch metadata + Google Fonts `<link>` tags.
- `src/routes/index.tsx` — full landing page implementation.

No backend, no new routes, no new dependencies (lucide-react already available via shadcn stack).
