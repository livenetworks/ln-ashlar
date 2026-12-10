# ln-core

Shared helper module imported by all components — re-exported from
`components/ln-core/index.js`. No DOM attribute, no constructor, no
MutationObserver. Source: `components/ln-core/`.

## Helpers

ln-core exposes helpers in these categories:

- **Templates** — clone and populate `<template>` fragments
- **Events & Lifecycle** — dispatch standard/cancelable CustomEvents; shared data-request cycle (`requestData`); `registerComponent` for MutationObserver-backed auto-init
- **DOM binding** — declarative data-attribute-driven rendering (`fill`, `renderList`, `fillTemplate`)
- **Forms & Inputs** — serialize/populate by field `name`, intercept input value getters/setters (`interceptValueProperty`)
- **Target & Event Predicates** — `shouldIgnoreClick`, `isTargetDisabled`, `isUsableTarget`, `isEditableTarget`
- **Reactivity & Batching** — microtask-coalesced render batcher (`createBatcher`)
- **Windowing** — sliding-window sparse cache for server-side virtualization (`createWindowCache`)
- **Layout & Positioning** — viewport-aware positioning (`computePlacement`), measurement (`measureHidden`)
- **Hash codec** — namespaced URL fragment state (`hashParse`, `hashGet`, `hashSet`, `hashSortEncode`, `hashSortDecode`, `hashFilterEncode`, `hashFilterDecode`, `resolveHashNamespace`)
- **Query codec** — URL search query parameter state (`queryParse`, `queryGet`, `querySet`, `querySortEncode`, `querySortDecode`, `queryFilterEncode`, `queryFilterDecode`, `resolveQueryParam`) (`query.js`)
- **Cryptography** — high-performance Web Crypto helpers for encryption at rest (`crypto.js`)
- **Searching & Filtering** — query tokenization, multi-field and filter matching (`matching.js`)
- **Comparing & Sorting** — type inference and localized/numeric comparison (`compare.js`)
- **Progress Math** — clamp and percentage calculations (`progress.js`)
- **Date Utilities** — flexible date input parsing and ISO formatting (`date.js`)
- **Number Utilities** — locale-aware separators, number sanitizing, parsing, and formatting (`number.js`)
- **Motion Preferences** — live `prefers-reduced-motion: reduce` query for JS-driven presentation components (`prefersReducedMotion`) (`motion.js`)
- **Attribute Contracts & Parsers** — attribute specs, live getters, typed readers, and dev-time validation (`attrSpec`, `defineAttrs`, `attrStr`, `attrInt`, `attrFloat`, `attrBool`, `attrEnum`, `attrJson`, `validateAttrValue`, `isDevMode`) (`attrs.js`)

Source of truth: modular sub-files in `components/ln-core/`. Import from `'../../ln-core'` (barrel).

## Core Helpers & Submodules (`helpers.js`)

`helpers.js` serves as the centralized, backward-compatible named barrel re-exporting the specialized domain submodules:
- `template.js` — template cloning, declarative DOM binding (`fill`, `lnFill`, `fillTemplate`, `renderList`, `buildDict`).
- `events.js` — CustomEvent dispatchers (`dispatch`, `dispatchCancelable`, `requestData`), debug sinks and dev mode checks.
- `dom.js` — DOM guard and interactive target predicates (`guardBody`, `isVisible`, `shouldIgnoreClick`, `isUsableTarget`, etc.).
- `form.js` — form method resolution, serialization, population, and `interceptValueProperty`.
- `http.js` — URL assembly, HTTP headers compilation/parsing, and data mapper registry.
- `locale.js` — locale detection (`getLocale`), observer, and locale fallback registry.
- `lifecycle.js` — component registration (`registerComponent`), element scanning (`findElements`), and shared MutationObservers.

---

### cloneTemplate(name, componentTag)

Clone a `<template data-ln-template="name">` element. Cached after first lookup.

```js
const frag = cloneTemplate('track-item', 'ln-playlist');
const li = frag.querySelector('[data-ln-track]');
```

- Returns `DocumentFragment` (result of `tmpl.content.cloneNode(true)`)
- Returns `null` + console warning if template not found
- `componentTag` is used only in the warning message

### dispatch(element, eventName, detail)

Fire a non-cancelable `CustomEvent` that bubbles.

```js
dispatch(this.dom, 'ln-toggle:open', { target: this.dom });
```

- `bubbles: true`, `cancelable: false`
- `detail` defaults to `{}` if omitted

### dispatchCancelable(element, eventName, detail)

Fire a cancelable `CustomEvent` that bubbles. Returns the event object so the caller can check `defaultPrevented`.

```js
const before = dispatchCancelable(this.dom, 'ln-toggle:before-open', { target: this.dom });
if (before.defaultPrevented) return;
```

- `bubbles: true`, `cancelable: true`
- `detail` defaults to `{}` if omitted

### requestData(component, eventName, keyName)

Shared data-request cycle for collection components (`ln-table`, `ln-list`). Runs the local render pass over the hydrated rows, then dispatches a `*:request-data` event so the coordinator can fetch the authoritative dataset.

```js
requestData(this, 'ln-list:request-data', 'list');    // inside ln-list
requestData(this, 'ln-table:request-data', 'table');  // inside ln-table
```

- Render order: `_applyFilterAndSort()` → reset `_vStart`/`_vEnd` to `-1` → `_render()` → `_updateFooter()` → `dispatch`.
- `eventName` — the `*:request-data` event the component emits.
- `keyName` — the payload property carrying the component name (`'list'` / `'table'`). The dispatched `detail` is always `{ sort, filters, search, [keyName]: component.name }` — same shape, only the identifier key varies per component.
- **Instance contract:** `component` must expose `_applyFilterAndSort()`, `_render()`, `_updateFooter()`, `_vStart`, `_vEnd`, `dom`, `name`, `currentSort`, `currentFilters`, `currentSearch`. Both `ln-table` and `ln-list` satisfy it; each defines its own one-line `_requestData` wrapper around this helper.
- Dispatches via `dispatch` — the emitted event bubbles and is non-cancelable.

### fill(root, data)

Declarative DOM binding. Reads `data-ln-*` attributes on descendants and applies values from the `data` object.

```js
fill(li, { number: 1, title: 'Track', artist: 'Artist', isPlaying: true });
```

