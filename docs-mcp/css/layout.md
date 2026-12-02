---
name: layout
classification: css
status: active
domain: frontend
summary: Grid systems, flexbox stack and row primitives, flat-stack joined panels, responsive split-layout / split-layout-panes, and container query contexts.
source: theme/config/mixins/_layout.scss
tags: [layout, grid, flexbox, stack, row, container-queries, flat-stack, split-layout, split-layout-panes, sticky-top]
---

# 📐 layout

---

## 1. Core Behavior & Responsibility

The `layout` mixin module (`theme/config/mixins/_layout.scss`) provides foundational layout primitives for both macro and micro component structure:

- **Flexbox Primitives:** `stack` (vertical column with gap) and `row` / `row-between` / `row-center` (horizontal rows).
- **Responsive Grids:** Explicit column presets (`grid`, `grid-2`, and `grid-4`, with optional `$container` for `@container` queries) and intrinsic auto grids (`grid-auto` using `auto-fit` for KPI/banner rows, `grid-fill` using `auto-fill` for card collections that should not stretch when sparse).
- **Flat Stack (`flat-stack`):** Joins vertical sibling cards/panels into a seamless flush list with a shared horizontal divider rule, flattening inner radii and elevation shadows.
- **Split Layout (`split-layout` & `split-layout-panes`):** Two-column responsive grid at `cq-up(medium, content)` with automatic height (`--split-columns`, `--split-layout-gap`) where table cards drop inner scroll so `<thead>` pins to the page scroller below any sticky subnav (`--sticky-offset`). Opt-in `@include split-layout-panes` (applied by the `enterprise-edge` skin) upgrades `.split-layout` to viewport-bound, independently scrollable panes where cards with `<header class="sticky-top">` keep header/footer pinned while `<main>` scrolls inside.
- **Container Query Contexts (`container`):** Declares `container-type: inline-size` on parents so child components adapt responsive styling to their immediate available width.

---

## 2. Minimal HTML Markup & Usage Variants

### Base HTML Markup (Semantic Grid List)

```html
<section id="metrics-overview">
    <ul>
        <li><div class="stat-card"><strong>$48.2k</strong><span>Revenue</span></div></li>
        <li><div class="stat-card"><strong>1,240</strong><span>Users</span></div></li>
        <li><div class="stat-card"><strong>99.8%</strong><span>Uptime</span></div></li>
        <li><div class="stat-card"><strong>4.9★</strong><span>Rating</span></div></li>
    </ul>
</section>
```

```scss
#metrics-overview > ul {
    @include grid-4;
    list-style: none;
    padding: 0;
    margin: 0;

    li > .stat-card {
        @include stat-card;
    }
}
```

### Variant 1: Flat Stack Joined Panels

```html
<ul class="notification-feed">
    <li><article class="card"><p>First notification</p></article></li>
    <li><article class="card"><p>Second notification</p></article></li>
</ul>
```

```scss
.notification-feed {
    @include flat-stack;
    list-style: none;
    padding: 0;
    margin: 0;

    > li > .card {
        @include card;
    }
}
```

### Variant 2: Two-Panel Split Layout (`split-layout` & Sticky Subnav)

```html
<header class="page-header sticky-top">
    <hgroup>
        <h1>Metadata Fields</h1>
        <p>Two-panel editor and register layout.</p>
    </hgroup>
</header>

<nav id="section-subnav" class="sticky-top" aria-label="Section subnavigation">
    <a href="/documents">Documents</a>
    <a href="/metadata" aria-current="page">Metadata Fields</a>
</nav>

<section id="metadata-split" class="split-layout">
    <div id="metadata-editor">
        <form class="section-card">
            <header class="sticky-top"><h2>New Field</h2></header>
            <main>...</main>
            <footer><button type="submit" class="btn btn-primary">Save</button></footer>
        </form>
    </div>
    <section id="metadata-list" class="section-card">
        <header><h2>Defined Fields</h2></header>
        <main><table>...</table></main>
    </section>
</section>
```

```scss
#section-subnav {
    @include tabs-nav;
    > a { @include tabs-tab; }
}

#metadata-split {
    --split-columns: minmax(0, 1fr) minmax(0, 1.4fr);
}
```

---

