# 📜 Ashlar Engineering & Component Authoring Doctrines

> **Official Engineering Standards and Architectural Doctrines for Ashlar**  
> This document defines the mandatory design principles, state management models, event contracts, and authoring guidelines for both human developers and AI assistants.

> [!TIP]
> **Presentation & Marketing Websites:** For guidelines, fluid typography, bento grids, and semantic rules specific to public marketing and presentation pages, see [PRESENTATION-DOCTRINE.md](PRESENTATION-DOCTRINE.md).

---

## 🏛️ 1. Three-Layer Architecture

Ashlar applications are strictly structured into three distinct layers:

```
┌─────────────────────────────────────────────────────────┐
│ Layer 2: Coordinator (Project UI Wiring & Mediator)     │
│ (Catches UI triggers, dispatches request events, bridges)│
└───────────────────────────┬─────────────────────────────┘
                            │ CustomEvents / setAttribute
┌───────────────────────────▼─────────────────────────────┐
│ Layer 1: Component (Reusable Data & DOM Layer)          │
│ (Manages internal DOM, state observer, emits events)    │
└───────────────────────────┬─────────────────────────────┘
                            │ Native APIs / Core Helpers
┌───────────────────────────▼─────────────────────────────┐
│ Layer 3: Ashlar Core                                 │
│ (ln-core primitives, fill(), buildDict, interceptors)   │
└─────────────────────────────────────────────────────────┘
```

* **Layer 1: Component (Reusable Data & DOM Layer):** Manages internal component DOM, `MutationObserver` state, CRUD operations, and ARIA attributes. Components with non-trivial domain/algorithmic logic follow the **Two-Tier Archetype** (`src/{name}-model.js` + `src/ln-{name}.js` — see [`docs/architecture/component-coding-standards.md`](docs/architecture/component-coding-standards.md)). Components **MUST NOT** open modals, show toasts, or read external forms directly.
* **Layer 2: Coordinator (Project UI Wiring & Mediator):** Catches UI triggers (clicks, form submits), dispatches request events, bridges attributes across components, and reacts to notification events (toasts/modals).
* **Layer 3: Ashlar Core:** Low-level primitives (`ln-core`), DOM utilities (`fill()`, `buildDict()`, `interceptValueProperty()`), and base component prototypes.

---

## ⚖️ 2. Simple Components vs. Coordinators (Command & Query Separation)

* **Simple Components** (e.g. `ln-toggle`, `ln-modal`, `ln-toast`, `ln-validate`, `ln-search`, `ln-table`):
  Must remain completely isolated, managing only their own DOM state and ARIA properties. They have **zero awareness** of other components.
* **Coordinators** (e.g. `ln-table-coordinator`, `ln-data-coordinator`, `ln-ui-coordinator`):
  Listen to events bubbling from simple components and orchestrate state across components strictly via `setAttribute` or request events.
* **Present Children Only:**
  A coordinator over **independent participants** (`ln-data-coordinator` over store / connector / queue, `ln-ui-coordinator`) works with whichever children are present, including none. An absent child is a topology, not an error: nothing is dispatched to it and nothing is awaited from it. The exception is a coordinator **defined by** its children (`ln-accordion` over `ln-toggle`): without them it has nothing to coordinate, so it requires them.
* **Commands (Mutations):**
  Coordinators **MUST NOT** call prototype mutation methods directly (e.g. `el.lnProfile.create()`). They **ALWAYS** dispatch request events (e.g. `ln-profile:request-create`).
* **Queries (Reading State):**
  Coordinators **MAY** read component state properties directly (e.g. `el.lnProfile.currentId`).
* **Component Isolation & Zero Sibling Imports:**
  Components **NEVER** import or reference sibling components. Communication is 100% event-driven via CustomEvents (`{ bubbles: true }`) or attribute bridging by coordinators.
* **A Component Cleans Up Only After Itself:**
  A component **NEVER** removes or undoes what a sibling wrote to repair the sibling's result. If that result is wrong at some moment, the sibling's own rule is wrong; fix it there. Two components on one element must give the same result in any load order. *Named exception, read-only:* `ln-obfuscator` skips `[data-ln-external-links-hint]` so that the hint stays readable.
* **The 2-Consumer Lifting Rule:**
  If a pure algorithm, parsing logic, or math formula is needed by 2 or more distinct components (e.g. `calculateProgress`, `parseDateInput`, `formatNumber`, `matchesSearchTokens`), it **MUST** be lifted centrally into `ln-core` sub-modules (`progress.js`, `date.js`, `number.js`, `matching.js`, `compare.js`) rather than cross-imported between components.