| Attribute | Behavior | Example |
|-----------|----------|---------|
| `data-ln-field="prop"` | `el.textContent = data[prop]` | `<span data-ln-field="title"></span>` |
| `data-ln-attr="attr:prop, attr:prop"` | `el.setAttribute(attr, data[prop])` | `<input data-ln-attr="value:name, placeholder:hint">` |
| `data-ln-show="prop"` | `el.classList.toggle('hidden', !data[prop])` | `<span data-ln-show="hasError">` |
| `data-ln-class="cls:prop"` | `el.classList.toggle(cls, !!data[prop])` | `<li data-ln-class="active:isPlaying">` |

> [!IMPORTANT]
> These four are `fill()` **binding attributes, not components** — there is no `ln-field`, `ln-attr`, `ln-show`, or `ln-class` element. They apply only where a component calls `fill()`.

- Returns `root` for chaining
- Skips `null`/`undefined` values (existing content preserved)
- Nothing calls `fill()` automatically — a component must call it explicitly, and re-call it to update. Renderer pipelines that clone templates (`ln-table` rows, `renderList`'s clone pass) do not call `fill()`; inside those templates use `{{ field }}` instead. `fill()` does not process `{{ }}` placeholders.

### lnFill(container, record)

Fan-out helper — dispatches `ln-fill` at every `[data-ln-form]` and
`[data-ln-fillable]` descendant. Each fillable self-handles: a form fills
or resets; a display region fills or clears its `[data-ln-field]` elements.
`record = null` triggers a reset/clear on all targets.

```js
// At the modal open boundary — form fills, title heading fills, one call
window.lnCore.lnFill(modalEl, record);   // record → fill; null → reset/clear
```

- Also dispatches `ln-fill` at `container` itself when it matches
  `[data-ln-form]` or `[data-ln-fillable]` — so `lnFill(formEl, record)` works
  when called directly on a form element. Source: `components/ln-core/template.js` (`lnFill`).
- `container` — any element; scans its entire subtree.
- `record` — plain object or `null`.
- Dispatches `ln-fill` (`bubbles: true`, `detail = record ?? null`) at each target.
- Returns `container` for chaining.
- Exported from `components/ln-core/index.js`; available at `window.lnCore.lnFill`.
- Back-compat: `ln-form` also still accepts `ln-form:fill` / `ln-form:reset` (aliases).

### fillTemplate(clone, data)

Replace `{{ key }}` text-node placeholders in a cloned template fragment with values from `data`. Flat keys only (no nested `{{ item.text }}`).

```js
const frag = cloneTemplate('filter-item', 'ln-filter');
fillTemplate(frag, { text: 'Engineering' });
```

```html
<template data-ln-template="filter-item">
    <label><input type="checkbox"> {{ text }}</label>
</template>
```

- Walks text nodes via `TreeWalker(clone, NodeFilter.SHOW_TEXT)` (pass 1)
- In pass 1: replaces `{{ key }}` with `data[key]` (whitespace inside braces is flexible)
- **Pass 2: element attributes** — iterates every element in the clone (including the
  root element itself when it is an `Element`, since `querySelectorAll` does not include
  root). For each attribute whose value contains `{{`, replaces tokens via
  `el.setAttribute(attr.name, resolved)`. Uses `setAttribute` — never `innerHTML` —
  so injection risk is the same as `data-ln-attr`. Source: `components/ln-core/template.js` (`fillTemplate`).
- Missing keys produce empty string in both passes
- No-op in either pass when no `{{` is present
- Returns `clone` for chaining
- **Different system from `fill()` — not interchangeable.** `fillTemplate` consumes `{{ key }}` placeholders once, at clone time (in both text nodes and element attribute values); after that the content is plain and never updates. `data-ln-field` is read only by `fill()`, and `fill()` runs only where a component explicitly calls it. Neither function processes the other's syntax.
- Called automatically by `renderList` on freshly cloned elements only — on keyed re-renders the placeholders are already consumed, so `{{ key }}` values never update. Values that must update on re-render belong in your `fillFn` (e.g. `fill()` + `data-ln-field`).
- **`ln-table` row templates never call `fill()`** — rows support `{{ field }}` and `data-ln-table-cell-attr` only; a `data-ln-field` inside a row template is silently ignored. Decision matrix: `docs/architecture/data-flow.md` §5.

### renderList(container, items, templateName, keyFn, fillFn, componentTag)

Keyed list rendering with DOM reuse. Existing children matched by `data-ln-render-key` attribute.

```js
renderList(
    this.listEl,
    state.tracks,
    'track-item',
    function (track) { return track.id; },
    function (el, track, i) { fill(el, { number: i + 1, title: track.title }); },
    'ln-playlist'
);
```

- `keyFn(item)` returns a unique string key for each item
- `fillFn(el, item, index)` updates the DOM element with item data
- Reuses existing elements with matching `data-ln-render-key` (avoids re-clone)
- Replaces all container children atomically (`textContent = '' + appendChild(frag)`)
- Calls `fillTemplate(clone, item)` automatically for newly-cloned elements — `{{ key }}` placeholders in the template resolve from the item data without extra wiring.

### guardBody(setupFn, componentTag)

Guard against script loading before `<body>` exists. If `document.body` is `null`, defers `setupFn` to `DOMContentLoaded`.

```js
guardBody(function () {
    observer.observe(document.body, { ... });
}, 'ln-toggle');
```

- Logs a warning suggesting the `defer` attribute on the `<script>` tag
- Used by every component's `_domObserver()` function

### findElements(root, selector, attribute, ComponentClass)

Find all elements with `[selector]` inside `root` (including root itself) and instantiate `ComponentClass` on each one that doesn't already have an instance.

```js
findElements(node, DOM_SELECTOR, DOM_ATTRIBUTE, _component);
```

- Checks `el[attribute]` to prevent double-initialization
- Sets `el[attribute] = new ComponentClass(el)`
- Used in constructors and MutationObserver callbacks

### cloneTemplateScoped(root, name, componentTag)

Clone a `<template>` with scoped lookup — searches inside `root` first, falls back to global `cloneTemplate`.

```js
const frag = cloneTemplateScoped(this.dom, 'column-filter', 'ln-table');
```

- First searches for `<template data-ln-template="name">` inside `root`
- If not found inside `root`, falls back to global `cloneTemplate(name, componentTag)`
- Returns `DocumentFragment` (same as `cloneTemplate`)
- Use when a component supports locally-scoped templates that can be overridden per-instance

### buildDict(root, selector)

Build a plain object from hidden dictionary elements. Reads all `[selector]` elements once at init, extracts `key → textContent`, removes them from DOM. Returns a plain object for O(1) lookups.

```html
<ul hidden>
    <li data-ln-upload-dict="remove">{{ __('Remove') }}</li>
    <li data-ln-upload-dict="error">{{ __('Error') }}</li>
</ul>
```

```js
const dict = buildDict(container, 'data-ln-upload-dict');
dict['remove']  // 'Remove'
dict['error']   // 'Error'
```

- One-shot: reads once, removes elements, returns object
- Missing keys return `undefined` — caller provides fallback: `dict['key'] || 'default text'`
- Convention: `data-{component}-dict="key"` on `<li>` elements inside a single `<ul hidden>`
- Server (Blade, Twig, etc.) translates the text — JS never contains display strings

### isVisible(el)

Boolean — true if the element has non-zero layout box (any of
`offsetWidth`, `offsetHeight`, or `getClientRects().length`).

```js
if (!isVisible(panel)) return;
```

- Cheap layout-time check — does NOT compute styles.
- Returns `false` for elements with `display: none`, detached nodes,
  and zero-sized elements.

### serializeForm(form, opts?)

Walk `form.elements`, return a plain object keyed by element `name`.

```js
const data = serializeForm(this.dom);
// { username: 'alice', roles: ['admin', 'editor'], country: 'mk' }

// Opt-in typed coercion:
const typed = serializeForm(this.dom, { typed: true });
// { active: true, count: 5, range: null }
```

- Skips disabled fields, file inputs, submit / button inputs, and
  unnamed elements.
- Checkboxes collect as `string[]` under the shared `name`.
- Radios collect as a single `string` (winning value).
- `<select multiple>` collects as `string[]`.
- Everything else collects as the raw `el.value`.

**`opts.typed = true` — typed coercion rules:**

| Input type | Default (no opts) | With `typed: true` |
|---|---|---|
| Single checkbox (unique name in form) | `[]` / `['on']` | `true` / `false` |
| Checkbox group (multiple same name) | array of checked values | array of checked values |
| `type="number"` / `type="range"` | `"42"` (string) | `42` (Number), or `null` if empty / NaN |
| `type="hidden"` | string | string — **never coerced** |
| Everything else | string | string (unchanged) |

The `hidden` branch is explicit to protect `ln-number`'s raw-value
contract: `ln-number` writes the numeric string to a hidden input, and
typed mode must not convert it silently.

### populateForm(form, data)

Inverse of `serializeForm`. Walks `form.elements`, assigns from `data`
keyed by `name`. Returns the array of populated elements (caller can
re-validate them).

```js
const populated = populateForm(this.dom, { username: 'alice', roles: ['admin'] });
populated.forEach(function (el) { dispatch(el, 'input'); });
```

- Skips elements not present as keys in `data`, file inputs, submit /
  button inputs.
- **Decoupled fill key (`data-ln-fill-as`)** — match key for the fill direction is
  `el.getAttribute('data-ln-fill-as') || el.name`. When `data-ln-fill-as` is set,
  the record key is the fill-as value and `name` stays as the form submission key.
  Source: `populateForm` in `components/ln-core/form.js`.
- **Checkbox string coercion** — a single checkbox (one element with that `name` in
  the form) whose fill value is a string is coerced via `_coerceBool`: `"false"`,
  `"0"`, `""`, `"off"`, `"no"` (case-insensitive, trimmed) → unchecked; anything
  else → checked. This handles `data-ln-fill-*` values which always arrive as
  strings. Source: `_coerceBool` + `populateForm` in `components/ln-core/form.js`.
- Checkbox + array → `checked` if `el.value` is in the array.
- Checkbox group (same `name`, 2+ elements) + scalar → treated as comma-separated list (`"admin,editor"` → membership check).
- Single checkbox + scalar → boolean coercion: `"false"/"0"/"off"/"no"/""` → unchecked; anything else → checked.
- Radio → `checked` if value matches.
- `<select multiple>` + array → marks matching options selected.

### getLocale(el)

Resolve the active locale for an element. Walks ancestors for `[lang]`,
falls back to `navigator.language`.

```js
const locale = getLocale(this.dom); // 'mk', 'en-US', ...
```

- Used by date / number / collator-driven components.
- Walks via `el.closest('[lang]')` — first ancestor with a `lang`
  attribute wins.

### readValue(el)

Read the raw machine value behind a formatted cell/item display. The single
read path for value-based sort/filter across components.

```js
const raw = readValue(td); // '42' from value on <data>, '1250.50' from data-ln-value, datetime on <time>, else trimmed text
```

- Returns `value` attribute value if the element has it (native machine value on `<data>`, `<input>`, `<time>`, etc.).
- Returns `data-ln-value` attribute value if the element has it.
- Returns `datetime` attribute if the element is `<time>` and has it.
- Otherwise falls back to `el.textContent.trim()`.
- Used by `ln-table` and `ln-sort` for sort/filter.

### registerComponent(selector, attribute, ComponentFn, componentTag, options)

End-to-end component registration. Replaces the hand-rolled IIFE
boilerplate of `findElements` + `MutationObserver` + `guardBody` +
DOMContentLoaded + `window[attribute] =` registration with one call.

```js
import { registerComponent } from '../ln-core';

function _component(dom) { this.dom = dom; /* ... */ }

registerComponent('data-ln-example', 'lnExample', _component, 'ln-example', {
    effects: {
        'data-ln-example-state': function (target, name, oldValue) { /* attribute → state bridge */ }
    },
    onInit: function (root) { /* post-init hook, per added subtree */ }
});
```

- `selector` — attribute name (`'data-ln-foo'`) OR a full CSS selector
  if it contains `[`, `.`, or `#` (e.g. `'[data-ln-foo]:not([disabled])'`).
  A component for native elements is an ordinary registration with an element
  selector: `ln-external-links` uses `'a[href], area[href]'`. Attributes named
  in brackets are observed, so a change of `href` reaches `onAttributeChange`.
- `attribute` — JS-side key used both as `window[attribute]` (the
  constructor function) and `el[attribute]` (the per-element instance).
- `options.attributes` — the component's attribute table. One entry per host
  attribute the component reads or reacts to. Derives the `effects` map, the
  live-getter spec (via `attrSpec` at call site), and scopes `options.onAttrChange` —
  only declared keys reach the catch-all. When present, `options.effects` is ignored.
- `options.effects` — `{ attributeName: handler(target, name, oldValue) }`.
  A per-attribute reaction dispatched by the shared attribute observer's
  registry. Fires when the mutated element already owns an instance
  (`el[attribute]` is truthy) and the attribute name starts with `data-ln-`.
- `options.onAttrChange(target, name, oldValue)` — catch-all reaction for
  any `data-ln-*` attribute on the host not covered by an `effects` key and
  present in `options.attributes` when a table is supplied. Without a table, the
  catch-all is unscoped and fires for every `data-ln-*` attribute on the host.
  Same instance and prefix gate as `effects`.
- `options.onAttributeChange(target, attrName)` — called when an attribute
  in this registration's observed set (the selector's own attribute name,
  plus `extraAttributes`) changes on an already-initialized element. The
  attribute → state bridge hook.
