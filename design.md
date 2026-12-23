# Outpost — Design & Architecture System

This document captures how the Outpost web application is designed visually, structurally, and technically so future pages and components stay consistent with the existing product.

All tokens and behaviors listed here reflect the actual codebase (`src/styles.css`, `src/routes/`, `src/sections/`, `src/components/`, and `src/data/`).

---

## 1. Visual Identity & Principles

Outpost blends **editorial Swiss structure** with **pixel/dither accents** on a warm charcoal canvas:

- **Hard edges everywhere:** `--radius: 0px` globally (`* { border-radius: 0; }`). No rounded pills, rounded cards, or soft drop shadows.
- **Stepped pixel corners instead of border-radius:** Key interactive controls (`PixelButton`, waitlist inputs, success card, MCP connector badge) use the `.clip-step` utility — a 6px notched polygon corner.
- **High-contrast alternating bands:** Dark ink (`--ink`, `--ink-2`, `--ink-deep`) anchors the site; the **Capabilities** board switches to warm cream (`--cream`) to break up vertical rhythm; warm accents (`--pink`, `--orange`, `--peach`) draw focus sparingly.
- **Editorial restraint:** Generous vertical padding (`py-20 lg:py-28 2xl:py-section`), crisp `1px` dividers (`--line`), tabular/monospace micro-labels (`label-mono`), and no decorative gradients outside the procedural Bayer-dithered canvas fields.
- **Square micro-motifs:** `5–10px` solid squares replace circular bullets, dots, arrows, and spinners (`Eyebrow`, `PixelButton`, `Shared layer` chips, comparison list items, `sq-pulse` loading indicator).

---

## 2. Design Tokens (`src/styles.css`)

Tailwind CSS v4 is configured directly inside `src/styles.css` (no `tailwind.config.js` or PostCSS config).

### Color Palette (OKLCH with hex equivalents)

| Token | Value (OKLCH) | Hex | Primary Usage |
| --- | --- | --- | --- |
| `--ink` | `oklch(0.2443 0.0087 317.71)` | `#221F23` | Default page background, dark text on cream/accent surfaces |
| `--ink-2` | `oklch(0.2780 0.0100 312.09)` | `#2A272C` | Secondary cards, alternating bands, founder letter, comparison cards |
| `--ink-deep` | `oklch(0.2170 0.0065 314.68)` | `#1B191C` | Hero preview stage, dashboard and step-screen mockup interiors |
| `--line` | `oklch(0.3513 0.0131 310.95)` | `#3D3940` | `1px` structural borders, dividers, inactive chip background |
| `--cream` | `oklch(0.9714 0.0240 96.57)` | `#FAF6E4` | Default text on dark, Capabilities section background, waitlist input surface |
| `--cream-2` | `oklch(0.9442 0.0295 96.41)` | `#F2EDD7` | Subtle hover fill on cream surfaces, user chat bubble background |
| `--pink` | `oklch(0.7121 0.2070 354.83)` | `#FF5EA9` | Brand highlight in headlines, eyebrow square, focus ring, selection, active chips, MCP block, step track fill |
| `--orange` | `oklch(0.7038 0.1946 40.92)` | `#FF6B2C` | Primary CTA button fill, mono section/row labels, list square markers, form validation errors |
| `--orange-hover` | `oklch(0.6616 0.1987 39.38)` | `#F25A1B` | Hover state for primary orange `PixelButton` |
| `--orange-deep` | `oklch(0.5318 0.1605 39.78)` | `#B5410E` | High-contrast orange text on cream surfaces (e.g., `ClaudeWindow` numbers/badge) |
| `--peach` | `oklch(0.7932 0.1381 54.98)` | `#FFA25F` | Secondary warm highlight in prose & dither ramp |
| `--blush` | `oklch(0.8542 0.0793 28.41)` | `#FFBCB2` | Brightest stop in `DitherField` / `EdgeScatter` |
| `--brown` | `oklch(0.3567 0.0710 40.06)` | `#5B2E1E` | Transition stop between `--ink` and `--pink` in `DitherField` |
| `--mint` | `oklch(0.8386 0.1285 155.58)` | `#7FE3A6` | Connected status indicator in `ConnectorScreen` |

