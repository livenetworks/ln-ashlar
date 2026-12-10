import { dispatch, dispatchCancelable, registerComponent } from '../../ln-core';
import { fragmentId, pickActiveSection } from './scrollspy-model.js';

// ==========================================================================
// ln-scrollspy — active in-page link follows the section in view
// ==========================================================================
// ln-nav marks links by location.pathname (multi-page / SPA). One-page
// presentation sites need the active link to follow the SECTION in view.
// ln-scrollspy never scrolls and never touches the URL — ln-scroll does the
// scrolling, this only marks aria-current="location".
//
//   <ul class="nav-menu" data-ln-scrollspy>
//       <li><a href="#about" class="nav-link" data-ln-scroll>About</a></li>
//   </ul>
// ==========================================================================

(function () {
	const DOM_SELECTOR = 'data-ln-scrollspy';
	const DOM_ATTRIBUTE = 'lnScrollspy';
	const CURRENT = 'location';

	if (window[DOM_ATTRIBUTE] !== undefined) return;

	// ─── Attribute Contract (SSOT) ──────────────────────────
	const ATTRIBUTES = {
		'data-ln-scrollspy': { effect: _syncAttribute, type: 'string', description: 'Control state: id of the active section. Written by the component as sections scroll past; write an id to activate its link, empty for none.' }
	};

	// Activation band: the top 40% of the viewport.
	const ZONE_MARGIN = '0px 0px -60% 0px';

	// ─── Component ─────────────────────────────────────────────

	function _component(dom) {
		this.dom = dom;
		this._links = new Map();      // id → [a, a…]
		this._geometry = new Map();   // id → { inZone, fullyVisible }
		this._sections = [];          // target elements, document order
		this._committed = dom.getAttribute(DOM_SELECTOR) || '';

		const anchors = dom.querySelectorAll('a[href^="#"]');
		for (let i = 0; i < anchors.length; i++) {
			const id = fragmentId(anchors[i].getAttribute('href'));
			const section = id ? document.getElementById(id) : null;
			if (!section) continue;
			if (!this._links.has(id)) {
				this._links.set(id, []);
				this._sections.push(section);
				this._geometry.set(id, { inZone: false, fullyVisible: false });
			}
			this._links.get(id).push(anchors[i]);
		}
		this._sections.sort(function (a, b) {
			return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
		});

		_mark(this, this._committed, true);
		if (!this._sections.length) return this;

		const self = this;
		this._zone = new IntersectionObserver(function (entries) {
			for (let i = 0; i < entries.length; i++) {
				self._geometry.get(entries[i].target.id).inZone = entries[i].isIntersecting;
			}
			self._update();
		}, { rootMargin: ZONE_MARGIN, threshold: 0 });

		this._end = new IntersectionObserver(function (entries) {
			for (let i = 0; i < entries.length; i++) {
				self._geometry.get(entries[i].target.id).fullyVisible = entries[i].intersectionRatio >= 0.98;
			}
			self._update();
		}, { threshold: [0.98, 1] });

		for (let i = 0; i < this._sections.length; i++) this._zone.observe(this._sections[i]);
		this._end.observe(this._sections[this._sections.length - 1]);

		return this;
	}

	_component.prototype._update = function () {
		const self = this;
		const next = pickActiveSection(this._sections.map(function (section) {
			const g = self._geometry.get(section.id);
			return { id: section.id, inZone: g.inZone, fullyVisible: g.fullyVisible };
		}));
		if (next !== (this.dom.getAttribute(DOM_SELECTOR) || '')) {
			this.dom.setAttribute(DOM_SELECTOR, next);
		}
	};

	_component.prototype.destroy = function () {
		if (!this.dom[DOM_ATTRIBUTE]) return;
		if (this._zone) this._zone.disconnect();
		if (this._end) this._end.disconnect();
		_mark(this, this._committed, false);
		delete this.dom[DOM_ATTRIBUTE];
	};

	function _mark(inst, id, on) {
		const links = id ? inst._links.get(id) : null;
		if (!links) return;
		for (let i = 0; i < links.length; i++) {
			if (on) links[i].setAttribute('aria-current', CURRENT);
			else links[i].removeAttribute('aria-current');
		}
	}

	// ─── Attribute Sync ────────────────────────────────────────

	function _syncAttribute(el) {
		const inst = el[DOM_ATTRIBUTE];
		if (!inst) return;

		const from = inst._committed;
		const to = el.getAttribute(DOM_SELECTOR) || '';
		if (to === from) return;

		const before = dispatchCancelable(el, 'ln-scrollspy:before-change', { from: from, to: to });
		if (before.defaultPrevented) {
			el.setAttribute(DOM_SELECTOR, from);
			return;
		}

		_mark(inst, from, false);
		_mark(inst, to, true);
		inst._committed = to;

		const links = to ? inst._links.get(to) : null;
		dispatch(el, 'ln-scrollspy:change', { from: from, to: to, link: links ? links[0] : null });
	}

	// ─── Init ──────────────────────────────────────────────────

	registerComponent(DOM_SELECTOR, DOM_ATTRIBUTE, _component, 'ln-scrollspy', {
		attributes: ATTRIBUTES
	});
})();
