import { dispatch, dispatchCancelable, prefersReducedMotion, registerComponent } from '../../ln-core';
import { initialRevealState, staggerDelay } from './reveal-model.js';

// ==========================================================================
// ln-reveal — fade + lift content in once, as it enters the viewport
// ==========================================================================
// Content is always in the HTML and visible without JS. The component only
// arms hosts that are still BELOW the viewport on load (data-ln-reveal="idle"
// hides them via CSS) and plays the entrance when each one scrolls in.
// The entrance runs through the Web Animations API on `opacity` + `translate`,
// so it never overrides the host's own `transition` / `transform` (card hover
// lifts keep working) and leaves no inline style behind.
//
//   <ul class="cards-grid">
//       <li data-ln-reveal>…</li>
//   </ul>
// ==========================================================================

(function () {
	const DOM_SELECTOR = 'data-ln-reveal';
	const DOM_ATTRIBUTE = 'lnReveal';

	if (window[DOM_ATTRIBUTE] !== undefined) return;

	// ─── Attribute Contract (SSOT) ──────────────────────────
	const ATTRIBUTES = {
		'data-ln-reveal': { effect: _syncAttribute, type: 'enum', values: ['idle', 'shown'], fallback: 'shown', description: 'Control state. Bare: decided on load (visible content stays visible, content below the viewport is armed). idle: hidden, plays the entrance when it scrolls into view. shown: visible.' }
	};

	const DURATION = 700;
	const EASING = 'cubic-bezier(0.2, 0.7, 0.2, 1)';
	const STAGGER_STEP = 90;
	const STAGGER_MAX = 450;
	const KEYFRAMES = [
		{ opacity: 0, translate: '0 1.5rem' },
		{ opacity: 1, translate: '0 0' }
	];

	// ─── Shared visibility observer (one for every instance) ─────
	const _watched = new Set();
	let _observer = null;

	function _onIntersect(entries) {
		let batch = 0;
		for (let i = 0; i < entries.length; i++) {
			const entry = entries[i];
			const inst = entry.target[DOM_ATTRIBUTE];
			if (!inst) continue;

			if (inst._committed === 'auto') {
				const r = entry.boundingClientRect;
				const first = initialRevealState(r.top, r.bottom, window.innerHeight);
				if (first === 'shown') _unwatch(inst);
				inst._quiet = first === 'shown';
				entry.target.setAttribute(DOM_SELECTOR, first);
				continue;
			}

			if (!entry.isIntersecting) continue;
			inst._delay = staggerDelay(batch++, STAGGER_STEP, STAGGER_MAX);
			entry.target.setAttribute(DOM_SELECTOR, 'shown');
		}
	}

	function _watch(inst) {
		if (!_observer) _observer = new IntersectionObserver(_onIntersect, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
		_watched.add(inst);
		_observer.observe(inst.dom);
	}

	function _unwatch(inst) {
		if (!_watched.delete(inst)) return;
		if (_observer) _observer.unobserve(inst.dom);
		if (_observer && _watched.size === 0) {
			_observer.disconnect();
			_observer = null;
		}
	}

	// ─── Component ─────────────────────────────────────────────

	function _component(dom) {
		this.dom = dom;
		this._animation = null;
		this._delay = 0;
		this._quiet = false;

		const authored = dom.getAttribute(DOM_SELECTOR);
		// Committed state — 'auto' until the first intersection report decides.
		this._committed = authored === 'idle' || authored === 'shown' ? authored : 'auto';

		if (prefersReducedMotion() && this._committed !== 'shown') {
			this._committed = 'shown';
			dom.setAttribute(DOM_SELECTOR, 'shown');
			return this;
		}
		if (this._committed !== 'shown') _watch(this);
		return this;
	}

	_component.prototype._play = function () {
		if (this._animation) this._animation.cancel();
		if (typeof this.dom.animate !== 'function' || prefersReducedMotion()) return;
		const self = this;
		this._animation = this.dom.animate(KEYFRAMES, {
			duration: DURATION,
			delay: this._delay,
			easing: EASING,
			fill: 'backwards'
		});
		this._animation.onfinish = function () {
			self._animation = null;
		};
	};

	_component.prototype.destroy = function () {
		if (!this.dom[DOM_ATTRIBUTE]) return;
		_unwatch(this);
		if (this._animation) this._animation.cancel();
		this._animation = null;
		delete this.dom[DOM_ATTRIBUTE];
	};

	// ─── Attribute Sync ────────────────────────────────────────

	function _syncAttribute(el) {
		const inst = el[DOM_ATTRIBUTE];
		if (!inst) return;

		const next = el.getAttribute(DOM_SELECTOR) === 'idle' ? 'idle' : 'shown';
		if (next === inst._committed) return;

		if (next === 'idle') {
			if (inst._animation) inst._animation.cancel();
			inst._animation = null;
			inst._committed = 'idle';
			_watch(inst);
			return;
		}

		// Already visible on load: nothing to play, nothing to announce.
		if (inst._quiet) {
			inst._quiet = false;
			inst._committed = 'shown';
			return;
		}

		const before = dispatchCancelable(el, 'ln-reveal:before-show', { target: el });
		if (before.defaultPrevented) {
			el.setAttribute(DOM_SELECTOR, 'idle');
			return;
		}

		_unwatch(inst);
		inst._committed = 'shown';
		inst._play();
		inst._delay = 0;
		dispatch(el, 'ln-reveal:show', { target: el });
	}

	// ─── Init ──────────────────────────────────────────────────

	registerComponent(DOM_SELECTOR, DOM_ATTRIBUTE, _component, 'ln-reveal', {
		attributes: ATTRIBUTES
	});
})();
