---
name: theming
classification: css
status: active
domain: frontend
summary: Dark mode, scoped theme islands, preset themes, and brand token overrides via vocabulary rebinding and load-order-independent derivations.
source: theme/config/_theme.scss
tags: [theming, dark-mode, colors, tokens, brand, scoped-theme]
---

# 🌓 theming

---

## 1. Core Behavior & Responsibility

The `ln-ashlar` theming system enables Dark Mode, custom client branding (`brand.css`), named theme presets (`ocean`, `sunset`, `midnight`, `glass`), a dark `navy` brand region, and arbitrary **Scoped Mode/Theme Islands** by decoupling raw theme **values** (`_palette.scss`) from the unified **derivation chain** (`_theme.scss`):

- **Scoped Mode/Theme Islands:** Any element at any DOM depth can declare `data-mode="dark"` (polarity) or `data-theme="glass"` (palette). Descendant elements render fully in that axis — including background, text, borders, shadows, buttons, and hover/active states — without requiring component-specific overrides.
- **Surface Elevation Inversion:** In dark mode, elevated surfaces become *lighter* (`--bg-elevated: hsl(var(--color-neutral-150))`, 10%) than the root canvas (`--bg-base: hsl(var(--color-neutral-100))`, 7%), while recessed areas (`--bg-recessed: hsl(var(--color-neutral-50))`, 5%) become darker. In light mode, surfaces are flat by design and separated by shadow. Both polarities bind to the neutral ramp, so rebinding `--color-neutral-*` moves them together. The dark surfaces sit this low deliberately: the three `--fg-*` tiers need the luminance headroom to clear 7:1, and raising the surfaces collapses the ladder.
- **Zero-Specificity Values (`:where()`):** Ashlar's default values are declared with `:where(:root)` and `:where([data-mode="..."])` (specificity 0,0,0). A consumer's `brand.css` at `:root` (0,1,0) always wins, regardless of stylesheet loading order.
- **Default Dark Lift:** On dark surfaces outside any `[data-theme]` subtree, the accent lifts to `199 89% 64%` with an ink label (`--color-accent-fg: hsl(var(--color-ink))`) and the dark checkmark. The block is zero-specificity and excludes `[data-theme]` subtrees so an ancestor theme is never clobbered.
- **Navy Region:** `<aside data-mode="dark" data-theme="navy">` re-seats the dark neutral ramp on navy and lifts the accent. The theme is region-only: always pair it with `data-mode="dark"`; the dark vocabulary derives from the ramp.
- **Hover Direction:** `--accent-hover-shift` (`-8` light, `8` dark) is the lightness step buttons, links, and pills take on hover, so hover always moves away from the surface.
- **Computed Accent Tints:** `--color-accent-tint` and `--color-accent-tint-strong` are computed dynamically via `color-mix()` against the local `--bg-base`.
- **Activation Paths:**
  1. Root level override: `<html data-mode="dark">`, `<html data-theme="glass">`, or `<html data-skin="glass">`.
  2. Scoped island: `<header data-mode="dark">` or `<section data-theme="sunset">`.
  3. Automatic system preference: `@media (prefers-color-scheme: dark)` when no explicit root polarity attribute is set.
  4. Structural activation: `<html data-skin="glass">`, `<html data-skin="outline">`, `<html data-skin="hairline">`, or `<html data-skin="enterprise-edge">` globally applies structural overrides like flatter radii, shadows, motion, and container width. A skin can also be scoped to an island (`<section data-skin="glass">`): `[data-skin]` is one of the four axes in the base-defaults block, so `--radius` and the colour primitives re-derive there. Root-level scales the skin rebinds directly (`--radius-*`, `--shadow-*`) still resolve on the skin element itself — see R6 for what does and does not follow an island.
- **Brand.css Integration:** Custom brand tokens are injected by declaring bare HSL triplets on `:root` in a client stylesheet, without editing library sources. Brand is polarity-free — one declaration serves both modes.
- **Dual CSS Engine (Tailwind v4 Integration):** All design tokens, theme palettes, and dark mode surfaces map directly into Tailwind CSS v4 via `@theme` bindings in `theme/tailwind/theme.css` (output bundle: `dist/ln-ashlar-tailwind.css`).

---

## 2. Minimal HTML Markup & Usage Variants

### Base HTML Markup (Root Dark Mode)

```html
<html lang="en" data-mode="dark">
    <body>
        <div class="card">
            <h3>Dark Mode Card</h3>
            <p>Surface and all primitives cascade automatically.</p>
        </div>
    </body>
</html>
```

### Variant 1: Scoped Dark Island in Light Page

