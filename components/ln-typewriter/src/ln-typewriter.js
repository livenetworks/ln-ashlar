import { attrSpec, defineAttrs, dispatch, dispatchCancelable, prefersReducedMotion, registerComponent } from '../../ln-core';
import { typedText, typewriterStep } from './typewriter-model.js';

// ==========================================================================
// ln-typewriter — rotating phrases, typed and erased in place
// ==========================================================================
// The phrases are an authored list, so without JS (and for crawlers) every
// phrase is in the HTML. With JS the component shows one item at a time
// (the others get the native `hidden` attribute) and types / erases its text.
// Reduced motion, or fewer than two phrases → the component stays inert and
// the authored list is left exactly as written.
//
//   <ul data-ln-typewriter>
//       <li>Lead auditor, ISO 27001</li>
//       <li>Software architect</li>
//   </ul>
//
// Pausing: write data-ln-typewriter="paused" (e.g. from a pause button —
// WCAG 2.2.2). The loop also waits while the pointer or focus is inside the
// host and while the tab is in the background.
// ==========================================================================

(function () {
	const DOM_SELECTOR = 'data-ln-typewriter';
	const DOM_ATTRIBUTE = 'lnTypewriter';

	if (window[DOM_ATTRIBUTE] !== undefined) return;

	// ─── Attribute Contract (SSOT) ──────────────────────────
	const ATTRIBUTES = {
		'data-ln-typewriter':       { effect: _syncAttribute, type: 'enum', values: ['running', 'paused'], fallback: 'running', description: 'Control state: running (phrases rotate) or paused (current phrase shown in full)' },
		'data-ln-typewriter-speed': { prop: 'speed', type: 'integer', fallback: 70, min: 10, description: 'Milliseconds per typed character; erasing runs twice as fast' },
		'data-ln-typewriter-hold':  { prop: 'hold', type: 'integer', fallback: 1800, min: 0, description: 'Milliseconds a complete phrase stays on screen' }
	};
	const SPEC = attrSpec(ATTRIBUTES);

	const GAP = 350;       // ms between an erased phrase and the next one
	const RETRY = 300;     // ms between checks while held (hover / focus / hidden tab)

	// ─── Component ─────────────────────────────────────────────

	function _component(dom) {
		this.dom = dom;
		defineAttrs(this, dom, SPEC);

		this._items = [];
		for (let i = 0; i < dom.children.length; i++) {
			if (dom.children[i].tagName === 'LI') this._items.push(dom.children[i]);
		}
		this._texts = this._items.map(function (li) { return li.textContent; });
		this._lengths = this._texts.map(function (t) { return Array.from(t).length; });
		this._timer = 0;
		this._held = false;
		this._inert = this._items.length < 2 || prefersReducedMotion();
		if (this._inert) return this;

		this._state = { index: 0, chars: this._lengths[0], phase: 'hold' };
		this._render();

		const self = this;
		this._onHold = function () { self._held = true; };
		this._onRelease = function (e) {
			if (e.type === 'focusout' && dom.contains(e.relatedTarget)) return;
			self._held = false;
		};
		dom.addEventListener('pointerenter', this._onHold);
		dom.addEventListener('pointerleave', this._onRelease);
		dom.addEventListener('focusin', this._onHold);
		dom.addEventListener('focusout', this._onRelease);

		// Committed state — dedupes the shared observer's echo of our own writes.
		this._committed = dom.getAttribute(DOM_SELECTOR) === 'paused' ? 'paused' : 'running';
		if (this._committed === 'running') {
			// A bare host becomes "running": CSS keys the caret on it.
			if (dom.getAttribute(DOM_SELECTOR) !== 'running') dom.setAttribute(DOM_SELECTOR, 'running');
			this._schedule(this.hold);
		}
		return this;
	}

	_component.prototype._timing = function () {
		const speed = this.speed;
		return { type: speed, erase: Math.round(speed / 2), hold: this.hold, gap: GAP };
	};

	_component.prototype._render = function () {
		const s = this._state;
		for (let i = 0; i < this._items.length; i++) {
			const li = this._items[i];
			if (i === s.index) {
				li.removeAttribute('hidden');
				li.textContent = typedText(this._texts[i], s.chars);
			} else {
				li.setAttribute('hidden', '');
				li.textContent = this._texts[i];
			}
		}
	};

	_component.prototype._schedule = function (wait) {
		const self = this;
		clearTimeout(this._timer);
		this._timer = setTimeout(function () { self._tick(); }, wait);
	};

	_component.prototype._tick = function () {
		this._timer = 0;
		if (!document.body.contains(this.dom)) return; // orphan guard
		if (this._held || document.hidden) {
			this._schedule(RETRY);
			return;
		}
		const next = typewriterStep(this._state, this._lengths, this._timing());
		this._state = next.state;
		this._render();
		this._schedule(next.wait);
	};

	_component.prototype._complete = function () {
		clearTimeout(this._timer);
		this._timer = 0;
		const index = this._state.index;
		this._state = { index: index, chars: this._lengths[index], phase: 'hold' };
		this._render();
	};

	_component.prototype.destroy = function () {
		if (!this.dom[DOM_ATTRIBUTE]) return;
		if (!this._inert) {
			clearTimeout(this._timer);
			this.dom.removeEventListener('pointerenter', this._onHold);
			this.dom.removeEventListener('pointerleave', this._onRelease);
			this.dom.removeEventListener('focusin', this._onHold);
			this.dom.removeEventListener('focusout', this._onRelease);
			for (let i = 0; i < this._items.length; i++) {
				this._items[i].removeAttribute('hidden');
				this._items[i].textContent = this._texts[i];
			}
		}
		delete this.dom[DOM_ATTRIBUTE];
	};

	// ─── Attribute Sync ────────────────────────────────────────

	function _syncAttribute(el) {
		const inst = el[DOM_ATTRIBUTE];
		if (!inst || inst._inert) return;

		const from = inst._committed;
		const to = el.getAttribute(DOM_SELECTOR) === 'paused' ? 'paused' : 'running';
		if (to === from) return;

		const pausing = to === 'paused';
		const before = pausing
			? dispatchCancelable(el, 'ln-typewriter:before-pause', { index: inst._state.index })
			: dispatchCancelable(el, 'ln-typewriter:before-resume', { index: inst._state.index });
		if (before.defaultPrevented) {
			el.setAttribute(DOM_SELECTOR, from);
			return;
		}

		inst._committed = to;
		inst._complete();
		if (pausing) {
			dispatch(el, 'ln-typewriter:pause', { index: inst._state.index });
		} else {
			inst._schedule(inst.hold);
			dispatch(el, 'ln-typewriter:resume', { index: inst._state.index });
		}
	}

	// ─── Init ──────────────────────────────────────────────────

	registerComponent(DOM_SELECTOR, DOM_ATTRIBUTE, _component, 'ln-typewriter', {
		attributes: ATTRIBUTES
	});
})();
