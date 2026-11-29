---
name: ln-table
classification: simple
status: stable
domain: frontend
summary: A high-performance table component supporting server-side rendering (SSR), data-driven templates, virtual scrolling, sorting, and row selection.
source: components/ln-table/src/ln-table.js
tags: [tables, data-grid, virtual-scrolling, sorting, selection]
---

# 📊 ln-table

> **Classification:** 🟢 Simple component / Presenter (Layer 1 - Data Grid View)  
> Applied to a table container via `<div data-ln-table id="...">` or `<table>`. In SSR mode, it indexes server-rendered
> `<tbody>` rows, intercepting `ln-search`, `ln-filter`, and `ln-sort` CustomEvents to toggle `.hidden` on `<tr>` elements
> or reorder rows in the DOM. In data-driven mode (`data-ln-table-source="store"`), it listens for `ln-table:set-data` events,
> clones `<template data-ln-table-row>`, populates cells via `fill()`, and mounts rendered rows into `<tbody>` with sliding-window virtual scrolling.

---

## 1. Core Behavior & Responsibility

`ln-table` is a high-performance presenter component in the `ln-ashlar` design system, built for tabular data display. It operates in multiple specialized modes:

1. **Server-Rendered (SSR) Seed Mode (0ms Boot Lag):** Instead of emitting thousands of bulky HTML `<tr><td>` tags from the server, the backend injects an authoritative JSON array inside `<script type="application/json">` (or pairs with a seeded `ln-data-store`). `ln-table` parses the seed instantly with zero network latency.
2. **Cheetah / Glide Style DOM Row Recycling Pool (60 FPS Virtualization):** Instead of destroying and recreating DOM rows during scroll, `ln-table` allocates a fixed pool of ~30-40 `<tr>` elements and updates values in-place via pre-compiled binding descriptors. Zero Garbage Collection pauses, constant memory footprint, and rock-solid 60 FPS scrolling even with 50,000+ records.
3. **Legacy SSR Markup Mode:** Hydrates pre-existing markup in `<tbody>` sent from the server. It parses the rows once on initialization and enables instant client-side sorting, column filtering, search, and virtual scrolling on the existing DOM.
4. **Data-Driven Mode:** Functions as a dynamic template engine. When provided with a dataset, it clones a specified row template (`<template data-ln-template="...-row">`), performs safe XSS interpolation using double curly braces (`{{ field }}`), manages active row selections, and updates stats counters in the footer.

The JavaScript source is located at [ln-table.js](../../components/ln-table/src/ln-table.js). Column sorting is delegated entirely to [`ln-sort`](./ln-sort.md) — `ln-table` never renders or owns a sort trigger button itself; it only listens for `ln-sort:change` on its own root and reacts (see §3 Events API).

### Orthogonality Doctrine (What the component does NOT do)
* **No direct network/API calls:** It does not fetch data itself. When sorting, filtering, or searching changes in Data-Driven mode, it merely emits a `ln-table:request-data` event. The app coordinator (e.g., [`ln-data-coordinator`](./ln-data-coordinator.md)) handles the transport layer.
* **No primary state storage:** The component represents a visual window onto the data. State modifications must be propagated back via the `ln-table:set-data` event.
* **No filter UI generation:** It does not generate dropdown menus or filter checkboxes. Filter panels are independent DOM trees managed by [`ln-filter`](./ln-filter.md), which dispatches `ln-filter:change`. In SSR mode, `ln-table` consumes `ln-filter:change` directly with `preventDefault()`; in Data-Driven mode, `ln-data-store` owns the query filters and re-serves the table.
* **No sort control UI:** It does not render or own sort trigger buttons. Column sort UI is composed via [`ln-sort`](./ln-sort.md) inside the `<th>`; `ln-table` only consumes the `ln-sort:change` event that control dispatches.

---

## 2. Minimal HTML Markup & Usage Variants

### Base HTML Markup (SSR Mode)