- `options.extraAttributes` — additional attribute names, beyond the
  selector's own, added to this registration's observed set in the shared
  attribute registry (e.g. state attributes set by a coordinator). Read by
  the `onAttributeChange` path.
- `options.onInit(root)` — called after `findElements` per subtree
  (initial DOM, added childList nodes, attribute-mutated subtrees).
- `options.onSubtreeChange(host, mutation)` — called on every `childList`
  mutation inside this registration's observed subtree, where `host` is the
  nearest ancestor (or the mutated node itself) matching `selector`. Runs
  alongside, not instead of, the added/removed-node instantiation and
  teardown `registerComponent` already performs.
- Returns the constructor function (also stored at `window[attribute]`).

### observeAttributes(names, handler)

For components that own their own lifecycle (bespoke `childList` logic that
doesn't fit `registerComponent`'s shape) and need only the attribute half of
the shared attribute-observer invariant.

```js
import { observeAttributes } from '../ln-core';

observeAttributes(['href'], function (el, name, oldValue) {
    if (el.matches('use')) _load(el.getAttribute('href'));
});
```

- `names` — attribute names to watch. No `data-ln-` prefix gate, no instance
  gate — every mutation of a watched name calls `handler`, on any element.
- `handler(el, attributeName, oldValue)`.
- Installs onto the same shared `MutationObserver` used by `registerComponent`
  (one observer on `document.body`, no `attributeFilter`).
