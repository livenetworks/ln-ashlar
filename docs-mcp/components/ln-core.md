---
name: ln-core
classification: service
status: stable
domain: frontend
summary: Shared utility primitives, DOM binding engines, template cloning, and component initialization helpers for Ashlar.
source: components/ln-core/index.js
tags: [core, helpers, dom-binding, templates, service]
---

# ⚙️ ln-core

> **Classification:** ⚙️ Service (Layer 3 - Shared Infrastructure Primitives)

---

## 1. Core Behavior & Responsibility

`ln-core` serves as the base layer of the Ashlar architecture. It exports common DOM utilities, template rendering functions, event dispatchers, form serialization, component registration, dictionary builders, and reactive state management primitives.

The JavaScript source is entry-pointed at [index.js](../../components/ln-core/index.js) and implemented across modular sub-files in [components/ln-core/](../../components/ln-core/).

Key responsibilities include:
- **Component Lifecycle Registration (`registerComponent`):** Registers component classes with MutationObserver-based lifecycle management — a per-registration `childList` observer for auto-instantiation and teardown, plus a single library-wide shared attribute observer (installed once on `document.body`, no per-name filter) that dispatches attribute mutations to each component's declared reaction (`effects` / `onAttrChange`, or the earlier `onAttributeChange` / `extraAttributes`, both still supported).
- **Template System (`cloneTemplate`, `cloneTemplateScoped`, `fillTemplate`):** Clones HTML `<template>` tags safely and interpolates text nodes and attribute placeholders (`{{ prop }}`).
- **Declarative DOM Binding (`fill`, `lnFill`):** Maps Javascript objects directly onto DOM elements via `data-ln-field`, `data-ln-attr`, `data-ln-show`, and `data-ln-class`, and broadcasts `ln-fill` events across form and display containers.
- **Event Dispatch & Request Primitives (`dispatch`, `dispatchCancelable`, `requestData`):** Emits custom events with standard `bubbles: true` settings and handles cancelable lifecycle hooks and table/list pagination data requests.
- **Form & Input Processing (`serializeForm`, `populateForm`, `resolveFormMethod`, `interceptValueProperty`, `readValue`):** Serializes typed inputs (booleans, numbers, multi-selects), populates HTML forms, intercepts value properties, and reads raw `data-ln-value` machine values.
- **Network, Headers & Mapping (`shouldInterceptLink`, `buildUrl`, `getHeaders`, `parseHeaders`, `registerDataMapper`, `getDataMapper`):** Standardizes URL path join math, link interception, JSON headers, and domain record ingress/egress mappers.
- **Sub-module Aggregation:** Re-exports reactive proxies (`ln-reactive`), window caches (`window-cache`), persistence (`ln-persist`), hash state (`ln-hash`), floating UI math (`positioning`), and encryption (`ln-crypto`).

> [!IMPORTANT]
> **What the module does NOT do (Orthogonality Doctrine):**
> - **UI Control Logic:** `ln-core` provides functions and component registration hooks, not interactive widgets or DOM state observers itself.
> - **Network Requests:** Fetching data is handled by [`ln-http`](./ln-http.md) and backend connectors.
> - **Direct CSS Manipulation:** Style changes are handled strictly through class toggling (`data-ln-class`, `data-ln-show`) or explicit positioning coordinate writes.

---

## 2. Minimal HTML Markup & Usage Variants

`ln-core` functions are imported directly into custom components and coordinators:

```javascript
import { registerComponent, cloneTemplate, fill, dispatch } from '../../ln-core';

// 1. Register a custom component with automatic MutationObserver lifecycle.
// effects fires per attribute name; onAttrChange is a catch-all for every
// other data-ln-* on the host. No attribute list to maintain — the shared
// observer already watches everything and dispatches by registration.
registerComponent('[data-ln-card]', 'lnCard', MyCardComponent, 'ln-card', {
    effects: {
        'data-ln-card-status': (dom, attrName, oldValue) => dom.lnCard.render()
    }
});

// 2. Clone a template by name and fill fields
const clone = cloneTemplate('user-card', 'my-component');
fill(clone, { name: 'Jane Doe', role: 'Admin' });

// 3. Append to DOM and notify surrounding coordinators
document.body.appendChild(clone);
dispatch(document.body, 'user-card:created', { name: 'Jane Doe' });
```