**Semantic aliases (`:root`):** `--background: var(--ink)`, `--foreground: var(--cream)`, `--card: var(--ink-2)`, `--primary: var(--orange)`, `--border: var(--line)`, `--ring: var(--pink)`.

**Accessibility:**
- Text selection uses `bg-pink` with `text-ink`.
- Global `:focus-visible` uses a `2px solid var(--color-pink)` outline with `2px` offset.
- `PixelButton` applies `.clip-step` to an inner absolute layer so the parent button's focus ring is never clipped.
- `JoinWaitlist` places a radial ink scrim behind centered text so copy stays above `4.5:1` contrast over the dither field.

### Typography

Fonts are self-hosted via Fontsource packages (no external Google Fonts requests):
- **Display & Body (`--font-sans`, `--font-display`):** `Inter Variable` (`@fontsource-variable/inter/opsz.css`), with `--font-display--font-variation-settings: "opsz" 32`.
- **Mono (`--font-mono`):** `JetBrains Mono` (`400` and `500` weights).

| Scale Token | Size / Line Height | Tracking | Usage |
| --- | --- | --- | --- |
| `--text-h1` (`2xl`) | `92px / 88px` | `-0.035em` | Hero display headline at `>= 1440px` |
| `--text-h1-lg` (`xl`) | `76px / 74px` | `-0.035em` | Hero & comparison H1 at `xl` |
| `--text-h1-md` (`md`) | `68px / 66px` | `-0.035em` | Hero & comparison H1 at `md` |
| `--text-h1-sm` (base) | `48px / 48px` | `-0.035em` | Mobile H1 |
| `--text-h2` (`2xl`) | `62px / 62px` | `-0.035em` | Section titles at `>= 1440px` |
| `--text-h2-md` (`md`) | `50px / 52px` | `-0.035em` | Section titles at `md` |
| `--text-h2-sm` (base) | `36px / 38px` | `-0.035em` | Mobile section titles |
| `--text-h3` | `24px / 28px` | `-0.02em` | Subsection/problem headings |
| `--text-body` | `18px / 28px` | default | Standard prose |
| `--text-label` / `.label-mono` | `12px / 16px` | `0.02em` | Mono eyebrows, table row headers, footer headings, badges |

### Layout, Gutters & Breakpoints

- **Design canvas:** `--breakpoint-2xl: 90rem` (`1440px`).
- **Content container (`.wrap`):** Centered, max width `1240px + 2 * 100px = 1440px` (`--container-content: 1240px`, `--spacing-gutter: 100px`).
  - `< 768px`: `20px` horizontal padding
  - `>= 768px` (`md`): `40px` horizontal padding
  - `>= 1280px` (`xl`): `100px` horizontal padding
- **Section vertical rhythm:** `--spacing-section: 140px` at `2xl`, scaling down to `py-20` on mobile and `py-28` at `lg`.

### Custom Utilities

- **`.wrap`:** Standard horizontal page container.
- **`.clip-step`:** `6px` stepped corner clip-path replacing `border-radius`.
- **`.label-mono`:** `JetBrains Mono`, `12px / 16px`, `0.02em` tracking.
- **`.reveal` / `.is-in`:** Scroll-entry fade + `16px` upward rise (`500ms cubic-bezier(0.2, 0.7, 0.2, 1)`), staggered via `--reveal-delay`.
- **`.track-fill`:** Scale-from-origin progress bar animation (`700ms`) for the How It Works connector track.
- **`.sq-pulse`:** `600ms steps(2, jump-none)` opacity pulse for `PixelButton` loading state.
- **`.comparison-table-region` / `.comparison-table`:** Container-query responsive table (`container-type: inline-size`) that stacks rows into bordered cards below `640px` container width, hides `thead`, and injects column headers via `td::before` with CSS custom properties (`--label-tool`, `--label-outpost`).

---

## 3. Application & Routing Architecture