In SSR mode, the table is functional immediately with the server-rendered markup. Sort UI is composed via [`ln-sort`](./ln-sort.md), nested inside each `<th>` — omit `data-ln-sort-field` here so the control falls back to `th.cellIndex` (SSR/DOM-only path). Read `ln-sort`'s README "Icon convention" before copying this markup: the visible trigger button always performs the NEXT action, but the icon it carries reports the CURRENT state — the `dir="desc"` button carries an up-arrow, that is not a typo.

```html
<div id="employees-table" data-ln-table="employees">
  <!-- Empty State Template -->
  <template data-ln-table-empty>
    <div class="ln-table__empty-state">
      <h3>No matches found</h3>
      <button type="button" class="btn btn-ghost" data-ln-table-clear>Clear Filters</button>
    </div>
  </template>

  <table>
    <thead>
      <tr>
        <th>
          <span>Name</span>
          <ul data-ln-sort="employees-table" data-ln-sort-state="none">
            <li><button type="button" data-ln-sort-dir="asc" aria-label="Sort ascending"><svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-arrows-sort"></use></svg></button></li>
            <li><button type="button" data-ln-sort-dir="desc" aria-label="Sort descending"><svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-arrow-up"></use></svg></button></li>
            <li><button type="button" data-ln-sort-dir="none" aria-label="Remove sort"><svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-arrow-down"></use></svg></button></li>
          </ul>
        </th>
        <th>
          <span>Salary</span>
          <ul data-ln-sort="employees-table" data-ln-sort-state="none">
            <li><button type="button" data-ln-sort-dir="asc" aria-label="Sort ascending"><svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-arrows-sort"></use></svg></button></li>
            <li><button type="button" data-ln-sort-dir="desc" aria-label="Sort descending"><svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-arrow-up"></use></svg></button></li>
            <li><button type="button" data-ln-sort-dir="none" aria-label="Remove sort"><svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-arrow-down"></use></svg></button></li>
          </ul>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>John Doe</td>
        <td data-ln-value="120000">$120,000</td>
      </tr>
      <tr>
        <td>Joanna Doe</td>
        <td data-ln-value="85000">$85,000</td>
      </tr>
    </tbody>
  </table>
</div>
```

> [!NOTE]
> **Search-only SSR tables skip `ln-table` entirely.** If the table has no
> sort, no column filters, and no `data-ln-table-source` — just pre-rendered
> rows plus a search box — bind [`ln-search`](./ln-search.md) directly to the
> `<table>` (`data-ln-search`, `data-ln-search-items="tbody tr"`) and omit
> `data-ln-table` altogether. See `demo/admin/src/pages/table.html`. `ln-table`
> is only needed once sort, column filters (`data-ln-table-filter-col`), or
> data-driven rows enter the picture — see `demo/admin/src/pages/table-filter.html`
> and `demo/admin/src/pages/table-api.html`. The two shapes never combine on
> the same target: `ln-table` calls `preventDefault()` unconditionally on
> `ln-search:change`, and since the event bubbles, that supersedes `ln-search`'s
> own DOM-filter path the instant `data-ln-table` is present.

---

### Variant 1: Data-Driven Mode

Use when the table queries a store and connects through a coordinator rather than hydrating static SSR markup.

#### HTML Markup

