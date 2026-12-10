---
name: ln-external-links
classification: simple
status: stable
domain: frontend
summary: Automatically detects outbound links to apply security attributes (target="_blank", rel="noopener noreferrer"), accessibility hints, and telemetry events.
source: components/ln-external-links/src/ln-external-links.js
tags: [security, accessibility, telemetry, links]
---

# 🌐 ln-external-links

> **Classification:** 🟢 Simple component / Global Behavior (Layer 1 - Security & Accessibility)  
> Attaches to every `a[href]` and `area[href]` on the page. When an element's `href` host
> differs from `window.location.host`, it sets `target="_blank"`, merges `rel="noopener noreferrer"`,
> appends a `<span data-ln-external-links-hint>(opens in new tab)</span>`, and marks it with `data-ln-external-link="processed"`. When the `href` becomes internal, it removes exactly what it added.

---

## 1. Core Behavior & Responsibility

The `ln-external-links` component is an automated utility that scans and secures outbound links (`<a>` and `<area>` elements) across the page. It is located in [`components/ln-external-links/src/ln-external-links.js`](../../components/ln-external-links/src/ln-external-links.js).

*   **Outbound Detection:** Automatically checks the hostname of `http:` and `https:` links against `window.location.hostname`. Any link targeting a different domain is identified as an external link.
*   **Security Sanitization (Reverse Tabnabbing Prevention):** Appends `target="_blank"` and ensures `rel` contains `noopener noreferrer` to protect against security vulnerabilities.
*   **Accessibility Enhancement (A11y Hint):** Appends a visually hidden `<span>` marked with `data-ln-external-links-hint` for screen reader users. Its text is `(opens in new tab)`, or the page's own `data-ln-external-links-label`.
*   **Dynamic DOM:** Links added later (AJAX, templates) are decorated, and `href` changes are followed in both directions: external → internal restores the `target` and `rel` the author wrote.
*   **Telemetry Events:** Listens for global clicks on processed external links and dispatches `ln-external-links:clicked` for easy analytics integration.

> [!IMPORTANT]
> **What the component does NOT do (Orthogonality Doctrine):**
> - **Does NOT apply visual icon styling:** Adding external link visual icons is the responsibility of CSS rules.
> - **Does NOT touch editable content:** Links inside `contenteditable` (such as an `ln-editor` surface) are never decorated, so nothing is saved with the text.
> - **Does NOT block navigation or show confirmation dialogs:** Does not interrupt user actions; only dispatches telemetry events.

---

## 2. Minimal HTML Markup & Usage Variants

Works automatically on all links within `document.body` without requiring manual trigger attributes. A page that is not in English sets one attribute on `<html>` (see *Translated hint* below).

### Base HTML Markup

Before initialization (raw HTML):

```html
<div class="footer-links">
    <a href="https://google.com">Google</a>
    <a href="/about-us">Internal Link</a>
</div>
```

After processing by `ln-external-links`:

```html
<div class="footer-links">
    <a href="https://google.com" 
       target="_blank" 
       rel="noopener noreferrer" 
       data-ln-external-link="processed">
       Google
       <span data-ln-external-links-hint>(opens in new tab)</span>
    </a>
    
    <!-- Internal link remains untouched -->
    <a href="/about-us">Internal Link</a>
</div>
```

### Translated hint (pages that are not in English)

The default hint is English. Always set `data-ln-external-links-label` on `<html>` when `lang` is not `en`:

```html
<html lang="mk" data-ln-external-links-label="(се отвора во нов таб)">
```

With Blade, from the same translation files as the rest of the page:

```blade
<html lang="{{ app()->getLocale() }}" data-ln-external-links-label="{{ __('(opens in new tab)') }}">
```

A part of the page in another language can carry its own text; the nearest attribute wins:

```html
<blockquote lang="de" data-ln-external-links-label="(öffnet in neuem Tab)">
    <a href="https://example.de">Quelle</a>
</blockquote>
```

Rules:

- The text is inserted as is, so include the parentheses.
- A missing or blank value gives the default `(opens in new tab)`. The hint cannot be switched off.
- It is read when a link is decorated and when `lang` changes. Render it on the server. A page that switches language without a reload changes `lang` and the label together; changing only the label affects links decorated after it.

---

## 3. Declarative API Contract (Attributes & Events)

### Attributes Table

| Attribute | Element | Type / Values | Default | Description |
|---|---|---|---|---|
| `data-ln-external-link` | `<a>`, `<area>` | `String` | — | Stamped as `processed` on a decorated link. Authored in markup, it opts the link out of decoration. |
| `data-ln-external-links-hint` | `<span>` | `Marker` | — | Written by the component. Marks the visually hidden hint span appended inside a processed link. |
| `data-ln-external-links-label` | `<html>`, any ancestor of a link, or the link | `String` | `(opens in new tab)` | Written by the author. Text of the hint; the nearest one wins. Required in practice on pages that are not in English. |

### Programmatic JS API (`window.lnExternalLinks`)

| Method | Parameters | Return | Description |
|---|---|---|---|
| `window.lnExternalLinks.process` | `(container?: HTMLElement)` | `void` | Brings the links in a container up to date immediately. Needed only when the next line of code reads the result; otherwise it happens on the next microtask. |

### Events API

| Event | Direction | Cancelable | Description | `detail` Object |
|---|---|---|---|---|
| `ln-external-links:processed` | Emits | No | Dispatched after an external link is decorated. Not repeated when one external URL replaces another. | `{ link: HTMLElement, href: String }` |
| `ln-external-links:clicked` | Emits | No | Dispatched when a user clicks on an external link (useful for telemetry/analytics). | `{ link: HTMLElement, href: String, text: String }` |

---

## 4. CSS Styling & Behavioral Concept

The injected hint is hidden by a rule that ships in `ashlar-core.css`; no `.sr-only` utility is needed:

```scss
// components/ln-external-links/ln-external-links.scss
[data-ln-external-links-hint] {
    @include sr-only;
}
```

---

## 5. Accessibility (ARIA) & Common Pitfalls

### ARIA & Semantics

- **WCAG Compliance:** Injecting the hidden hint text fulfills WCAG guidelines by notifying screen reader users before navigating away from the current page.

### Common Pitfalls & Anti-patterns

> [!CAUTION]
> 1. **Missing core stylesheet:** Omitting `ashlar-core.css` (which carries the `[data-ln-external-links-hint]` rule) will cause the hidden hint text to render visibly on the page.
> 2. **Subdomain Links Treated as External:** Links pointing to different subdomains (e.g. `api.domain.com` vs `domain.com`) are correctly recognized as external because hostnames differ.
> 3. **English hint on a page in another language:** Without `data-ln-external-links-label` on `<html>`, a screen reader switches to English after every external link.
> 4. **Stripping the hint from `detail.text` as a string:** The text depends on the page. Remove the `[data-ln-external-links-hint]` span instead.

---

## 6. Flow Diagram & Lifecycle

```mermaid
sequenceDiagram
    autonumber
    participant DOM as Document DOM
    participant Core as ln-core
    participant JS as ln-external-links
    participant Analytics as Analytics Handler

    DOM->>Core: Page load, link added, or href changed
    Core->>JS: a[href] / area[href]

    alt external, not decorated
        JS->>DOM: target="_blank", rel="noopener noreferrer"
        JS->>DOM: Read data-ln-external-links-label (nearest, or the default)
        JS->>DOM: Append span[data-ln-external-links-hint] with that text
        JS->>DOM: data-ln-external-link="processed"
        JS->>DOM: dispatch ln-external-links:processed
    else internal, decorated
        JS->>DOM: Remove exactly what was added
    end

    Note over DOM, JS: User Interaction
    DOM->>JS: User clicks external link
    JS->>Analytics: dispatch ln-external-links:clicked { href, text }
```

---

## 7. Related Components

- [`ln-link.md`](./ln-link.md) — Makes entire DOM blocks clickable.