---

## 3. Declarative API Contract (Attributes & Events)

### Attributes Table

This service module exposes no declarative HTML attributes directly on itself.

### Programmatic JS API

| Helper | Signature | Returns | Description |
|---|---|---|---|
| `registerComponent` | `(selector: String, attribute: String, ComponentFn: Class\|Function, componentTag?: String, options?: Object)` | `Function` | Registers a component constructor with MutationObserver subtree tracking, auto-instantiation, and automatic `destroy()` teardown on node removal. Attribute reactions are declared via `options.effects` (per-name handlers) and/or `options.onAttrChange` (catch-all), dispatched by the one shared body-level attribute observer; `options.onAttributeChange` / `options.extraAttributes` remain supported for components still on the earlier per-list registration. |
| `attrStr` | `(el: HTMLElement, name: String, fallback?: String)` | `String` | Live-reads a string attribute; returns `fallback` when absent. |
| `attrInt` | `(el: HTMLElement, name: String, fallback?: Number)` | `Number` | Live-reads an integer attribute (`parseInt(..., 10)`); returns `fallback` on `NaN`. `"0"` stays `0`. |
| `attrBool` | `(el: HTMLElement, name: String, fallback?: Boolean)` | `Boolean` | Live-reads a boolean attribute via `el.hasAttribute(name)`; ignores `fallback`. |
| `attrList` | `(el: HTMLElement, name: String, fallback?: Array)` | `Array<String>` | Live-reads a comma-separated attribute into a trimmed, non-empty string array; ignores `fallback`. |
| `defineAttrs` | `(instance: Object, dom: HTMLElement, spec: Object)` | `Object` | Installs getter-only properties on `instance` that re-read `dom`'s attributes on every access via the typed readers above (or a custom reader of the same `(el, name, fallback)` shape). Assignment throws in strict mode — nothing is copied into instance state. |
| `observeAttributes` | `(names: Array<String>, handler: Function)` | `void` | Registers a raw handler on the shared attribute observer for components that own their own lifecycle and need only the attribute half of the invariant — no instance gate, no `data-ln-` prefix gate. `handler(el, attributeName, oldValue)`. |
| `observeLifecycle` | `(entry: { query: String, onInit?: Function, onSubtreeChange?: Function, onDestroy?: Function })` | `void` | Shared `childList` observer for a component that cannot use `registerComponent`. `query` is required: only matching elements are reported, and a missing one throws. |
| `cloneTemplate` | `(name: String, componentTag?: String)` | `DocumentFragment\|null` | Clones a `<template data-ln-template="name">` element. Caches template lookups after first retrieval. |
| `cloneTemplateScoped` | `(root: HTMLElement, name: String, componentTag?: String)` | `DocumentFragment\|null` | Searches for a scoped `<template data-ln-template="name">` within `root` before falling back to document-global lookup. |
| `fillTemplate` | `(clone: DocumentFragment\|HTMLElement, data: Object)` | `DocumentFragment\|HTMLElement` | Replaces `{{ prop }}` placeholders inside text nodes and element attribute values. |
| `fill` | `(root: HTMLElement\|DocumentFragment, data: Object)` | `HTMLElement\|DocumentFragment` | Binds data to `[data-ln-field]`, `[data-ln-attr]`, `[data-ln-show]`, and `[data-ln-class]` elements inside `root`. |
| `lnFill` | `(container: HTMLElement, record: Object\|null)` | `HTMLElement` | Dispatches `ln-fill` custom event to `[data-ln-form]` and `[data-ln-fillable]` descendants (or container itself). `null` triggers form/display clear. |
| `renderList` | `(container: HTMLElement, items: Array, templateName: String, keyFn: Function, fillFn: Function, componentTag?: String)` | `void` | Keyed DOM list renderer. Reuses existing nodes matching `data-ln-render-key` to minimize DOM thrashing. |
| `dispatch` | `(element: HTMLElement, eventName: String, detail?: Object)` | `void` | Dispatches a bubbling `CustomEvent` (`bubbles: true`). |
| `dispatchCancelable` | `(element: HTMLElement, eventName: String, detail?: Object)` | `CustomEvent` | Dispatches a bubbling, cancelable `CustomEvent` (`cancelable: true`). Returns the event object to check `event.defaultPrevented`. |
| `requestData` | `(component: Object, eventName: String, keyName: String)` | `void` | Re-filters, sorts, and re-renders list/table components, then dispatches data request event with current sort, filter, and search state. |
| `buildDict` | `(root: HTMLElement, selector: String)` | `Object` | Reads hidden list item dictionary strings (e.g. `<li data-ln-dict="key">Value</li>`) into a key-value object and removes them from the DOM. |
| `guardBody` | `(setupFn: Function, componentTag: String)` | `void` | Defers script execution until `DOMContentLoaded` if `document.body` is not yet available. |
| `findElements` | `(root: HTMLElement, selector: String, attribute: String, ComponentClass: Class)` | `void` | Instantiates `ComponentClass` on all matching elements under `root` that lack `el[attribute]`. |
| `isVisible` | `(el: HTMLElement)` | `Boolean` | Returns true if element has a non-zero layout width/height or bounding client rects. |
| `readValue` | `(el: HTMLElement)` | `String` | Reads native `value` if present, then `data-ln-value`, then `datetime` on `<time>`, else returns trimmed `textContent`. Single path for machine value extraction. |
| `interceptValueProperty` | `(dom: HTMLElement, descriptor: PropertyDescriptor, callbacks: { get?: Function, set?: Function })` | `void` | Intercepts programmatic `value` getter/setter on inputs to sync custom formatting. |
| `serializeForm` | `(form: HTMLFormElement, opts?: { typed?: Boolean, exclude?: String })` | `Object` | Serializes form inputs into a plain JavaScript object. Option `typed: true` converts numbers to `Number` and single checkboxes to booleans. |
| `populateForm` | `(form: HTMLFormElement, data: Object)` | `Array<HTMLElement>` | Populates form elements matching field names or `data-ln-fill-as` overrides. |
| `resolveFormMethod` | `(form: HTMLFormElement)` | `String` | Determines effective HTTP method (`_method` hidden input value or `form.method`). |
| `getLocale` | `(el?: HTMLElement)` | `String` | Detects document or element BCP 47 locale tag (e.g. `"en-US"`, `"mk-MK"`). |
| `registerLocaleFallback` | `(langPrefix: String, dictionary: Object)` | `void` | Registers fallback month and day names for a language prefix (e.g. `"mk"`). |
| `getLocaleFallback` | `(lang: String)` | `Object\|null` | Retrieves registered fallback month/day dictionary for a language code. |
| `shouldInterceptLink` | `(event: MouseEvent, anchor: HTMLAnchorElement)` | `Boolean` | Checks if a link click should be intercepted by in-app SPA routers (left click, same origin, non-blank, non-download). |
| `buildUrl` | `(...segments: Array<String>)` | `String` | Joins URL path segments, stripping duplicate slashes. |
| `getHeaders` | `(customHeaders?: Object, auth?: String)` | `Object` | Compiles standard JSON headers with optional Bearer token or custom headers. |
| `parseHeaders` | `(str: String, componentName?: String)` | `Object` | Safely parses a JSON header string, returning an empty object on error. |
| `registerDataMapper` | `(name: String, mapper: { ingress: Function, egress: Function })` | `void` | Registers domain data mappers for record transformation in connectors/stores. |
| `getDataMapper` | `(name: String)` | `Object` | Retrieves a registered data mapper (or identity fallback). |
| `holdInit` | `()` | `void` | Increments the global boot holds counter to block component initialization. |
| `releaseInit` | `()` | `void` | Decrements the global boot holds counter, draining the boot queue when it reaches zero. |
| `pendingCount` | `()` | `Number` | Returns the current active boot hold count. |
| `calculateProgress` | `(rawValue: unknown, rawMax?: unknown, min?: Number)` | `Object` | Computes `{ value, min, max, clampedValue, percentage }` with numerical clamping. |
| `parseDateInput` | `(raw: unknown)` | `Date\|null` | Parses ISO strings, Unix timestamps (seconds or ms), or Date objects into a valid `Date` or `null`. A date-only `YYYY-MM-DD` is local midnight of that day (not UTC), so it round-trips through `formatDateToISO` in every timezone; a non-existent calendar date returns `null`. |
| `formatDateToISO` | `(date: Date)` | `String` | Formats a Date object to standard `YYYY-MM-DD` string. |
| `getSeparators` | `(locale?: String)` | `Object` | Extracts localized grouping and decimal separators (`{ groupSep, decimalSep, fmt }`). |
| `cleanNumericString` | `(raw: String, groupSep: String, decimalSep: String)` | `String` | Normalizes localized user numeric input by stripping currency/whitespace and standardizing decimal separator to `.`. |
| `parseNumber` | `(raw: unknown, locale?: String)` | `Number` | Parses localized numeric strings into a valid `Number` or `NaN`. |
| `formatNumber` | `(num: Number, locale?: String, options?: Object)` | `String` | Formats a number with `Intl.NumberFormat` with cached formatters and decimal limits. |
| `shouldIgnoreClick` | `(event: MouseEvent)` | `Boolean` | Returns true if click was with modifier keys (Ctrl/Meta/Shift/Alt) or non-primary mouse button (`button !== 0`). |
| `isTargetDisabled` | `(element: HTMLElement)` | `Boolean` | Returns true if element or any ancestor is disabled, has `aria-disabled="true"`, or is inside `[inert]`. |
| `isUsableTarget` | `(element: HTMLElement, action: String)` | `Boolean` | Returns true if element is connected, visible, enabled, and supports the requested action method. |
| `isEditableTarget` | `(element: HTMLElement)` | `Boolean` | Returns true if element is an `<input>`, `<textarea>`, `<select>`, or `[contenteditable]` container. |
| `ensureLocaleObserver` | `(callback: Function)` | `void` | Subscribes a callback to `MutationObserver` watching `document.documentElement` (`lang` / `dir` attribute changes). |
| `detectValueType` | `(values: Iterable<any>)` | `'number'\|'string'` | Detects if all non-empty values in a collection are finite numbers, otherwise resolves to `'string'`. |
| `compareValues` | `(a: any, b: any, type: String, locale?: String)` | `Number` | Performs type-aware null-safe comparison (-1, 0, 1) using numeric subtraction or localized `Intl.Collator`. |
| `normalizeSearchTerm` | `(raw: unknown)` | `String` | Trims and lowercases search input. |
| `tokenizeSearchQuery` | `(raw: unknown)` | `Array<String>` | Tokenizes search queries on whitespace for multi-term AND matching. |
| `matchesSearchTokens` | `(text: String, tokens: Array<String>)` | `Boolean` | Evaluates case-insensitive AND matching of tokens across text content. |
| `matchesFilterValues` | `(text: String, values: Array<String>)` | `Boolean` | Evaluates case-insensitive OR matching of active filter values. |
| `prefersReducedMotion` | `()` | `Boolean` | Returns `true` when `(prefers-reduced-motion: reduce)` matches. Read live on every call for JS-driven motion components (`motion.js`). |

