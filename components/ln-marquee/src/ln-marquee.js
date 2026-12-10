import { dispatch, dispatchCancelable, prefersReducedMotion, registerComponent } from '../../ln-core';
import { marqueeSetCount } from './marquee-model.js';

// ==========================================================================
// ln-marquee — seamless, infinite horizontal ticker
// ==========================================================================
// The authored list is the content: every item exists once in the HTML, so
// crawlers and assistive tech read it once. The component appends inert,
// aria-hidden copies of the items until the track can loop without a gap,
// then marks the host "running" — CSS moves the track (compositor only) and
// pauses it on hover / focus. Reduced motion → the component stays inert and
// the list is left as written.
//
//   <div class="ticker">                       ← clips (overflow: hidden)
//       <ul data-ln-marquee>
//           <li>Cyber security</li>
//           <li>ISO 27001</li>
//       </ul>
//   </div>
// ==========================================================================

(function () {
	const DOM_SELECTOR = 'data-ln-marquee';
	const DOM_ATTRIBUTE = 'lnMarquee';
	const CLONE_ATTRIBUTE = 'data-ln-marquee-clone';

	if (window[DOM_ATTRIBUTE] !== undefined) return;

	// ─── Attribute Contract (SSOT) ──────────────────────────
	const ATTRIBUTES = {
		'data-ln-marquee': { effect: _syncAttribute, type: 'enum', values: ['running', 'paused'], fallback: 'running', description: 'Control state: running (track scrolls) or paused. A bare host becomes running once its copies are in place.' }
	};

	// ─── Component ─────────────────────────────────────────────

	function _component(dom) {
		this.dom = dom;
		this._originals = [];
		for (let i = 0; i < dom.children.length; i++) {
			if (dom.children[i].tagName === 'LI') this._originals.push(dom.children[i]);
		}
		this._clones = [];
		this._inert = !this._originals.length || !dom.parentElement || prefersReducedMotion();
		if (this._inert) return this;

		this._committed = dom.getAttribute(DOM_SELECTOR) === 'paused' ? 'paused' : 'running';

		// Measure inside ResizeObserver (after layout) — never a forced
		// synchronous layout during boot. Fires once on observe, then on
		// every width change of the clipping container.
		const self = this;
		this._resize = new ResizeObserver(function () { self._fill(); });
		this._resize.observe(dom.parentElement);
		return this;
	}

	_component.prototype._fill = function () {
		const sets = 1 + this._clones.length / this._originals.length;
		const setWidth = this.dom.scrollWidth / sets;
		const needed = marqueeSetCount(setWidth, this.dom.parentElement.clientWidth);

		for (let s = sets; s < needed; s++) {
			for (let i = 0; i < this._originals.length; i++) {
				const copy = this._originals[i].cloneNode(true);
				copy.setAttribute(CLONE_ATTRIBUTE, '');
				copy.setAttribute('aria-hidden', 'true');
				copy.setAttribute('inert', '');
				const ids = copy.querySelectorAll('[id]');
				for (let k = 0; k < ids.length; k++) ids[k].removeAttribute('id');
				copy.removeAttribute('id');
				this.dom.appendChild(copy);
				this._clones.push(copy);
			}
		}

		// A bare host becomes "running" once the loop is seamless: CSS keys
		// the animation on it, so the track never moves with a gap.
		if (!this.dom.getAttribute(DOM_SELECTOR)) this.dom.setAttribute(DOM_SELECTOR, this._committed);
	};

	_component.prototype.destroy = function () {
		if (!this.dom[DOM_ATTRIBUTE]) return;
		if (this._resize) this._resize.disconnect();
		for (let i = 0; i < this._clones.length; i++) this._clones[i].remove();
		this._clones = [];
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
			? dispatchCancelable(el, 'ln-marquee:before-pause', { target: el })
			: dispatchCancelable(el, 'ln-marquee:before-resume', { target: el });
		if (before.defaultPrevented) {
			el.setAttribute(DOM_SELECTOR, from);
			return;
		}

		inst._committed = to;
		if (pausing) dispatch(el, 'ln-marquee:pause', { target: el });
		else dispatch(el, 'ln-marquee:resume', { target: el });
	}

	// ─── Init ──────────────────────────────────────────────────

	registerComponent(DOM_SELECTOR, DOM_ATTRIBUTE, _component, 'ln-marquee', {
		attributes: ATTRIBUTES
	});
})();