```html
<header data-mode="dark" class="app-header">
    <nav class="nav">
        <ul class="nav-list">
            <li><a href="#" class="nav-link active">Dashboard</a></li>
        </ul>
    </nav>
    <button type="submit" class="btn">Dark Button</button>
</header>
```

### Variant 2: Nested Inverse Island (Light inside Dark)

```html
<section data-mode="dark" class="card">
    <h3>Dark Container</h3>
    <!-- Nested Light Island -->
    <div data-mode="light" class="card">
        <h3>Clean White Island</h3>
    </div>
</section>
```

### Variant 3: Client Brand Customization (`brand.css`)

```css
/* brand.css - overrides brand tokens with zero specificity conflict */
:root {
    --brand-primary:   215 85% 45%;
    --brand-secondary: 195 35% 35%;
}
```

### Variant 4: Enterprise Edge Structural Skin

Pairs flat resting surfaces and crisp radii with preserved floating shadows (`popover` / `modal`) and `data-density="compact"` for dense, full-bleed workspaces (see [`workspace-shell`](../patterns/workspace-shell.md)). Two reference implementations exist in the demos:

- **3-Column Workspace (`demo/workspace/workspace.css`):** Full-height split workspace paired with `data-density="compact"`.
- **Edge-to-Edge Admin Shell (`demo/themes/enterprise-edge.css`):** Layers an edge-to-edge treatment directly onto the standard 2-column [`app-shell`](./app-shell.md) without HTML changes — sets `--panel-header-bg: var(--bg-sunken)` (sunken full-bleed block headers on `.section-card > header`, `.page-header`, and `#dashboard-welcome`), drops outer `.app-main > section` and `.app-content-wrapper` gutters (`--bg-base` canvas, `0` radius, 1px horizontal section dividers), flushes tables and `.ln-table__toolbar` edge-to-edge without margins/padding, and uses `overflow: clip; max-block-size: none` on `.section-card`, `.table-container`, and `main:has(> table)` so `<thead>` sticks to `.app-main > section` (while `[data-ln-table]` keeps its bounded virtual-scroll scrollport).

```html
<html lang="en" data-mode="light" data-skin="enterprise-edge" data-density="compact">
    <body>
        <main id="workspace-main">
            <!-- Full-bleed hairline workspace with subtle floating overlays -->
        </main>
    </body>
</html>
```

### Two-Panel Split Layout (`theme/components/_enterprise-edge.scss`)

Inside a standard `app-shell`, `enterprise-edge` upgrades the canonical `split-layout` primitive (`.split-layout` class / `@include split-layout`) at `@container content (min-width: 880px)` (`@include cq-up(medium, content)`):

- **Default skins stay auto-height:** Other skins render `.split-layout` as an auto-height two-column grid (no viewport lock or inner pane scrollbars).
- **Bounded scrollable panes (`enterprise-edge` only):** `theme/components/_enterprise-edge.scss` applies `@include split-layout-panes` to `.split-layout`, plus the wrapper height and sticky-header lock rules, making both panes viewport-bound and independently scrollable.
- **Flush geometry & skin-only edges:** `[data-skin="enterprise-edge"]` in `theme/config/_theme.scss` sets `--split-layout-gap: 0px` and `--split-layout-inset: 0px` so the panes sit flush, while `theme/components/_enterprise-edge.scss` adds a `1px` vertical divider (`border-inline-end: var(--border-width) solid var(--border-subtle)`) on `.split-layout > :first-child` and removes `border-block-end` on direct or wrapped `.section-card` panes.

**Consumer markup & SCSS:**

```html
<section id="my-split" class="split-layout">
	<div id="my-split-editor">
		<form class="section-card">...</form>
	</div>
	<section id="my-split-list" class="section-card">...</section>
</section>
```

```scss
#my-split {
	--split-columns: minmax(0, 1fr) minmax(0, 1.4fr);
}
```

> [!CAUTION]
> Never hardcode `gap` directly on a `.split-layout` container (e.g. `gap: 0`); override `--split-layout-gap` instead so skin defaults remain intact.

See [split-layout.html](../../demo/admin/src/pages/split-layout.html) for a live example.

---

## 3. SCSS API (Mixins, Classes & Tokens)