### Events API

| Event | Direction | Cancelable | Description | `detail` Object |
|---|---|---|---|---|
| `ln-fill` | Emits | No | Dispatched by `lnFill` to trigger data population or reset across fillable containers. | `Object` (record data) \| `null` (reset signal) |
| `ln-core:locale-change` | Emits | No | Dispatched on `document` whenever a `lang` attribute changes anywhere in the page; `ln-date`, `ln-number` and `ln-time` re-format on it, and `ln-external-links` refreshes its hints. The language is switched by setting `lang` — never by dispatching this event. | `{}` |

---

## 4. Sub-Module Export Summary

`ln-core` re-exports infrastructure modules and pure primitives from sub-files:

- [`ln-reactive`](./ln-reactive.md) — `createBatcher`
- [`window-cache`](./window-cache.md) — `createWindowCache`
- [`ln-persist`](./ln-persist.md) — `persistGet`, `persistSet`, `persistRemove`, `persistClear`
- [`ln-hash`](./ln-hash.md) — `hashParse`, `hashGet`, `hashSet`, `hashLinkClick`, `hashSortEncode`, `hashSortDecode`, `hashFilterEncode`, `hashFilterDecode`, `resolveHashNamespace`
- [`positioning`](./positioning.md) — `computePlacement`, `measureHidden`
- [`ln-crypto`](./ln-crypto.md) — `setCryptoKey`, `getCryptoKey`, `clearCryptoKey`, `hasCryptoKey`, `deriveCryptoKey`, `encryptData`, `decryptData`
- **`attrs.js`** — `attrStr`, `attrInt`, `attrBool`, `attrList`, `defineAttrs`
- **`date.js`** — `parseDateInput`, `formatDateToISO`
- **`number.js`** — `getSeparators`, `cleanNumericString`, `parseNumber`, `formatNumber`
- **`progress.js`** — `calculateProgress`
- **`matching.js`** — `normalizeSearchTerm`, `tokenizeSearchQuery`, `parseSearchFields`, `matchesSearchTokens`, `collapseSearchParts`, `matchesFilterValues`
- **`compare.js`** — `detectValueType`, `compareValues`
- **`motion.js`** — `prefersReducedMotion`