* **No Speculative Code (Definition of Done):**
  Functions enter a model **only if the DOM shell or system already actively calls them** — never for hypothetical "might be needed" utilities. Uncalled or dead functions are strictly forbidden.
* **Lightweight Route & Feature Coordinators (Zero-Class UI Wiring):**
  Application-level route and feature coordinators (wiring URLs, stores, forms, and buttons) **MUST NOT** be authored as heavy pseudo-classes (`function MyCoordinator`, `prototype`, `mount()`, `unmount()`). They are written as lean, declarative IIFE event mediators (~20–60 lines) that query state (URL params, store), dispatch `ln-fill` or request events, and react to store/table lifecycle events (see [`docs/architecture/coordinator.md`](docs/architecture/coordinator.md)).
* **Deterministic DOM vs. Phantom Race Conditions (Zero React/V-DOM Mindset):**
  Coordinators are pure event mediators that react *only* to native or custom DOM events bubbling from child elements. Because an event can bubble *only* from an element that is already physically created, attached, and initialized in the live DOM, "unmounted component race conditions", "render-phase timing gaps", and "phantom lifecycle states" common in Virtual-DOM frameworks (React/Vue) are **physically impossible** in Ashlar. AI agents and reviewers MUST NOT evaluate Ashlar with React/SPA priors or pollute coordinators and application code with speculative defensive guards (`if (!el) return;`, duplicate fallbacks, paranoid state flags). Defending against impossible DOM states directly violates the **No Speculative Code** doctrine.

---

## 🔄 3. Attribute Bridge Pattern & Observable Single Source of Truth

> **Core Axiom:** *The DOM is the public/observable state surface (Control Plane), while JS maintains implementation state and local-first application data.*

* **DOM as Public Control Plane:** Every `data-ln-*` attribute on a component's own host element — configuration as much as control state (open/closed, active tab, sort direction, search term, page offset, validation state, window size, stale threshold, or any other authored/written value) — is observed by the one shared attribute observer `ln-core` installs on `document.body` (named exceptions: `ln-progress`, reading its parent; `<html lang>`, watched separately by `ensureLocaleObserver`). The attribute in the DOM is the **Single Source of Truth**: a component never keeps a private mirror of a value it also writes to, or reads from, an attribute — it reads the DOM live (`defineAttrs`) and reacts to the shared observer's dispatch (`effects` / `onAttrChange`, or `observeAttributes` for a component that owns its own lifecycle). **Because there is no global mutable state tree, the blast radius of any state bug is strictly contained to the individual component.**
* **Separation of Control State vs. Implementation State:**
  1. **Public Control State (DOM Attributes):** Observable, inspectable in DevTools, and mutable via standard DOM APIs (`setAttribute`).
  2. **Application Data Layer (`ln-data-store` + IndexedDB):** Row caches, record sets, sync queues, and conflict metadata live in Layer 3 storage, never serialized as DOM attribute strings.
  3. **Operational Mechanics (JS Memory):** In-flight promises, `AbortController` handles, `MutationObserver` instances, query generations (`queryGen`), and render batching queues (`createBatcher`) are runtime implementation mechanics managed in JS memory.
* **Instant DOM Attribute Writes:** Prototype methods and input controls **MUST** write state directly to target DOM attributes via `setAttribute` (e.g. `this.dom.setAttribute('data-ln-toggle', 'open')`, `target.setAttribute('data-ln-search', input.value)`).
* **Attributes Are Set From Outside; Runtime Status Stays Private:** A `data-ln-*` attribute holds state that can be **set from outside** — by the author, a coordinator, or `setAttribute` — and the component obeys it: open/close, sort direction, active tab, an explicit connect/disconnect command. The in-between status a component only **observes** while it works (`connecting`, `open`/`closed` of a connection, `loading`, `uploading`, `dragover`) is private JS state, never an attribute: writing `connected` into an attribute would not connect anything. The component announces each status change with an event; whoever listens — typically the coordinator — decides how to show it (a toast, a debug line, a red/yellow/green chip).
* **State Lives in Attributes, Never in Classes:** State that can be set from outside goes to `data-ln-*` attributes only — never to a CSS class. Classes belong to the replaceable visual layer (theme, Tailwind); a class set admits impossible combinations; and the core observer reacts to attribute names, not classes. Two forms, as in the platform:
  - mutually exclusive values → valued attribute: `data-ln-sort-state="asc"`
  - independent boolean → bare attribute: `data-ln-{name}-{flag}`

  Page-level state on `<body>` (scroll lock and similar) follows the same rule. Hiding uses the native `hidden` attribute, never a class.
  - *Transient-class exception:* a class is allowed only when the same code adds and removes it within one animation cycle (`requestAnimationFrame`, or right before the node is removed) **and** nothing reads it back (`classList.contains`). The one library case is `ln-toast`'s `.ln-enter` / `.ln-out`. Anything that outlasts one animation cycle is not a transition: it is either state set from outside (attribute) or runtime status (private, announced by events).
