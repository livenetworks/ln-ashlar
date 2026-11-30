---
name: tables
classification: css
status: active
domain: frontend
summary: Semantic data table styling, sunken thead headers, bounded horizontal/vertical scrollports, column fitting, and responsive mobile cards.
source: theme/config/mixins/_table.scss
tags: [tables, data, thead, tbody, striped, sticky, scroll, tabular-nums]
---

# 📊 tables

---

## 1. Core Behavior & Responsibility

The `tables` module (`theme/config/mixins/_table.scss` and `theme/components/_table.scss`) provides tabular data presentation:

- **Global Baseline:** Standard `<table>` elements automatically receive `@include table-base` (sunken header fill `--bg-sunken`, borders, row hover highlights, and tabular numerals for numbers).
- **Sunken Headers:** Header `<th>` cells use `--bg-sunken` with high-contrast text and subtle bottom borders.
- **Interactive Row Hover:** Hovering over `<tbody> <tr>` rows activates `--bg-hover` and accent row tints.
- **Sticky Headers & Bounded Scrollport:** Table scroll hosts — `[data-ln-table]`, `.table-container`, and panel bodies directly containing a `<table>` — establish a bounded scroll viewport (`overflow: auto`, `max-block-size: var(--table-max-block-size, min(75dvh, 48rem))`) above the `md` breakpoint. Wide tables scroll horizontally (`overscroll-behavior-x: contain`) while `<thead>` pins inside the scrollport. On `[data-ln-table]` and panel bodies, sibling chrome (`.ln-table__toolbar`, filters, chips, `<footer>`) and in-thead toolbars stay pinned to the visible scrollport width (`inline-size: 100cqi; position: sticky; inset-inline-start: 0`). `table-base($sticky: false)` opts a table out of sticky headers, and on mobile card mode (`< 768px`) the nested scrollport drops (`overflow: clip; max-block-size: none`) so stacked cards scroll with the page.
- **Page-Level Sticky Headers (Edge-to-Edge Skins):** To pin `<thead>` and `.ln-table__toolbar` directly to the outer page scroller (`.app-main > section`) instead of an inner `max-block-size` box (as in `demo/themes/enterprise-edge.css`), set `overflow: clip; max-block-size: none;` on `.section-card`, `.table-container`, and `main:has(> table)` (never `overflow: hidden` or `overflow: auto`, which trap `position: sticky`), while keeping `overflow: auto` and `max-block-size` on virtual/windowed `[data-ln-table]` instances and setting `--table-toolbar-block-size` on `main:has(> .ln-table__toolbar + table)`.
- **Column Sizing & Fixed Layout:** `<th>` headers wrap cleanly (`white-space: normal; text-wrap: balance`) instead of forcing wide columns (`th.nowrap` / `td.nowrap` opt back into single-line ellipsis). `ln-table` data cells cap single-line width via `--table-cell-max-width` (`20rem`) with ellipsis. Opt into fixed-width equal/colgroup sizing via `@include table-fixed`, `.table-fixed`, or `--table-layout: fixed`.
- **Striped Table Variant (`table-striped`):** Alternates row fills using subtle neutral tints.

---

## 2. Minimal HTML Markup & Usage Variants

### Base HTML Markup (Data Table)

```html
<table class="table">
    <thead>
        <tr>
            <th>Name</th>
            <th>Role</th>
            <th class="numeric">Score</th>
            <th>Status</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Jane Doe</td>
            <td>Admin</td>
            <td class="numeric">98.5</td>
            <td><span class="badge success">Active</span></td>
        </tr>
    </tbody>
</table>
```

### Variant 1: Striped Table

```scss
#audit-table {
    @include table-base;
    @include table-striped;
}
```

---

## 3. SCSS API (Mixins, Classes & Tokens)

| Name | Kind | Parameters / Values | Description |
|---|---|---|---|
| `table-base` | mixin | `$sticky: true`, `$responsive: true` | Base table recipe (borders, header fill, row hover, sticky `<thead>`, balanced `<th>` wrap) |
| `table-striped` | mixin | — | Alternating row background fills |
| `table-fixed` | mixin | — | Sets `--table-layout: fixed` with single-line ellipsis truncation on cells |
| `table-responsive` | mixin | — | Stacked record cards: label column from `td[data-label]`; unlabeled cells span the card |
| `table-section-header` | mixin | — | Section divider row styling |
| `table-filter`, `table-filter-active` | mixin | — | Circular column filter header button recipe and active indicator dot |
| `.table` | class | — | Prototyping class for `table-base` |
| `.table-fixed` | class | — | Applies `table-fixed` (`--table-layout: fixed` + ellipsis cells) to `<table>` |
| `.numeric` | class | — | Right-aligns numbers and enables tabular numerals (`tnum`) |
| `.nowrap` | class | — | Disables text wrapping with ellipsis truncation |
| `--density-row-h` | token | `2.25rem` – `3.25rem` | Minimum table row height across density tiers |
| `--table-max-block-size` | token | `min(75dvh, 48rem)` | Max vertical height of bounded table scrollports (`[data-ln-table]`, `.table-container`, `panel-body:has(> table)`) |
| `--table-cell-max-width` | token | `20rem` | Max inline width for `ln-table` single-line cells before ellipsis truncation |
| `--table-layout` | token | `auto` \| `fixed` | Controls `table-layout` on `table-base` and `ln-table` |
| `--table-min-width` | token | `0` | Optional minimum width floor for tables inside scroll hosts |

---

## 4. Accessibility & Common Pitfalls

> [!CAUTION]
> 1. **Numeric Column Alignment:** Always use `.numeric` or apply `font-variant-numeric: tabular-nums` and `text-align: right` on currency, scores, and timestamps to ensure decimal alignment.
> 2. **Header Semantics:** Always structure tables with explicit `<thead>`, `<tbody>`, and `<th>` elements for screen readers.
> 3. **Bounded Scrollports, Keyboard Scroll & Narrow Screens:** Wide tables scroll horizontally inside `[data-ln-table]`, `.table-container`, or a card/section `panel-body` (`max-block-size: var(--table-max-block-size, min(75dvh, 48rem))`) while keeping `<thead>` and toolbars pinned. For keyboard-only users to scroll horizontally, give scrollable `.table-container` / `[data-ln-table]` regions `tabindex="0"`, `role="region"`, and `aria-labelledby` (or `aria-label`). Below the `md` viewport breakpoint (`768px`) every table switches to stacked record cards (`table-responsive`, drops nested scroll); put `data-label` on each `<td>` (unlabeled cells span the card). `.table-container` also switches by its own width (`cq-down(md, table)`).

---

## 5. Related Documents

- [`ln-table`](../components/ln-table.md) — JavaScript data table with sorting, search, pagination, and virtual scrolling.
- [`density`](./density.md) — Table row height and spacing scaling.
- [`status-badge`](./status-badge.md) — Status badges for table cell indicators.