## 3. SCSS API (Mixins, Classes & Tokens)

| Name | Kind | Parameters / Values | Description |
|---|---|---|---|
| `stack` | mixin | `$gap: var(--gap)` | Vertical flex container with configurable gap |
| `row` | mixin | `$gap: var(--gap)` | Horizontal flex container with centered vertical alignment |
| `row-between` | mixin | `$gap: var(--gap)` | Horizontal flex row with `justify-content: space-between` |
| `row-center` | mixin | `$gap: var(--gap)` | Horizontal flex row centered on both axes |
| `grid` | mixin | `$container: null` | Responsive 1→2→3 column CSS Grid (viewport `@media` by default; pass container name or `true` for `@container`) |
| `grid-2` | mixin | `$container: null` | Responsive 1→2 column CSS Grid (viewport `@media` by default; pass container name or `true` for `@container`) |
| `grid-4` | mixin | `$container: null` | Responsive 1→2→4 column CSS Grid (viewport `@media` by default; pass container name or `true` for `@container`) |
| `grid-auto` | mixin | `$min: var(--grid-item-min-width)` | Auto-fit grid: columns of at least `$min`, collapsing empty tracks so sparse rows stretch (KPI/banner rows) |
| `grid-fill` | mixin | `$min: var(--grid-item-min-width)` | Auto-fill grid: columns of at least `$min`, preserving empty slot width so sparse card collections do not stretch |
| `flat-stack` | mixin | — | Parent-scope rebind joining card children flush with shared divider rule |
| `split-layout` | mixin | `$columns: minmax(0, 1fr) minmax(0, 1fr), $gap: var(--size-lg)` | Responsive two-column grid at `cq-up(medium, content)` with automatic height (panes stack below); tokens: `--split-columns`, `--split-layout-gap`; table cards drop the inner scroll so `<thead>` sticks to the page scroller below a sticky subnav (`--sticky-offset`) |
| `split-layout-panes` | mixin | — | Opt-in upgrade (applied by `enterprise-edge`): viewport-bound split with independently scrollable panes; pane cards with `<header class="sticky-top">` keep header/footer pinned while `<main>` scrolls inside the rounded card; tokens: `--split-layout-inset`, `--split-layout-height`, `--split-layout-flex` |
| `container` | mixin | `$name: null` | Declares container query context (`container-type: inline-size`) |
| `.grid`, `.grid-2`, `.grid-4` | class | — | Prototyping classes for grid layouts |
| `.stack`, `.row` | class | — | Prototyping classes for flex layouts |
| `.flat-stack` | class | — | Prototyping class for joined flush list |
| `.split-layout` | class | — | Prototyping class for responsive two-column split (auto height; upgraded to scrollable panes under `enterprise-edge`) |

---

## 4. Accessibility & Common Pitfalls

> [!CAUTION]
> 1. **Do Not Put Presentational Grid Classes in Markup:** Avoid `<div class="grid-4">` in production code. Apply `@include grid-4` in SCSS to semantic HTML lists (`<ul>`, `<ol>`) or semantic containers.
> 2. **Parent vs. Child Container Rule:** Always declare `@include container` on the parent wrapper element, and query it using native `@container` inside the child selector. Never declare container context on the element being queried.
> 3. **Block Axis Only for Flat-Stack:** `flat-stack` is designed strictly for block-axis lists. For horizontal button joining, use `btn-group` or `pill-group`.
> 4. **Never Hardcode `gap` on `.split-layout`:** Always customize column proportions via `--split-columns` and gutter via `--split-layout-gap` instead of writing `gap: 0` directly, so skin defaults (e.g., `enterprise-edge` flush panes) remain intact.

---

## 5. Related Documents

- [`breakpoints`](./breakpoints.md) — Viewport media queries and container query threshold tokens.
- [`cards`](./cards.md) — Card components and joined panel styling.
- [`mixins`](./mixins.md) — General SCSS mixin index.
- [`page-header`](./page-header.md) — Sticky page header and subnav stacking (`--sticky-offset`).
- [`theming`](./theming.md) — Enterprise Edge `split-layout-panes` upgrade and flush geometry tokens.
- [`scss-architecture`](../doctrine/scss-architecture.md) — Responsive layout and SCSS doctrine.
