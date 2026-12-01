# Ashlar Releases

A chronological index of releases for the Ashlar UI framework. Each release includes a concise 1–2 sentence overview; click through to any release document for detailed release notes, architectural details, and benchmarks.

---

### [v2.5.2](./v2.5.2.md) — December 1, 2026
Promoted `[data-skin="enterprise-edge"]` from demo-only CSS into `theme/config/_theme.scss`, `theme/components/_enterprise-edge.scss`, and the compiled `dist/` CSS bundles.  
👉 [Read full v2.5.2 release notes](./v2.5.2.md)

### [v2.5.1](./v2.5.1.md) — December 1, 2026
Restored `@livenetworks/ashlar` npm package manifest (`publishConfig`, `exports`, `files`, framework scripts, zero runtime dependencies) and aligned `scripts/sync-css-tokens.mjs` with `enterprise-edge` documentation.  
👉 [Read full v2.5.1 release notes](./v2.5.1.md)

### [v2.5.0](./v2.5.0.md) — December 1, 2026
Edge-to-edge `enterprise-edge` layout, sunken block headers, marginless/paddingless tables, and page-level sticky `<thead>` headers in `demo/admin/`, multi-page Workspace SPA routing & `ln-data-store` seeding (`demo/workspace/`, `server.ts`, `worker.ts`), and updated MCP documentation (`theming.md`, `tables.md`, `workspace-shell.md`).  
👉 [Read full v2.5.0 release notes](./v2.5.0.md)

### [v2.4.0](./v2.4.0.md) — November 30, 2026
New `enterprise-edge` structural skin, interactive three-column Linear-inspired Workspace demo (`demo/workspace/`), and expanded MCP documentation (`workspace-shell.md`, `theming.md`, `app-shell.md`, `presentation.md`, `component-router.md`).  
👉 [Read full v2.4.0 release notes](./v2.4.0.md)

### [v2.3.0](./v2.3.0.md) — November 29, 2026
Out-of-the-box horizontal table scrolling with bounded scrollports (`--table-max-block-size`) and pinned `100cqi` toolbars/footers, balanced `<th>` wrapping, `--table-cell-max-width` truncation, `@mixin table-fixed` / `.table-fixed`, fluid `%` vs `px` column locking in `ln-table`, nested interactive control isolation in `ln-ajax` & `ln-sortable`, header/button polish, and `ashlar.software` domain links.  
👉 [Read full v2.3.0 release notes](./v2.3.0.md)

### [v2.2.10](./v2.2.10.md) — November 28, 2026
Lifecycle & DOM ownership fixes in `ln-translations` and `ln-repeater`, shared `coerceBool()` helper in `ln-core`, automated doc link validation (`npm run check:doc-links`), and MCP/doctrine alignment.  
👉 [Read full v2.2.10 release notes](./v2.2.10.md)

### [v2.2.9](./v2.2.9.md) — November 24, 2026
npm registry release for `ln-repeater` and `ln-translations` dynamic-row sync (superseding previously used npm version `2.2.8`), plus draft-release handling fix in `scripts/publish-github-releases.mjs`.  
👉 [Read full v2.2.9 release notes](./v2.2.9.md)

### [v2.2.8](./v2.2.8.md) — November 24, 2026
New `ln-repeater` generic dynamic form-row component (`min`/`max` bounds, `{index}`/`{index1}` substitution, optional reindexing, external triggers, `ln-fill` hydration, and `ln-sortable` composition) plus automatic dynamic-row synchronization (`onSubtreeChange`, `sync()`, and nested prefix value resolution) in `ln-translations`.  
👉 [Read full v2.2.8 release notes](./v2.2.8.md)

### [v2.2.7](./v2.2.7.md) — November 23, 2026
`ln-fill` reactivity and modal/dropdown styling fixes for `ln-translations`, keyboard-accessible wrapping pills and `fieldset`/`legend` defaults, new `@mixin icon-tile` / `card-add` / `btn-header` / `grid-fill` mixins with container-query grid support, plus root `CHANGELOG.md`, npm release-note packaging, and automated GitHub Releases workflow.  
👉 [Read full v2.2.7 release notes](./v2.2.7.md)

### [v2.2.6](./v2.2.6.md) — November 21, 2026
Data layer query SSOT consolidation (`ln-data-coordinator`, `ln-data-store`, `ln-core/window-cache`), SSR table filtering/sorting restoration (`ln-table`), autonomous text-element subtree re-formatting (`ln-date`, `ln-number`, `ln-time`), hairline skin & layout token refinements, and 17 MB asset footprint reduction.  
👉 [Read full v2.2.6 release notes](./v2.2.6.md)