```html
<div data-ln-data-coordinator id="products-coordinator">
  <div data-ln-data-store id="products"></div>
  <div data-ln-api-connector data-ln-api-path="/api/products" id="products-connector"></div>

  <div id="products-table" data-ln-table="products" data-ln-table-source="products">
    <table>
      <thead>
        <tr>
          <th data-ln-table-col="name">
            <span>Product</span>
            <ul data-ln-sort="products-table" data-ln-sort-field="name" data-ln-sort-state="none" data-ln-query="sort">
              <li><button type="button" data-ln-sort-dir="asc" aria-label="Sort ascending"><svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-arrows-sort"></use></svg></button></li>
              <li><button type="button" data-ln-sort-dir="desc" aria-label="Sort descending"><svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-arrow-up"></use></svg></button></li>
              <li><button type="button" data-ln-sort-dir="none" aria-label="Remove sort"><svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-arrow-down"></use></svg></button></li>
            </ul>
          </th>
          <th data-ln-table-col="price">
            <span>Price</span>
            <ul data-ln-sort="products-table" data-ln-sort-field="price" data-ln-sort-state="none" data-ln-query="sort">
              <li><button type="button" data-ln-sort-dir="asc" aria-label="Sort ascending"><svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-arrows-sort"></use></svg></button></li>
              <li><button type="button" data-ln-sort-dir="desc" aria-label="Sort descending"><svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-arrow-up"></use></svg></button></li>
              <li><button type="button" data-ln-sort-dir="none" aria-label="Remove sort"><svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-arrow-down"></use></svg></button></li>
            </ul>
          </th>
        </tr>
      </thead>
      <tbody data-ln-table-body></tbody>
    </table>

    <!-- Initial Loading State Template -->
    <template data-ln-template="products-loading">
      <article data-ln-empty-state="loading">
        <svg class="ln-icon ln-ajax-spinner" aria-hidden="true"><use href="#ln-icon-loader-2"></use></svg>
        <p>Loading products...</p>
      </article>
    </template>

    <!-- Row Template -->
    <template data-ln-template="products-row">
      <tr data-ln-table-row>
        <td>{{ name }}</td>
        <td>{{ price }}</td>
      </tr>
    </template>

    <footer>
      <span>Showing <span data-ln-table-filtered>0</span> of <strong data-ln-table-total>0</strong> products</span>
      <!-- Background Loading Indicator (hidden by default, displayed during re-fetching) -->
      <div data-ln-table-loading class="table-loading hidden" aria-hidden="true">
        <svg class="ln-icon ln-ajax-spinner"><use href="#ln-icon-loader-2"></use></svg>
      </div>
    </footer>
  </div>
</div>
```

---

### Variant 2: Injected JSON Seed Mode (0ms Network, Cheetah-Style DOM Row Pool)

Use when the backend embeds the entire dataset (e.g. 10,000 records) into `<script type="application/json">` or pairs with a seeded `ln-data-store`. Eliminates secondary network roundtrips completely while maintaining fluid 60 FPS scrolling through a recycled DOM row pool (~38 `<tr>` elements).

#### HTML Markup

