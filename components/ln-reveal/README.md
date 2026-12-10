# ln-reveal

> Attaches to any block or list item carrying `data-ln-reveal` and plays a one-time fade-and-rise entrance when it scrolls into view. Triggered by a shared `IntersectionObserver` (`rootMargin: 0px 0px -8% 0px`) and animated via the Web Animations API on `opacity` and `translate`, with automatic `90ms` sibling stagger (capped at `450ms`). Control state lives solely in `data-ln-reveal` (bare | `"idle"` | `"shown"`) — above-the-fold, no-JS, and reduced-motion content is never hidden.

## Markup anatomy

```html
<!-- Single block -->
<header data-ln-reveal>
	<h2>Built for longevity</h2>
	<p>Zero runtime dependencies, pure web standards.</p>
</header>

<!-- Staggered grid items (siblings entering in the same batch stagger by 90ms) -->
<ul class="cards-grid">
	<li data-ln-reveal>…</li>
	<li data-ln-reveal>…</li>
	<li data-ln-reveal>…</li>
</ul>

<!-- Re-arm from a coordinator -->
<script>el.setAttribute('data-ln-reveal', 'idle');</script>
```

## Attribute contract

| Attribute | Role | Type / Values | Default | Description |
|---|---|---|---|---|
| `data-ln-reveal` | Control state | bare \| `"idle"` \| `"shown"` | bare | Bare decides on load: already visible/above-the-fold → `"shown"` silently; below viewport → `"idle"` (armed). Write `"idle"` to re-arm. |

## Events API

| Event | Cancelable | Detail | Description |
|---|---|---|---|
| `ln-reveal:before-show` | Yes | `{ target: HTMLElement }` | Fired when an `idle` host enters the viewport. `preventDefault()` keeps it `idle`. Not fired for hosts already visible on load. |
| `ln-reveal:show` | No | `{ target: HTMLElement }` | Fired once the host transitions to `"shown"` and the entrance animation starts. |

## CSS styling & accessibility

Included in [ln-reveal.scss](./ln-reveal.scss) (bundled in `ashlar-core`):

```scss
@media screen and (prefers-reduced-motion: no-preference) {
	[data-ln-reveal="idle"] {
		opacity: 0;
	}
}
```

- **SEO & no-JS safe:** Only `data-ln-reveal="idle"` hides the element. Bare server HTML is always visible.
- **No `transform` collision:** The entrance animates the individual CSS `translate` property (`0 1.5rem` → `0 0`, `700ms`), leaving `transform` and `transition` free for hover lifts. Do not animate `translate` on the same element in project CSS.
- **Print-safe:** The armed state applies to `screen` only, so content the reader has not scrolled to still prints.
- **Reduced motion:** Under `prefers-reduced-motion: reduce`, hosts resolve directly to `"shown"` on init.

## Architecture notes

- Source: [src/ln-reveal.js](./src/ln-reveal.js), pure initial-state and stagger math in [src/reveal-model.js](./src/reveal-model.js).
- Uses one shared `IntersectionObserver` across all instances and disconnects it automatically when the watched set empties.
- `destroy()` unwatches the host and cancels any in-flight Web Animation cleanly without leaving inline styles behind.
