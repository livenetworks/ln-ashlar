# ln-marquee

> Attaches to a `<ul>` or `<ol>` carrying `data-ln-marquee` inside a clipping parent (`overflow: hidden`) and turns it into a seamless, infinite horizontal ticker. JavaScript measures one set of `<li>` items via `ResizeObserver` and appends `aria-hidden="true"` `inert` clones until the track covers its container at least twice; all motion runs in CSS on the compositor thread. Control state lives solely in `data-ln-marquee` (`"running"` | `"paused"`) — zero JS scroll loops, zero state mirrors, and full reduced-motion fallback.

## Markup anatomy

```html
<!-- Parent clips overflow: hidden -->
<aside id="skills-band" aria-label="Core capabilities">
	<ul data-ln-marquee>
		<li>Cybersecurity</li>
		<li>ISO/IEC 27001</li>
		<li>Software architecture</li>
		<li>Cloud infrastructure</li>
	</ul>
</aside>

<!-- Start paused (resume later by writing data-ln-marquee="running") -->
<ul data-ln-marquee="paused">
	<li>Partner A</li>
	<li>Partner B</li>
</ul>
```

## Attribute contract

| Attribute | Role | Type / Values | Default | Description |
|---|---|---|---|---|
| `data-ln-marquee` | Control state | `"running"` \| `"paused"` | `"running"` | Track playback state. A bare host becomes `"running"` once decorative copies are appended. |

Cloned items automatically receive `data-ln-marquee-clone`, `aria-hidden="true"`, and `inert`, and have any `id` attributes stripped.

## Events API

| Event | Cancelable | Detail | Description |
|---|---|---|---|
| `ln-marquee:before-pause` | Yes | `{ target: HTMLElement }` | Fired when `"paused"` is written. `preventDefault()` keeps the track running. |
| `ln-marquee:pause` | No | `{ target: HTMLElement }` | Fired after the track pauses. |
| `ln-marquee:before-resume` | Yes | `{ target: HTMLElement }` | Fired when `"running"` is written. `preventDefault()` keeps the track paused. |
| `ln-marquee:resume` | No | `{ target: HTMLElement }` | Fired after the track resumes. |

## CSS custom properties & styling

Included in [ln-marquee.scss](./ln-marquee.scss) (bundled in `ln-ashlar-core`):

| Custom property | Default | Purpose |
|---|---|---|
| `--ln-marquee-duration` | `40s` | Duration of one full `-50%` loop cycle. |
| `--ln-marquee-gap` | `0px` | Trailing space after every item (`margin-inline-end`). |

- **Never use CSS `gap` on `[data-ln-marquee]`:** The track translates by `-50%`; spacing must live inside each item via `--ln-marquee-gap` so the seam never jumps.
- **Hover, focus & reduced motion:** Automatically pauses on `:hover` and `:focus-within` (WCAG 2.2.2). Under `prefers-reduced-motion: reduce`, the component stays inert and CSS wraps the original items as a normal list.

## Architecture notes

- Source: [src/ln-marquee.js](./src/ln-marquee.js), pure set-count calculation in [src/marquee-model.js](./src/marquee-model.js).
- Measures inside `ResizeObserver` on the parent element (never forces synchronous layout during boot) and tops up clones if the viewport widens.
- `destroy()` disconnects the `ResizeObserver` and removes every clone, leaving only the original authored `<li>` items.
