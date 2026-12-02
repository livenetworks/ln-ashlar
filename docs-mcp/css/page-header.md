---
name: page-header
classification: css
status: active
domain: frontend
summary: Standard responsive page header combining top breadcrumb nav, title, subtitle, and right-aligned actions using :has() slotting.
source: theme/config/mixins/_page-header.scss
tags: [page-header, header, breadcrumbs, actions, layout, title]
---

# 📑 page-header

---

## 1. Core Behavior & Responsibility

The `page-header` module (`theme/config/mixins/_page-header.scss` and `theme/components/_page-header.scss`) provides the canonical layout for top-of-page headers:

- **CSS-Only Layout:** Fully declarative layout using CSS Grid and `:has()` slot selection without JavaScript.
- **Slot Composition:**
  - `> nav`: Top-row breadcrumbs (auto-styled without extra classes).
  - `> h1` or `> hgroup:has(> h1)` (legacy `> div:has(> h1)` retained for backward compatibility): Direct `<h1>` for title-only headers, or `<hgroup>` grouping `<h1>` with a subtitle `<p>`.
  - `> button`, `> a`, or `> menu` / `> ul` (legacy `> div:has(> button, > a)` retained for backward compatibility): Direct `<button>`/`<a>` for a single action, or `<menu>`/`<ul>` (`<li>` per action) for multiple actions.
- **Responsive Stacking:** Below 880px, stacks breadcrumbs → title → actions vertically; at 880px and above, expands to full-width breadcrumbs above a title-left and actions-right grid row.

---

## 2. Minimal HTML Markup & Usage Variants

### Base HTML Markup

```html
<header class="page-header">
    <nav aria-label="Breadcrumb">
        <ol>
            <li><a href="/">Home</a></li>
            <li aria-current="page">Documents</li>
        </ol>
    </nav>
    <hgroup>
        <h1>Quality Manual</h1>
        <p>Version 2.3 — Approved 2026-03-15</p>
    </hgroup>
    <menu>
        <li><button type="button" class="btn btn-ghost">Edit</button></li>
        <li><button type="submit" class="btn">Publish</button></li>
    </menu>
</header>
```

### Variant 1: Semantic SCSS Mixin Binding

```scss
#document-view > header {
    @include page-header;
}
```

### Variant 2: Minimal Title + Single Action (No Wrappers)

```html
<header class="page-header">
    <h1>Documents</h1>
    <button type="button" class="btn">New Document</button>
</header>
```

---

## 3. SCSS API (Mixins, Classes & Tokens)

| Name | Kind | Parameters / Values | Description |
|---|---|---|---|
| `page-header` | mixin | — | Responsive page header CSS Grid layout with `:has()` slot detection |
| `.page-header` | class | — | Prototyping class for `page-header` |
| `.sticky-top` | class | — | Opt-in sticky pinning (`@include sticky-top`) with opaque `--page-header-bg` surface when applied to `.page-header`, `<nav>`, or `.section-card > header`. When a sticky `<nav>` follows a sticky `.page-header` inside `.app-content-wrapper`, the subnav becomes the pinned bar (page header scrolls) and sticky `.section-card` headers and `split-layout` `<thead>` pin below it via `--sticky-offset`. |
| `--text-display-sm` | token | `1.875rem` / `1.1` | Page header title size |
| `--margin-block` | token | `var(--size-lg)` | Bottom separation margin |

---

## 4. Accessibility & Common Pitfalls

> [!CAUTION]
> 1. **Breadcrumb `<nav>` Labeling:** Always include `aria-label="Breadcrumb"` on the inner breadcrumb `<nav>` element.
> 2. **Heading Level Invariant:** The page header title should always be an `<h1>` element, representing the primary heading for the page.
> 3. **Action Button Elements:** Ensure all interactive triggers use `<button>` or `<a>` with descriptive text or accessible labels.
> 4. **No Bare `<div>` Wrappers:** Do not wrap a standalone `<h1>` or a single `<button>`/`<a>` in a bare `<div>`. Use `<hgroup>` for title + subtitle, and `<menu>`/`<ul>` when grouping 2+ actions (two bare direct buttons would overlap in `grid-area: actions`).

---

## 5. Related Documents

- [`breadcrumbs`](./breadcrumbs.md) — Breadcrumb navigation trails.
- [`typography`](./typography.md) — Semantic display and heading roles.
- [`layout`](./layout.md) — Sticky subnav stacking (`--sticky-offset`) and `split-layout` integration.
- [`app-shell`](./app-shell.md) — Main content container and page column wrapper.
