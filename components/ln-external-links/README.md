# ln-external-links

> Runs globally across `document.body` watching all `<a>` and `<area>` elements. When an element's `href` host
> differs from `window.location.host`, it sets `target="_blank"`, merges `rel="noopener noreferrer"`,
> appends a `<span data-ln-external-links-hint>(opens in new tab)</span>`, and marks it with `data-ln-external-link="processed"` to prevent redundant mutations.

## Markup anatomy

There is no per-link markup contract. Every `<a>` and `<area>` on the page
participates by default. A page that is not in English sets one attribute on
`<html>` — see [Translating the hint](#translating-the-hint). The "before" /
"after" view tells the rest:

```html
<!-- Before (your authored HTML) -->
<a href="https://example.com">Read more</a>

<!-- After (what ln-external-links produces) -->
<a href="https://example.com"
   target="_blank"
   rel="noopener noreferrer"
   data-ln-external-link="processed">
    Read more
    <span data-ln-external-links-hint>(opens in new tab)</span>
</a>

<!-- Internal links — no change at all -->
<a href="/dashboard">Dashboard</a>
<a href="#section-2">Jump to section</a>
<a href="mailto:hello@livenetworks.mk">Email us</a>
<a href="tel:+38970000000">Call us</a>
```

Four edits happen on each external link, in this order:

1. `target="_blank"` — opens in a new tab.
2. `rel="noopener noreferrer"` — security + privacy.
3. A `<span data-ln-external-links-hint>(opens in new tab)</span>` is appended
   inside the anchor as the last child. Sighted users see no
   change; assistive tech announces "Read more, opens in new tab"
   when the link receives focus. WCAG 2.4.4 ("Link Purpose")
   recommends this; the component does it for you. The text is English
   unless the page [translates it](#translating-the-hint).
4. `data-ln-external-link="processed"` — the marker. Click tracking
   reads it, and you can style by it.

The component remembers what it added. When the `href` becomes internal it
removes exactly that, and a `target` or `rel` you wrote yourself comes back.

Two kinds of links are left alone:

- **Links in editable content** (`contenteditable`, such as an `ln-editor`
  surface). A decoration there would be saved together with the text.
- **Links that are not `http:` or `https:`**, such as `mailto:`, `tel:` or
  `ftp:`.

### Translating the hint

The hint is read aloud in the middle of your page, so it has to be in the
page's language. Without a translation, a screen reader on a Macedonian page
says "LinkedIn (opens in new tab)". Put the text in
`data-ln-external-links-label` on `<html>` and every external link on the page
uses it:

```html
<html lang="mk" data-ln-external-links-label="(се отвора во нов таб)">
```

```html
<!-- What the component then produces -->
<a href="https://www.linkedin.com/in/example" target="_blank" rel="noopener noreferrer"
   data-ln-external-link="processed">
    LinkedIn
    <span data-ln-external-links-hint>(се отвора во нов таб)</span>
</a>
```

In a multilingual application, render it next to `lang`, from the same
translation files:

```blade
<html lang="{{ app()->getLocale() }}" data-ln-external-links-label="{{ __('(opens in new tab)') }}">
```

A part of the page in another language can carry its own text. The nearest
attribute wins, whether it is on the link itself, on a wrapper or on `<html>`:

```html
<html lang="mk" data-ln-external-links-label="(се отвора во нов таб)">
    …
    <blockquote lang="de" data-ln-external-links-label="(öffnet in neuem Tab)">
        <a href="https://example.de">Quelle</a>   <!-- "Quelle (öffnet in neuem Tab)" -->
    </blockquote>
```

| You write | The screen reader hears after the link text |
|---|---|
| nothing | `(opens in new tab)` |
| `data-ln-external-links-label="(се отвора во нов таб)"` | `(се отвора во нов таб)` |
| `data-ln-external-links-label=""` or only spaces | `(opens in new tab)` — a blank value never silences the hint |

Two things to know:

- **Write the whole text, parentheses included.** The component inserts it as is.
- **It is read when a link is decorated and when `lang` changes.** Put it in the
  HTML the server sends. A page that switches language without a reload changes
  `lang` and the label together, and every hint is refreshed. Changing only the
  label affects links decorated from then on.

### What state lives where

| Concern | Lives on | Owned by |
|---|---|---|
| Has this link been processed? | `data-ln-external-link="processed"` on the `<a>` / `<area>` | ln-external-links (writes once, reads on every pass) |
| Should it open in a new tab? | `target="_blank"` on the link | ln-external-links (writes) |
| Security / privacy posture | `rel="noopener noreferrer"` on the link | ln-external-links (writes — merges with prior `rel`) |
| Screen-reader hint | `<span data-ln-external-links-hint>` appended inside the link | ln-external-links (creates and appends) |
| Text of the hint | `data-ln-external-links-label` on `<html>`, a wrapper or the link | You (the component only reads it) |
| Click event delivery | `document.body` click delegate | ln-external-links (one listener for the whole page) |
| What was added to a link | The link's instance, `el.lnExternalLinks` | ln-external-links |
| Links added later, `href` changes | The observers `ln-core` shares between all components | ln-core |

## States & visual feedback

There is no visual state. Decoration is invisible to sighted users
(target/rel are non-rendering attributes, the hint span is hidden
by the rule shipped in `ashlar-core.css`). The "before/after" is purely the four mutations
listed above.

| Trigger | What JS does | What the user sees |
|---|---|---|
| Page load with external links in initial DOM | On `DOMContentLoaded`, every `a[href]` and `area[href]` gets an instance; the external ones are decorated | Nothing visual. Behavior change: clicks now open in new tab. |
| AJAX inserts a fragment with external links | New links get an instance, nested ones too; the external ones are decorated | Same — invisible decoration. |
| Existing link's `href` changes from internal to external | The link is decorated on the next microtask | Same — invisible decoration. |
| Existing link's `href` changes from external to internal | What the component added is removed on the next microtask | Clicks open in the same tab again, or wherever your own `target` says. |
| User clicks a processed external link | `document.body` click delegate fires `ln-external-links:clicked` on the link | Default browser navigation in a new tab. The component does NOT preventDefault — Ctrl/Cmd-click, middle-click, etc., behave normally. |
| User clicks an internal link | The link has no marker; no event dispatched | Normal navigation. |
| Screen reader navigates to a processed external link | (no JS) | Hears the link text followed by the hint: "(opens in new tab)", or the page's own `data-ln-external-links-label`. |

There are no JS-driven classes, no `aria-*` toggles, no transition or
animation. The component sets attributes, appends one span, and emits
events. Everything else is the platform.

## Attributes

There is no attribute *you* add to opt in. You author at most one,
`data-ln-external-links-label`, to translate the hint. The others are
written by the component itself; one of them doubles as an opt-out hatch.

| Attribute | On | Direction | Description |
|---|---|---|---|
| `data-ln-external-links-label` | `<html>`, any ancestor of a link, or the link | **authored by you**, read when a link is decorated | Text of the screen-reader hint. The nearest one wins. Default (missing or blank): `(opens in new tab)`. See [Translating the hint](#translating-the-hint). |
| `data-ln-external-link="processed"` | `<a>` / `<area>` | written by component, read on each pass | Idempotency marker. Set after a link is decorated. The processing function early-returns on links that already carry it. **Pre-setting it manually** in your markup makes the component skip the link entirely — the unofficial opt-out path. |
| `data-ln-external-links-hint` | `<span>` | written | Marks the visually hidden hint span appended inside a processed link. |
| `target` | `<a>` / `<area>` | written | Set to `_blank` on every external link. **Overwrites** any pre-existing `target` value. |
| `rel` | `<a>` / `<area>` | written | Merged: `noopener` and `noreferrer` are added if not already present. Pre-existing tokens (`me`, `author`, `license`, `nofollow`, `ugc`, `sponsored`) survive on the link. |

There is no `data-ln-external-links` attribute. Decoration is
unconditional; `data-ln-external-links-label` changes what the hint
says, never whether a link is decorated.

## Events

Two events bubble; neither is cancelable. Both fire on the link
itself.

| Event | Bubbles | Cancelable | `detail` | Dispatched when | Common consumer |
|---|---|---|---|---|---|
| `ln-external-links:processed` | yes | no | `{ link: HTMLAnchorElement, href: string }` | A link finishes decoration (after `target`, `rel`, hint span, and the marker attribute are all written) | Auditing / debug logging; verifying decoration coverage |
| `ln-external-links:clicked` | yes | no | `{ link, href: string, text: string }` | The user clicks anywhere inside a processed external link. `text` is `link.textContent || link.title || ''` — the visible label, falling back to the title attribute, falling back to empty string | Analytics / outbound-link tracking |

The `:clicked` event is a **notification, not a hook**. The component does not call `preventDefault()` and does not honor a consumer's `preventDefault()` on the CustomEvent. To intercept navigation, attach a click listener on the link or a parent in the **capture phase**, and `preventDefault()` the platform `click` event. The demo page shows a working interstitial.

## API

ln-external-links exposes a single function on `window`:

```js
window.lnExternalLinks.process(container)
```

| Argument | Type | Default | Description |
|---|---|---|---|
| `container` | `HTMLElement` | `document.body` | Subtree whose links are brought up to date. Links that already are stay as they are. |

You rarely need it: inserted links and changed `href`s are handled on the next
microtask. Call it when your next line reads the result. After
`el.innerHTML = '<a href="https://...">'`, `el.querySelector('a').target` is
still empty; `lnExternalLinks.process(el)` fills it in immediately. It also
works on a subtree that is not in the document yet.

## Examples

### Minimal — no consumer code at all

```html
<a href="https://example.com">Visit example.com</a>
```

That's it. Page load decorates the link. New tab opens on click. Screen
readers get the hint, in English. Zero JavaScript on the consumer side.

### Tracking external link clicks (analytics)

```js
document.addEventListener('ln-external-links:clicked', function (e) {
    const href = e.detail.href;
    const label = e.detail.text;

    // Send to your analytics tool of choice.
    if (typeof gtag === 'function') {
        gtag('event', 'click', {
            event_category: 'outbound',
            event_label: href,
            transport_type: 'beacon'
        });
    }
});
```

`transport_type: 'beacon'` is what makes the analytics call survive
the immediate `target="_blank"` navigation that follows.

### Decorating dynamically inserted markup

```js
const container = document.getElementById('content');
container.innerHTML = `
    <p>Read the <a href="https://github.com/livenetworks">source on GitHub</a>.</p>
    <p>Or visit <a href="https://example.com">example.com</a>.</p>
`;

// Option A: do nothing. The links are decorated on the next
// microtask. By the time any user can click, the links are decorated.

// Option B: force synchronous decoration. Useful if your next line of
// JS reads link.target or link.rel and needs the new value immediately.
window.lnExternalLinks.process(container);
```

The two paths are functionally equivalent for end users. Option B
exists for the rare case where a downstream snippet reads decoration
state inline.

### Confirm-before-leaving interstitial

The library does NOT ship an interstitial. The pattern composes `ln-modal` with a capture-phase click listener that intercepts navigation BEFORE `ln-external-links`' bubble-phase delegate dispatches `:clicked`. See `demo/admin/external-links.html` for the full working implementation. Three details that matter when wiring your own:

1. **Capture phase (`true` as the third arg).** ln-external-links' click delegate runs in the bubble phase. To intercept BEFORE it dispatches `:clicked`, listen in capture.
2. **Modifier keys honored.** `Ctrl`-click / `Cmd`-click / `Shift`-click / middle-click should keep their browser semantics. The early-return for those preserves user intent.
3. **`window.open` with the same `'noopener,noreferrer'` features.** Once you preventDefault, `target="_blank"` no longer applies — open the URL manually with the same security flags the link carried.

### Whitelisting an external link to NOT be decorated

Pre-set the marker in your markup:

```html
<!-- This OAuth callback link must stay in the same tab.
     Pre-marking it as 'processed' makes ln-external-links skip it. -->
<a href="https://oauth.example.com/return"
   data-ln-external-link="processed">
    Continue with Example
</a>
```

A link that arrives with the marker is yours: the component adds nothing
to it, so it gets no `target="_blank"` and no `rel="noopener noreferrer"`.
It does fire `:clicked`, because click tracking reads the same marker.
Document this hatch in your project.

### Preserving a meaningful `rel` value (microformats)

The component **merges** `noopener` and `noreferrer` into any pre-existing
`rel` token list. Authoring `rel="me"` on a personal-website link in your
bio is enough — no pre-marking required. After decoration, the link
carries `rel="me noopener noreferrer"` and the auto hint span:

```html
<!-- Before (your authored HTML) -->
<a href="https://livenetworks.mk" rel="me">Live Networks</a>

<!-- After (what ln-external-links produces) -->
<a href="https://livenetworks.mk"
   rel="me noopener noreferrer"
   target="_blank"
   data-ln-external-link="processed">
    Live Networks
    <span data-ln-external-links-hint>(opens in new tab)</span>
</a>
```

## Common mistakes

### Mistake 1 — Reading `link.textContent` for analytics and getting the hint string

```js
document.addEventListener('ln-external-links:clicked', function (e) {
    const label = e.detail.text;
    // label === "Read more (opens in new tab)" — includes the hint!
});
```

`detail.text` is `link.textContent || link.title || ''`, evaluated at
click time *after* the hint span has been appended.
`link.textContent` returns the concatenated text of all descendants,
including the hint span. If your analytics dashboard collects
`event_label`, you'll see the hint suffix on every entry.

Read the label without the hint span. Do not strip the suffix as a string:
its text depends on `data-ln-external-links-label`.

```js
const link = e.detail.link;
const labelOnly = Array.prototype.filter.call(link.childNodes, function (n) {
    return !(n.nodeType === 1 && n.hasAttribute && n.hasAttribute('data-ln-external-links-hint'));
}).map(function (n) { return n.textContent; }).join('').trim();
```

### Mistake 2 — Calling `preventDefault()` on `:clicked` and expecting the navigation to stop

```js
// WRONG — this does nothing.
document.addEventListener('ln-external-links:clicked', function (e) {
    if (someCondition) e.preventDefault();
});
```

`:clicked` is a CustomEvent, not the platform `click`. It fires
*after* the click delegate's `closest('a, area')` resolution but
within the same handler — the platform's default action (navigation)
is governed by the original `click`, not by your CustomEvent's
`defaultPrevented`. ln-external-links does not call `preventDefault()`
on the click and does not check `defaultPrevented` on the event it
emits.

To intercept the navigation, attach a click listener on the link
or on a parent in the **capture phase**, and `preventDefault()` the
real `click` event. See the "Confirm-before-leaving interstitial"
example above.

## Loading & Development

### 1. In-Bundle (Standard Integration)

To load `ln-external-links` as part of the unified Ashlar library, include the main bundle in your HTML document:

```html
<script src="dist/ashlar.iife.js" defer></script>
```

When loaded via the main bundle, the component automatically initializes and registers itself, listening for DOM mutations to scan and attach to matching elements.

### 2. Standalone (Zero-Dependency IIFE)

If you only need the external links auto-decoration functionality without the rest of the Ashlar suite, you can load the compiled standalone IIFE version:

```html
<script src="components/ln-external-links/ln-external-links.js" defer></script>
```

This self-contained script executes immediately and sets up the necessary hooks and global initializer `window.lnExternalLinks` without requiring any external dependencies.

### 3. Source & Development Path

*   **Active Development Source:** [components/ln-external-links/src/ln-external-links.js](./src/ln-external-links.js) — The authoring source code containing the ES module implementation. Any new features, bug fixes, or behavioral changes must be written here.
*   **Compiled Standalone:** [components/ln-external-links/ln-external-links.js](./ln-external-links.js) — The compiled distribution file generated from the source code during the build process. Do not edit this file directly.

## Related

- **`@mixin ln-icon`** is unused here — there's no icon decoration on
  external links by default. If you want a "↗" indicator, add it in
  project SCSS via `a[data-ln-external-link="processed"]::after`.
- **`[data-ln-external-links-hint]`** (`components/ln-external-links/ln-external-links.scss`) — the
  visually-hidden rule for the appended hint span. It ships in
  `ashlar-core.css`; no `.sr-only` utility is needed.
- **[`ln-modal`](../ln-modal/README.md)** — the demo page composes
  `ln-modal` with this component to show a "leaving the site"
  interstitial. The composition is project code, not library code;
  see the "Confirm-before-leaving interstitial" example.
- **Cross-component principles:** [`docs/architecture/data-flow.md`](../../docs/architecture/data-flow.md)
  — ln-external-links sits OUTSIDE the four-layer data flow. It is
  not Data, Submit, Render, or Validate. It decorates links that are
  already on the page; the data flow story does not apply.

---

## 🔧 Internals

Source: `components/ln-external-links/src/ln-external-links.js`. An ordinary `registerComponent` component whose selector is `a[href], area[href]`, so it has one instance per link and no opt-in attribute. `ln-core` supplies the rest: added and removed links, `href` changes (`onAttributeChange`), boot holds, and dev-time validation of `ATTRIBUTES`.

### "External" test

`_isExternal(link)`: not `isContentEditable`, protocol `http:` or `https:`, and `hostname !== window.location.hostname`. A subdomain (`app.example.com` on a page served from `example.com`) counts as external — hostname equality is exact, not suffix-based. Port and scheme differences do not affect `hostname`, so `https://host:8443` vs `https://host` counts as the same host.

The protocol check also keeps the component independent of `ln-obfuscator`. A ROT-encoded URL (`uggcf://…`) is not `https:`, so it is ignored until it is decoded, whichever of the two runs first.

`isContentEditable` is read when the link is seen or its `href` changes. Turning `contenteditable` on or off later does not revisit its links.

### Instance

`sync()` runs on construction, on every `href` change and from `.process()`. It compares the "external" test with `this._added`:

- **External, nothing added** → `_decorate()`:
  1. Marker already present → return. It was authored, so the link is opted out.
  2. `this._added` records the previous `target`, the `rel` tokens that were missing, and the hint span.
  3. `target = '_blank'`; `noopener` and `noreferrer` join the existing `rel` tokens (`me`, `nofollow`, etc.).
  4. The hint span is appended as last child, its text resolved by `_hintText(link)`.
  5. The marker is written and `ln-external-links:processed` dispatched (bubbles, not cancelable).
- **Not external, something added** → `_restore()` undoes exactly what `_added` recorded.
- **Otherwise** → nothing. One external URL replaced by another keeps its decoration and fires no second `:processed`.

`destroy()` is `_restore()` plus removal of the instance. `ln-core` calls it when a link leaves the document, so a link that is inserted again is decorated again and fires `:processed` again.

### Click delegation

One delegate on `document.body`, resolving `e.target.closest('a, area')`. No `preventDefault()` — the browser's default action and all modifier-key semantics (Ctrl/Cmd/middle/Shift-click) pass through untouched. Firing of `:clicked` is gated on the `processed` marker, **not** a fresh `_isExternalLink` re-check — a link pre-marked `processed` in markup (the opt-out hatch) fires `:clicked` even if it's actually internal. `detail.text` reads `link.textContent`, which includes the appended hint span text.

### Accessibility

`_hintText(link)` resolves the text: `link.closest('[data-ln-external-links-label]')`, otherwise `<html>`, otherwise the attribute's declared `fallback`. The explicit step to `<html>` is for detached subtrees passed to `.process()`, where `closest()` cannot reach it. A blank value resolves to the fallback.

The attribute itself is not observed: it usually sits on `<html>`, outside the shared observer's `<body>`. The hints are refreshed on `ln-core:locale-change`, the event `ln-core` fires when `lang` changes (`ln-date`, `ln-number` and `ln-time` use the same one).

This is the *declarative attribute string* form of the display-text doctrine ([DOCTRINE.md §4](../../DOCTRINE.md)), as in `data-ln-date-label`. The English string in the source is the failsafe.

### Cross-component coordination

None. The component names no other component. `ln-ajax` and data-loading components do not signal it when they inject markup; new links reach it through the shared observer. `ln-obfuscator` reads the hint marker, to leave the hint readable inside an obfuscated container, and writes nothing here.
