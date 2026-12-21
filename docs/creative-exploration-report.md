# KalebBerry.com 2027 — Creative Exploration Report

**Project Workspace:** `kalebberry-2027` (founded on `eien-website-starter`)  
**Scope:** Three independently art-directed homepage prototypes (`/editorial/`, `/atmospheric/`, `/artbook/`) plus a local prototype selector (`/`) sharing a single verified content model (`src/data/portfolio.ts`).  
**Date:** December 20, 2026

---

## 1. Architecture, Provenance & Verification Summary

### Starter Baseline
- Cloned cleanly from `https://github.com/kalebberry/eien-website-starter` into `kalebberry-2027` with the upstream `origin` remote removed so neither the starter nor the production portfolio is modified.
- Preserved the starter's 7–1-inspired native CSS layer architecture (`@layer reset, tokens, base, themes, vl-grid, compositions, components, pages, utilities`), `tokens.json` generator (`npm run tokens`), Astro static rendering, and zero-Tailwind native CSS approach.
- **Baseline check note:** `npm test` (`test:arch` + `test:tokens`) passed immediately. Running `astro build` inside the sandbox failed initially with `EPERM` on `@astrojs/telemetry` attempting to write to `AppData\Roaming\astro\Config`; setting `ASTRO_TELEMETRY_DISABLED=1` resolved this cleanly with zero code changes (`1 page built in 1.67s`).
- Legacy `kos-` / `koshi` check: `0` legacy references found in `src/`.

### Installed Vaelis Versions & Skill Configuration
- **Vaelis Core:** `v0.3.0` (tag `v0.3.0`, commit `9f87188fa2ae14520778ebc7d695912ec1f36fe0`), upgraded from the starter's pre-release pin (`d99f90bb...`).
  - File: `src/styles/vendors/vaelis.css`
  - SHA-256: `9f64b133c826fcd8b604b5939f6fd39319a63b9180e0019b77767d4c635782ed` (verified against `vaelis.css.sha256`)
  - LF-normalized Git blob SHA-1: `b5c6bfd41140ce72a54a0ee2f6a0c5a8b0d74146` (pinned in `scripts/test-architecture.mjs`)
  - License: MIT preserved in `src/styles/vendors/VAELIS-LICENSE`
- **Vaelis Markup Validator:** `scripts/vaelis-validate.mjs` (from `v0.3.0` release artifacts).
- **Vaelis Agent Skill:** `v0.2.0` (tag `skill-v0.2.0`, commit `96ec55e07a4d1cf89a473a77fdc488d778319dd6`), installed in Google Antigravity project scope at `.agents/skills/vaelis/` following `docs/agent-skill-installation.md`. Progressively loaded `SKILL.md`, `references/api-contracts.md`, `references/architectural-laws.md`, `principles/composition-guide.md`, `principles/anti-patterns.md`, and `editorial/index.md` + `editorial/critique.md` prior to authoring.

### Shared Content Architecture
- Single typed source of truth: `src/data/portfolio.ts`.
- Verified public links and career history cross-checked against Kaleb's local `Portfolio`, `vaelis`, and `Kangae` repositories without inventing dates, metrics, or responsibilities.
- **Future project (`Mika`):** Modeled in `allProjects` with `status: 'planned'` and filtered out of `selectedProjects` so the content model accommodates future additions without rendering placeholder cards or coming-soon sections.
- **Exclusions verified:** Zero references to Nyacchii, Rockstar Renovations, service packages, testimonials, fake metrics, or skill percentage bars.

### Build, Test & Browser Verification Results
- `npm test` (`test:arch` + `test:tokens`): **PASS** (Vaelis v0.3.0 SHA-1 verified, typography and theme token assertions passed).
- `ASTRO_TELEMETRY_DISABLED=1 npm run build`: **PASS** (4 static pages built in `1.27s`: `/`, `/editorial/`, `/atmospheric/`, `/artbook/`).
- `node scripts/vaelis-validate.mjs dist`: **PASS** (`scanned 4 file(s) — 0 error(s), 0 warning(s), 0 info`).
- Headless Chromium audit (`scripts/verify-and-capture.mjs`) across **all 4 routes** and **6 viewports** (`320px`, `390px`, `768px`, `1024px`, `1440px`, `1920px`):
  - **Horizontal overflow:** `0` failures (`scrollWidth <= clientWidth` across all 24 route×viewport combinations).
  - **Broken images:** `0`.
  - **Console / page errors:** `0` (with web fonts loaded).
  - **Client-side JavaScript:** `0` `<script>` tags across all 4 routes (100% static HTML + native CSS).
  - **Reduced motion:** `scroll-behavior: auto` confirmed under `prefers-reduced-motion: reduce`; all scroll reveals strictly opt-in under `prefers-reduced-motion: no-preference`.