- A component using `observeAttributes` must **not** run its own attribute
  `MutationObserver` alongside it — that duplicates delivery.
- One standing exception keeps its own private observer instead of using this:
  `ln-progress` observes an attribute on its **parent**, outside the host-only
  boundary the shared observer covers. Do not migrate it.

### observeLifecycle(entry)

The added/removed-node half, for a component that cannot use
`registerComponent`. In the library that is `ln-icon` (no instances, one
shared sprite) and `ln-link` (binds the rows of its host, not the host).

```js
import { observeLifecycle } from '../ln-core';

observeLifecycle({
    query: 'use[href^="#ln-icon-"]',
    onInit: function (el) { /* an added element that matches query */ }
});
```

- `query` — **required** CSS selector. The observer reports only elements that
  match it; without one the call throws.
- `onInit(el)` — per matching element in an added subtree.
- `onSubtreeChange(host, mutation)` — as in `registerComponent`, where `host`
  is the nearest ancestor matching `query`.
- `onDestroy(el)` — per matching element that left the document.

### setPersistSink(sink)

Nullable persist restore/save sink. Installed/removed only by `ln-persist`
(`components/ln-persist/src/ln-persist.js`) — mirrors `setDebugSink`'s shape
exactly. `findElements` calls `window.lnCore._persistSink(el, selector)`
for any element carrying `data-ln-persist`, immediately before constructing
its owning component's instance, when the sink is installed.

```js
import { setPersistSink } from '../ln-core';

setPersistSink(function (el, selector) {
    // restore/save logic keyed off the registry's persist: entries
});
```

- `sink(el, selector)` — called synchronously inside `findElements`, before
  the element's component instance is constructed.
- No sink installed (`ln-persist` not loaded) → the check is a no-op.
- See `components/ln-persist/README.md` for the full restore/save contract.

### defineAttrs(instance, dom, spec), attrSpec(table), attrEffects(table)

Define live, getter-only properties on a component instance that read the DOM
on every access. One table per component is the single source of truth for its
host attributes, feeding `defineAttrs` via `attrSpec` and `registerComponent` via
`attributes`.

```js
import { registerComponent, defineAttrs, attrSpec, attrInt, attrBool, attrList } from '../ln-core';

const ATTRIBUTES = {
    'data-ln-example-window':  { prop: '_windowSize', read: attrInt, fallback: 1000, effect: _applyWindowSize },
    'data-ln-example-tags':    { prop: '_tags',       read: attrList },
    'data-ln-example-no-sync': { prop: 'noSync',      read: attrBool }
};

const ATTR_SPEC = attrSpec(ATTRIBUTES);

function _component(dom) {
    defineAttrs(this, dom, ATTR_SPEC);
}

registerComponent('data-ln-example', 'lnExample', _component, 'ln-example', {
    attributes: ATTRIBUTES
});
```

- `table` — `{ [attributeName]: { prop, read, fallback, effect } }`.
- `attrSpec(table)` — derives `{ propName: [reader, attributeName, fallback] }` for entries declaring `prop`.
- `attrEffects(table)` — derives `{ [attributeName]: effect }` for entries declaring `effect` (returns `null` when empty).
- `spec` — `{ propName: [reader, attributeName, fallback] }`.
- `attrStr` — returns `fallback` when the attribute is absent, else the raw
  string.
- `attrInt` — `parseInt(..., 10)`; returns `fallback` on `NaN`. `"0"` stays
  `0` — unlike the common `parseInt(attr, 10) || fallback` idiom, which maps
  `"0"` to `fallback`. Check call sites relying on that idiom before swapping
  them to `attrInt`.
- `attrBool` — `(el, name, fallback)`: returns `fallback` when the attribute is absent, `false` when `"false"` or `"0"`, and `true` otherwise (`""`, `"true"`, `"1"`).
- `attrList` — `(el.getAttribute(name) || '').split(',').map(trim).filter(Boolean)`.
  Allocates a new array per read — do not call inside a per-row loop.
- `reader` can be any function of that `(el, name, fallback)` shape, so a
  component can pass its own for special-cased parsing.
- **Getter-only — assignment throws** (`TypeError`, strict mode). Nothing is
  copied into instance state, so there is no state to invalidate and no sync
  step; a drifting copy is structurally impossible. Before migrating an
  existing `this.prop = ...` assignment to a `defineAttrs` getter, grep for
  every place the codebase assigns to that property after construction — a
  hit means the property is not a pure attribute mirror and does not belong
  in the spec.
