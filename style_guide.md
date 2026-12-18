# Style Guide — Artesanía en Cerámica y Madera

Design system and UI specification for AI agents and engineers working on this codebase. Follow these rules strictly to preserve visual, typographic, spatial, and behavioral consistency across all views and components.

---

## 1. Brand Identity & Aesthetic Direction

- **Brand Name:** Artesanía en Cerámica y Madera
- **Tagline:** *Piezas hechas a mano con amor*
- **Aesthetic Direction:** Warm editorial, tactile, and handcrafted—rooted in high-fire stoneware clay, mineral glazes, and natural paper surfaces. Avoid generic SaaS/tech styling or high-saturation neon accents.
- **UI Copy Language:** All user-facing UI text, `aria-label` attributes, validation messages, and HTML metadata MUST be written in natural, warm Spanish.
- **Guiding Principle:** Material restraint. Earthy stoneware tones and serif typography frame the real product photography without competing with it.

---

## 2. Color System (`src/app/globals.css` `@theme`)

Always use the `gres-*` design tokens defined in Tailwind CSS v4 (`@theme`). Do not introduce generic Tailwind palettes (`slate-*`, `gray-*`, `indigo-*`, etc.) or arbitrary hex values outside this palette (except the two warm gradient stops for image containers).

| Token | Hex | Role & Usage |
| --- | --- | --- |
| `--color-gres-bg` | `#FAF6F0` | Primary page canvas and catalog card background |
| `--color-gres-surface` | `#F2ECE1` | Secondary surfaces and section containers (Hero, Inquiry, Craft, Footer) |
| `--color-gres-elevated` | `#EAE1D2` | Hover background for neutral buttons and subtly raised elements |
| `--color-gres-border` | `#E3D9C8` | `1px` hairline borders for cards, inputs, dividers, and header |
| `--color-gres-ink` | `#24211E` | Primary body text, headings, and high-contrast buttons |
| `--color-gres-muted` | `#665B52` | Secondary copy, descriptions, placeholders, and default nav links |
| `--color-gres-glaze` | `#2F7A78` | Primary accent (Celadon/Glaze Teal): primary CTAs, active nav links, focus highlights |
| `--color-gres-glazeDark` | `#235E5C` | Hover state for primary accent buttons |
| `--color-gres-cobalt` | `#2B5B84` | Secondary accent (Cobalt Blue) for subtle accents |
| `--color-gres-heart` | `#C85A48` | Warm accent (Coral/Terracotta) for validation alerts and editorial kickers |

### Global Canvas & Media Backdrop
- `body`: background `#FAF6F0`, text `#24211E`, subtle dual `radial-gradient` mineral dot texture (`36px x 36px`).
- Text selection: `selection:bg-gres-glaze/20 selection:text-gres-ink`.
- Image frame / fallback backdrop: `bg-gradient-to-b from-[#EFE7DA] to-[#E2D6C3]` (Hero) or `from-[#EFE7DA] to-[#E5D9C5]` (Cards & Modal).

### Color Proportion & State Signaling
- Follow a **60-30-10** distribution: 60% neutral canvas (`gres-bg`), 30% structured surfaces (`gres-surface`, `gres-border`), 10% accents (`gres-glaze`, `gres-cobalt`, `gres-heart`).
- Never communicate error or success states by color alone; always pair with clear text and appropriate ARIA attributes (`role="alert"`, `role="status"`).

---

## 3. Typography & Hierarchy (`src/app/layout.tsx` + `@theme`)

Use **exactly two font families**:

1. **Serif Display & Headings (`font-serif`):** `"Lora", Georgia, serif` (weights `400`–`600`, italic `400`–`500`).
2. **UI Sans & Body (`font-sans`):** `"Plus Jakarta Sans", system-ui, sans-serif` (weights `400`, `500`, `600`, `antialiased`).

