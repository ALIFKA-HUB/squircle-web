# DESIGN.md - Squircle Landing Page v2 (`ALIFKA-HUB/squircle-web`)

## 1. Design Read & Calibration Dials

**Design Read:** Open-source Agent Skill landing page for indie builders and design-minded developers, built in a Sculptural Dark Studio language (Spline spatial depth + Family tactile restraint + Mode/Cockroach Labs technical precision) on a locked monochrome carbon canvas. Powered by React 19, Tailwind CSS v4, `motion/react`, `@phosphor-icons/react`, and self-hosted Geist typography.

| Dial | Value | Meaning on This Site |
|---|---:|---|
| `DESIGN_VARIANCE` | **7** | Seven distinct section layout families (Spatial Orbit Hero, 5-Col Workbench/Dock, Framed `4:3` Board Canvas, Simulator + `2x2` Asymmetric Bento, Split Integration Dock, 4-Card Quickstart + Accordion, Centered Bookend CTA) with zero repetition |
| `MOTION_INTENSITY` | **6** | User-driven tactile springs, bounded `(pointer: fine)` Hero cursor parallax (`+-8px` to `+-16px`), scoped Hero `useScroll` upward drift (`<= 36px`), desktop-only `iOS Dock` magnification; zero auto-marquee, zero idle loops, zero scroll-jacking |
| `VISUAL_DENSITY` | **4** | Studio gallery breathing room (`80px-112px` section cadence) with neutral top-edge washes so the 20 generated icons and `3x3` board lead cleanly |

---

## 2. Color System, Surface Ladder & Strict Color Isolation

Single dark theme locked page-wide (no inverted light sections mid-scroll). All UI chrome, typography, buttons, and cards remain strictly neutral monochrome so our 20 generated icons and `01-nori-board-3x3` are the sole color heroes.

### Surface & Atmospheric Wash Tokens
| Token | Value | Role |
|---|---|---|
| `--bg-canvas` | `#0B0B0D` | Primary matte carbon page background (never pure `#000000`) |
| `--bg-surface` | `#121215` | Solid sculptural bento cards, workbench toolbar, simulator panels, board readout |
| `--bg-surface-elevated` | `#16161A` | Secondary nested tiles, code snippet frames, active interactive cards |
| `--bg-surface-hover` | `#1C1C21` | Interactive hover surfaces, secondary button hover |
| `--bg-surface-active` | `#222228` | Active segmented pills, pressed inputs |
| `--wash-top` | Warm-bone neutral studio softbox rig (`.hero-studio-light`, `.section-gallery-rig`, `.section-board-rig`, `.section-dot-rig`, `.section-blueprint-rig`, `.section-quiet-rig`, `.section-cta-rig`) + `1px` `.studio-seam` specular top edge + global `.studio-grain` (`0.04` matte anodized film grain) | Physical studio lighting depth and distinct per-act texture cadence (strictly neutral warm-bone `#F4F3EE` alpha `0.04-0.12`, zero colored fog) |
| `--border-hairline` | `rgba(255, 255, 255, 0.08)` | Default `1px` structural hairline |
| `--border-strong` | `rgba(255, 255, 255, 0.16)` | Hovered/focused borders and interactive control rings |

### Frosted Glass Restriction (Floating & Command Surfaces Only)
`backdrop-filter: blur(...)` is allowed **ONLY** on three floating/command surfaces, each paired with a `1px` specular inner top highlight and an opaque solid fallback under `@media (prefers-reduced-transparency: reduce)`:
1. **Sticky Navbar (`.nav-surface`):** `rgba(11, 11, 13, 0.86)` + `blur(16px)` (solid fallback: `#0B0B0D`).
2. **Hero Command Dock (`.glass-command`):** `rgba(26, 26, 31, 0.74)` + `blur(24px)` + `inset 0 1px 0 rgba(255,255,255,0.10)` (solid fallback: `#16161A`).
3. **iOS Dock Tray (`.dock-surface`):** `linear-gradient(180deg, rgba(32,32,38,0.74), rgba(20,20,24,0.84))` + `blur(18px)` (solid fallback: `#18181C`).

Never apply `backdrop-filter: blur` to bento cards, FAQ panels, simulator cards, or footer containers.

