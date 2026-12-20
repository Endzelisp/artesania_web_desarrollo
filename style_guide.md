# Style Guide — Ceramic and Wood Craftsmanship

Minimal visual reference. Exact values live in the code: read
`src/app/globals.css` (`gres-*` tokens, `.organic-card`, shadows) and
`src/app/layout.tsx` (fonts) before creating new styles, and copy the
patterns from an existing component as a reference.

## Identity

- Warm artisanal editorial style, stoneware ceramic and wood. No SaaS/tech aesthetics or neon accents.
- Visible copy, `aria-label`, validations, and metadata 100% in natural, warm Spanish.
- Material restraint: earth tones and serif typography frame real photography without competing with it.

## Color and Typography

- 60-30-10 ratio with `gres-*` tokens: 60% neutral (`gres-bg`), 30% surfaces (`gres-surface`, `gres-border`), 10% accents (`gres-glaze`, `gres-cobalt`, `gres-heart`).
- No generic palettes (`slate-*`, `gray-*`) or arbitrary hex values outside the palette (except the two warm gradients for image containers).
- Two exact font families: `font-serif` (Lora) for headings, `font-sans` (Plus Jakarta Sans) for body/UI.

## Catalog Cards (`.organic-card`)

- No border or background at rest; on `:hover`/`:focus-within` (only inside `@media (hover: hover)`), `bg-gres-bg`, border `gres-border`, and `shadow-ceramic-hover` appear.
- The card is NOT clickable as a whole. The image is only for browsing the gallery (never navigates) and the only link to the detail page (`/piezas/[slugAndId]`) is the title, with a decorative `ArrowUpRight` icon (`aria-hidden`) to its right inside the same `Link`. One single link per destination: no duplicate links inside the card.
- The title color changes only when the link itself receives hover or focus, not when hovering over the card.
- Body order: title, short description (optional, max. 2 lines), dimensions (optional), and price. No visible tags: `tags` are data for filters and search, and are not displayed on the card.
- Heart and carousel arrows visible only on hover/focus on hover-capable devices (always visible on touch devices; the heart is always visible if saved). On the piece detail page, arrows are always visible.
- Card photo `aspect-square`; hero and piece detail page `aspect-[4/3]`. Zero photo zoom (`scale`) on hover.

## Piece Detail Page (`/piezas/[slugAndId]`)

- Dedicated page, not a modal. Gallery on the left (`aspect-[4/3]`); on the right, title (`h1`, serif), price, and—only if they exist—description and dimensions; followed by the "Consultar por esta pieza" ("Inquire about this piece") button. "Volver a las piezas" ("Back to pieces") link at the top.
- Missing optional data is not rendered: no "N/A" or placeholder text in production.

## Iconography

- `lucide-react` for UI icons; inline SVG reserved only for the header brand mark, footer social icons, and form field icons.
- Decorative icons include `aria-hidden="true"`.

## Prohibitions

- Zero SVG illustrations or illustrated placeholders: real photos only.
- Zero pill badges for metadata (plain text labels only).
- Zero left accent borders (`border-l-4`).
- Zero CSS outside `src/app/globals.css`.
- Zero modals for the piece detail page: it is a dedicated route.
- Zero duplicate links to the same destination inside a card.