- **Attribute names must be inline string literals or a `const` bound to a
  literal — never concatenated or templated.**
  `scripts/sync-ln-schemas.mjs:22-23` is a raw regex over file text; a
  constructed name is invisible to it and the CI docs gate breaks silently.

### Frozen-attribute convention

A **frozen attribute** is a constructor-only attribute — one that physically
cannot be re-read at runtime (e.g. an IndexedDB schema fixed at open time).
When a frozen attribute is edited after init, the component writes
`data-ln-{component}-frozen` on its own host, with the attempted attribute
name as the value, and a co-located `*-dev.scss` rule surfaces it through the
`dev-dom-error` mixin under `[data-ln-debug]`. Never `console.warn` for this
case — it is a CSS-only dev affordance. See `ln-data-store` for the reference
implementation (`_markFrozen`, `ln-data-store-dev.scss`).

### holdInit() / releaseInit() / pendingCount() / queueBoot(fn)

Boot gating primitives for asynchronous loading (such as external partial templates). Prevents components from initializing (sweeping the DOM) before all external resources have finished loading.

```js
import { holdInit, releaseInit, pendingCount, queueBoot } from '../ln-core';

// In an async component's initialization:
holdInit();
fetch('/tpl.html').then(html => {
    // populate DOM
    releaseInit();
});
```

- `holdInit()` — Increments the global boot holds counter (`window.lnCore._bootHolds`).
- `releaseInit()` — Decrements the global boot holds counter. If the counter reaches zero, it drains the queue (`window.lnCore._bootQueue`) in push order.
- `pendingCount()` — Returns the current number of active boot holds.
- `queueBoot(fn)` — If `pendingCount() > 0`, queues the function in `_bootQueue`. Otherwise, schedules it immediately using `setTimeout(fn, 0)` (to match standard event loop scheduling).
- Used internally by `registerComponent` and `ln-ui-coordinator` to prevent race conditions during async initialization.

---

## reactive.js

### createBatcher(renderFn, afterRender)

Coalesce multiple synchronous state changes into a single `renderFn` call via `queueMicrotask`.

```js
const batchRender = createBatcher(
    function () { _render(); },
    function () { dispatch(dom, 'ln-component:rendered'); }
);
```

- Multiple calls to `schedule()` within the same microtask result in one `renderFn` call
- Optional `afterRender` callback fires after each render
- Pattern: used in `ln-search`, `ln-filter`, `ln-list`, `ln-data-coordinator` to debounce/coalesce state and render operations

---

## Reactive Rendering Pattern

The `createBatcher` primitive and DOM rendering helpers (`fill`, `renderList`) are designed to be used together as the canonical Ashlar microtask render loop:

1. **State mutation.** Component updates internal data properties (e.g. `this.state.key = 'val'`).
2. **Microtask queue.** The component triggers the `schedule()` function returned by `createBatcher`. Any number of synchronous assignments in the same sync block schedule a single microtask.
3. **One render.** When the microtask fires, the batcher calls `renderFn` exactly once. `renderFn` typically calls `fill(this.dom, this.state)` (or `renderList` for keyed collections) to project state into the DOM, then the optional `afterRender` callback fires (commonly used to dispatch a `ln-{component}:rendered` or changed event).

Two state assignments on the same tick produce one DOM update:

The pattern is: **state mutation → microtask queue → one render**.
Never wire sync state updates directly to immediate DOM writes when multiple attributes or filter parameters can change simultaneously — batching prevents layout thrashing.