### Typography & Foreground Tokens (WCAG AA/AAA Verified)
| Token | Hex | Contrast on `#0B0B0D` | Contrast on `#121215` | Role |
|---|---|---:|---:|---|
| `--text-primary` | `#F4F3EE` | **16.9:1 (AAA)** | **16.1:1 (AAA)** | Warm Bone primary headline punch, primary labels, solid CTA background |
| `--text-secondary` | `#8E8E93` | **5.7:1 (AA)** | **5.4:1 (AA)** | Stone Gray muted lead clause in two-tone headlines, body copy, accordion answers |
| `--text-muted` | `#82828A` | **4.9:1 (AA)** | **4.6:1 (AA)** | Monospace metadata, eyebrows, captions, keyboard hints |
| `--text-on-light` | `#0B0B0D` | **16.9:1 on `#F4F3EE`** | N/A | Text strictly inside solid `#F4F3EE` primary CTA buttons |
| `--accent-signal` | `#FF4F2B` | **6.0:1 (AA)** | **5.5:1 (AA)** | Unexpected Red / Teenage Engineering focal tension accent (~2-3% area): Navbar red dot, Hero horizon/grid beam glint, CLI prompt glyph, scale slider knob, active `01`-`09` board hotspot, active workflow step bar & `A/B/C` badge, active CLI trigger chip, active FAQ top rule |
| `--accent-lime` | `#D9F99D` | **16.2:1 (AAA)** | **15.5:1 (AAA)** | Strict semantic success accent only: copied checkmark, `92/100 Passed` review scores, `Pass 2 pass`, and hard-gate checkmarks |

### Hard Color Bans & Hero-Only Aurora Scope
- Zero blue/purple/cobalt UI chrome, zero gradient headline text, zero tight neon halos around orbiting icons, zero `backdrop-filter` on bento tiles.
- **Hero-Only Artwork-Synced Mesh Aurora:** Strictly clipped inside Section 1 (`Hero`), 4 pre-diffused radial-gradient backdrop orbs pull solely from the 6 orbiting icons' real palette (`#C9D8B6`, `#4CD4E0`, `#7EA8FF`, `#3BE0CF`, `#4E82FF`, `#E8769C`) at `19-21%` core opacity with GPU-only `transform`/`opacity` drift (`18-23s`, disabled under `prefers-reduced-motion`), paired with a discrete hover/click-flip color bounce illuminating the studio wall (`zIndex: 0`) behind the active side and a subtle `.hero-center-scrim` preserving WCAG AA/AAA text contrast. Sections 2 through 7 remain strictly neutral monochrome studio lighting.

---

## 3. Typography System

Self-hosted variable fonts bundled via Vite (`font-display: swap`; zero external Google Fonts requests):
- **Primary Sans:** `@fontsource-variable/geist` (`"Geist Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`)
- **Technical Mono:** `@fontsource-variable/geist-mono` (`"Geist Mono Variable", ui-monospace, SFMono-Regular, Menlo, monospace`)

### Type Scale
| Role | Desktop | Mobile | Weight | Line Height | Tracking | Case |
|---|---|---|---|---|---|---|
| Hero H1 (Two-Tone, max 2 lines) | `clamp(2.75rem, 4.8vw, 4rem)` (`44-64px`) | `36px` | `600` | `1.04` | `-0.038em` | Sentence case |
| Section H2 (Two-Tone) | `clamp(1.875rem, 3.2vw, 2.5rem)` (`30-40px`) | `28px` | `600` | `1.10` | `-0.03em` | Sentence case |
| Bento / Panel H3 | `19px-20px` | `18px` | `600` | `1.25` | `-0.02em` | Sentence case |
| Lead / Section Intro | `17px` | `15.5px` | `400` | `1.55` | `-0.005em` | Sentence case |
| Body / FAQ / Card Copy | `14.5px-15px` | `14.5px` | `400` | `1.58` | `0` | Sentence case |
| Eyebrow (strictly `<= 2` page-wide) | `11px` Mono | `11px` Mono | `500` | `1.2` | `+0.14em` | Uppercase |
| Code / Command / Hex / Rubric | `13px` Mono | `12.5px` Mono | `400` | `1.5` | `0` | Exact (`tabular-nums`) |
| UI Controls / Tabs / Buttons | `13.5px` | `13.5px` | `500` | `1.2` | `-0.01em` | Sentence case |