### [v2.2.5](./v2.2.5.md) — November 9, 2026
Dynamic `<use>` lifecycle detection in `ln-icon`, responsive breakpoint collapse and sibling margin reset in `@mixin form-grid`, modal form grid demo, and regression test suites.  
👉 [Read full v2.2.5 release notes](./v2.2.5.md)

### [v2.2.4](./v2.2.4.md) — November 7, 2026
Dynamic expanded workspace container on sidebar collapse, smooth layout transitions, fluid workspace modifier, and `--max-w-container-expanded` design token.  
👉 [Read full v2.2.4 release notes](./v2.2.4.md)

### [v2.2.3](./v2.2.3.md) — November 7, 2026
Decoupled `.dropdown` presentation class, geometry and typography normalization across interactive dropdown/popover menu items, embedded action form detection, semantic action statuses, and refreshed documentation manifests.  
👉 [Read full v2.2.3 release notes](./v2.2.3.md)

### [v2.2.2](./v2.2.2.md) — November 1, 2026
Presentation Layer architecture doctrine, responsive presentation navbar with collapsible mobile drawer, photo backdrop mixin with dynamic scrims, scoped card interaction gating, and refined popover/dropdown metrics.  
👉 [Read full v2.2.2 release notes](./v2.2.2.md)

### [v2.2.1](./v2.2.1.md) — October 31, 2026
Architectural modernization of `ln-translations` following the Two-Tier model, zero hardcoded display text in JS, resilient primary field preservation, event delegation for dynamic menu/badges, data-driven CSS SVG flag pipeline, and server-rendered hydration fixes.  
👉 [Read full v2.2.1 release notes](./v2.2.1.md)

### [v2.2.0](./v2.2.0.md) — October 30, 2026
A new default look, ported from Stefan Nikolic's UI refresh: Plus Jakarta Sans, a sky accent, a slate ramp and soft radii and shadows, with density owning typography. Also new: the `relaxed` design bundle, page-sticky table headers, and record cards for tables below `md`.  
👉 [Read full v2.2.0 release notes](./v2.2.0.md)

### [v2.1.13](./v2.1.13.md) — October 25, 2026
SCSS selector performance optimization and CSS Logical Properties modernization: negative `:not(:has(...))` pruning, compound selector consolidation via `:is(...)`, scoped direct-child navigation indicators, and spacing logical properties (`padding-inline`, `margin-inline`).  
👉 [Read full v2.1.13 release notes](./v2.1.13.md)

### [v2.1.12](./v2.1.12.md) — October 20, 2026
Elimination of 3+ second main-thread freeze during DOM mutations and virtual row recycling via scoped lifecycle `onInit` dispatching, `ln-debug` active debug gating (`hasActiveDebug()`), length-difference Levenshtein optimization, and mutation loop guard-clause refactoring.  
👉 [Read full v2.1.12 release notes](./v2.1.12.md)

### [v2.1.11](./v2.1.11.md) — October 18, 2026
Injected JSON dataset seed mode (`data-ln-table-seed`) with virtual DOM row recycling pool for instant rendering of 10,000+ records, scroll anchoring loop elimination (`overflow-anchor: none`), and table header ellipsis truncation and action-aware minimum column widths.  
👉 [Read full v2.1.11 release notes](./v2.1.11.md)

### [v2.1.10](./v2.1.10.md) — October 16, 2026
Elimination of initial empty-state flashing in data-driven tables (`ln-table`) with declarative initial loading templates and `aria-busy`, row preservation during subsequent queries with footer indicator (`data-ln-table-loading`), and standardization of `data-ln-empty-state="loading"`.  
👉 [Read full v2.1.10 release notes](./v2.1.10.md)

### [v2.1.9](./v2.1.9.md) — October 16, 2026
First-class URL query string (`?key=value`) state synchronization (`data-ln-query`) across data-layer components (`ln-search`, `ln-filter`, `ln-sort`), cleanly decoupled from hash-based UI overlays (`#modal`, `#tab`), zero-coordinator SPA/REST bookmarking, and history replaceState with popstate navigation.  
👉 [Read full v2.1.9 release notes](./v2.1.9.md)

### [v2.1.8](./v2.1.8.md) — October 16, 2026
Component rendering and compositing performance optimizations: core functional CSS and touch/GPU drag support for `ln-sortable`, compositor transitions on `ln-toast`, scroll chaining elimination via `overscroll-behavior: contain`, reflow containment for stat cards and charts, and offscreen rendering on timelines.  
👉 [Read full v2.1.8 release notes](./v2.1.8.md)