```html
<!-- Table Coordinator & Declarative Store Layer (NO API CONNECTOR NEEDED) -->
<section data-ln-table-coordinator>
  <ul data-ln-data-coordinator="seed-docs" id="seed-table-coordinator" hidden>
    <li data-ln-data-store="seed-docs"
        data-ln-data-store-seed="seed-docs-data"
        data-ln-data-store-indexes="department,status,priority"
        data-ln-data-store-search-fields="title,department,owner,status,priority"
        id="seed-docs"></li>
  </ul>

  <!-- Authoritative Injected JSON Payload (e.g. 10,000 records) -->
  <script type="application/json" id="seed-docs-data">
    [
      { "id": 1, "title": "Security Policy", "department": "IT", "status": "Approved", "owner": "Alice", "file_size": 11112, "file_size_display": "10.9 KB", "updated_at": 1776339624, "updated_display": "2026-04-16" }
    ]
  </script>

  <!-- Table Viewport with Recycled DOM Row Pool -->
  <section data-ln-table="seed-docs"
           data-ln-table-source="seed-docs"
           data-ln-table-selectable
           id="seed-table"
           class="data-table-demo"
           style="max-height: 540px; overflow-y: auto;">
    <table>
      <thead>
        <tr>
          <th data-ln-table-col-select style="width: 40px;"></th>
          <th data-ln-table-col="title">
            <span>Title</span>
            <ul data-ln-sort="seed-docs" data-ln-sort-field="title" data-ln-sort-state="none" data-ln-query="sort">
              <li><button type="button" data-ln-sort-dir="asc" aria-label="Sort ascending"><svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-arrows-sort"></use></svg></button></li>
              <li><button type="button" data-ln-sort-dir="desc" aria-label="Sort descending"><svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-arrow-up"></use></svg></button></li>
              <li><button type="button" data-ln-sort-dir="none" aria-label="Remove sort"><svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-arrow-down"></use></svg></button></li>
            </ul>
          </th>
          <th data-ln-table-col="department">
            <span>Department</span>
            <ul data-ln-sort="seed-docs" data-ln-sort-field="department" data-ln-sort-state="none" data-ln-query="sort">
              <li><button type="button" data-ln-sort-dir="asc" aria-label="Sort ascending"><svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-arrows-sort"></use></svg></button></li>
              <li><button type="button" data-ln-sort-dir="desc" aria-label="Sort descending"><svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-arrow-up"></use></svg></button></li>
              <li><button type="button" data-ln-sort-dir="none" aria-label="Remove sort"><svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-arrow-down"></use></svg></button></li>
            </ul>
          </th>
        </tr>
      </thead>
      <tbody data-ln-table-body></tbody>
    </table>

    <footer class="ln-table__footer">
      <p>
        <span class="hidden"><span data-ln-table-filtered></span> / </span>
        <span data-ln-table-total data-ln-number></span> items
      </p>
    </footer>

    <!-- Row Template Cloned Once for the Pool (~38 rows total) -->
    <template data-ln-template="seed-docs-row" data-ln-table-row>
      <tr data-ln-table-row data-ln-table-row-id="{{ id }}">
        <td><input type="checkbox" data-ln-table-row-select></td>
        <td><strong>{{ title }}</strong></td>
        <td>{{ department }}</td>
      </tr>
    </template>
  </section>
</section>
```

---

## 3. Declarative API Contract (Attributes & Events)

### Attributes Table

