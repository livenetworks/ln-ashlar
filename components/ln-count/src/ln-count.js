import { attrSpec, defineAttrs, dispatch, dispatchCancelable, ensureLocaleObserver, formatNumber, getLocale, getSeparators, prefersReducedMotion, registerComponent } from '../../ln-core';
import { countFrame, parseCountTarget } from './count-model.js';

// ==========================================================================
// ln-count — animated display metric
// ==========================================================================
// The authored text IS the final value: crawlers, no-JS visitors and
// reduced-motion visitors read the real number. The component only counts
// up visually, once, when the host scrolls into view, and then restores
// the authored text verbatim.
//
//   <strong><data value="7993" data-ln-count>7.993</data>+</strong>
// ==========================================================================

(function () {
	const DOM_SELECTOR = 'data-ln-count';
	const DOM_ATTRIBUTE = 'lnCount';

	if (window[DOM_ATTRIBUTE] !== undefined) return;

	// ─── Attribute Contract (SSOT) ──────────────────────────
	const ATTRIBUTES = {
		'data-ln-count':          { effect: _syncAttribute, type: 'enum', values: ['idle', 'done'], fallback: 'idle', description: 'Control state: idle (armed, counts up when it enters the viewport) or done (final value shown). Write idle to re-arm.' },
		'data-ln-count-duration': { prop: 'duration', type: 'integer', fallback: 1600, min: 0, description: 'Count-up duration in milliseconds' }
	};
	const SPEC = attrSpec(ATTRIBUTES);

	// ─── Shared visibility observer (one for every instance) ─────
	const _watched = new Set();
	let _observer = null;

	function _onIntersect(entries) {
		for (let i = 0; i < entries.length; i++) {
			const entry = entries[i];
			if (!entry.isIntersecting) continue;
			const inst = entry.target[DOM_ATTRIBUTE];
			_unwatch(inst, entry.target);
			if (inst) inst._run();
		}
	}

	function _watch(inst) {
		if (!_observer) _observer = new IntersectionObserver(_onIntersect, { threshold: 0.4 });
		_watched.add(inst);
		_observer.observe(inst.dom);
	}

	function _unwatch(inst, dom) {
		if (inst) _watched.delete(inst);
		if (_observer) _observer.unobserve(dom);
		if (_observer && _watched.size === 0) {
			_observer.disconnect();
			_observer = null;
		}
	}

	function _stateOf(dom) {
		return dom.getAttribute(DOM_SELECTOR) === 'done' ? 'done' : 'idle';
	}

	// ─── Shared locale-change listener (one for every instance) ──
	const _instances = new Set();
	let _localeListenerBound = false;

	function _ensureLocaleListener() {
		ensureLocaleObserver();
		if (_localeListenerBound) return;
		_localeListenerBound = true;
		document.addEventListener('ln-core:locale-change', function () {
			_instances.forEach(function (inst) {
				inst._onLocaleChange();
			});
		});
	}

	// ─── Component ─────────────────────────────────────────────

	function _component(dom) {
		this.dom = dom;
		defineAttrs(this, dom, SPEC);

		this.isRunning = false;
		this._frame = 0;
		this._authored = dom.textContent;
		this._parsed = this._target();
		// Committed state — dedupes the shared observer's echo of our own writes.
		this._committed = _stateOf(dom);

		_instances.add(this);
		_ensureLocaleListener();

		if (this._committed === 'idle') this._arm();
		return this;
	}

	_component.prototype._target = function () {
		const machine = this.dom.getAttribute('value') || this.dom.getAttribute('data-ln-value');
		const sep = getSeparators(getLocale(this.dom));
		return parseCountTarget(machine, this._authored, sep.groupSep, sep.decimalSep);
	};

	_component.prototype._onLocaleChange = function () {
		const target = this._target() || this._parsed;
		if (!target) return;
		this._parsed = target;
		const formatted = formatNumber(target.value, getLocale(this.dom), { maxDecimals: target.decimals });
		this._authored = formatted;
		if (!this.isRunning) this.dom.textContent = formatted;
	};

	_component.prototype._arm = function () {
		if (!this.isRunning) {
			this._authored = this.dom.textContent;
			const target = this._target();
			if (target) this._parsed = target;
		}
		_watch(this);
	};

	_component.prototype._run = function () {
		const dom = this.dom;
		const target = this._target() || this._parsed;
		if (!target) {
			dom.setAttribute(DOM_SELECTOR, 'done');
			return;
		}
		this._parsed = target;

		const before = dispatchCancelable(dom, 'ln-count:before-start', { value: target.value });
		if (before.defaultPrevented || prefersReducedMotion() || !(this.duration > 0)) {
			dom.setAttribute(DOM_SELECTOR, 'done');
			return;
		}

		const self = this;
		const duration = this.duration;
		const start = performance.now();
		this.isRunning = true;
		dispatch(dom, 'ln-count:start', { value: target.value });

		function step(now) {
			// Orphan guard: host removed without destroy().
			if (!document.body.contains(dom)) {
				self.isRunning = false;
				self._frame = 0;
				return;
			}
			const progress = (now - start) / duration;
			if (progress >= 1) {
				self._frame = 0;
				dom.setAttribute(DOM_SELECTOR, 'done');
				return;
			}
			dom.textContent = formatNumber(countFrame(target.value, progress, target.decimals), getLocale(dom), { maxDecimals: target.decimals });
			self._frame = requestAnimationFrame(step);
		}
		this._frame = requestAnimationFrame(step);
	};

	_component.prototype._stop = function () {
		if (this._frame) cancelAnimationFrame(this._frame);
		this._frame = 0;
		if (this.isRunning) this.dom.textContent = this._authored;
		this.isRunning = false;
	};

	_component.prototype.destroy = function () {
		if (!this.dom[DOM_ATTRIBUTE]) return;
		_instances.delete(this);
		this._stop();
		_unwatch(this, this.dom);
		delete this.dom[DOM_ATTRIBUTE];
	};

	// ─── Attribute Sync ────────────────────────────────────────

	function _syncAttribute(el) {
		const inst = el[DOM_ATTRIBUTE];
		if (!inst) return;

		const next = _stateOf(el);
		if (next === inst._committed) return;
		inst._committed = next;

		if (next === 'idle') {
			inst._arm();
			return;
		}

		_unwatch(inst, el);
		inst._stop();
		el.textContent = inst._authored;
		const target = inst._target();
		dispatch(el, 'ln-count:done', { value: target ? target.value : null });
	}

	// ─── Init ──────────────────────────────────────────────────

	registerComponent(DOM_SELECTOR, DOM_ATTRIBUTE, _component, 'ln-count', {
		attributes: ATTRIBUTES
	});
})();