### [v2.1.7](./v2.1.7.md) — October 16, 2026
Clean separation of SSR DOM and Virtual API table architectures (`table-api`), elimination of empty table flash on optimistic search/filter, live query viewport scroll stability, and GPU composite acceleration for table sticky headers.  
👉 [Read full v2.1.7 release notes](./v2.1.7.md)

### [v2.1.6](./v2.1.6.md) — October 14, 2026
Fixed `ln-api-connector` path collision where `data-ln-api-endpoint` shadowed `data-ln-api-path`, aligned remote sort query parameter naming in `api.php`, and introduced zero-dependency Python local dev server.  
👉 [Read full v2.1.6 release notes](./v2.1.6.md)

### [v2.1.5](./v2.1.5.md) — October 13, 2026
Core `withoutLifecycle(fn)` observer suspension and moved-node fast bailouts eliminating 100% of redundant DOM queries during table sorting and DOM reordering.  
👉 [Read full v2.1.5 release notes](./v2.1.5.md)

### [v2.1.4](./v2.1.4.md) — October 13, 2026
Performance optimization for `ln-sort` utilizing Schwartzian Transform (pre-computed keys), cutting DOM sorting queries by up to 90%, inverting `ln-core.readValue` priority to honor native `value` first, and consolidating `ln-autoresize` into `ln-form`.  
👉 [Read full v2.1.4 release notes](./v2.1.4.md)

### [v2.1.3](./v2.1.3.md) — October 13, 2026
Hotfix for `ln-date` and `ln-number` input controls, restoring the `const self = this` lexical scope reference inadvertently removed during the v2.1.2 listener pooling migration. Eliminates runtime `TypeError: e._setHiddenRaw is not a function` during form interaction.  
👉 [Read full v2.1.3 release notes](./v2.1.3.md)

### [v2.1.2](./v2.1.2.md) — October 12, 2026
Component-wide performance optimizations introducing DOM write guards, high-frequency RAF batching, micro-component listener pooling, and lifecycle subtree segregation. Delivers up to 62% fewer DOM mutations, 46% faster search/filtering, and zero test regressions across all components.  
👉 [Read full v2.1.2 release notes](./v2.1.2.md) | [Performance Benchmark Report](./perf-baseline.md)

### [v2.1.1](./v2.1.1.md) — October 12, 2026
Rich text editing (`ln-editor`) and core lifecycle performance optimization introducing early contenteditable bailouts and focus-scoped selection listeners. Cut typing mutations by 99.7% and typing CPU time by 66.5%.  
👉 [Read full v2.1.1 release notes](./v2.1.1.md)

### [v2.1.0](https://github.com/livenetworks/ln-ashlar/releases/tag/v2.1.0) — October 11, 2026
Core engine consolidation uniting disparate MutationObservers into a unified lifecycle observer, introducing leaf-node fast paths, and echo guards. Significantly reduced observer overhead and idle memory footprint across all components.  
👉 [View GitHub release](https://github.com/livenetworks/ln-ashlar/releases/tag/v2.1.0)

### [v2.0.10](https://github.com/livenetworks/ln-ashlar/releases/tag/v2.0.10) — October 11, 2026
Enhanced dynamic childList DOM reactivity, synchronized IDE schema definitions (web-types and HTML data), and updated documentation footers.  
👉 [View GitHub release](https://github.com/livenetworks/ln-ashlar/releases/tag/v2.0.10)

### [v2.0.8](https://github.com/livenetworks/ln-ashlar/releases/tag/v2.0.8) — October 10, 2026
Major architectural refactoring of `ln-data-coordinator`, resolving query composition issues, window-cache `queryGen` synchronization, and introducing headless table integration tests.  
👉 [View GitHub release](https://github.com/livenetworks/ln-ashlar/releases/tag/v2.0.8)

### [v2.0.7](https://github.com/livenetworks/ln-ashlar/releases/tag/v2.0.7) — October 9, 2026
Systemic stability release fixing event listener teardown leaks, enforcing custom event detail guards, and synchronizing native HTML popover states.  
👉 [View GitHub release](https://github.com/livenetworks/ln-ashlar/releases/tag/v2.0.7)

### [v2.0.0](https://github.com/livenetworks/ln-ashlar/releases/tag/v2.0.0) — October 2026
The Ashlar 2.0 architecture milestone: zero-dependency vanilla JS, Three-Layer architecture, strict Command & Query Separation, typed attribute contracts, and DOM-as-SSOT.  
👉 [View GitHub release](https://github.com/livenetworks/ln-ashlar/releases/tag/v2.0.0)