<!-- sync:css-tokens:start -->
| Name | Kind | Parameters / Values | Description |
|---|---|---|---|
| `ln-values-light` | mixin | — | Injects default light mode neutral scale, status tints, and vocabulary |
| `ln-values-dark` | mixin | — | Injects dark mode inverted neutral scale, status tints, and vocabulary |
| `ln-color-chain` | mixin | — | Evaluates semantic colors, shadows, and computed accent tints at `:root`, `[data-theme]`, `[data-mode]` |
| `data-mode="dark"` | attribute | — | Activates dark polarity (bg/fg base values + native color-scheme) |
| `data-mode="light"` | attribute | — | Forces light polarity vocabulary and color-scheme |
| `data-theme="ocean"` | attribute | — | Oceanic teal brand palette preset (`--brand-primary: 190 80% 24%`; lifts to `46%` with `data-mode="dark"`, pairing ink text) |
| `data-theme="sunset"` | attribute | — | Sunset warm coral brand palette preset (`--brand-primary: 10 80% 36%`; lifts to `69%` with `data-mode="dark"`, pairing ink text) |
| `data-theme="midnight"` | attribute | — | Midnight deep purple brand palette preset (`--brand-primary: 265 70% 50%`; lifts to `75%` with `data-mode="dark"`, pairing ink text) |
| `data-theme="glass"` | attribute | — | Glass luminous blue brand palette preset (`--brand-primary: 218 95% 71%`, ink text in both polarities) |
| `data-theme="navy"` | attribute | — | Dark navy brand region; always paired with `data-mode="dark"` (`<aside data-mode="dark" data-theme="navy">`). Re-seats the dark neutral ramp on navy and lifts the accent (`--brand-primary: 199 89% 64%`, ink text) |
| `data-skin="glass"` | attribute | — | Glass structural preset — flat radius/shadow, translucent button chrome, accent nav/menu rebinds. Polarity-agnostic |
| `data-skin="outline"` | attribute | — | Outline structural preset — zero shadows, stronger subtle borders (`neutral-300`), transparent outlined button chrome. Polarity-agnostic |
| `data-skin="hairline"` | attribute | — | Hairline structural preset — zero shadows across all layers, fast cubic-bezier transitions with `--transition` rebound. Polarity-agnostic |
| `data-skin="enterprise-edge"` | attribute | — | Enterprise workspace structural preset (`demo/workspace/workspace.css` and edge-to-edge `app-shell` layer in `demo/themes/enterprise-edge.css`) — full-bleed `--max-w-container: 100%`, crisp 3–16px radii, flat resting/input shadows (`--shadow-xs/sm/resting: none`) while preserving floating/overlay shadows (`--shadow-md/xl`), subtle `--btn-border`, `--panel-header-bg: var(--bg-sunken)`, edge-to-edge sunken header blocks, flush sticky-header tables, and fast transitions. Pair with `data-density="compact"`. Polarity-agnostic |
| `--brand-primary` | token | `201 96% 32%` | Primary brand color bare HSL triplet (sky blue; lifts to `199 89% 64%` with an ink label on dark surfaces outside a `[data-theme]`) |
| `--brand-secondary` | token | `160 84% 36%` | Secondary brand color bare HSL triplet |
| `--bg-base` | token | `hsl(var(--color-white)) (light) / hsl(var(--color-neutral-100)) (dark)` | Base canvas background |
| `--bg-elevated` | token | `var(--bg-base) (light) / hsl(var(--color-neutral-150)) (dark)` | Elevated card surface (flat in light, +3% in dark) |
| `--bg-sunken` | token | `hsl(var(--color-neutral-50)) (light) / hsl(var(--color-neutral-175)) (dark)` | Quiet chrome surface (thead, tracks) |
| `--bg-recessed` | token | `hsl(var(--color-neutral-100)) (light) / hsl(var(--color-neutral-50)) (dark)` | Page canvas and recessed fill |
| `--fg-default` | token | `hsl(var(--color-neutral-800)) (light) / hsl(var(--color-neutral-900)) (dark)` | Primary text color |
| `--fg-muted` | token | `hsl(213 20% 40%) (light) / hsl(var(--color-neutral-700)) (dark)` | Muted text color |
<!-- sync:css-tokens:end -->

---

## 4. Accessibility & Common Pitfalls