For further details, see
[Reactive Rendering Pattern in components/COMPONENTS.md](../../components/COMPONENTS.md#reactive-rendering-pattern).

---

## window-cache.js

### createWindowCache(config)

DOM-agnostic sliding-window data engine for server-side virtualization. Owns a sparse cache keyed by logical index, logical/grand totals, request dedup, a stale-response guard (`queryGen`), LRU eviction to a bounded cap, and a debounced fetch trigger.

```js
const cache = createWindowCache({
	windowSize: 1000,
	pageSize: 200,
	fetchDebounce: 120,
	overscan: 15,
	requestPage: function (query, offset, limit) {
		dispatch(dom, 'ln-table:request-data', {
			table: self.name, sort: query.sort, filters: query.filters,
			search: query.search, offset: offset, limit: limit,
			queryGen: cache.queryGen
		});
	},
	onChange: function () { self._render(); }
});

cache.requestInitial({ sort: null, filters: {}, search: '' });
```

**Config:**

| Key | Default | Purpose |
|---|---|---|
| `windowSize` | `1000` | Resident-row cap. LRU-evicted once exceeded. |
| `pageSize` | `200` | Rows fetched per page. |
| `fetchDebounce` | `120` | Milliseconds to coalesce `ensure()` calls before firing a fetch. |
| `overscan` | `15` | Rows padded onto the fetch range (not the render range) on either side. |
| `requestPage(query, offset, limit)` | no-op | Callback — kick a fetch over any transport. |
| `onChange()` | no-op | Callback — cache mutated, re-render. |

**Returns:**

| Method | Signature | Purpose |
|---|---|---|
| `get` | `(i) → record \| undefined` | Read a resident row by logical index. |
| `has` | `(i) → Boolean` | Whether a logical index is resident. |
| `peek` | `() → record \| undefined` | Any one resident record — lets the render client measure row height before geometry is known. |
| `logicalTotal` *(getter)* | `Number` | Filtered/queried row count — spacer geometry basis. |
| `grandTotal` *(getter)* | `Number` | Unfiltered dataset count. |
| `queryGen` *(getter)* | `Number` | Current query generation — bumped by `invalidate()`. |
| `size` *(getter)* | `Number` | Resident row count. |
| `ensure` | `(startRow, endRow)` | Render client hands its visible logical range; stamps in-range resident rows as freshly touched, debounce-fires a fetch for whatever is missing (padded by `overscan`). |
| `ingest` | `(detail)` | Splice a fetched page into the cache. Drops responses whose `detail.queryGen` doesn't match the current generation. On the first response of a new generation (a pending `invalidate()`/`revalidate()` swap), clears the stale cache contents before splicing. Triggers `onChange()`. |
| `requestInitial` | `(query)` | First load — fetches page 0 at the current generation (no bump). |
| `invalidate` | `(query)` | Query change — bumps `queryGen`, refetches page 0. Stale rows and totals stay resident until the new generation's first page lands in `ingest()` (stale-while-revalidate). |
| `revalidate` | `()` | Post-mutation refresh — bumps `queryGen`, re-requests the page containing the last `ensure()`-reported visible range instead of jumping back to page 0. Same stale-while-revalidate swap as `invalidate()`. |
| `release` | `(offset)` | Drops `offset` from the in-flight set after a failed page fetch, so the next `ensure()` can re-request it. No re-render, no auto-retry. |
| `configure` | `(partial)` | Live-mutate any subset of `{windowSize, pageSize, threshold, fetchDebounce}`. Shrinking `windowSize` runs `evict()` then `onChange()`; `pageSize`/`threshold`/`fetchDebounce` apply to the next `ensure()` with no immediate render. |
| `setGrandTotal` | `(n)` | Sets `grandTotal`; moves `logicalTotal` to `n` too, but only when no `search`/`filters` are active on the current query (a filtered total is server-owned via `ingest`). Fires `onChange()`. |
| `destroy` | `()` | Clears timers and cache contents. |

- LRU eviction drops the least-recently-touched rows first once `map.size` exceeds `windowSize` — a pure data policy, not a viewport-distance heuristic.
- `queryGen` is the stale-response guard: `ingest()` silently drops any page whose `detail.queryGen` doesn't match the cache's current generation, so an out-of-order response from a superseded query never corrupts the window.
- Pages splice at their own `offset`, so out-of-order arrivals are safe — order is irrelevant.
- Pure function core, no DOM — shared by the `ln-table` and `ln-list` windowed paths.
- `configure`/`setGrandTotal` make the cache's own config live-observable; the owning component (`ln-table`/`ln-list`) wires them to `data-ln-*-window-page` / `-window-threshold` / `-count` attribute changes so no re-init is required.

---

## positioning.js

### computePlacement(anchorRect, floatingSize, preferred, offset)

Compute viewport coordinates for a floating element (popover, tooltip,
dropdown) relative to an anchor rectangle.

```js
import { computePlacement } from '../ln-core';

const rect = trigger.getBoundingClientRect();
const size = measureHidden(panel);
const { top, left, placement } = computePlacement(rect, size, 'bottom-end', 8);
panel.style.top  = top  + 'px';
panel.style.left = left + 'px';
panel.setAttribute('data-ln-placement', placement);
```

- `anchorRect` — `DOMRect` or any rect-shaped object.
- `floatingSize` — `{ width, height }`. Use `measureHidden` when the
  panel is currently hidden.
- `preferred` — `'top' | 'bottom' | 'left' | 'right'` with optional
  `-start` / `-end` alignment (floating-ui-style). Default `'bottom'`.
- `offset` — gap in pixels between anchor and floating element.
  Default `4`.
- Returns `{ top, left, placement }`. `placement` is the side that
  won (alignment suffix is preserved internally but not reported in
  the return value).
- Fallback chain: tries preferred side → opposite side → perpendicular
  pair → clamps to viewport edge if nothing fits.
- Pure function. No DOM side effects.

### measureHidden(el)

Read `offsetWidth` / `offsetHeight` of an element that may currently
be hidden via `display: none`.

```js
const { width, height } = measureHidden(panel);
```

- Temporarily applies `visibility: hidden; display: block; position:
  fixed` to force layout, reads dimensions, then restores the inline
  style values.
- Returns `{ width: 0, height: 0 }` for a falsy element.
- Brief inline-style mutation is restored before the function returns
  — the visible DOM never reflects the temporary state.

---

Persistence now lives in the standalone `ln-persist` component — see
`components/ln-persist/README.md`.

---

## hash.js

Shared URL-fragment codec imported by ln-tabs and ln-modal. All three
functions are exposed at `window.lnCore.{hashParse, hashGet, hashSet}` for
coordinators.

### Grammar

Fragments use the format `#nsA:valA&nsB:valB` — one namespace per component
instance, `&`-separated. Foreign segments (belonging to other components) are
preserved on every write. A bare `#ns` (no `:`) encodes an empty value.

### hashParse(str = location.hash) → { ns: value }

Parse a hash string into a plain object of `{ namespace: value }` pairs.

- Strips the leading `#` before processing.
- Tolerates empty or malformed input (returns `{}`).
- Each value is `decodeURIComponent`-decoded.
- Bare `#ns` (no `:`) → `{ ns: '' }` (empty string, not `null`).

### hashGet(ns) → string | null

Read the current value for a namespace from `location.hash`. Returns the
decoded string value if the segment is present (including `''` for bare `#ns`),
or `null` if the namespace is absent.

### hashSet(ns, value)

Read-modify-write `location.hash`, updating ONLY `ns` and preserving all other
segments. Uses `location.hash =` (not `pushState`) so the browser adds a history
entry and fires `hashchange`.

THREE-STATE write:

| `value` | Effect |
|---|---|
| `null` | Removes the `ns` segment entirely |
| `''` (empty string) | Writes a bare `#ns` (no `:`) |
| any other string | Writes `#ns:encodeURIComponent(value)` |

**Identical value is a no-op** — if the resulting hash string equals the
current `location.hash`, the assignment is skipped. This prevents spurious
`hashchange` events and the loops they could cause.

### Usage note

Both ln-tabs (anchor-trigger groups) and ln-modal (hash-bound modals) use this
codec. Because `hashSet` is a read-modify-write that preserves foreign segments,
switching a tab never clobbers an open modal's hash segment and vice versa —
codec isolation is guaranteed by design.

See also: [Hash-state doctrine](../../docs/architecture/hash-state.md) — the five rules governing namespace ownership, foreign-segment preservation, anchor interception, coordinator wiring, and the router fragment guard.

---

## crypto.js

Built-in cryptographic utilities using the native browser **Web Crypto API** (AES-GCM 256-bit envelope encryption). These are transparently integrated into the data store for encryption at rest.

### setCryptoKey(secretString)

Derive a 256-bit cryptographically strong key from a password or token and activate it framework-wide.

```js
import { setCryptoKey } from '../ln-core';

// Typically called on user login or application bootstrap
await setCryptoKey('my-super-secret-user-passphrase-or-session-token');
```

- **`secretString`** — raw string value. Passing `null`, `undefined`, or an empty string deactivates encryption.
- **Returns** `Promise<void>`. Resolves when the key is successfully derived and imported.

### getCryptoKey()

Retrieve the currently active `CryptoKey` object instance.

```js
import { getCryptoKey } from '../ln-core';

const key = getCryptoKey(); // null or CryptoKey
```

- **Returns** `CryptoKey` or `null` if no key has been derived yet.

### encryptData(plainData, keyOrOptions = null)

Encrypt any serializable value (objects/arrays are converted to JSON strings). Enforces fail-closed semantics (throws `Error` if no key is set or encryption fails).

```js
import { encryptData } from '../ln-core';

const result = await encryptData({ text: 'Sensitive message' });
// {
//   v: 1,
//   alg: 'AES-GCM',
//   encrypted: true,
//   iv: 'base64-iv-string...',
//   data: 'base64-ciphertext...'
// }
```

- **`plainData`** — any primitive value, array, or object.
- **`keyOrOptions`** — optional custom `CryptoKey` or options object `{ key?: CryptoKey }`. Defaults to the active key.
- **Returns** `Promise<Object>` containing version 1 envelope (`v: 1`, `alg: 'AES-GCM'`, `encrypted: true`, `iv`, `data`). Throws `Error` on failure.

### decryptData(encryptedObject, keyOrOptions = null)

Decrypt an encrypted envelope back into its original form (automatically parsing JSON strings back to objects). Supports both v1 envelopes and legacy v0 unversioned envelopes. Enforces fail-closed semantics unless `{ silent: true }` is specified.

```js
import { decryptData } from '../ln-core';

const decrypted = await decryptData(result);
console.log(decrypted.text); // 'Sensitive message'

// Resilient bulk-read mode:
const resilient = await decryptData(corruptObject, { silent: true });
// returns { ...corruptObject, decryptionError: true } instead of throwing
```

- **`encryptedObject`** — an object generated by `encryptData`.
- **`keyOrOptions`** — optional custom `CryptoKey` or options object `{ key?: CryptoKey, silent?: boolean }`.
- **Returns** `Promise<any>`. The original plain data. Throws `Error` on decryption failure or missing key unless `{ silent: true }` is passed.

---

## matching.js

Pure string searching, tokenization, and multi-filter matching engine.

### normalizeSearchTerm(raw)

Trims and lowercases user search queries.

### tokenizeSearchQuery(raw)

Splits query on whitespace for multi-term AND matching. Returns an array of lowercase search tokens.

### matchesSearchTokens(text, tokens)

Evaluates whether text contains all search tokens (case-insensitive AND match).

### matchesFilterValues(text, values)

Evaluates whether text matches any of the active filter values (case-insensitive OR match).

---

## compare.js

Type inference and localized/numeric comparison engine.

### detectValueType(values)

Iterates values in a dataset or column. If all non-empty values are finite numbers, returns `'number'`; otherwise returns `'string'`.

### compareValues(a, b, type, locale)

Performs null-safe comparison (-1, 0, 1):
- `null`/`undefined` collation: sorts first or last deterministically.
- `type === 'number'`: numeric difference `a - b`.
- `type === 'string'`: localized comparison via `Intl.Collator(locale, { numeric: true, sensitivity: 'base' })`.

---

## progress.js

Pure mathematical clamping and progress calculations.

### calculateProgress(rawValue, rawMax, min = 0)

Computes `{ value, min, max, clampedValue, percentage }` where percentage is bounded between 0% and 100%.

---

## date.js

Pure date input parsing and ISO formatting.

### parseDateInput(raw)

Parses Date objects, ISO strings (`YYYY-MM-DD` or `YYYY-MM-DDTHH:mm:ssZ`), and Unix seconds/milliseconds timestamps into a valid `Date` instance (or `null` if invalid).

A date-only `YYYY-MM-DD` string is read as local midnight of that calendar day, not UTC midnight (the native `Date` reading), so it round-trips through `formatDateToISO` unchanged in every timezone. A non-existent calendar date (`2026-02-31`) returns `null`.

### formatDateToISO(date)

Converts a `Date` instance to standard `YYYY-MM-DD` string representation.

---

## number.js

Locale-aware number sanitizing, parsing, and formatting with cached `Intl.NumberFormat` instances.

### getSeparators(locale)

Extracts group and decimal separators dynamically from `Intl.NumberFormat` for any BCP 47 locale tag (e.g. `'en-US'`, `'mk-MK'`, `'de-DE'`, `'fr-FR'`).

### cleanNumericString(raw, groupSep, decimalSep)

Strips currency symbols, whitespace, and thousands separators, normalizing the decimal separator to `.` for reliable `parseFloat`.

### parseNumber(raw, locale)

Parses localized user input or raw strings into a valid `Number` or `NaN`.

### formatNumber(num, locale, options)

Formats a numeric value using `Intl.NumberFormat` with cached formatters. Supports `maxDecimals` and `userDecimals` constraints.

---

## Target & Event Predicates (`dom.js`)

### shouldIgnoreClick(event)

Returns `true` if the mouse click was triggered with modifier keys (`Ctrl`, `Meta`, `Shift`, `Alt`) or a non-primary mouse button (`button !== 0`).

### isTargetDisabled(element)

Returns `true` if the element or any ancestor is disabled (`.disabled`), marked with `aria-disabled="true"`, or contained inside an `[inert]` element.

### isUsableTarget(element, action)

Returns `true` if the target is connected to the DOM, visible (`isVisible`), enabled (`!isTargetDisabled`), and implements the target method (e.g. `el.click` or `el.focus`).

### isEditableTarget(element)

Returns `true` if the element is an `<input>`, `<textarea>`, `<select>`, or `[contenteditable]` container where global shortcut keys should avoid triggering unless explicitly opted-in.

---

## Typical Usage Pattern

```js
import { dispatch, dispatchCancelable, guardBody, findElements, createBatcher, fill, renderList } from '../ln-core';

(function () {
    const DOM_SELECTOR = 'data-ln-example';
    const DOM_ATTRIBUTE = 'lnExample';
    if (window[DOM_ATTRIBUTE] !== undefined) return;

    function constructor(domRoot) {
        findElements(domRoot, DOM_SELECTOR, DOM_ATTRIBUTE, _component);
    }

    function _component(dom) {
        this.dom = dom;
        const self = this;

        // Reactive state + batched rendering
                this.state = { items: [] };
        this.batchRender = createBatcher(function () {
            if (!self._destroyed) self._render();
        });

        return this;
    }

    _component.prototype._render = function () {
        renderList(this.dom, this.state.items, 'example-item',
            function (item) { return item.id; },
            function (el, item) { fill(el, item); },
            'ln-example'
        );
    };

    // ... observer, init ...
    window[DOM_ATTRIBUTE] = constructor;
})();
```

---

## The `data-ln-value` Primitive

A locale-formatted cell/item shows a human-readable string; the raw machine
value lives in `data-ln-value`. Sort and filter operate on the raw value —
**never** on the formatted text.

```html
<td data-ln-value="1250.50">$1,250.50</td>
<td data-ln-value="1700000000">15 Nov 2023</td>
```

For details on using `data-ln-value` alongside semantic HTML5 elements like `<data>` and `<time>`, see the [HTML Markup Rules](../../docs-mcp/doctrine/html-markup-rules.md#L65-L79).

### Raw format

- **Amounts** — plain number, dot decimal, NO thousands grouping: `1250.50`.
- **Dates** — numeric Unix timestamp, consistent per column (demo uses seconds,
  e.g. `1700000000`).

### Why (the gotcha)

Sort coerces with `parseFloat(raw) || 0`. Formatted display text breaks it:

| Formatted text | `parseFloat` sees | Correct raw |
|----------------|-------------------|-------------|
| `1.250` (EU grouping) | `1.25` ❌ | `1250` |
| `15.11.2023` | `15.11` ❌ | `1700000000` (timestamp) |
| `2026-04-12` | `2026` ❌ | timestamp |

### The split

- `data-ln-value` — the VALUE. Universal raw attribute. Read by `ln-core.readValue`.
- `datetime` / `value` — native HTML5 machine values on `<time>` and `<data>` elements, also read directly by `ln-core.readValue`.
- **Type is inferred, not declared.** `ln-core.detectValueType` scans the current value set once
  per sort operation — no `data-ln-*-sort` type attribute exists anymore. All non-empty values
  finite numbers → numeric compare; otherwise `ln-core.compareValues` + `Intl.Collator` string
  compare. See `components/ln-sort/README.md`.

### The reader

`ln-core.readValue(el)` is the single extraction path — that is what makes the
attribute cross-component. `ln-table` reads through it today.

### Formatting responsibility

The client never re-formats — it only reorders/filters by raw. Formatting is
the server's job: Blade/PHP in SSR mode, or the API payload in data-driven mode.
`<html lang>` drives `Intl.Collator` for string sort.

### Per mode

- **SSR** — the raw value lives in `data-ln-value` on the element. `readValue`
  pulls it during `_parseRows`.
- **Data-driven** — the raw value lives in the record field (API payload); the
  rendered element may also carry `data-ln-value`. Sorting runs on the record
  field. Never sort formatted text.

---

## attrs.js

Standardized attribute readers, spec generators, live getter mappers, and dev-time type validation.

### `attrStr(el, name, fallback)`
Reads a string attribute. Returns `fallback` if attribute is null or empty.

### `attrInt(el, name, fallback)`
Parses integer from attribute (`parseInt(val, 10)`). Returns `fallback` if parsing results in `NaN`.

### `attrFloat(el, name, fallback)`
Parses floating point number from attribute (`parseFloat(val)`). Returns `fallback` if parsing results in `NaN`.

### `attrBool(el, name, fallback = false)`
Evaluates boolean attribute presence and values. Returns `fallback` if attribute is absent. If present, returns `false` when value is `'false'` or `'0'`, and `true` otherwise (`""`, `'true'`, `'1'`).

### `attrEnum(values, fallback)`
Higher-order function returning a cached reader function for a set of permitted string enum values. (Illustrative usage; authoritative contracts are defined in each component's documentation, e.g. [`ln-modal`](../../docs-mcp/components/ln-modal.md)):
```js
const readState = attrEnum(['open', 'close'], 'close');
const state = readState(el, 'data-ln-modal');
```

### `attrJson(el, name, fallback)`
Safely parses JSON string attribute. Returns `fallback` if attribute is missing or contains invalid JSON syntax.

### `attrSpec(spec)`
Generates an attribute definition spec for `defineAttrs`. Automatically infers the appropriate reader function from `entry.type` if `entry.read` is omitted. For full component specifications, see individual component docs and schemas:
```js
// Illustrative attribute table combining host enum and typed options:
const ATTRIBUTES = {
    'data-ln-modal':        { type: 'enum', values: ['open', 'close'], fallback: 'close', effect: _syncAttribute },
    'data-ln-scroll-delay': { prop: 'delay', type: 'integer', fallback: 450 }
};
const ATTR_SPEC = attrSpec(ATTRIBUTES);
```

### `defineAttrs(target, el, spec)`
Installs live getters on `target` mapping property names to dynamic attribute reads on `el`.

### `validateAttrValue(entry, value, attrName, componentTag)`
Validates attribute string against entry constraints (`enum`, `integer`, `float`, `boolean`, `min`, `max`, etc.) and outputs descriptive `console.warn` in dev mode.

---

## query.js (URL Query Codecs)

URL query string (`?key=value`) state codecs for REST/SPA data synchronization without colliding with hash-based overlays (`#modal`, `#tab`).

### `queryParse(search)`
Parses search string (defaults to `window.location.search`) into a key-value dictionary.

### `queryGet(key, search)`
Retrieves the string value for `key` from the query string, or `null` if absent.

### `querySet(key, value)`
Updates, adds, or deletes `key` in `window.location.search` using `history.replaceState` (avoiding history pollution on typing while preserving back/forward navigation). If `value` is `null` or `""`, the parameter is removed.

### `resolveQueryParam(element, defaultParam)`
Resolves the query parameter name from an element's `data-ln-query` attribute, falling back to control names/IDs or `defaultParam`.

### `querySortEncode(field, direction)` / `querySortDecode(val, search)`
Encodes `{ field, direction }` into `field.direction` (e.g. `amount.desc`). Decodes compact dot-notation queries or legacy `sort_field`/`sort_dir` parameter pairs.

### `queryFilterEncode(values)` / `queryFilterDecode(val)`
Encodes and decodes comma-separated filter value lists (e.g. `?status=active,pending`).

---

## motion.js (Motion Preferences)

Shared by presentation components with JS-driven motion (`ln-count`, `ln-marquee`, `ln-reveal`, `ln-typewriter`). CSS-only motion gates itself with `@include motion-safe`; JS-driven motion queries this helper instead.

### `prefersReducedMotion()`
Returns `true` when the user's OS/browser matches `(prefers-reduced-motion: reduce)`. Read live on every call so mid-session preference changes take effect immediately. Safely returns `false` when `window` or `window.matchMedia` is unavailable.