### Type Scale
- **Hero `h1`:** `font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-normal tracking-tight text-gres-ink leading-[1.12]` (poetic emphasis via `<span className="italic text-gres-glaze">`).
- **Standalone Page `h1`:** `font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-gres-ink`.
- **Section `h2`:** `font-serif text-3xl sm:text-4xl font-normal text-gres-ink`.
- **Card `h3`:** `font-serif text-xl text-gres-ink` (catalog cards also use `group-hover:text-gres-glaze organic-card-title`).
- **Modal Title:** `font-serif text-2xl sm:text-3xl text-gres-ink`.
- **Section Kickers / Eyebrows:** `text-xs uppercase tracking-[0.16em] font-semibold` (`text-gres-glaze`, `text-gres-heart`, or `text-gres-cobalt`).
- **Card Category Label:** `text-[11px] uppercase tracking-[0.14em] text-gres-glaze font-semibold` — sits ABOVE the title in the catalog card (plain inline text—never wrap card metadata in pill badges).
- **Body Copy:** `text-sm sm:text-base text-gres-muted leading-relaxed` (Hero intro: `text-base sm:text-lg max-w-xl`).
- **Form Labels & Metadata:** `text-xs font-medium text-gres-ink` for `<label>`, `text-xs text-gres-muted` for secondary metadata.

---

## 4. Layout, Spacing & Geometry

- **Page Container:** `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8`.
- **Vertical Section Rhythm:**
  - Home sections: `py-16 sm:py-24`.
  - Standalone pages (`/piezas`, `/nosotros`, `/encuentra-tu-pieza`, `/admin`): `py-12 sm:py-16 min-h-[70vh]`.
  - Section dividers: `border-t border-gres-border` paired with subtle surface tinting (`bg-gres-surface/55` or `bg-gres-surface/45`).