> [!CAUTION]
> 1. **Do Not Invert Neutral Tokens Manually:** Never rely on raw `--color-neutral-100` for backgrounds, as it inverts to dark grey in dark mode. Always use `--bg-base` or `--bg-elevated`.
> 2. **R6 — What Follows a Scoped Island, and What Does Not:** The colour primitives
>    (`--color-bg`, `--color-fg`, `--color-border`, `--shadow`) and `--radius` are
>    declared in the four-axis base-defaults block in `_palette.scss`, so they
>    re-derive at `:root`, `[data-mode]`, `[data-theme]`, and `[data-skin]` — a
>    scoped `<section data-skin="glass">` genuinely flattens its descendants.
>    `--padding-x`, `--padding-y`, `--gap`, `--font-size` and `--line-height` are
>    declared at `_tokens.scss :root` (rebound only by `:root` media queries and by
>    `[data-density]` scopes), so they substitute once and inherit frozen: a
>    `[data-mode]` / `[data-theme]` / `[data-skin]` island does **not** move them.
>    The `--size-*`, `--text-*` and `--lh-*` scales are likewise root-level.
> 3. **R7 — Presets Are Palette-Only; Never Include a Value Mixin:** A
>    `[data-theme]` preset declares brand tokens and nothing else. It must NOT
>    `@include ln-values-light` / `ln-values-dark`: that would force a polarity onto
>    a palette-only axis (a `<section data-theme="ocean">` inside a dark page would
>    snap to light surfaces), and it would re-declare every literal in the mixin on
>    that element, clobbering whatever an ancestor axis had set. A nested island
>    inheriting its ancestor's surfaces is the intended behaviour, not a leak — see
>    the Declaration-Site Invariant in `scss-architecture`. (Supersedes the earlier
>    R7, which was authored but never implemented.)
> 4. **Bare Triplets Requirement in Brand.css:** When customizing brand colors in `brand.css`, always provide bare HSL triplets (e.g. `215 85% 45%`), never `hsl(...)`, so that alpha transparency composition continues to work.
> 5. **A Custom Brand Carries Its Own Contrast:** The shipped presets solve their lightness to 7:1 against the nearer foreground pole and declare the matching `--color-accent-fg`. That solve runs at build time, so it never sees a `--brand-primary` you set at runtime in `brand.css`. Rebinding the brand transfers the pairing to you — see the budget table below.
> 6. **Authoring Flat-Resting Skins Without Cascade Leaks:**
>    - Setting only `--shadow-resting: none` leaves form controls shadowed because `input`, `textarea`, `select`, and `[data-ln-date-field]` read `--shadow-xs` directly; and nested `[data-theme]` islands re-evaluate `--shadow-resting: var(--shadow-sm)`. Zero `--shadow-xs: none; --shadow-sm: none; --shadow-resting: none;` (plus `--surface-highlight: inset 0 0 0 0 transparent`) to keep resting chrome flat while preserving `--shadow-md` / `--shadow-xl` for popovers and modals.
>    - Whenever a skin rebinds `--transition-base`, it must also rebind `--transition: var(--transition-base);` on the same `[data-skin]` rule. Otherwise `:root`-frozen consumers (`.app-main`, `.app-sidebar`, `.app-content-wrapper`, `.ln-chevron`, `.ln-modal::backdrop`) retain the default duration.
>    - Skins govern visual tokens and surface/edge rules (radii, shadows, borders, tints, motion, `--panel-header-bg`, and edge-to-edge flush overrides as in `demo/themes/enterprise-edge.css`); changing macro shell topology (such as a 3-column full-height workspace without a global top header) still requires dedicated layout markup (see [`workspace-shell`](../patterns/workspace-shell.md)).

### Contrast Budget for a Custom Brand

`--color-accent-fg` defaults to white. White holds at 7:1 only while the fill stays at or below the lightness ceiling for its hue; past that the fill needs dark text instead, and the pair must be declared:

```css
:root {
    --brand-primary: 190 80% 46%;               /* too light for white at 7:1 */
    --color-accent-fg: hsl(var(--color-ink));   /* so pair it with ink */
}
```

Ceilings at saturation 80%, by hue — below the ceiling white works, above the ink floor `--color-ink` works, and the span between reaches 7:1 with neither:

| Hue | White holds up to | Ink works from |
|---|---|---|
| 10 (red / orange) | L 36% | L 69% |
| 190 (teal / cyan) | L 24% | L 46% |
| 221 (blue) | L 43% | L 72% |
| 265 (violet) | L 50% | L 76% |

A brand landing between the two columns has no foreground that reaches 7:1. Move its lightness to one side or accept 4.5:1 for that fill.

The library's own test suite asserts these ratios for the shipped presets only. It cannot reach a runtime `brand.css`, so a custom brand is a documented obligation rather than an enforced one — verify it with a contrast checker.

---

## 5. Related Documents

- [`tokens`](./tokens.md) — 4-layer design tokens and brand architecture.
- [`density`](./density.md) — Density tiers and runtime scaling.
- [`cards`](./cards.md) — Surface elevation and card styling.
- [`workspace-shell`](../patterns/workspace-shell.md) — Three-column full-height workspace pattern using `data-skin="enterprise-edge"`.
- [`scss-architecture`](../doctrine/scss-architecture.md) — SCSS design system architecture and theming doctrine.
