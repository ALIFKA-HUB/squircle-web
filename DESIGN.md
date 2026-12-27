# DESIGN.md - Squircle Landing Page (`ALIFKA-HUB/squircle-web`)

Redesigned with **Hallmark v2.0.0** (`Dose` theme, `Split Studio` shape, `modern-minimal` genre, full redesign).

## System Summary

- **Theme:** Dose (`dose: white`, committed posture, `light/grotesk-sans/chromatic-green`).
- **Source of truth tokens:** [src/tokens.css](src/tokens.css) (`@theme static` + `:root` OKLCH palette, type scale, spacing, radii, z-index) and [src/base.css](src/base.css) (Floor defaults).
- **Typography (3 weights total):**
  - Display (`700`): `Schibsted Grotesk`
  - Body & controls (`400`, `500`): `Instrument Sans`
  - Code, commands, filenames, hex values, ratios (`400`, `500`): `DM Mono`
- **Palette (OKLCH):** Warm morning fibred paper (`--color-paper`), mint paper band (`--color-paper-2`), green-black ink (`--color-ink`), muted sage ink (`--color-ink-2`, `--color-muted`), pharmacy green signal (`--color-accent`), mint active fill (`--color-accent-soft`), translucent plastic trays (`--p-thu`, `--p-fri`, `--p-wed`).
- **Structure (6 bands, ~305 words):**
  1. **Slab Nav (`Navbar.tsx`):** `squircle` wordmark with clipped `01-nori` icon, 4 anchor links, quiet `View on GitHub`, mobile menu drawer below `48rem`, harmonized with the warm rice-paper Hero ground (`--color-paper-tunnel`).
  2. **Yohaku 3D Tunnel Hero (`Hero.tsx`, derived from [taste/yohaku-tunnel-hero/index.html](taste/yohaku-tunnel-hero/index.html)):** Six-word display head, one sentence, unclipped `npx skills add ALIFKA-HUB/squircle@squircle -g` strip, moulded pharmacy-green `Copy install` primary button + `Browse 20 icons`, above a full-bleed conformal concave 3D cylindrical tunnel showcasing all 20 real Soft Tactile Studio icons with drag inertia, keyboard arrow navigation, `prefers-reduced-motion` initial pause, and an explicit `Pause`/`Play` toggle.
  3. **Sky Plastic Band (`AgentCompatibility.tsx`):** `Five coding agents, one skill file`, single-row 5-agent keys, one lifted Dose paper slip with one-click prompt copy and real generated specimen (`09-lumen.png` default).
  4. **Multi-Spectrum Icon Grid (`IconGallery.tsx`):** Curated 4×2 grid across Mascot, Optical, and Tech with `Show all 20 icons` (5×4), spectrum filters, `Ambient` / `Bare` toggle, live `Bare size` slider (`32` / `60` / `180px`), and full inspection modal.
  5. **3×3 System Board (`BoardInspector.tsx`):** Split layout on mint paper band with borderless deliverables table (`2×2`, `2×3`, `3×3`), labelled `Nori palette` copy swatches, interactive `01-nori-board-3x3` sheet in a warm butter tray, discoverable `01`–`09` panel keys, and unboxed caption.
  6. **FAQ + Ink Statement Close + Letter Footer (`FaqSection.tsx`, `FinalCtaFooter.tsx`):** `Before you run /squircle` hairline rows with `FAQPage` JSON-LD, wide single-column dark ink close band with install bar, and quiet MIT letter close footer.
