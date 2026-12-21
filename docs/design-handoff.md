# KalebBerry.com 2027 — Figma Design Handoff Guide

This document describes the engineering foundation on branch `foundation/portfolio-2027` so manually authored Figma designs can be translated cleanly into production code without restructuring the repository.

No visual identity, color palette, typography pairing, or layout template has been locked in yet. Current defaults (white background, black text, system font stack) are strictly provisional development placeholders.

---

## 1. Existing Design Token Structure

The foundation preserves the Eien Website Starter's token pipeline and CSS cascade layer order (`src/styles/main.css`):

```css
@layer reset, tokens, base, themes, vl-grid, compositions, components, pages, utilities;
```

- **Source of truth:** `src/design-tokens/tokens.json`
- **Generator script:** `npm run tokens` (`node src/convert-tokens.js`), which runs automatically before `npm run dev` and `npm run build`.
- **Generated files (do not hand-edit):**
  - `src/styles/abstracts/font-sizes.css` — fluid `clamp()` font-size steps (`--fs-step-000` through `--fs-step-12`)
  - `src/styles/themes/theme.css` — semantic color variables for `[data-theme="light"]` and `[data-theme="dark"]`
- **Hand-authored token files:**
  - `src/styles/abstracts/tokens.css` — font families, weights, line heights, and general custom properties
  - `src/styles/abstracts/space-sizes.css` — fluid spacing scale

---

## 2. Integrating Colors from Figma

1. Define base palette swatches under `color.base` in `src/design-tokens/tokens.json`.
2. Map semantic surface, text, muted, border, and accent roles under `color.light` (and `color.dark` if dark sections or a dark theme are designed in Figma) using token alias references (e.g., `"{color.base.black}"`).
3. Run `npm run tokens` (verified by `npm run test:tokens`) to regenerate `src/styles/themes/theme.css`.
4. Reference semantic CSS variables (`var(--background)`, `var(--text)`, `var(--muted)`, `var(--border)`, plus any new Figma-defined roles) inside `components/` and `pages/` rather than hardcoding raw hex values.

---

## 3. Integrating Typography from Figma

1. **Type scale:** Update the `size.font` min/max pixel pairs in `src/design-tokens/tokens.json` (modeled on a Utopia fluid scale from `375px` to `1440px`) and run `npm run tokens`.
2. **Font files:**
   - **Recommended:** Self-host approved `.woff2` files in `public/fonts/` with `@font-face` declarations (`font-display: swap`) in `src/styles/abstracts/tokens.css`.
   - **Alternative:** Load approved web fonts in `src/layouts/BaseLayout.astro` with `preconnect` and `display=swap`.
3. **Font families & leading:** Assign `--heading-font-family`, `--body-font-family`, `--mono-font-family` (if needed), weights, and line heights in `src/styles/abstracts/tokens.css`.

---

## 4. Spacing and Sizing Conventions

Fluid spacing tokens live in `src/styles/abstracts/space-sizes.css`:

- Scale tokens: `--space-8`, `--space-12`, `--space-16`, `--space-24`, `--space-32`, `--space-48`, `--space-64`, `--space-96`
- Semantic aliases: `--space-s` (`12`), `--space-m` (`16`), `--space-l` (`24`), `--space-s-l` (`24`)
- Vaelis container & gutter mappings in `src/styles/main.css` (`@layer compositions`):
  - `--vl-gutter: var(--space-24)`
  - `--vl-sys-size-desktop-sm: 45rem` (`narrow`)
  - `--vl-sys-size-desktop-lg: 65rem` (default)
  - `--vl-sys-size-widescreen: 100rem` (`wide`)

Use CSS logical properties (`padding-block`, `padding-inline`, `margin-block-start`, `inline-size`, `block-size`) consistently to match the starter's styling conventions.

---

## 5. Available Vaelis Composition Primitives

**Installed versions:**
- **Vaelis Core:** `v0.3.0` (`src/styles/vendors/vaelis.css`, MIT license in `src/styles/vendors/VAELIS-LICENSE`, pinned SHA-1 verified by `npm run test:arch`)
- **Vaelis Markup Validator:** `scripts/vaelis-validate.mjs` (`node scripts/vaelis-validate.mjs dist`)
- **Vaelis Agent Skill:** `v0.2.0` (`.agents/skills/vaelis/`)