Outpost is built on **React 19 + TanStack Start + TanStack Router + Vite + Tailwind CSS v4 + Nitro (`vercel` preset)** with file-based routing and build-time **static prerendering**.

### Routes (`src/routes/`)

| Route File | URL | Purpose |
| --- | --- | --- |
| `__root.tsx` | shell | HTML shell, global stylesheet (`styles.css?url`), favicon, sitewide default meta, `QueryClientProvider`, `<Outlet />`, `NotFoundComponent`, `ErrorComponent` |
| `index.tsx` | `/` | Marketing & waitlist landing page |
| `compare/claude-projects.tsx` | `/compare/claude-projects` | Comparison page: Outpost vs Claude Projects |
| `compare/chatgpt-projects.tsx` | `/compare/chatgpt-projects` | Comparison page: Outpost vs ChatGPT Projects |
| `compare/jasper.tsx` | `/compare/jasper` | Comparison page: Outpost vs Jasper |
| `compare/copy-ai.tsx` | `/compare/copy-ai` | Comparison page: Outpost vs Copy.ai |
| `compare/hubspot.tsx` | `/compare/hubspot` | Comparison page: Outpost vs HubSpot |
| `compare/notion.tsx` | `/compare/notion` | Comparison page: Outpost vs Notion |

`src/routeTree.gen.ts` is auto-generated by `@tanstack/router-plugin` and must not be edited manually.

### Rendering, Prerendering & Deployment

- **Router (`src/router.tsx`):** Creates a fresh `QueryClient` per request (prevents cross-request SSR cache leaks), enables `scrollRestoration: true`, and sets `defaultPreloadStaleTime: 0`.
- **Server entry (`src/server.ts`):** Wraps `@tanstack/react-start/server-entry` with SSR error normalization (catches h3 swallowed `{"unhandled":true,"message":"HTTPError"}` 500 JSON responses and renders a styled HTML error page).
- **Prerendering (`vite.config.ts`):** `tanstackStart.prerender` is enabled with `autoStaticPathsDiscovery: true`, `autoSubfolderIndex: true`, `crawlLinks: false`, and `failOnError: true`. Builds emit static HTML to `.vercel/output/static/index.html` and `.vercel/output/static/compare/<slug>/index.html`.
- **Vercel routing (`.vercel/output/config.json`):** Serves static assets/filesystem matches first, falling back to `/__server` for SSR.
- **SEO artifacts (`public/`):** `sitemap.xml` lists `/` and all six `/compare/*` routes; `robots.txt` allows crawlers (including AI bots) and references `sitemap.xml`; `llms.txt` provides structured product context; `og-image.jpg` / `og-image.png`, `favicon.svg`, and `outpost-wordmark.svg` live in `public/`.

---

## 4. Page Layouts

### Home Page (`src/routes/index.tsx`)

Top-to-bottom section stack, each wrapped in `<div id="top" className="relative min-h-screen overflow-x-clip bg-ink text-cream">`:

1. **Corner Ornament:** `EdgeScatter` anchored top-right (`corner="tr"`).
2. **`SiteNav` (`src/components/SiteNav.tsx`):** `80–96px` bar with `Logo`, 4 desktop anchor links (`/#what`, `/#capabilities`, `/#how`, `/#founder`), and a cream `PixelButton` ("Join the waitlist") that focuses `#waitlist-email-hero` or scrolls to `#waitlist`.
3. **`Hero` (`src/sections/Hero.tsx`):** Asymmetric 2-column intro (`1fr` / `400px` at `xl`) with H1, body copy, inline stacked `WaitlistForm` (`source="hero"`), and scroll link, followed by a `16:9` / `1240:700` `bg-ink-deep` product preview stage layered over `DitherField` with overlapping `DashboardWindow` (left) and `ClaudeWindow` (right) plus a centered pink MCP badge.
4. **`WhatIsOutpost` (`#what`, `src/sections/WhatIsOutpost.tsx`):** `SectionHeader`, side-by-side surface diagram (**Surface A:** Outpost Dashboard in dark vs **Surface B:** Claude Desktop in cream) joined by a dotted pink MCP signal connector (horizontal on `lg+`, vertical when stacked), transition pull-quote, 3-column problem strip with top cream rules, and orange CTA.
5. **`Capabilities` (`#capabilities`, `src/sections/Capabilities.tsx`):** Full-bleed **cream** band. `SectionHeader` (`tone="light"`), structured board (not cards) with 3 layers (`Understand`, `Communicate`, `Grow & measure`) × 3 disciplines separated by `1px` ink dividers. Each discipline shows its index number, `PixelIcon`, title, and description. Hovering a cell highlights the matching chips in the dark **Shared layer** bar underneath (`bg-pink text-ink`).
6. **`HowItWorks` (`#how`, `src/sections/HowItWorks.tsx`):** 4-column (`xl`) / 2-column (`md`) / vertical timeline (mobile) steps. Numbered square (`01`–`03` cream, `04` pink) connected by a line that fills pink via `.track-fill`. Each step card (`bg-ink-2`, `border-line`) pairs copy with an inset mini screen (`ContextFormScreen`, `ConnectorScreen`, `ChatScreen`, `MemoryScreen`).
7. **`FounderLetter` (`#founder`, `src/sections/FounderLetter.tsx`):** Centered `max-w-[660px]` card (`bg-ink-2`, `border-line`) with `Eyebrow`, personal letter, signature, founder social icon links (LinkedIn, X), and cream `PixelButton`.
8. **`JoinWaitlist` (`#waitlist`, `src/sections/JoinWaitlist.tsx`):** `min-h-[720px]` closing CTA band with corner `DitherField` blobs, radial ink scrim, large display H2, inline `WaitlistForm` (`source="footer"`), and 3-line data privacy note.
9. **`Footer` (`src/sections/Footer.tsx`):** Full-viewport-height (`min-h-screen flex flex-col justify-between`) footer with brand summary left, 3 link columns right (**Product**, **Tool alternatives** driven from `COMPARISONS`, **Social**), and the full-width dithered SVG wordmark (`public/outpost-wordmark.svg`) pinned to the bottom.

### Comparison Pages (`src/components/ComparisonPage.tsx`)

All six `/compare/*` routes share one template driven entirely by `src/data/comparisons.ts`:

1. **Corner Ornament + `SiteNav`** (identical shell to home page).
2. **Hero / Title:** `Eyebrow` ("Tool comparison"), H1 (`Outpost vs [tool]` with tool name in `text-pink`), and subhead.
3. **The short answer (`bg-ink-2`):** 2-column editorial band (`280px` mono orange label + display-weight answer).
4. **Side-by-side table (`bg-ink`):** Semantic `<table>` with `<caption>` (sr-only), neutral column headers (`Category`, `[tool]`, `Outpost`), and 4 rows (`Built around`, `Company context`, `Working in Claude`, `Stage`). Stacks into cards via `@container (width < 640px)`.
5. **Decision columns (`bg-ink`):** Two equal-weight `bg-ink-2` bordered cards (`Choose [tool] if` / `Choose Outpost if`) with identical padding, heading scale, and `8px` orange square markers.
6. **Can you use both? (`bg-ink-2`):** 2-column band (`280px` heading + body copy).
7. **Waitlist band:** Reuses `<JoinWaitlist />` verbatim (preserves `#waitlist` target and form behavior).
8. **Footnote & sources (`bg-ink`):** Checked date, non-affiliation disclaimer, LinkedIn "Tell us" link, and external source links rendered with readable domain/title labels.
9. **`Footer`** (identical 3-column footer; Product links route back to `/#what`, `/#capabilities`, `/#how`, `/#waitlist`).

**Comparison content rules:**
- Neutral, factual framing — no tick/cross icons, no claims that a competitor lacks features, no fabricated pricing/metrics/testimonials/logos.
- Footer links and `comparisons.ts` stay strictly in sync via the single `COMPARISONS` array.

---

## 5. Core Reusable Components

### Primitives & Chrome (`src/components/`)