### Typographic Guardrails
- **Two-Tone Display Pattern:** Pair `#8E8E93` (muted lead clause) with `#F4F3EE` (primary punch clause) in the same Geist font family. Never use opacity tricks that drop contrast below WCAG AA (`4.5:1`).
- Zero serif fonts anywhere; zero mixed-family italic emphasis.
- Numeric rubrics (`30`, `20`, `20`, `15`, `15`, `85+/100`), scale ticks (`180px`, `60px`, `32px`), and hex swatches always use `font-mono tabular-nums`.
- **Zero em-dashes or en-dashes anywhere in `src/` or `index.html`.**

---

## 4. Layout Grid, Spacing Rhythm & Shape Consistency Lock

### Container, Corridor & Vertical Cadence
- **Max Content Width:** `max-w-7xl` (`1280px`) centered with `px-4 sm:px-6 lg:px-8` (narrower centered reading wells `max-w-3xl` for FAQ and `max-w-[620px]` for Hero protected corridor).
- **Navbar Height:** `56px` (`h-14`), sticky top, single line on all desktop widths (`>= 768px`), compact logo + `View on GitHub` on mobile.
- **Hero Top Padding & Viewport Fit:** `pt-14 lg:pt-20` (strictly `<= pt-24`). Fits cleanly inside `1280x800` (never `h-screen`). Hero section wrapper has explicit `relative` positioning for `motion/react` `useScroll({ target: heroRef })` safety.
- **Hero Protected Center Corridor:** Central stack (`max-w-[620px]`) stays strictly clear of orbiting icons across `1024px-1440px`. Outermost 2 icons (`04-bloop`, `18-warp`) hide below `1280px` (`hidden xl:block`); `< 1024px` switches cleanly to a compact non-overlapping 3-icon arc (`09-lumen`, `01-nori`, `15-pulse`) above the headline with tap-to-flip (`Bare <-> Ambient`).
- **Hero Stack Discipline (Max 4 Text Elements):** (1) Two-tone H1 (`<= 2` lines), (2) Subtext (`<= 18` words), (3) Frosted CLI Command Dock, (4) Primary `View on GitHub` + Secondary `Browse 20 icons` CTAs. Zero eyebrow, zero agent tabs, zero trust micro-strip inside Hero.
- **Eyebrow Cap & Spacing:** Strictly `<= 2` eyebrows page-wide, separated by at least 2 non-eyebrow sections: Section 2 (`20 ICON WORLDS`) and Section 5 (`STANDALONE AGENT SKILL`).
- **Section Vertical Cadence:** `py-20 sm:py-24 lg:py-28` (`80px` -> `112px`), separated by `.section-wash` neutral top fades or subtle `1px` hairlines where clean contrast helps.
- **Bento Grid Geometry (Section 4):** Explicit 12-column CSS Grid (`grid-cols-1 lg:grid-cols-12 gap-5`): Row 1 `[lg:col-span-7, lg:col-span-5]`, Row 2 `[lg:col-span-5, lg:col-span-7]`. Bento Card #2 honestly showcases a real 3-spectrum Soft Tactile Studio mini trio (`07-kibo` Mascot, `10-vela` Optical, `16-lockdiff` Tech) with an explicit spec note that Pure Flat 2D Graphic is available on request during Branch 3 discovery. Every cell has real visual or structured numeric content (zero blank cells, zero glass blur, zero filled progress bars).