- **Standard Grids:**
  - Hero & Inquiry: `grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center` (`lg:col-span-6` columns).
  - Craft / Process: `grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start` (`lg:col-span-5 lg:sticky lg:top-28` + `lg:col-span-7`).
  - Product Catalog: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8`.
  - Glaze Swatches: `grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6`.

### Border Radius & Shadow Scale
- Highlighted section container (Inquiry): `rounded-[2rem]`.
- Hero visual frame, Modal container, Admin login box: `rounded-[1.75rem]`.
- Catalog cards (`.organic-card`): `1.5rem` (`24px`).
- Catalog card photo, inner media frames, info cards, inner form card: `rounded-2xl`.
- Inputs, selects, and alert/status boxes: `rounded-xl`.
- Primary buttons and filter tabs: `rounded-full`.
- Shadows (`@theme`):
  - Resting: `shadow-ceramic` (`0 10px 30px -10px rgba(36, 33, 30, 0.08)`).
  - Hover / Modal: `shadow-ceramic-hover` (`0 18px 40px -12px rgba(36, 33, 30, 0.14)`).

---

## 5. Components & Interaction Patterns

### Top Navigation (`Header` & `MobileHeader`)
- Single sticky bar: `sticky top-0 z-40 bg-gres-bg/90 backdrop-blur-md border-b border-gres-border/80`.
- **Desktop & Tablet (`md:` and up, `hidden md:flex`):** Left brand lockup (circular vessel emblem + brand name in `font-serif` + tagline `Piezas hechas a mano con amor`), horizontal links (`Piezas`, `Nosotros`, `Lista de Deseos`), and `Encuentra tu pieza` CTA on the right.
- **Mobile (`< md`, dedicated `MobileHeader` with `md:hidden`):**
  - Single-row top bar with circular logo + brand text on the left and a `44x44px` menu toggle (`Menu` / `X` from `lucide-react`) on the right.
  - On scroll down (`scrollY > 36px`, expanding back at `scrollY < 10px`), the brand text smoothly fades and collapses (`300ms`), tightening bar padding (`py-3` → `py-2`) so only the circular logo and menu button remain visible.
  - Tapping the menu button opens a full-width dropdown panel directly below the header with `Piezas`, `Nosotros`, `Lista de Deseos`, and `Encuentra tu pieza` stacked vertically at uniform spacing (`min-h-[44px]`, `gap-2.5`).
- On the private `/admin` route, `Header` renders with `minimal={true}` (logo + `"Administración del taller"` tagline, plus a directly visible `Cerrar sesión` button on the right when authenticated—no dropdown menu).

### Buttons & Interactive Controls
All interactive buttons must include `cursor-pointer` and accessible focus states (`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gres-glaze/50`).
- **Primary Button:** `px-6 py-3.5` (or `py-3 px-5`) `rounded-full bg-gres-glaze text-gres-bg font-medium text-sm hover:bg-gres-glazeDark transition-colors`.
- **Secondary Button:** `px-6 py-3.5 rounded-full bg-gres-surface border border-gres-border text-gres-ink font-medium text-sm hover:bg-gres-elevated transition-colors`.
- **Header CTA:** `px-4 py-2.5 rounded-full text-gres-bg whitespace-nowrap shrink-0` (`bg-gres-ink hover:bg-gres-glaze`, or `bg-gres-glaze` when active).
- **Filter Tabs:** `px-4 py-2 rounded-full text-xs sm:text-sm font-medium`; active `bg-gres-ink text-gres-bg`, inactive `bg-gres-bg border border-gres-border text-gres-muted hover:text-gres-ink`.
- **Toggle Buttons (e.g. contact preference):** minimum `min-h-[44px]` touch target, `rounded-xl`. Below `sm`, display a centered SVG icon only (`sm:hidden`) to prevent text overflow on narrow viewports; on `sm+`, display the full text label (`hidden sm:inline`).

### Forms & Inputs
- Input surface: `rounded-xl bg-gres-surface/60` (on `gres-bg`) or `bg-gres-bg` (on `gres-surface`), `border border-gres-border text-sm text-gres-ink placeholder:text-gres-muted/60 focus:outline-none focus:border-gres-glaze`.
- Left-icon inputs: `w-4 h-4 text-gres-muted pointer-events-none` positioned on the left (`pl-10` on input).
- Composite phone field: single bordered wrapper with `focus-within:border-gres-glaze`, left phone SVG icon, country-code `<select>` (defaulting to Venezuela `+58`) separated by `border-r border-gres-border/80`, and `<input type="tel" className="min-w-0 flex-1 ...">`.
- Validation errors: `text-xs text-gres-heart font-medium` (or `rounded-xl bg-gres-heart/10 border border-gres-heart/30`).
- Confirmation notice: `rounded-xl bg-gres-glaze/12 border border-gres-glaze/30 text-xs text-gres-ink`.

### Photography, Carousel & Fallbacks
- **Zero Illustrations:** All hero and catalog visuals use real photographs with `object-cover select-none` and `referrerPolicy="no-referrer"`. Catalog card photos use `aspect-square`; hero and modal photos stay `aspect-[4/3]`. Do NOT add SVG illustrations or illustrated placeholders anywhere in the app.
- **Image Error Fallback (`onError`):** Render a clean warm-gradient fallback container with `ImageOff` from `lucide-react` (`strokeWidth={1.5}`) and the piece title in `font-serif`.
- **Piece Carousel (`PieceMediaCarousel`):**
  - Native horizontal scroll-snap track (`overflow-x-auto snap-x snap-mandatory overscroll-x-contain`, hidden scrollbar) for fluid finger-swipe navigation on mobile.
  - Prev/next circular buttons (`w-8 h-8 rounded-full bg-gres-bg/70 backdrop-blur-xs border border-gres-border/80`) appear only on hover or keyboard focus in the `card` variant on devices with hover; they are hidden on touch (swipe with the finger). In the `modal` variant they are always visible. Bottom dot indicators are always visible whenever `images.length > 1`.
  - Bounded navigation (no wrap-around loop): disable prev button at index `0` (`isFirst`) and next button at the final image (`isLast`) with `disabled:opacity-30`.

### Catalog Card (`.organic-card`)
- In rest state, the card has no frame or background; on `:hover` or `:focus-within` it shows `bg-gres-bg`, a `gres-border` border, and `shadow-ceramic-hover`.
- The heart (favorite) button appears only on hover or keyboard focus on devices with hover; it is always visible on touch, and always visible when the piece is saved (`aria-pressed="true"`).
- All hover effects live inside `@media (hover: hover)`.

### Iconography
- Use **`lucide-react`** (`strokeWidth={1.75}` for controls, `1.5` for empty/fallback states, `aria-hidden="true"`) for standard UI icons (`ChevronLeft`, `ChevronRight`, `Eye`, `EyeOff`, `LogOut`, `ImageOff`).
- Reserve inline `<svg>` strictly for the header brand mark, footer social icons (`Instagram`, `WhatsApp Business`), and dedicated form-field icons.

---

## 6. Motion & Transitions

Catalog card hover states share a single unified CSS clock defined on `.organic-card`:

```css
.organic-card {
  --card-hover-duration: 420ms;
  --card-hover-ease: cubic-bezier(0.33, 1, 0.68, 1);
}
```

- **Synchronized Card Elevation:**
  - `.organic-card` transitions `background-color`, `border-color`, and `box-shadow` over `420ms` using `cubic-bezier(0.33, 1, 0.68, 1)`, appearing on `:hover`/`:focus-within`.
  - `.organic-card-title` transitions title color to `text-gres-glaze` using the exact same `--card-hover-duration` and `--card-hover-ease` variables.
- **No Image Zoom on Hover:** Card and Hero images remain stationary (no `scale()` on hover).
- **Reduced Motion Compliance:** Always respect `@media (prefers-reduced-motion: reduce)` by disabling card transitions/transforms and falling back to `behavior: 'auto'` in `scrollTo`.

---

## 7. Routing Architecture & Code Guardrails

- **Next.js App Router (`src/app/`):**
  - `/` (`src/app/page.tsx`) — Home (`HeroSection`, `CollectionSection` without filters, `InquirySection`)
  - `/piezas` (`src/app/piezas/page.tsx`) — Full catalog with category filter tabs
  - `/nosotros` (`src/app/nosotros/page.tsx`) — Craftsmanship story and glaze swatches
  - `/lista-de-deseos` (`src/app/lista-de-deseos/page.tsx`) — LocalStorage-backed saved wishlist pieces with centered empty state
  - `/encuentra-tu-pieza` (`src/app/encuentra-tu-pieza/page.tsx`) — Guided piece finder
  - `/admin` (`src/app/admin/page.tsx`) — Private direct-access route (never expose public links to `/admin` in `Header` or `Footer`)
  - Unknown routes (`src/app/not-found.tsx`) — Native Next.js 404 view with a direct return link to `/` (never silently fall back to Home)
  - Shared state (`StorefrontProvider` in `src/app/layout.tsx`) — Syncs wishlist IDs, modal preview (`PieceModal`), inquiry message pre-fill, and admin session across routes
- **Minimal Dependency Stack:** Next.js App Router + React 19 + TypeScript + Tailwind CSS v4 (`@tailwindcss/postcss`) + `lucide-react`. Do not leave unused packages in `package.json`.
- **Prohibited Patterns:**
  - No fake telemetry tickers, system status indicators, execution tags, or `//` code-comment headings.
  - No static metadata wrapped in bordered pill badges.
  - No thick left accent borders (`border-l-4`) on cards or quotes.
  - No separate `.css` files outside `src/app/globals.css` and no inline `style` attributes for layout/theming.
- **Verification Checklist:** After any code change, run `next build` and `tsc --noEmit`, and verify there is zero horizontal overflow across mobile (`360px`–`390px`) and desktop (`1280px`–`1440px`).