---

## 5. Accessibility (ARIA) & Common Pitfalls

- **Sanitization & Injection:** `fillTemplate` and `fill` use `textContent` and `setAttribute` exclusively. They never assign `innerHTML`, preventing XSS vulnerabilities from untrusted record fields.
- **Common Pitfall — Untyped Serialization:** In default (untyped) `serializeForm(form)` mode, numeric inputs return strings (`"123"` instead of `123`) and single checkboxes return `["on"]` (or field value array) rather than a boolean (`true`/`false`). Pass `{ typed: true }` when submitting JSON payloads to ensure proper type coercions.

---

## 6. Flow Diagram & Lifecycle

```mermaid
sequenceDiagram
    participant App as Application / Form
    participant Core as ln-core (helpers)
    participant DOM as Component DOM / Template

    App->>Core: registerComponent('[data-ln-widget]', 'lnWidget', WidgetClass, 'ln-widget', { effects })
    Core->>DOM: childList observer tracks added/removed nodes
    Core->>DOM: shared body-level attribute observer dispatches data-ln-* mutations to effects/onAttrChange
    
    App->>Core: cloneTemplate('row-template')
    Core->>DOM: Clone <template> node
    Core-->>App: Return DocumentFragment

    App->>Core: lnFill(container, record)
    Core->>DOM: Dispatch 'ln-fill' CustomEvent
    DOM->>App: Form/Fillable handles data population
```

---

## 7. Related Components

- [`ln-helpers`](./ln-helpers.md) — Complete helper function reference for DOM and form operations.
- [`ln-reactive`](./ln-reactive.md) — Reactive state proxies and batching.
- [`ln-persist`](./ln-persist.md) — Namespaced `localStorage` persistence.
- [`guides/component-authoring`](../guides/component-authoring.md) — Guide to authoring custom components using core primitives.