| Attribute | Element | Type / Values | Default | Description |
|---|---|---|---|---|
| `data-ln-table` | Root container | `String` | - | Identifies the table. The value names generated events. Must have a unique `id`. |
| `data-ln-table-source` | Root container | `String` | - | Enables Data-Driven mode. Value maps to the target data store ID. |
| `data-ln-table-selectable` | Root container | `Boolean` | `false` | Enables row multi-selection and checkboxes. |
| `data-ln-table-window` | Root container | `Integer` (min 10) | `1000` (bare attribute) | Opt-in server-side sliding window (Data-Driven mode only; ignored on an SSR table). Value is the resident-row cap: the table requests pages by position and evicts rows that leave the window. Header select-all is hidden (`hidden`); per-row selection survives eviction. |
| `data-ln-table-window-page` | Root container | `Integer` (min 5) | `200` | Rows requested per page in windowed mode. |
| `data-ln-table-window-threshold` | Root container | `Integer` (min 0) | `25` | Prefetch margin in rows before an unloaded page boundary in windowed mode. |
| `data-ln-table-count` | Root container | `Integer` (min 0) | - | Declared unfiltered grand total for a windowed table seeded with resident rows. |
| `data-ln-table-col` | `<th>` | `String` | - | Maps a table header to a JSON payload field. |
| `data-ln-value` | `<td>` | `String` | - | Raw computer-readable sorting value, ignoring HTML formatting. *(Processed externally via `ln-core.js` / `fill()`)* |
| `data-ln-table-col-filter` | `<button>` | - | - | Receives `.ln-filter-active` styling when filters are active on the column. |
| `data-ln-table-col-select` | `<th>` | - | - | Marks a header column containing the global "Select All" checkbox. |
| `data-ln-table-row` | `<tr>` | - | - | Identifies the row element inside a row template. |
| `data-ln-table-row-id` | `<tr>` | `String` | - | Rendered unique ID of the row, populated from record. |
| `data-ln-table-row-select` | `<input>` | - | - | Local selection checkbox in the row template. |
| `data-ln-table-row-action` | `<button>` | `String` | - | Trigger button for actions. Click bubbles to `ln-table:row-action` and stops propagation to select/row clicks. |
| `data-ln-table-total` | `<span>`, `<data>` | - | - | Holds total count in footer, setting machine-readable `data-ln-value` and delegating formatting to `data-ln-number`. |
| `data-ln-table-filtered` | `<span>`, `<data>` | - | - | Holds filtered count in footer, setting machine-readable `data-ln-value` and delegating formatting to `data-ln-number`. The immediate parent element is automatically shown/hidden based on active filters. |
| `data-ln-table-selected` | `<span>`, `<data>` | - | - | Holds selection count in footer, setting machine-readable `data-ln-value` and delegating formatting to `data-ln-number`. The immediate parent element is automatically shown/hidden when selection > 0. |
| `data-ln-table-filter-col` | `<th>` | `String` | - | Maps column header to a filter key. Required for column filtering. |
| `data-ln-table-loading` | Indicator element (in footer) / Template | `Marker` | - | Marks a background loading indicator element (automatically toggled during re-fetch) or a generic loading template (`template[data-ln-table-loading]`). |
| `data-ln-table-empty` | `<tr>` / Template | `Marker` | - | Written by ln-table on the rendered empty and loading placeholder row. ln-sort and ln-filter skip rows that carry it. Author it on a hand-written placeholder row in a plain table. On a `<template>` it holds the empty-state content. |
| `data-ln-table-clear` | `<button>` | - | - | Resets local search inputs and column filters in SSR mode. |
| `data-ln-table-clear-all` | `<button>` | - | - | Resets all active filters and triggers a new data request in Data-Driven mode. |
| `data-ln-table-cell-attr` | Template element | `String` | - | List of `field:attribute` mappings for attribute interpolation. *(Processed externally via `ln-core.js` / `fillTemplate()`)* |
| `data-ln-table-empty-when` | Template element | `initial`\|`search` | - | Targets empty state variant to show based on search vs initial load. |
| `data-ln-table-select-all-label` | Root container | `String` | `"Select all"` | Accessible `aria-label` for the select-all header checkbox. |
| `data-ln-table-dict` | Hidden `<li>` | `"select-all"` | - | Translatable dictionary key for table UI strings (fallback before `"Select all"`). |

---

### Events API