**Primitives available (all inside `@layer vl-grid`, 0 KB JS):**
- **Containers:** `.vl-container` with `container-type="narrow" | "wide" | "full-bleed"` (plus `.vl-container__inner`).
- **Container Query Context:** `.vl-composition` with `vl-collapse="sm" | "md" | "lg" | "none"` (collapses direct-child `.vl-grid` tracks cleanly based on container inline-size).
- **CSS Grid:** `.vl-grid` (intrinsic `auto-fit` by default, or explicit `vl-cols="1..12" | "16" | "custom"`), child attributes `vl-col-span="1..12" | "custom"`, `vl-row-span="1..6" | "custom"`, `vl-offset="1..6" | "custom"` (paired with `--vl-offset`), `vl-order="-4..4"`, and gutter utilities `.vl-gap-0 | 2 | 4 | 6 | 8`.
- **Flexbox Flow:** `.vl-flex-grid` with `vl-col-span="1..12"` (non-growing by default to preserve negative space) and opt-in `vl-grow="0..3"`.
- **Subgrid:** `vl-subgrid="rows" | "cols" | "both"` paired with explicit parent span (`vl-row-span`).
- **Specialized layouts:** `.vl-sidebar-grid`, `.vl-masonry-grid`, `.vl-flow`, `vl-ratio="16/9" | "4/3" | "1/1" | "3/4" | "golden" | "silver"`, and `vl-debug`.
- **Custom CSS Escape Hatch:** Because Vaelis lives in `@layer vl-grid`, custom native CSS in `@layer components` or `@layer pages` overrides or extends grid tracks, overlapping layers, `clip-path`, and custom framing cleanly without `!important`. Never modify `src/styles/vendors/vaelis.css`.

---

## 6. Recommended Asset Organization

- `public/assets/` — Static downloadable documents (currently holds `KalebBerry-Resume.pdf`).
- `public/fonts/` — Self-hosted `.woff2` font files once typography is selected in Figma.
- `src/assets/` — Recommended for raster artwork/photography imported through Astro's `<Image />` component (`astro:assets`) for automatic WebP/AVIF optimization and dimension inference.
- `public/images/` — Reserve for static images referenced directly by URL (such as OpenGraph social preview images or favicons).

---

## 7. Responsive Implementation Conventions

- Design and verify across `320px`, `390px`, `768px`, `1024px`, `1440px`, and `1920px`.
- Guarantee zero horizontal overflow (`scrollWidth <= clientWidth`) down to `320px`.
- Prefer `.vl-composition` container queries for component-level grid collapse, and standard `@media` queries for macro chrome (navigation, sticky rails, intermediate tablet layouts, and mobile stacking of `.vl-flex-grid` items).
- Avoid combining `aspect-ratio` / `vl-ratio` with rigid `min-height` on mobile frames to prevent transferred inline-size overflow.
- Reset browser default margins on `<figure>` and `<blockquote>` inside grid tracks (`margin: 0`).

---

## 8. Translating Figma Designs into Astro Components

1. **Content stays decoupled:** Import verified copy, projects, experience, and links from `src/data/portfolio.ts` rather than hardcoding text in templates. `Mika` remains `status: "planned"` and filtered out of `publishedProjects` until explicitly approved.
2. **Static Astro first:** Build layout sections and UI primitives as zero-JS `.astro` components under `src/components/` as each Figma section is approved.
3. **Vue islands only when needed:** `@astrojs/vue` (`^7.1.6`), `vue` (`^3.5.17`), and `pinia` (`^3.0.3`) are pre-configured; hydrate Vue components (`client:visible` or `client:idle`) only for genuinely interactive features.
4. **Styles follow the 7–1 layers:** Place reusable component CSS in `src/styles/components/` (imported via `components/index.css`) and route-specific styles in `src/styles/pages/` (imported via `pages/index.css`).
5. **Future case studies:** When project case studies are approved, add dynamic or dedicated routes under `src/pages/projects/` keyed by `ProjectEntry.slug` (`vaelis`, `kangae`, and later `mika`).

---

## 9. Accessibility Considerations

- Maintain semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) and a single logical `<h1>`–`<h6>` hierarchy per page.
- Preserve visible keyboard focus outlines (`:focus-visible` in `src/styles/base/accessibility.css`).
- Verify WCAG 2.1 AA contrast (`>= 4.5:1` for body text, `>= 3:1` for large display text and UI controls) when finalizing Figma color tokens, especially where typography overlaps imagery.
- Keep DOM source order aligned with visual reading order (WCAG 2.1 SC 1.3.2) when using `vl-offset`, `vl-order`, or overlapping CSS Grid placement.
- Set `fetchpriority="high"` (and never `loading="lazy"`) on the hero LCP image; use `loading="lazy"` on below-the-fold images; mark purely decorative imagery with `alt=""` and `aria-hidden="true"`.

---

## 10. Available Animation Capabilities

- **Native CSS (preferred default):** Compositor-only `transform` and `opacity` transitions, `@keyframes`, and progressive scroll-driven animations (`animation-timeline: view()` / `scroll()` gated with `@supports ((animation-timeline: view()) and (animation-range: entry))`).
- **GSAP (`^3.13.0`):** Pre-installed in `package.json` for orchestrated timeline choreography or scroll interactions where native CSS is insufficient.
- **Reduced-motion invariant:** All content must remain fully visible and usable without JavaScript or motion. Opt into spatial animations inside `@media (prefers-reduced-motion: no-preference)` and respect the starter's `prefers-reduced-motion: reduce` rules in `src/styles/base/accessibility.css`.
