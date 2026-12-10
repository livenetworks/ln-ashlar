---
name: ln-reveal
classification: simple
status: stable
domain: frontend
summary: Plays a one-time fade-and-rise entrance when an element scrolls into view; content above the fold and no-JS pages are never hidden.
source: components/ln-reveal/src/ln-reveal.js
tags: [presentation, landing, animation, scroll, entrance, motion]
---

# ✨ ln-reveal

> **Classification:** 🟢 Simple component / Presentation decorator
> Fades and lifts an element in the first time it enters the viewport. SEO-safe by construction: nothing is hidden before JavaScript decides, elements already on screen at load stay put, and reduced-motion users see everything at once.

---

## 1. Core Behavior & Responsibility

Source: [`components/ln-reveal/src/ln-reveal.js`](../../components/ln-reveal/src/ln-reveal.js), pure logic in [`reveal-model.js`](../../components/ln-reveal/src/reveal-model.js).

*   **Bare host decides on load:** visible or already scrolled past → `shown` silently (no animation, no events); below the viewport → `idle` (hidden, armed).
*   **Entrance:** one shared `IntersectionObserver` (bottom margin −8 %). The entrance is a Web Animation on `opacity` and the individual `translate` property, so it never fights a card's own `transform` or `transition` (hover lifts keep working).
*   **Stagger:** hosts revealed in the same observer batch get 90 ms steps, capped at 450 ms.
*   **Once:** after `shown` the host is unobserved. Write `idle` to arm it again.
*   **Reduced motion:** everything is written `shown` at init.

---

## 2. Minimal HTML Markup & Usage Variants

```html
<header data-ln-reveal>…</header>

<ul class="cards-grid">
    <li data-ln-reveal>…</li>   <!-- siblings entering together are staggered -->
    <li data-ln-reveal>…</li>
    <li data-ln-reveal>…</li>
</ul>
```

---

## 3. Declarative API Contract (Attributes & Events)

### Attributes Table

| Attribute | Element | Type / Values | Default | Description |
|---|---|---|---|---|
| `data-ln-reveal` | any block | bare \| `"idle"` \| `"shown"` | bare | Control state. Bare: decided on load. `idle`: hidden, plays the entrance when it scrolls into view. `shown`: visible. |

### Events API

| Event | Direction | Cancelable | Description | `detail` Object |
|---|---|---|---|---|
| `ln-reveal:before-show` | Emits | Yes | Host is entering the viewport. `preventDefault()` keeps it `idle`. Not emitted for hosts already visible on load. | `{ target: HTMLElement }` |
| `ln-reveal:show` | Emits | No | Entrance started; host is `shown`. | `{ target: HTMLElement }` |

---

## 4. CSS Styling & Behavioral Concept

`components/ln-reveal/ln-reveal.scss` (in `ashlar-core`):

```scss
@media screen and (prefers-reduced-motion: no-preference) {
    [data-ln-reveal="idle"] { opacity: 0; }
}
```

Only `idle` hides. A bare attribute (server HTML, no JS) is always visible.

---

## 5. Accessibility (ARIA) & Common Pitfalls

- Content is in the DOM and in the accessibility tree the whole time; only opacity changes.
- Focus moving into an `idle` element scrolls it into view, which reveals it.

> [!CAUTION]
> 1. **Do not animate `translate` on the same element** in project CSS — the entrance owns it while it plays. `transform` is free.
> 2. **Do not reveal the hero.** Above-the-fold content stays put by design; animate it with CSS load-in keyframes if needed.

---

## 6. Flow Diagram & Lifecycle

```mermaid
sequenceDiagram
    participant IO as IntersectionObserver
    participant R as ln-reveal
    participant DOM as Host [data-ln-reveal]
    IO->>R: first observation (bare host)
    alt already visible or above viewport
        R->>DOM: set data-ln-reveal="shown" (silent)
    else below viewport
        R->>DOM: set data-ln-reveal="idle" (CSS opacity: 0)
        IO->>R: enters viewport (-8% bottom margin)
        R->>DOM: emit ln-reveal:before-show (cancelable)
        alt not prevented
            R->>DOM: set data-ln-reveal="shown" + WAAPI opacity/translate
            R->>DOM: emit ln-reveal:show
        end
    end
```

---

## 7. Related Components

- [`ln-count`](./ln-count.md) — Scroll-triggered number count-up for metrics inside revealed sections.
- [`ln-scrollspy`](./ln-scrollspy.md) — Tracks the active section in navigation as the user scrolls.
- [`css/motion`](../css/motion.md) — Scroll-driven CSS mixins (`scroll-progress`, `timeline-progress`, `scroll-lit`) and `motion-safe`.
- [`doctrine/presentation`](../doctrine/presentation.md) — Presentation markup and compositor-only animation rules.