### Shape Consistency Lock (v2 Sculptural Radius Scale)
| Surface Class | Radius | Rule |
|---|---|---|
| Bare Squircle Icons | Superellipse alpha mask (`n = 4.6`) | Pre-baked in `public/assets/bare/` |
| Sculptural Bento & Showcase Frames | `24px` (`rounded-3xl`) | `3x3` Board frame, Section 4 `2x2` bento tiles, Agent integration stage, iOS Dock showcase well, Gallery modal |
| Ambient Icon Tiles & Major Sub-Panels | `16px` (`rounded-2xl`) | Gallery Ambient tiles, Hero flipped Ambient card, Workflow trace/preview panels, Hero frosted CLI dock |
| Nested Code Frames & Prompt Cards | `12px` (`rounded-xl`) | Gallery workbench bar, Board readout bar, Quickstart prompt cards, Agent dock tiles |
| Buttons & Interactive Controls | `8px` (`rounded-lg`) | Primary/secondary CTAs, Copy button, segmented controls, hex swatch chips |
| Filter Pills & Floating iOS Dock Tray | `9999px` (`rounded-full`) | Spectrum filter pills, `01`-`09` board panel pills, floating iOS Dock pill |

### Z-Index Scale (`src/lib/z-index.ts`)
- `0`: Base canvas, `.section-wash`, `.hero-grid-floor`
- `10`: Hero orbiting squircles, active board hotspot ring, active dock card
- `20`: Sticky `56px` navbar
- `40`: Gallery icon inspection modal
- `50`: Skip link and screen-reader live region

---

## 5. Motion & Interaction Specifications (`MOTION_INTENSITY: 6`)

Root wrapped once in `<MotionConfig reducedMotion="user">`. Strictly GPU-composited (`transform`, `opacity`) properties only. Zero `window.addEventListener("scroll")`, zero `useState` in pointer/scroll loops, zero auto-marquee, zero idle floating loops, zero scroll-jacking.

### Unique Component-Scoped `layoutId` Registry
To prevent cross-section Motion `layoutId` collisions:
- `IconGallery.tsx`: `gallery-spectrum-pill`, `gallery-mode-pill`
- `BoardInspector.tsx`: `board-view-pill`, `board-panel-pill`
- `WorkflowSimulator.tsx`: `workflow-scenario-pill`, `workflow-step-pill`
- `AgentCompatibility.tsx`: `agent-dock-active`

| Interaction | Implementation | Physics / Bounds | Gating & Reduced Motion |
|---|---|---|---|
| Hero Opening Choreography | Staggered `motion` entrance across H1 lines, subtext, CLI dock, CTAs, backdrop lights, and orbiting icons | GPU `transform`/`opacity` (`0.45s-0.85s`, spring `stiffness: 240, damping: 20` on icons) | `initial={false}` instant paint when reduced |
| Hero & Closing Trio Idle Float | Desynchronized CSS GPU `translate3d`/`rotate` float (`5.4s-6.7s`, `+-7px` max vertical) + subtle `9.5s` CLI glass sheen + Hero perspective floor light beams & horizon runner | Pauses on icon hover/focus; isolated from cursor parallax transform; strictly GPU `transform`/`opacity` | `animation: none` and beams hidden (`opacity: 0`) under `prefers-reduced-motion` |
| Hero Orbit Cursor Parallax | `useMotionValue` + `useSpring` + clamped `useTransform` on 6 orbiting icons | Strictly capped `+-8px` to `+-16px` layered offsets (`stiffness: 220, damping: 32`, clamped) | `@media (pointer: fine)` only; zero offset on touch & reduced motion |
| Hero Scroll-Out Upward Drift | Scoped `useScroll({ target: heroRef, offset: ["start start", "end start"] })` on `relative` container + `useTransform` | GPU `y` drift strictly `<= 36px` (`0` to `-36px`) | Disabled (`0px`) under reduced motion |
| Hero Orbit / Mobile Arc Click-to-Flip (`Bare <-> Ambient`) | `motion.button` in-place tactile spring swap + subtle monochrome hover tooltip (desktop) | Spring `stiffness: 340, damping: 26, mass: 0.85` | `0.01s` instant swap when reduced |
| Shared Tab / Filter / Agent Dock Indicators | `motion.span layoutId` (unique scoped names above) | Spring `stiffness: 380, damping: 32` | Instant switch when reduced |
| Gallery Spectrum Filter | Crisp opacity + scale (`0.98 -> 1`), steady grid | `160ms ease-out` (zero full-grid `layout` reflow) | Instant when reduced |
| Gallery `32 / 60 / 180px` Scale Slider | Direct crisp size transition on bare squircles | `180ms [0.16, 1, 0.3, 1]` | Instant when reduced |
| Gallery `iOS Dock` Magnification | `useMotionValue(mouseX)` + `useTransform` (`1.0` -> `1.32x`) | Spring `stiffness: 360, damping: 26` | Desktop `(pointer: fine)` only; disabled on touch & reduced motion |
| Tactile Press Feedback | `:active` transform | `scale(0.98)` | Preserved or minimal opacity |
| Below-the-Fold Section Reveal | `SectionReveal` (`whileInView`, `once: true, amount: 0.12`) | `y: 16 -> 0`, `opacity: 0 -> 1`, `0.45s [0.16, 1, 0.3, 1]` | Disabled (`initial={false}`) when reduced |