| Component | Role |
| --- | --- |
| `PixelButton` | Stepped-corner button/link in `orange` or `cream`, sizes `sm` / `md` / `lg`, optional `block` & `loading` (`sq-pulse` square). |
| `PixelMark` / `Logo` | `5×5` crisp SVG flag-on-post mark (`currentColor` post, `fill-pink` flag) paired with Inter Display wordmark. |
| `PixelIcon` | `7×7` pixel-grid SVG icons (`search`, `target`, `chip`, `quote`, `launch`, `network`, `growth`, `funnel`, `chart`), each using ink + one or more pink accent pixels. |
| `Eyebrow` | `10px` pink square + `.label-mono` caption. |
| `SectionHeader` | Standard section top: optional eyebrow + H2 on the left, `420px` supporting paragraph bottom-aligned on the right (`dark` or `light` tone). |
| `Reveal` | Viewport-entry wrapper backed by `useInView` with configurable `delay` (typically `60ms` increments). |
| `SiteNav` | Top navigation with cross-route router links (`to="/" hash="..."`) and waitlist CTA. |
| `WaitlistForm` | Dual-mode email signup (`source="hero"` stacked, `source="footer"` inline cream bar) with validation, duplicate-safe success state, and optional "How did you hear about us?" attribution follow-up. |
| `ComparisonPage` | Data-driven comparison page template consuming `ComparisonPageData`. |

### Procedural Canvas Visuals

- **`DitherField` (`src/components/DitherField.tsx`):** Dual-canvas renderer combining blurred smooth radial metaball blobs (`WARM_STOPS`: `#221F23 → #5B2E1E → #FF5EA9 → #FF6B2C → #FFA25F → #FFBCB2`) with a crisp **Bayer 4×4 ordered-dither** square falloff band and a `7%` binary grain overlay. Throttled to ~11 fps (`>= 90ms` frame gap), pauses when off-screen via `IntersectionObserver`, resizes via `ResizeObserver`, and renders statically under `prefers-reduced-motion`.
- **`EdgeScatter` (`src/components/EdgeScatter.tsx`):** Seeded (`mulberry32`) corner pixel scatter concentrating squares near one corner via power-curve distribution (`u^2.1`, `v^2.6`).

### Product Mockup Primitives (`src/components/mockups/`)

All mockup screens use fictional **Lumen Labs** data and compose shared atoms from `parts.tsx` (`MockLabel`, `MockField`, `MockChip`, `ToolRow`, `UserBubble`, `MemoryItem`):
- `DashboardWindow`: Surface A preview (sidebar nav, 4 context cards, recent decisions list).
- `ClaudeWindow`: Surface B preview that plays once when scrolled into view (`useInView({ threshold: 0.3 })`) — tool rows tick in at `450ms` intervals, then the answer types out at `4 chars / 24ms` (instant under `prefers-reduced-motion`).
- `StepScreens`: Four compact `280px`-tall screens (`ContextFormScreen`, `ConnectorScreen`, `ChatScreen`, `MemoryScreen`) embedded in `HowItWorks`.

*(Note: `src/components/ui/` holds standard Radix/shadcn primitives from the project template; the live marketing and comparison pages rely on the custom Outpost components above.)*

---

## 6. Motion & Reduced Motion

- **Scroll reveals:** `useInView` (`threshold: 0.15`, `rootMargin: "0px 0px -8% 0px"`, `once: true`) adds `.is-in` to `.reveal` and `.track-fill` elements.
- **Sequencing:** Sections stagger reveals in `60ms` steps; `HowItWorks` steps stagger by `140ms` per column.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables smooth scroll, removes reveal/track transitions so elements render immediately at full opacity, stops `.sq-pulse`, and caps CSS transition durations at `0.01ms`. Both `DitherField` and `ClaudeWindow` check `prefersReducedMotion()` in JS.

---

## 7. Data Flow: Waitlist & Attribution