* **Attribute-Reaction Debouncing:** When a component's own reaction to an attribute change performs debounced work (fetches, heavy renders), the debounce lives inside that reaction — declared via `effects` / `onAttrChange` in `registerComponent`, or inside an `observeAttributes` handler for a component that owns its own lifecycle — never in the writer's input event handler. See §8 for the one library-shipped case of input-layer debounce ownership (`ln-api-connector`'s query debounce). Programmatic resets or `0ms` debounces execute instantly, with no artificial delay.
* **Typed Attribute Contracts & Closed Taxonomy:** Every component MUST explicitly declare its attribute contract via an `ATTRIBUTES` map passed to `registerComponent` and `attrSpec()`. Each entry defines:
  - `type`: Strict type from the closed taxonomy (`'enum'`, `'integer'`, `'float'`, `'boolean'`, `'string'`, `'list'`, `'json'`, `'trigger'`, `'marker'`).
  - `values`: Array of permitted string literals for `'enum'` attributes (e.g. `['open', 'close']`).
  - `fallback`: Default value returned when attribute is absent or malformed.
  - `min` / `max`: Boundary constraints for numeric types (`'integer'`, `'float'`).
  - `description`: Clear, human-readable documentation of the attribute's purpose and valid values.
* **Auto-Inferred Readers (`attrSpec`):** When `read` is omitted in an attribute spec, `attrSpec()` automatically infers the reader parser from `type` (`attrInt`, `attrFloat`, `attrBool`, `attrEnum(entry.values, entry.fallback)`, `attrJson`, `attrStr`).
* **Dev-Time Type Validation & Zero Production Overhead:**
  - In development mode (`window.lnDebug` active or `[data-ln-debug]` present in DOM), `validateAttrValue` checks all attribute mutations and initial DOM values against the declared `type` and `values` contract, emitting descriptive console warnings with component tags and expected constraints.
  - In production mode, attribute iteration and validation checks are completely bypassed via the `hasActiveDebug()` fast-path gate.
* **Automated Schema Synchronization:** Whenever component attributes are added or modified, run `npm run sync:ln-schemas` to synchronize `.schema.json` files and the centralized attribute catalog. Run `npm run sync:ln-schemas:check` in CI to ensure 100% contract compliance. Per-component `.schema.json` files preserve strict component-scoped types (e.g., `data-ln-value` is `float` on `ln-number` and `string` on `ln-date`), while global IDE metadata (`ashlar.html-data.json`, `web-types.json`) intentionally widens shared attribute names across components.
* **Forbidden ("Checkbox Hack"):** Using `<input type="checkbox">` for toggle state is strictly forbidden (breaks `MutationObserver`, teleportation, ARIA semantics, and encapsulation).

---

## 🎨 4. HTML Template System & Zero JS Display Text

* **HTML-First DOM Structure:** Component DOM structures belong in `<template data-ln-template="...">` in HTML, cloned via `cloneTemplate()` and populated via `fill()`. Never build DOM trees via `createElement` chains in JS.
  * *Micro-Component Exception:* Behavioral button decorators (e.g. `ln-confirm`) are exempt from `<template>` cloning to avoid over-engineering. They use Two-Element Mode (`data-ln-confirm-idle`/`data-ln-confirm-active`) or declarative attribute strings (`data-ln-confirm="..."`). Hardcoded JS strings are strictly developer failsafes.
* **Zero Display Text in JS:** Hardcoded UI text/labels in JS are strictly forbidden. Translatable text lives in `<ul hidden><li data-{component}-dict="key">...</li></ul>` (read via `buildDict()`) or relies on browser `Intl` APIs (`Intl.DateTimeFormat`, `Intl.NumberFormat`).
  * *Measurement Units Fallback Exception:* Standardized, universal technical/measurement unit symbols (e.g. byte units `'B'`, `'KB'`, `'MB'`, `'GB'`, time units `'ms'`, `'s'`) are permissible as built-in runtime fallback defaults when a custom translation dictionary entry is absent, provided that dictionary lookup (`dict['unit-kb']`) is always attempted first.
* **Semantic HTML5 & Accessibility First:**
  * **Dates & Times:** MUST use `<time datetime="...">` with `data-ln-date` or `data-ln-time` (e.g. `<time datetime="2026-07-25" data-ln-date="long">2026-07-25</time>`).
  * **Numbers & Totals:** MUST use semantic inline tags (`<strong>`, `<b>`, `<data value="...">`, `<td>`) with `data-ln-number`.
  * **Controls & Actions:** MUST use `<button type="button">` / `<button type="submit">`, `<label>`, `<fieldset>`, `<legend>`.
  * **Structural Lists vs. Editorial Prose:** `<ul>` and `<ol>` are clean UI primitives by default (`list-style: none`, `margin: 0`, `padding: 0`) for repeating components (menus, tabs, chips, accordions, button groups). Editorial text lists with bullet discs, decimal numbers, and vertical rhythm are opt-in and live strictly within `.prose` (`@include prose`).
* Machine-readable attributes (`datetime`, `data-ln-value`) **MUST** be preserved for screen readers and ARIA accessibility while visible text content is formatted dynamically according to locale.

---

## ⏱️ 5. Lifecycle Events, Detail Guards & Async Invariants

* **Paired Events:** Components emit cancelable `ln-{name}:before-{action}` before state changes, and post-fact bubbling `ln-{name}:{action}` after state changes.
  ```js
  // 1. Before event (cancelable)
  const beforeEvt = new CustomEvent('ln-modal:before-open', { cancelable: true, bubbles: true, detail: { modalId } });
  if (!this.dom.dispatchEvent(beforeEvt)) return;

  // ... state change ...

  // 2. After event (bubbling)
  this.dom.dispatchEvent(new CustomEvent('ln-modal:open', { bubbles: true, detail: { modalId } }));
  ```
* **Detail Guard Pattern:** Always check `e.detail && e.detail.prop` when listening to external events:
  ```js
  element.addEventListener('ln-search:change', function (e) {
    if (!e.detail || typeof e.detail.value === 'undefined') return;
    // Handle verified search query
  });
  ```
* **Async Lifecycle & Cancellation Protocol:**
  Any component performing asynchronous operations (`fetch`, IndexedDB transactions, streaming, network queues, debounced timers) MUST adhere to the **Destroyed Component Invariant**:
  - **Zero Post-Destroy Side Effects:** A destroyed component MUST NOT mutate the DOM, MUST NOT dispatch state updates or CustomEvents, and MUST NOT commit asynchronous results.
  - **No `:destroyed` Event:** Components do not emit a `ln-{component}:destroyed` lifecycle event. A teardown signal, if one is ever needed, is published by whoever tears down (router/coordinator), never by the dying component.
  - **Explicit Cancellation on Teardown:** The component MUST manage an active `AbortController` (or equivalent cancellation handle). When `destroy()` is called:
    1. In-flight network requests MUST be aborted immediately (`this._abortController.abort()`).
    2. Active timers/intervals MUST be cleared (`clearTimeout` / `clearInterval`).
    3. Outstanding pending receipts/promises MUST be rejected or safely discarded.
  - **Generation Tracking (`queryGen`):** Data-consuming components (`ln-table`, `ln-list`, `createWindowCache`) MUST track request generation counters (`queryGen` / `requestId`) to silently drop stale asynchronous responses that arrive after a subsequent reset or query transition.
* **`destroy()` Removes Every Trace:** Teardown removes everything the component made. The test: *would this exist if the component had never run?* If not, it goes — ARIA it set (`aria-busy`, `aria-expanded`), attributes and classes it added, DOM nodes it created, listeners, timers, observers, in-flight requests. This includes traces on **foreign** elements: `aria-expanded` left on external `[data-ln-toggle-for]` triggers after the panel is destroyed is an accessibility bug.
  - *Authored attribute edge:* an attribute the author wrote (e.g. `data-ln-toggle`) stays, with its current value. The component stops managing it; it neither deletes it nor restores the authored value.

---

## 🔒 6. Local Encapsulation vs. Window-Level Coordinators

* **Local Multi-Instance Isolation:** Components that can be instantiated multiple times on a page (`form`, `ln-validate`, `ln-autosave`, `ln-accordion`, `ln-tabs`) are strictly self-contained. The validator (`ln-validate`) operates as an encapsulated child of its parent `<form>`. Multiple instances or forms on the same page operate completely independently.
* **Window-Level Scope Boundary (`ln-ui-coordinator`):** Window-level coordinators manage only shared, window-wide UI services (hash routing for modals `#modal-id`, toast dispatching, global AJAX success/error toast mediation, upload notifications). They **MUST NEVER** couple with, inspect, or manage internal validation/submission state of local forms or components.
* **Cross-Component Invariants:** Any invariant that spans multiple autonomous components (e.g. ensuring Component A and Component B cannot be active simultaneously) **MUST** be explicitly managed via event coordination by a coordinator layer, never by the components themselves. Components remain blind to their siblings.

---

## 🛡️ 7. UI/UX Confirmation & Gating Guidelines

* **Single-Element Actions (`ln-confirm`):** The `ln-confirm` component (in-place two-click confirmation) is strictly reserved for **single-element, low-impact actions** (e.g. deleting a single table row, archiving a single document). It must never be used for complex or high-risk actions. Prefers Two-Element Mode (`data-ln-confirm-idle`/`data-ln-confirm-active`) for HTML-first clarity.
* **Bulk Actions & High-Impact Operations (`ln-modal`):** For actions that affect multiple items simultaneously (e.g. bulk deleting selected tenants, batch status updates) or actions with major side effects, using in-place `ln-confirm` is strictly forbidden. Instead, a confirmation modal (`ln-modal`) **MUST** be shown listing affected resources, impact summary, and explicit "Confirm" / "Cancel" actions.
* **Email & Contact Protection (Anti-Harvesting):** Publicly authored contact email addresses (`mailto:`) and telephone numbers (`tel:`) in HTML shells, footers, headers, and contact cards **MUST** be protected with `ln-obfuscator` (`data-ln-obfuscator`) by default to prevent crawler spam harvesting, unless the developer or prompt explicitly requests raw/unobfuscated output. E.g. `<a data-ln-obfuscator href="znvygb:pbagnpg@rknzcyr.pbz">pbagnpg@rknzcyr.pbz</a>`.

---

## 🎨 8. Visual Layer vs. Functional Layer Separation & Search Rules

* **Separation of Concerns:** Clearly separate visual styling (HTML chrome/wrappers and CSS classes, e.g. `.pills`, `.collapsible`) from functional JS triggers (`data-ln-*` attributes). Visual markup classes are recommended globally as design standards even if JS logic is absent.
* **Styling `data-ln-*` Attributes:** `data-ln-*` attributes — hooks and state alike — are ordinary styling targets. Ashlar styles them through tokens (e.g. `[data-ln-sort][data-ln-sort-state="asc"]` in `theme/components/_sort.scss`). Project CSS may override any of it freely.
* **CSSOM Performance & Selector Matching:** To eliminate browser style invalidation storms during high-frequency DOM mutations, SCSS stylesheets strictly observe four authoring invariants: (1) compound `:has()` consolidation via `:is(...)` within container mixins, (2) natural CSS source-order cascade over negative `:not(:has())` inversions, (3) CSS Logical Properties (`padding-inline`, `margin-inline`) for spacing mixins, and (4) direct-child scoping (`> a`) for container indicator states. Full doctrine: [`docs-mcp/doctrine/scss-architecture.md`](docs-mcp/doctrine/scss-architecture.md).
* **Search Debounce:** Debounce is owned by `ln-api-connector` via `data-ln-api-connector-query-debounce` — see `components/ln-api-connector/README.md` for the full contract.

---

## 📖 9. Extended Doctrine Reference & Sub-Doctrines

For deep-dive technical specs on specific domains, consult the sub-doctrines in [`docs-mcp/doctrine/`](docs-mcp/README.md):

* 🧩 **[JS Component Model Doctrine](docs-mcp/doctrine/js-component-model.md)** — Lifecycle hooks, shadow-free encapsulation, and Proxy traps.
* 🏷️ **[HTML Markup Rules](docs-mcp/doctrine/html-markup-rules.md)** — Template cloning, accessibility ARIA patterns, and micro-component specs.
* 🌊 **[Data Flow Architecture](docs-mcp/doctrine/data-flow.md)** — Event propagation, request-event dispatching, and CQS flows.
* 🗄️ **[Data Layer Doctrine](docs-mcp/doctrine/data-layer.md)** — Stores, IndexedDB persistence, HTTP connector contracts, and offline caching.
* 🎨 **[SCSS Architecture Doctrine](docs-mcp/doctrine/scss-architecture.md)** — Mixin scoping, BEM naming, tokens, and theme layers.
* 🧠 **[Engineering Mindset & Philosophy](docs-mcp/doctrine/mindset.md)** — Philosophical foundations of Ashlar's DOM-first approach.