---

## 6. Responsive Breakpoints & Explicit Mobile Collapse

Standard Tailwind breakpoints (`sm 640`, `md 768`, `lg 1024`, `xl 1280`).

| Section | Desktop (`>= 1280px`) | Laptop (`1024-1279px`) | Tablet (`768-1023px`) | Mobile (`< 768px`) |
|---|---|---|---|---|
| **Navbar** | Single line: Logo + 5 links + `View on GitHub` | Same single line | Single line: Logo + 5 links + `View on GitHub` | Single line: Logo + compact `View on GitHub` |
| **Hero** | Protected `620px` center stack + all 6 orbiting squircles | Protected center stack + inner 4 orbiting squircles (`outer 2 hidden`) | Compact tap-to-flip 3-icon arc (`Lumen / Nori / Pulse`) -> Headline -> Frosted CLI -> CTAs | Compact tap-to-flip 3-icon arc (`68-80px`) -> Headline -> Frosted CLI -> Full-width stacked CTAs |
| **20-Icon Gallery** | Single-row workbench + 5-col grid / 2 dock trays | Same | 2-row workbench + 4-col grid | Stacked workbench + 2-col grid (`3`-col at `60/32px`); horizontally scrollable dock without magnification |
| **`3x3` Board Spotlight** | Pinned sticky vertical-to-horizontal 3D Coverflow rail (`420vh` runway, `rotateY` +-17-28deg + `blur(0 -> 2.8 -> 6px)` edge depth-of-field, sharp centered focus) + `3x3` minimap + `Full 3x3` toggle | Same | Touch swipe snap rail + minimap + `Full 3x3` toggle | Touch swipe snap rail + minimap + stacked deliverable strip |
| **Workflow + `2x2` Bento** | `1.05fr / 0.95fr` simulator + `7+5` / `5+7` `rounded-3xl` bento | Same | Stacked simulator + 2-col bento | Scrollable step tabs + stacked simulator + 1-col bento cards |
| **Agent Compatibility** | Split preview/snippet stage + 5-col bottom agent dock | Same | Stacked split stage + 5-col dock | Stacked stage + horizontal scrollable 5-agent dock (`no-scrollbar`) |
| **Quickstart + FAQ** | 4-col prompt cards + `max-w-3xl` accordion | 4-col prompt cards + accordion | 2-col prompt cards + accordion | 1-col prompt cards + full-width accordion |
| **Closing CTA + Footer** | Floating bare trio + centered CLI & CTA + single-row footer | Same | Same | Compact `72-88px` bare trio + full-width CLI & CTA + stacked footer |

---

## 7. Accessibility, Performance & Truthfulness Guardrails

- **Icons:** Exclusively `@phosphor-icons/react` (`regular` / `bold`), zero `lucide-react`, zero hand-rolled UI SVG paths.
- **ARIA & Keyboard:** `role="tablist"` / `role="tab"` / `aria-selected` on Gallery Filters, Display Modes, Board Pills, Workflow Scenarios/Steps, and Agent Dock; `<input type="range">` with `aria-label` & `aria-valuetext`; `aria-expanded` / `aria-controls` on FAQ; `aria-pressed` on Hero flip squircles and Board hotspots; `aria-live="polite"` on copy confirmations; `2px` `#F4F3EE` `focus-visible` outlines.
- **No Duplicate CTA Intent:** Use exact label `View on GitHub` consistently for all GitHub repo CTAs (Navbar, Hero, Closing CTA).
- **Honest Spectrum Framing:** All 20 showcase icons are Soft Tactile Studio; never mislabel a Soft Tactile icon as Pure Flat 2D.
- **Zero Fake Social Proof / Zero Brand Leaks:** Zero enterprise customer logos, zero testimonials, zero Spline copy/CSS/assets in `src/`.
- **Core Web Vitals Targets:** `LCP < 1.8s` (instant `opacity: 1` Hero + preloaded `01-nori`, `09-lumen`, `15-pulse` `.avif`), `INP < 150ms`, `CLS < 0.05` (self-hosted Geist fonts + explicit image dimensions).

