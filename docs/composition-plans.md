# Independent Composition Plans — KalebBerry.com 2027

Each concept approaches the same verified portfolio content (`src/data/portfolio.ts`) from a distinct creative director perspective, with independent hero architecture, navigation, typography, Vaelis spatial strategy, image treatment, and motion language.

---

## Concept A — The Editorial (`/editorial/`)
- **Creative Direction:** Architectural, refined, human (Northline Atelier + Armonia Excursions).
- **Palette & Type:** Warm paper (`#f6f4ee`), alabaster surface (`#efece4`), charcoal ink (`#191918`), muted olive (`#4f5542`), hairline stone (`#d6d1c6`). Display serif (`Cormorant Garamond`) paired with crisp sans (`Plus Jakarta Sans`) and monospace technical index labels (`IBM Plex Mono`).
- **Navigation:** Single-row architectural top bar with subtle bottom hairline, wide container (`container-type="wide"`), wordmark left, anchor index center, résumé link right.
- **Hero Architecture:** Asymmetric architectural split inside `.vl-composition` + `.vl-grid[vl-cols="12"]` (`vl-col-span="5"` editorial title/statement column on paper ground meeting `vl-col-span="7"` sunlit concrete/cedar architectural photograph with subtle angled editorial mask on desktop, collapsing cleanly on mobile).
- **Selected Work:** Individually composed editorial features (not symmetrical cards).
  - **Vaelis:** Lead feature using a 12-track asymmetric spread (`vl-col-span="4"` technical dossier + `vl-col-span="7" vl-offset="6"` live spatial composition diagram plate showing Vaelis's 4 pillars in an actual nested Vaelis subgrid).
  - **Kangae:** Editorial monograph band on warm tinted paper (`container-type="wide"`), inverted rhythm with a narrow reading column (`vl-col-span="5" vl-offset="2"`) paired with a structured protocol dialogue plate (`vl-col-span="4"`).
- **Experience:** Typeset career index using fine horizontal rules and a 12-column ledger grid (`vl-col-span="4"` institution/status, `vl-col-span="7" vl-offset="6"` narrative + 7 responsibilities), followed by a compact 3-column subgrid (`vl-cols="3"` + `vl-subgrid="rows" vl-row-span="3"`) for Digital Ally, Torch AI, and Cerner.
- **About & Contact:** Narrow/default container contrast; About pairs prose (`vl-col-span="6"`) with a framed neutral portrait plate (`vl-col-span="4" vl-offset="custom" style="--vl-offset: 8;"`); Contact closes on an architectural hairline footer table.
- **Motion:** Quiet CSS opacity + micro-translate scroll reveals (`animation-timeline: view()` gated with `@supports` and `prefers-reduced-motion: no-preference`), subtle rule expansion on focus/hover.

---

## Concept B — The Atmospheric (`/atmospheric/`)
- **Creative Direction:** Cinematic, immersive, grounded (Forest + Zelda UI/Portal + Wuthering Waves).
- **Palette & Type:** Deep forest pine (`#0d1915`), obsidian moss (`#13221c`), warm parchment paper (`#f2efe8`) for light editorial interludes, luminous sage-gold accent (`#c6b27c`), misty stone (`#96a69e`). Expressive display (`Fraunces` / `Syne` feel via `Cormorant Garamond` bold + `Space Grotesk`) with crisp UI sans (`DM Sans`).
- **Navigation:** Translucent floating top bar over the full-bleed environmental hero, minimal landmark links + subtle status coordinate (`KANSAS CITY · US`).
- **Hero Architecture:** Full-bleed viewport-scaled atmospheric forest stage (`container-type="full-bleed"`), with large-scale integrated typography anchored at the lower-left and role/intro/actions floating over a controlled multi-stop contrast scrim—never text beside a box.
- **Selected Work (Dark → Light → Dark transitions):**
  - **Vaelis World:** Deep pine/slate full-bleed band framing an interactive-looking spatial blueprint viewport (`vl-grid[vl-cols="16"]` — `vl-col-span="9"` framed architectural stage + `vl-col-span="6" vl-offset="custom" style="--vl-offset: 10;"` technical lore & links).
  - **Kangae World:** Transitions to a warm parchment light editorial sanctuary (`container-type="wide"`), contrasting the dark atmospheric sections; uses `.vl-flex-grid` with deliberate proportional spans (`vl-col-span="5"` + `vl-col-span="6"`) and non-growing Yohaku negative space.
- **Experience:** Grounded light-stone editorial band with `.vl-sidebar-grid` (sticky left landmark heading + right structured enterprise ledger for Federal Reserve Bank of Kansas City, plus clean horizontal career archive strip for Digital Ally, Torch AI, Cerner).
- **About & Contact:** Returns to deep atmospheric twilight using the stone-veranda environmental image as a framed backdrop with high-contrast card/plate overlay for the About narrative and portrait placeholder, closing in a grounded dark portal footer with crisp contact rows.
- **Motion:** Subtle scroll-driven environmental depth on hero/transition imagery + gentle mask reveals, strictly compositor-only (`transform`, `opacity`) and gated behind `prefers-reduced-motion: no-preference`.

---

## Concept C — The Artbook (`/artbook/`)
- **Creative Direction:** Experimental, technical, expressive Japanese indie game artbook (Shungen + Muchineko + Hagiwara).
- **Palette & Type:** Warm uncoated paper (`#f4f1ea`), dense sumi ink (`#111110`), graphite (`#4d4b46`), vermilion-rust editorial stamp accent (`#b93b27`), technical hairline black (`#1a1917`). Bold neo-grotesque display (`Space Grotesk` / `Syne`), editorial body (`Plus Jakarta Sans`), and prominent technical monospace (`IBM Plex Mono`).
- **Navigation:** Left-anchored vertical chapter rail on wide screens (native CSS grid macro shell, collapsing to a compact indexed top strip on mobile/tablet) listing numbered chapters `00` through `05`.
- **Hero Architecture:** Ink-black artbook cover plate (`#111110`) featuring the **Hagiwara-inspired fragmented triptych** (3 vertical photographic slats cut from the Japanese roofline study using native CSS clip/grid slices) paired with oversized high-contrast display typography (`WHERE STRUCTURE MEETS EXPRESSION.`) and micro catalog stamps (`PLATE 00`, `KC / US`, `FRONTEND ENGINEER`).
- **Selected Work (Chapters 01 & 02 — Artbook Spreads):**
  - **Chapter 01 / Vaelis:** Asymmetric warm-paper spread using `.vl-grid[vl-cols="12"]` with `.vl-gap-0` hairline-divided technical specification cells (inspired by Muchineko's `SYSTEM / STATE / PALETTE` sheet) alongside an oversized numeral `01` and nested composition study.
  - **Chapter 02 / Kangae:** Stark ink-on-paper split spread (inspired by Shungen's dark/light chapter breaks) with irregular scale shifts—large Japanese mark `考え`, three-stage `BUILD / STUDY / REVIEW` technical strip, and offset commentary (`vl-offset="custom" style="--vl-offset: 7;"`).
- **Experience (Chapter 03 — Career Record):** Editorial dossier table with sharp 1px ink rules, monospaced record codes (`REC-01`..`REC-04`), giving Federal Reserve Bank of Kansas City a full-width primary dossier above a 3-column hairline-divided prior-history band.
- **About (Chapter 04) & Contact (Chapter 05):** Asymmetric studio notes spread with a clearly stamped neutral portrait plate (`FIG. 04 — PORTRAIT PENDING`) and an ink-black colophon contact sheet.
- **Motion:** Crisp mechanical/editorial entrance cadence (snappy `cubic-bezier(0.2, 0.8, 0.2, 1)`), subtle hover elevation on hairline index rows, zero fluff, full static fallback.