| Event | Direction | Cancelable | Description | `detail` Object |
|---|---|---|---|---|
| `ln-table:set-data` | Listens | No | Populates the table with a raw dataset (Data-Driven mode). Triggers rendering and updates total/filtered counts. Windowed mode splices the page into the window cache at `offset`; a page whose `queryGen` is stale is dropped. | `{ data: Array, total: Number, filtered: Number }`; windowed: also `{ offset: Number, queryGen: Number }` |
| `ln-table:set-loading` | Listens | No | Updates loading state (Data-Driven mode). Prior to initial data load, renders the loading template into `<tbody>` and sets `aria-busy="true"`. During subsequent queries, preserves existing rows, toggles `.ln-table--loading`, and reveals the `[data-ln-table-loading]` footer spinner. Windowed mode ignores `{ loading: true }` after the first load: a scroll page fetch is shown by placeholder rows, and a query change dims the table itself. | `{ loading: Boolean }` |
| `ln-table:request-invalidate` | Listens | No | Windowed mode only. Sent by [`ln-data-coordinator`](./ln-data-coordinator.md) on a query change: the window restarts at page 0 under a new `queryGen`; current rows stay visible until the first accepted page. | `{ query: Object }` |
| `ln-table:request-revalidate` | Listens | No | Windowed mode only. Sent by `ln-data-coordinator` on a data change: re-requests the page at the current scroll position under a new `queryGen`; rows stay visible until the swap. | `{ query: Object }` |
| `ln-table:page-failed` | Listens | No | Windowed mode only. Sent by [`ln-data-coordinator`](./ln-data-coordinator.md) when a page query failed at the connector: the table releases that offset from its window cache's in-flight set so a later scroll pass can request it again; there is no automatic retry. | `{ offset: Number }` |
| `ln-table:set-search` | Listens | No | Applies a search term. Data-Driven mode emits `ln-table:search` and requests fresh data; SSR mode filters in memory and emits `ln-table:filter`. | `{ query: String }` (`term` is read when `query` is absent) |
| `ln-search:change` | Listens | Yes (`preventDefault`) | Consumed directly on itself in SSR mode only, triggering local in-memory search matching. In Data-Driven mode `ln-table-coordinator` intercepts this event on the search input's target and dispatches `ln-table:set-search` instead. | `{ term: String }` |
| `ln-filter:change` | Listens | Yes (`preventDefault`) | Consumed directly on itself in SSR mode only (`!this.isDataDriven`), applying column filters to the in-memory `_data` cache. | `{ key: String, values: Array, targetId: String }` |
| `ln-sort:change` | Listens | No | Column sort intent from [`ln-sort`](./ln-sort.md). SSR mode re-orders in-memory rows locally and dispatches `ln-table:sorted`; Data-Driven mode sets `currentSort` and dispatches a fresh `ln-table:request-data`. `ln-table` always calls `preventDefault()`, superseding `ln-sort`'s own default DOM-reorder fallback. | `{ field: String\|null, column: Number\|null, direction: 'asc'\|'desc'\|'none', targetId: String }` |
| `ln-table:ready` | Emits | No | Fired once after initial row hydration/parsing completes (SSR and Data-Driven modes). | `{ total: Number }` |
| `ln-table:rendered` | Emits | No | Fired after `ln-table:set-data` finishes rendering (Data-Driven mode). | `{ table: String, total: Number, visible: Number }` |
| `ln-table:request-data` | Emits | No | Requests a fresh data payload from the coordinator whenever sort/filter/search state changes, including the initial mount (Data-Driven mode). Windowed mode emits one request per page. | `{ table: String, sort: Object\|null, filters: Object, search: String }`; windowed: also `{ offset: Number, limit: Number, queryGen: Number }` |
| `ln-table:sorted` | Emits | No | Emitted after applying a local sort (SSR mode). | `{ column: Number, direction: String\|null, matched: Number, total: Number }` |
| `ln-table:filter` | Emits | No | Emitted after applying search, column filter, or clear actions locally (SSR mode). | `{ term: String, matched: Number, total: Number }` |
| `ln-table:search` | Emits | No | Emitted when receiving an `ln-table:set-search` command (dispatched by `ln-table-coordinator` in response to `ln-search:change`), before requesting fresh data (Data-Driven mode). | `{ table: String, query: String }` |
| `ln-table:clear-filters` | Emits | No | Emitted on clear-all button click, before requesting fresh data (Data-Driven mode). | `{ table: String }` |
| `ln-table:row-click` | Emits | No | Emitted on row left-click or `Enter` keypress (Data-Driven mode). | `{ table: String, id: String, record: Object }` |
| `ln-table:row-action` | Emits | No | Emitted on a row action button click (Data-Driven mode). | `{ table: String, id: String, action: String, record: Object }` |
| `ln-table:select` | Emits | No | Emitted on individual row selection toggle and after select-all (Data-Driven mode). | `{ table: String, selectedIds: Set, count: Number }` |
| `ln-table:select-all` | Emits | No | Emitted when the header "select all" checkbox is toggled (Data-Driven mode). | `{ table: String, selected: Boolean }` |
| `ln-table:empty` | Emits | No | Emitted when the empty-state template is rendered (SSR and Data-Driven modes). | `{ term: String, total: Number }` |

---

## 4. CSS Styling & Behavioral Concept

Styles are divided according to **Separation of Concerns**:
1. **Visual Styling Layer:** Handled by [_ln-table.scss](../../theme/config/mixins/_ln-table.scss).
2. **Behavioral State Layer:** Defined in the component styles [ln-table.scss](../../components/ln-table/ln-table.scss).

