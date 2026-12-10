# ln-count

> Attaches to any numeric display element (prefer `<data value="...">`) carrying `data-ln-count` and animates the figure from `0` to its target value once when it scrolls into view (40% visible). Triggered by a shared `IntersectionObserver` and driven by `requestAnimationFrame`, formatting frames for the active locale before restoring the authored text verbatim. Control state lives solely in `data-ln-count` (`"idle"` | `"done"`) — zero state mirrors, zero wrapper markup, and zero hidden inputs.

## Markup anatomy

```html
<!-- Preferred: machine value on <data>, suffix outside the host -->
<strong><data value="7993" data-ln-count>7.993</data>+</strong>

<!-- Combined with ln-number for explicit locale/decimal formatting -->
<strong><data value="99.95" data-ln-count data-ln-number data-ln-number-decimals="2">99.95</data>%</strong>

<!-- Target parsed from localized text, custom duration -->
<span data-ln-count data-ln-count-duration="2400">1.250,5</span>

<!-- Re-arm from a coordinator (counts again next time it enters view) -->
<script>el.setAttribute('data-ln-count', 'idle');</script>
```

## Attribute contract

| Attribute | Role | Type / Values | Default | Description |
|---|---|---|---|---|
| `data-ln-count` | Control state | `"idle"` \| `"done"` | `"idle"` | `idle` arms the host to count up on viewport entry; `done` restores and locks the final authored text. Write `"idle"` to re-arm. |
| `data-ln-count-duration` | Duration | `integer` (ms, `>= 0`) | `1600` | Count-up duration in milliseconds. `0` skips straight to `done`. |
| `value` | Machine value | `number` | — | Optional native `<data value="...">` target; overrides locale-aware text parsing. |

## Events API

| Event | Cancelable | Detail | Description |
|---|---|---|---|
| `ln-count:before-start` | Yes | `{ value: number }` | Fired when the host enters the viewport, before animation begins. Call `preventDefault()` to skip straight to `done`. |
| `ln-count:start` | No | `{ value: number }` | Fired when the `requestAnimationFrame` count-up starts. |
| `ln-count:done` | No | `{ value: number \| null }` | Fired when `data-ln-count="done"` is committed and the authored text is restored (after completion, skip, or direct attribute write). |

## Styling & accessibility

- **No stylesheet required.** Apply `font-variant-numeric: tabular-nums` to the figure so digits do not shift horizontally during the animation.
- **SEO & reduced motion:** The server-rendered text is the final value — crawlers, no-JS visitors, and `prefers-reduced-motion: reduce` users immediately read the real number.
- **Keep suffixes outside the host:** Put `+`, `%`, or units outside the `[data-ln-count]` element because `textContent` is replaced during frames.

## Architecture notes

- Source: [src/ln-count.js](./src/ln-count.js), pure easing and parsing logic in [src/count-model.js](./src/count-model.js).
- Uses one shared `IntersectionObserver` (`threshold: 0.4`) across all instances and disconnects it automatically when no hosts remain armed.
- Subscribes to `ln-core:locale-change` via `ensureLocaleObserver()`, re-formatting displayed values and updating the restored text whenever `lang` changes (both standalone and when combined with `ln-number` on the same element).
- Orphan guard stops `requestAnimationFrame` if the host is removed from `document.body`; `destroy()` cancels pending frames, restores authored text, and unwatches the host.