---

## 8. Mechanical QA Checklist for Wave 3 (Astra 6.3 Read-Only Audit)

Astra 6.3 runs strictly in read-only verification mode and reports exact `file:line` findings for any failure below:

1. **Typecheck & Production Build:** `npm run typecheck` (`tsc -b --noEmit`) and `npm run build` (`vite build`) exit `0` with zero warnings/errors.
2. **Zero Em-Dashes / En-Dashes:** Regex scan across `src/` and `index.html` confirms `0` occurrences of U+2014 or U+2013.
3. **Eyebrow Cap & Spacing:** Count of uppercase tracked section eyebrows (`uppercase` + `tracking-[0.14em]` or similar above headings) across `src/components/` is strictly `<= 2` (Section 2 and Section 5 only, `>= 2` sections apart).
4. **Hero Rules:** Top padding `<= pt-24`, zero `h-screen` anywhere in `src/`, Hero renders at `opacity: 1` (not wrapped in `SectionReveal`), `heroRef` container has explicit `relative` positioning, zero agent tabs or trust strip inside `Hero.tsx`, max 4 text elements, zero colored glow halos around orbiting icons, `< 1024px` 3-icon arc supports tap-to-flip.
5. **Motion & Pointer Hygiene:** Zero `window.addEventListener('scroll')`, zero `useState` updates inside `onPointerMove` / `onMouseMove` / `scroll` handlers, Hero cursor parallax bounded to `<= 16px` and gated to `(pointer: fine)`, Hero `useScroll` scoped to `heroRef` with `<= 36px` `y` drift, zero auto-marquee CSS/keyframes, unique scoped `layoutId` names (`gallery-spectrum-pill`, `gallery-mode-pill`, `board-panel-pill`, `workflow-scenario-pill`, `workflow-step-pill`, `agent-dock-active`), root `<MotionConfig reducedMotion="user">` intact.
6. **Glass & Surface Discipline:** `backdrop-filter` / `.nav-surface` / `.glass-command` / `.dock-surface` appear ONLY on Navbar, Hero CLI Dock, and iOS Dock Tray (zero glass blur on bento cards); `prefers-reduced-transparency` fallbacks present in `src/index.css`.
7. **Radius & Color Isolation:** Zero `#000000` pure black backgrounds, zero blue/purple/cobalt UI chrome (`#0062ff`, `blue-`, `purple-`, `violet-`, `indigo-`), zero filled progress/score bar tracks in Workflow rubric.
8. **Icon Library Hygiene:** Zero `lucide-react` imports, zero hand-rolled `<svg>` UI icons in `src/components/` (exclusively `@phosphor-icons/react`).
9. **ARIA & Keyboard Integrity:** Verify `role="tablist"`, `role="tab"`, `aria-selected`, `aria-expanded`, `aria-controls`, `aria-pressed`, `aria-live`, and `focus-visible` across all interactive controls; copy buttons include clipboard fallback (`copyTextSafely`).
10. **CTA Consistency & Honest Framing:** Single consistent GitHub CTA label (`View on GitHub`) across Navbar, Hero, and Closing CTA; `whitespace-nowrap` prevents desktop CTA wrapping; Bento Card #2 never mislabels a Soft Tactile icon as Pure Flat 2D.
11. **Zero Spline / Fake Social Proof Leaks & Clean Repo Hygiene:** Verify zero references to `spline`, `Spline`, `Hana`, `Resend`, `Oscilar`, `Koji`, `@scope`, or `.cache/spline-ref` anywhere in `src/` or `index.html`; verify `.cache/` remains gitignored and untracked in `git status`; verify obsolete `HeroFanStage.tsx` is deleted with zero dead imports.
