# ln-scrollspy

> Attaches to a navigation list or container (`<ul>`, `<nav>`) carrying `data-ln-scrollspy` that holds in-page fragment links (`a[href^="#"]`). Observes the target sections via `IntersectionObserver` (top 40% viewport band plus bottom-of-page fallback) and marks every link pointing to the active section with `aria-current="location"`. Control state lives solely in `data-ln-scrollspy="<section-id>"` — zero `.active` class coupling, zero scroll listeners, and zero URL hash mutations.

## Markup anatomy

```html
<!-- Pairs naturally with ln-scroll for smooth anchor scrolling -->
<ul class="nav-menu" data-ln-scrollspy>
	<li><a href="#about" class="nav-link" data-ln-scroll>About</a></li>
	<li><a href="#features" class="nav-link" data-ln-scroll>Features</a></li>
	<li><a href="#contact" class="nav-link" data-ln-scroll>Contact</a></li>
</ul>

<!-- A second (mobile) menu can spy the same sections independently -->
<nav id="site-menu">
	<ul data-ln-scrollspy>
		<li><a href="#about" data-ln-scroll>About</a></li>
		<li><a href="#features" data-ln-scroll>Features</a></li>
		<li><a href="#contact" data-ln-scroll>Contact</a></li>
	</ul>
</nav>
```

## Attribute contract

| Attribute | Role | Type / Values | Default | Description |
|---|---|---|---|---|
| `data-ln-scrollspy` | Control state | `string` (section `id`) | `""` | Active section `id`. Updated by the component as sections scroll past; write an `id` externally to activate its link(s), or `""` to clear. |

## Events API

| Event | Cancelable | Detail | Description |
|---|---|---|---|
| `ln-scrollspy:before-change` | Yes | `{ from: string, to: string }` | Fired before the active section changes. `preventDefault()` retains the previous active section. |
| `ln-scrollspy:change` | No | `{ from: string, to: string, link: HTMLAnchorElement \| null }` | Fired after `aria-current="location"` moves to the new section's link(s). |

## CSS styling & accessibility

- **Style via ARIA, not `.active`:** Ashlar's presentation navbar already styles `.nav-link[aria-current]:not([aria-current="false"])`.
- **Sticky header offset:** Give target `<section id="...">` elements `scroll-margin-top` matching your sticky header height so anchor jumps land cleanly below the bar.
- **Screen readers:** `aria-current="location"` is natively announced as the current page location. Do not manually set `aria-current` on spied links; the component owns it and cleans it up on `destroy()`.

## Architecture notes

- Source: [src/ln-scrollspy.js](./src/ln-scrollspy.js), pure fragment parsing and active-section selection in [src/scrollspy-model.js](./src/scrollspy-model.js).
- Uses two `IntersectionObserver`s per host: one with `rootMargin: '0px 0px -60% 0px'` (top 40% reading zone) and one watching the final section (`threshold: [0.98, 1]`) so short footer/contact sections still activate at the bottom of the page.
- Completely decoupled from `ln-scroll` and `ln-nav`: `ln-scrollspy` never scrolls the page and never touches `location.hash`.