### Core SCSS Mixins
* `@mixin ln-table`: Styles border radii, bounded scrollport (`overflow: auto`, `max-block-size: var(--table-max-block-size, min(75dvh, 48rem))`) for horizontal/vertical scrolling with `minmax(100%, max-content)` grid tracks, sticky `<thead>`, pinned `100cqi` toolbar/footer chrome, `--table-cell-max-width` (`20rem`) cell truncation, and mobile card fallback (`overflow: clip` below `md`).
* `@mixin ln-table-footer`: Styles the sticky footer at the bottom.
* `@mixin ln-table-empty-state`: Centers and shapes empty search placeholders.
* `@mixin ln-table-spacer-row`: Applied to `.ln-table__spacer` virtual scroll mock elements to hide paddings, borders, and backgrounds.

---

### Behavioral Concepts

#### 1. Virtual Scrolling
Automatically activates when rows exceed `VIRTUAL_THRESHOLD = 200`.
* **Row Measurement:** Component measures the `offsetHeight` of the first row on render.
* **Scroll Container:** Traverses up the DOM via `_findScrollContainer` searching for an element with `overflow-y: auto/scroll`. Falls back to the `window` scroll height.
* **Buffering:** Renders `BUFFER_ROWS = 15` offscreen rows above and below the viewport to prevent scroll flashing. Dynamically changes heights of `.ln-table__spacer` rows at the top and bottom of `<tbody>` to keep scrollbars accurate.

```html
<tbody data-ln-table-body>
  <!-- Top spacer matching heights of hidden top items -->
  <tr class="ln-table__spacer" aria-hidden="true">
    <td colspan="3" style="height: 1200px;"></td>
  </tr>
  
  <!-- Visible viewport rows -->
  <tr data-ln-table-row data-ln-table-row-id="101">...</tr>
  <tr data-ln-table-row data-ln-table-row-id="102">...</tr>
  
  <!-- Bottom spacer matching heights of hidden bottom items -->
  <tr class="ln-table__spacer" aria-hidden="true">
    <td colspan="3" style="height: 3400px;"></td>
  </tr>
</tbody>
```

#### 2. Width Locking (`_lockColumnWidths`)
To prevent column width adjustments as virtual scrolling swaps rows in and out of the viewport, `ln-table` generates a `<colgroup>` on initial render: when the table naturally fits inside its host (`totalWidth <= hostWidth`), columns are locked with fluid percentages (`%`) so resizing the window or toggling a sidebar shrinks columns smoothly without triggering a spurious horizontal scrollbar; when the table naturally overflows its host, columns are locked in pixels (`px`) so wide columns remain readable and scroll horizontally. Any consumer-authored `<colgroup>` or explicit `table-layout: fixed` (`.table-fixed` / `--table-layout: fixed`) is respected without overwriting column widths.

#### 3. Locale-Aware Sorting
Text comparisons utilize `Intl.Collator` read from the document `<html lang>` tag (case-insensitive, ignoring diacritics). Status counters in the footer are localized via `Intl.NumberFormat`.

---

## 5. Accessibility (ARIA) & Common Pitfalls

### ARIA & Keyboard Navigation

* **Semantic Structure:** Leverages native `<table>` semantics for screen readers, updating `aria-busy` on the table host during loading transitions.
* **Search Focus Shortcut:** When wrapped in `[data-ln-table-coordinator]`, pressing `/` (Forward slash) moves focus instantly to the associated search input.
* **Ignored Spacers:** Virtual scroll spacer and placeholder elements are hidden from assistive technology via `aria-hidden="true"`.

---

### Common Pitfalls & Anti-patterns

> [!WARNING]
> 1. **Missing `<ul data-ln-sort>` in header:** Column sorting is provided entirely by [`ln-sort`](./ln-sort.md), composed inside the `<th>` (see markup above). `ln-table` never renders a sort control itself — an `<th>` without a `data-ln-sort` descendant is simply not sortable; no diagnostic is raised.
> 2. **Manual DOM Injection:** In Data-Driven mode, do not append table rows manually. Modifying dataset collections must go through the coordinator via `ln-table:set-data` events to preserve virtual scrolling and selected states.
> 3. **Unformatted SSR Sort:** Column sorting on dates or formatted currencies will fail if done via raw text. Always define `data-ln-value` attributes with raw values on `<td>` cells for proper sorting.