```text
Page load -> captureFirstTouchAttribution() (localStorage, memory fallback if blocked)
                │  reads utm_source/medium/campaign/content/term + document.referrer
                ▼
User submits email in WaitlistForm (source: "hero" | "footer")
                │  isValidEmail() check -> inline orange error on failure
                ▼
submitWaitlist(email, source, attribution) -> POST text/plain JSON to Google Apps Script
                │  (avoids CORS preflight OPTIONS; retries once with minimal { email, source } if rejected)
                │  tracks window.__lovableEvents?.track("project.waitlist_submit", ...)
                ▼
Success state ("You’re on the list" — identical for new and duplicate addresses)
                │  offers 6 "How did you hear about us?" buttons
                ▼
submitWaitlistAttribution(email, option, source) -> best-effort POST (swallows errors)
```

---

## 8. File Map

```text
public/
  favicon.svg
  llms.txt
  og-image.jpg / og-image.png
  outpost-wordmark.svg
  robots.txt
  sitemap.xml
src/
  styles.css                 # Tailwind v4 config, tokens, utilities, responsive table CSS
  router.tsx                 # Per-request QueryClient + TanStack Router factory
  server.ts                  # SSR wrapper with error normalization
  routeTree.gen.ts           # Auto-generated route tree (do not edit)
  data/
    comparisons.ts           # Single source of truth for all 6 comparison pages & SEO heads
  hooks/
    useInView.ts             # IntersectionObserver hook + prefersReducedMotion helper
  lib/
    attribution.ts           # First-touch UTM/referrer capture & persistence
    waitlist.ts              # Validation, Apps Script POST, fallback retry, attribution event
    utils.ts                 # cn() class-merging helper
  components/
    ComparisonPage.tsx       # Reusable /compare/* page template
    DitherField.tsx          # Animated Bayer-dithered warm blob canvas
    EdgeScatter.tsx          # Seeded corner square scatter canvas
    Eyebrow.tsx              # Square marker + mono label
    PixelButton.tsx          # Stepped-corner CTA button/link
    PixelIcon.tsx            # 7x7 pixel SVG icons
    PixelMark.tsx            # 5x5 flag mark + Logo lockup
    Reveal.tsx               # Scroll-entry reveal wrapper
    SectionHeader.tsx        # Split section header pattern
    SiteNav.tsx              # Top navigation bar
    WaitlistForm.tsx         # Stacked/inline waitlist form + attribution prompt
    mockups/                 # DashboardWindow, ClaudeWindow, StepScreens, parts
  sections/
    Hero.tsx                 # Home hero + interactive preview stage
    WhatIsOutpost.tsx        # Two-surface architecture diagram + 3 problems
    Capabilities.tsx         # Cream 3×3 board + interactive Shared layer bar
    HowItWorks.tsx           # 4-step setup & compounding memory timeline
    FounderLetter.tsx        # Centered founder note card
    JoinWaitlist.tsx         # Closing dithered waitlist band (reused on /compare/*)
    Footer.tsx               # 3-column footer + dithered wordmark SVG
  routes/
    __root.tsx               # App shell, global head defaults, error/404 boundaries
    index.tsx                # Home route (/)
    compare/*.tsx            # 6 static comparison routes
  test/
    app-routing.test.tsx     # Route matching for / and all /compare/* routes
    comparisons.test.tsx     # Metadata, Quotient guard, template render, waitlist submit
    waitlist.test.ts         # Validation, payload, fallback, duplicate & attribution tests
```

---

## 9. Extending the App Safely

- **Adding a new comparison page:** Add the entry to `COMPARISONS` in `src/data/comparisons.ts`, create a thin route file in `src/routes/compare/<slug>.tsx` calling `getComparison()` and `buildComparisonHead()`, add the URL to `public/sitemap.xml`, and run `npm run build` (updates `routeTree.gen.ts` and prerenders the route automatically; `Footer.tsx` picks it up automatically).
- **Adding a new section:** Follow the alternating dark/cream rhythm, use `.wrap`, lead with `SectionHeader`, wrap animated blocks in `Reveal`, keep hard edges (`0px` radius) and `.clip-step` only on interactive buttons/inputs/badges.
- **Checking quality:** Run `npx eslint`, `npx tsc --noEmit`, `npm test`, and `npm run build` before pushing. Keep git history linear (project syncs with Lovable — avoid force-pushing or amending pushed commits).

