---
name: ln-scrollspy
classification: simple
status: stable
domain: frontend
summary: Marks the in-page navigation link of the section currently being read with aria-current="location", from IntersectionObserver reports.
source: components/ln-scrollspy/src/ln-scrollspy.js
tags: [navigation, scroll, anchor, aria-current, landing]
---

# 🧭 ln-scrollspy

> **Classification:** 🟢 Simple component / Navigation decorator
> Put it on the list (or nav) that holds `#fragment` links. As sections scroll past, the link of the active section gets `aria-current="location"`; the host's `data-ln-scrollspy` holds the active section id.

---

## 1. Core Behavior & Responsibility

Source: [`components/ln-scrollspy/src/ln-scrollspy.js`](../../components/ln-scrollspy/src/ln-scrollspy.js), pure logic in [`scrollspy-model.js`](../../components/ln-scrollspy/src/scrollspy-model.js).

*   **Links:** every `a[href^="#"]` inside the host whose target exists. Several links may point to the same section (all are marked).
*   **Active section:** the last section (in document order) whose top has crossed the upper 40 % of the viewport. When the page bottom is reached, the last section wins even if it is short.
*   **State in the DOM:** `data-ln-scrollspy="<id>"`. Writing an id from outside activates that link; empty means none.
*   **Styling hook:** `aria-current="location"` — style `[aria-current]` instead of an `.active` class. The ashlar navbar already does (`.nav-link[aria-current]`).
*   Pairs with `ln-scroll` for smooth anchor scrolling; the two never talk to each other.

---

## 2. Minimal HTML Markup & Usage Variants

```html
<ul class="nav-menu" data-ln-scrollspy>
    <li><a href="#about" class="nav-link" data-ln-scroll>About</a></li>
    <li><a href="#work" class="nav-link" data-ln-scroll>Work</a></li>
    <li><a href="#contact" class="nav-link" data-ln-scroll>Contact</a></li>
</ul>

<!-- A second (mobile) menu can spy the same sections independently -->
<nav id="site-menu"><ul data-ln-scrollspy>…</ul></nav>
```

---

## 3. Declarative API Contract (Attributes & Events)

### Attributes Table

| Attribute | Element | Type / Values | Default | Description |
|---|---|---|---|---|
| `data-ln-scrollspy` | list / nav holding the links | `String` (section id) | `""` | Control state: id of the active section. Written by the component; write an id to activate its link, empty for none. |

### Events API

| Event | Direction | Cancelable | Description | `detail` Object |
|---|---|---|---|---|
| `ln-scrollspy:before-change` | Emits | Yes | The active section is about to change. `preventDefault()` keeps the previous one. | `{ from: string, to: string }` |
| `ln-scrollspy:change` | Emits | No | `aria-current` moved to the new section's links. | `{ from: string, to: string, link: HTMLAnchorElement \| null }` |

---

## 4. CSS Styling & Behavioral Concept

```scss
.nav-link[aria-current]:not([aria-current="false"]) { color: hsl(var(--color-primary)); }
```

Give sections `scroll-margin-top` equal to the sticky header height so anchors land below it.

---

## 5. Accessibility (ARIA) & Common Pitfalls

- `aria-current="location"` is announced by screen readers ("current location"), which a class is not.
- `destroy()` removes every `aria-current` it set.

> [!CAUTION]
> 1. **Links must be same-page fragments** (`#id`). Links to other pages are ignored.
> 2. **Do not set `aria-current` on these links yourself** — the component owns it.

---

## 6. Flow Diagram & Lifecycle

```mermaid
sequenceDiagram
    participant IO as IntersectionObserver
    participant S as ln-scrollspy
    participant DOM as Host & Links
    IO->>S: section enters top 40% zone (or last section 98% visible)
    S->>S: pickActiveSection()
    S->>DOM: set data-ln-scrollspy="<id>"
    S->>DOM: emit ln-scrollspy:before-change (cancelable)
    alt not prevented
        S->>DOM: move aria-current="location" to matching a[href="#id"]
        S->>DOM: emit ln-scrollspy:change
    end
```

---

## 7. Related Components

- [`ln-scroll`](./ln-scroll.md) — Smooth anchor scrolling for the same `#fragment` links.
- [`ln-nav`](./ln-nav.md) — Multi-page / SPA pathname-based active navigation highlighting.
- [`css/motion`](../css/motion.md) — Reading-progress bar (`scroll-progress`) paired with sticky headers.
- [`doctrine/presentation`](../doctrine/presentation.md) — Sticky `.site-header` and presentation navigation patterns.