---

## 6. Flow Diagram & Lifecycle

### Lifecycle Sequence (Data-Driven Mode)

```mermaid
sequenceDiagram
    autonumber
    actor User as User / Keyboard
    participant Coord as App Coordinator
    participant Table as ln-table Component
    participant DOM as DOM Tbody ([data-ln-table-body])

    Coord->>Table: Emit 'ln-table:set-data' with items array
    Note over Table: Runs internal _applyFilterAndSort()
    
    alt Array length > VIRTUAL_THRESHOLD (200)
        Table->>Table: Enable virtual scrolling (_enableVirtualScroll)
        Table->>DOM: Render visible viewport records + top/bottom spacers
    else Normal rendering
        Table->>Table: Disable virtual scrolling
        Table->>DOM: Render all array rows in tbody (_renderAll)
    end
    
    Table->>Coord: Emit 'ln-table:rendered'

    User->>DOM: Scroll table viewport
    DOM->>Table: Fire scroll listener (throttled via requestAnimationFrame)
    Table->>DOM: Recalculate visible indices and update spacer heights / rows
```

### Lifecycle Sequence (Windowed Mode)

```mermaid
sequenceDiagram
    autonumber
    participant User as User / Scroll
    participant Table as ln-table Component
    participant Cache as createWindowCache
    participant Coord as App Coordinator

    User->>Table: Scroll viewport
    Table->>Cache: ensure(startRow, endRow)
    Cache->>Cache: Stamp resident rows, compute missing range
    Cache->>Coord: requestPage → emit 'ln-table:request-data' { offset, limit, queryGen }
    Coord-->>Table: Emit 'ln-table:set-data' { data, offset, queryGen }
    Table->>Cache: ingest(detail)
    alt queryGen matches current generation
        Cache->>Cache: Splice page at offset, LRU-evict if over windowSize
        Cache->>Table: onChange → repaint
    else queryGen stale
        Cache->>Cache: Drop response
    end
```

---

### Table Rendering State Machine

```mermaid
stateDiagram-v2
    [*] --> Uninitialized : Element inserted in DOM tree
    Uninitialized --> Ready : Script parsed and registers component

    state Ready {
        [*] --> Idle : Awaiting data / Hydrating SSR rows
        Idle --> Loading : Receive ln-table:set-loading (true)
        Loading --> Idle : Receive ln-table:set-loading (false)
        
        Idle --> Rendering : Receive ln-table:set-data
        
        state Rendering {
            [*] --> CheckThreshold
            CheckThreshold --> RenderAll : Rows < 200
            CheckThreshold --> RenderVirtual : Rows >= 200
            
            RenderAll --> SuccessRender : Render done
            RenderVirtual --> SuccessRender : Viewport viewport render done
            
            CheckThreshold --> EmptyState : Empty dataset array
        }
        
        SuccessRender --> Idle
        EmptyState --> Idle
    }

    Ready --> [*] : Component destroy() method called
```

---

## 7. Related Components

* [`ln-search`](./ln-search.md) — drives table text matching via `ln-search:change` events.
* [`ln-filter`](./ln-filter.md) — controls column filter logic and active dropdown menus; dispatches `ln-filter:change`, consumed directly by SSR `ln-table` and `ln-data-store`.
* [`ln-sort`](./ln-sort.md) — provides the column sort trigger buttons and dispatches `ln-sort:change`, which `ln-table` intercepts to reorder or re-request data.
* [`ln-data-coordinator`](./ln-data-coordinator.md) — generic coordinator bridging store datasets and connectors to `ln-table` inputs.
* [`ln-data-store`](./ln-data-store.md) — caches query collections and updates views.