---

## 2. Concept Evaluations

### Concept A — The Editorial (`/editorial/`)
- **Creative Direction:** Architectural, refined, human. Light warm paper (`#f6f4ee`), alabaster (`#eeebe2`), charcoal ink (`#191918`), and muted olive (`#4a513d`) paired with `Cormorant Garamond` serif display typography, `Plus Jakarta Sans` body text, and `IBM Plex Mono` technical index labels.
- **Main Design Decisions:**
  - Asymmetric 5:7 architectural hero pairing an unboxed serif statement with a sunlit concrete-and-cedar pavilion photograph framed by a subtle desktop diagonal `clip-path` mask (echoing Northline Atelier's architectural poise).
  - Distinct editorial features for Vaelis (white paper with a 2×2 architectural blueprint plate and track bar) and Kangae (tinted warm paper with a quiet protocol dialogue field note).
  - Experience typeset as a hairline-ruled career index, giving Federal Reserve Bank of Kansas City full prominence above a 3-column subgrid for Digital Ally, Torch AI, and Cerner.
- **Spatial Composition Strategy & Vaelis Primitives Used:**
  - `.vl-container[container-type="wide"]` for generous architectural framing.
  - `.vl-composition[vl-collapse="md"]` + `.vl-grid[vl-cols="12"]` with explicit offsets (`vl-offset="5"`, `vl-offset="6"`, and `vl-offset="custom" style="--vl-offset: 8;"` for the About portrait plate) to establish calm editorial intervals.
  - `vl-subgrid="rows" vl-row-span="3"` on the 3 previous-experience items so headings, roles, and summaries align across columns without fixed heights.
  - `vl-ratio="4/3"` on the hero architectural frame.
- **Reference Influences:** Northline Atelier (paper/olive palette, italic serif emphasis, hairline structure, angled hero image) and Armonia Excursions (asymmetric negative space and calm pacing).
- **Motion & Interaction:** Quiet CSS scroll-driven reveals (`animation-timeline: view()`, gated by `@supports` and `prefers-reduced-motion: no-preference`) and subtle underline/padding transitions on links.
- **Accessibility:** High contrast charcoal-on-paper text, semantic landmarks (`header`, `main`, `section`, `article`, `footer`), skip-to-content link, visible `:focus-visible` outlines, and logical DOM reading order matching visual flow.
- **Strengths:** Immediately reads as senior, trustworthy, and craft-focused for enterprise engineering, design systems, and design engineering hiring teams. Effortless scannability.
- **Weaknesses:** Least "indie game" atmospheric drama of the three; could feel slightly understated if Kaleb wants a stronger creative-developer signature.
- **Areas for Further Refinement:** Replace the conceptual Vaelis diagram with a live interactive Vaelis layout toggle or real captured Composition Lab plate; add subtle paper-grain texture at very low opacity.

---

### Concept B — The Atmospheric (`/atmospheric/`)
- **Creative Direction:** Cinematic, immersive, grounded. Deep pine forest (`#0b1612`), obsidian moss (`#11211b`), muted sage-gold (`#d2be86`), and warm parchment (`#f2efe8`) for dramatic dark-to-light-to-dark chapter pacing.
- **Main Design Decisions:**
  - Full-bleed atmospheric cedar forest hero with large display typography integrated directly over the misty canopy via a calibrated multi-stop contrast scrim—never text beside a boxed photo.
  - Alternating environmental worlds: Vaelis lives in a deep pine framed blueprint stage; Kangae transitions cleanly into a sunlit parchment sanctuary; Experience sits on grounded warm stone with a sticky left landmark column; About returns to twilight engawa atmosphere before closing in a dark portal contact grid.
- **Spatial Composition Strategy & Vaelis Primitives Used:**
  - `vl-cols="16"` in the Vaelis world section (`vl-col-span="9"` stage + `vl-col-span="6" vl-offset="custom" style="--vl-offset: 10;"`) to demonstrate variable non-12-column track precision and fine asymmetric offset.
  - `.vl-flex-grid` (`vl-col-span="5"` + `vl-col-span="6" vl-grow="1"`) in the Kangae sanctuary section, paired with a native `@media (max-width: 48rem)` stack rule discovered during mobile browser inspection.
  - `.vl-sidebar-grid` for the Experience section (`--vl-sidebar-width: clamp(16rem, 26vw, 22rem)`) with sticky left heading on desktop and automatic single-column collapse below `40rem`.
- **Reference Influences:** Forest (integrated full-bleed canopy typography and misty depth), Zelda UI Redesign & Zelda Portal (framed dark panels, subtle diamond dividers, world-building cohesion), and Wuthering Waves (high-contrast atmospheric layering).
- **Motion & Interaction:** Subtle scale + translate scroll-driven entrance (`at-rise`), tile lift on hover/focus, strictly compositor-only (`transform`, `opacity`) and opt-in under `prefers-reduced-motion: no-preference`.
- **Accessibility:** Multi-stop dark scrims maintain strong text contrast over both atmospheric photographs (`atmospheric-hero.jpg` and `atmospheric-veranda.jpg`); decorative background images use `alt=""` and `aria-hidden="true"`.
- **Strengths:** Strongest emotional impression and most memorable blend of indie-game world-building with credible frontend engineering clarity. The dark-to-light transition into Kangae and Experience keeps enterprise content crisp and readable.
- **Weaknesses:** Relies heavily on photographic atmosphere; if hero imagery loads slowly on constrained networks, the initial mood depends on the deep pine fallback color until decode completes (mitigated with `fetchpriority="high"`).
- **Areas for Further Refinement:** Add a subtle scroll-linked parallax shift (`animation-timeline: scroll()`) on the hero canopy layer (opt-in for `no-preference`) and real visual previews of Vaelis's Lab inside the framed stage.

---

### Concept C — The Artbook (`/artbook/`)
- **Creative Direction:** Experimental, technical, expressive Japanese indie game development monograph. Warm uncoated paper (`#f3f0e8`), sumi ink (`#111110`), graphite (`#43413c`), and restrained vermilion-rust catalog stamps (`#b83b24`), set in bold `Space Grotesk`, `Plus Jakarta Sans`, and `IBM Plex Mono`.
- **Main Design Decisions:**
  - Left-anchored vertical chapter rail (`00 Cover` through `05 Connect`) on wide screens (`>= 68rem`), collapsing to a compact top chapter index on mobile/tablet.
  - Ink-black Cover Plate (`00`) featuring a **Hagiwara-inspired fragmented triptych** (3 vertical photographic slats sliced from a single Japanese roof-tile and pine study) paired with uppercase display type and catalog stamps.
  - **Chapter 01 (Vaelis)** styled as a **Muchineko-inspired hairline specification sheet** with a 12-track visual interval diagram and pill taxonomy.
  - **Chapter 02 (Kangae)** styled as a **Shungen-inspired split ink/paper spread** with oversized `考え` typography and a 3-stage `Build / Study / Review` technical strip.
  - **Chapter 03 (Experience)** formatted as a monospaced career record (`REC-01`..`REC-04`).
- **Spatial Composition Strategy & Vaelis Primitives Used:**
  - Native CSS Grid macro shell (`12.5rem minmax(0, 1fr)`) for the persistent left chapter rail, composing cleanly with Vaelis inside `@layer vl-grid`.
  - `.vl-grid.vl-gap-0[vl-cols="12"]` inside bordered hairline specification sheets (Vaelis & Kangae) with `align-items: stretch` for flush editorial splits.
  - `vl-collapse="sm"` on the compact prior-experience rows (`REC-02`..`REC-04`) so the tabular record holds its 3-part horizontal structure down to `512px` before stacking.
  - `vl-offset="custom" style="--vl-offset: 7;"` in Chapter 04 (Studio Notes) to create graphic tension between prose and the stamped portrait plate.
- **Reference Influences:** Hagiwara (fragmented vertical triptych photography on ink black with bold grotesque typography), Muchineko (hairline-divided technical specification sheet, pill keywords, monochrome calm), and Shungen (numbered chapters `01`–`05`, stark dark/light spread splits, deliberate scale shifts).
- **Motion & Interaction:** Snappy, mechanical easing (`cubic-bezier(0.2, 0.8, 0.2, 1)`) for link shifts and chapter reveals—distinctly crisper than Concept A's quiet fade and Concept B's atmospheric rise.
- **Accessibility:** Strong ink-on-paper and paper-on-ink contrast throughout; vermilion accents are calibrated for legibility (`#b83b24` on light paper, `#e05a40` on ink black); the triptych is exposed as a single `role="img"` with a meaningful `aria-label` so screen readers don't announce three redundant images.
- **Strengths:** Unmistakably distinctive, deeply personal, and directly showcases Kaleb's interest in Japanese graphic design, video games, and systematic engineering. Stands apart from 99% of developer portfolios.
- **Weaknesses:** Higher visual density and starker graphic contrast may feel slightly more avant-garde to conservative enterprise recruiters compared to Concept A.
- **Areas for Further Refinement:** Add subtle active-chapter highlighting on scroll (optional progressive enhancement), and consider introducing one warm architectural photograph inside Chapter 04 or 01 to balance the monochrome ink weight.

---

## 3. Evaluation of Vaelis Core v0.3.0 & Agent Skill v0.2.0

*Note: Per brief instructions, Vaelis was not modified during this exploration. All observations below are recorded for future upstream consideration.*

### What Worked Well
1. **`@layer vl-grid` Composability:** Because Vaelis encapsulates all rules in `@layer vl-grid`, authoring project-specific styles inside Eien's `@layer pages` (which sits above `vl-grid`) allowed effortless overrides—such as `align-items: stretch` on Concept C's flush hairline spreads or custom `--vl-gutter` tokens—with zero `!important` hacks.
2. **Custom Offsets (`vl-offset="custom"` + `--vl-offset`):** Adding explicit custom offsets in Core v0.3.0 was genuinely useful for right-aligned asymmetric plates (`--vl-offset: 7`, `8`, and `10` in a 16-column grid). Nested-grid isolation prevented any `--vl-offset` leakage.
3. **Subgrid (`vl-subgrid="rows"`) & Sidebar Grid (`.vl-sidebar-grid`):** Enabled genuinely different spatial architectures across the three concepts (career subgrid in Concept A, sticky sidebar experience ledger in Concept B, hairline zero-gap spreads in Concept C) without boilerplate CSS.
4. **Consumer Markup Validator (`vaelis-validate.mjs`):** Zero-dependency, fast, and deterministic. Running it on `dist/` gave immediate confidence that zero invented attributes or out-of-range offsets shipped.
5. **Agent Skill v0.2.0 Progressive Disclosure:** Loading `SKILL.md` → `api-contracts.md` + `anti-patterns.md` + `composition-guide.md` prevented common traps (such as combining `vl-ratio` with rigid `min-height` or using `.vl-flex-grid` for short pill strips) and explicitly encouraged hybrid native CSS where appropriate rather than forcing repetitive 7:5 or 8:4 templates.

### Friction, Limitations & Improvement Opportunities (Recorded for Upstream)
1. **`.vl-flex-grid` Mobile Stacking with Explicit Spans (Real Bug Caught in Browser Audit):**
   - In Concept B's Kangae section, `.vl-flex-grid` with `vl-col-span="5"` and `vl-col-span="6"` rendered side-by-side in two narrow squished columns at `390px` mobile because `5/12 + 6/12 < 100%` and `.vl-composition` container-query collapse only targets `.vl-composition > .vl-grid`, not `.vl-flex-grid`.
   - **Workaround used:** Added a 5-line native `@media (max-width: 48rem)` rule setting `flex: 1 1 100%`.
   - **Upstream suggestion:** Consider either documenting a minimum-width / collapse companion pattern for spanned `.vl-flex-grid` children on narrow containers, or allowing `.vl-composition` to optionally collapse `.vl-flex-grid > [vl-col-span]` below its threshold.
2. **`.vl-grid` Default Vertical Alignment in Flush Hairline Spreads:**
   - In Concept C's `.vl-grid.vl-gap-0` split spreads, a dark left panel and lighter right panel needed `align-items: stretch` in page CSS so the shorter panel filled the full row height. This was easy to override via `@layer pages`, so it's minor—not a blocker.
3. **Where Custom Native CSS Was Rightly Necessary:**
   - Concept C's persistent left chapter rail macro shell (`12.5rem minmax(0, 1fr)`), Concept C's 3-slat Hagiwara triptych, Concept A's diagonal `clip-path` hero frame, Concept B's full-bleed layered scrim hero, and compact 2×2 blueprint grids (`repeat(2, minmax(0, 1fr))`—where intrinsic `auto-fit` created a 3+1 orphan row at 1440px). Vaelis's own skill explicitly encourages native CSS for these cases, which made the hybrid workflow feel natural rather than restrictive.

---

## 4. Creative Recommendation (Post-Completion)

All three prototypes were completed, verified, and inspected before forming a recommendation:

- **If prioritizing maximum breadth across enterprise design-systems teams and design engineering roles:** **Concept A (The Editorial)** is the most immediately legible and timeless foundation.
- **If prioritizing emotional memorability and the "Atmospheric Editorial" north star:** **Concept B (The Atmospheric)** best bridges indie-game atmosphere with grounded, high-contrast engineering credibility—especially through its dark-to-light transitions into Kangae and Experience.
- **If prioritizing an unmistakable creative-developer / Japanese artbook signature:** **Concept C (The Artbook)** is the boldest and most original, with the strongest typographic and graphic-design personality.

**Recommended Next Direction for Production Exploration:**
A **hybrid synthesis led by Concept B's atmospheric entry and light/dark chapter rhythm**, enriched with **Concept A's refined editorial typography and hairline discipline** and **Concept C's technical monograph annotations** (such as the numbered chapter markers and specification plates). That combination captures Kaleb's exact intersection: an enterprise-grade frontend engineer with genuine art direction, systems thinking, and a love for interactive worlds.
