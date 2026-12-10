import { dispatch, ensureLocaleObserver, guardBody, registerComponent } from '../../ln-core';

(function() {
	const DOM_SELECTOR = 'a[href], area[href]';
	const DOM_ATTRIBUTE = 'lnExternalLinks';

	if (window[DOM_ATTRIBUTE] !== undefined) return;

	// ─── Attribute Contract (SSOT) ──────────────────────────
	const ATTRIBUTES = {
		'data-ln-external-link': { type: 'enum', values: ['processed'], description: 'Marker indicating link was identified and processed as external' },
		'data-ln-external-links-hint': { type: 'marker', description: 'Marks the visually hidden hint span appended inside a processed link' },
		'data-ln-external-links-label': { type: 'string', fallback: '(opens in new tab)', description: 'Text of the screen reader hint, for pages that are not in English. Set on the html element for the whole page, or on any ancestor for one part of it; the nearest one wins. Read when a link is decorated and when the page language changes.' }
	};

	// http(s) only, so an obfuscated URL (uggcf://…) is not mistaken for an external one.
	// Editable content belongs to its editor: a decoration there would be saved with it.
	function _isExternal(link) {
		if (link.isContentEditable) return false;
		return (link.protocol === 'http:' || link.protocol === 'https:')
			&& link.hostname !== window.location.hostname;
	}

	// The nearest authored label wins, so one on <html> covers the page and a
	// part in another language can carry its own. A detached subtree has no
	// <html> ancestor, hence the explicit fallback to it. A blank label resolves
	// to the default: the hint must never go silent.
	function _hintText(link) {
		const host = link.closest('[data-ln-external-links-label]') || document.documentElement;
		const label = (host.getAttribute('data-ln-external-links-label') || '').trim();
		return label || ATTRIBUTES['data-ln-external-links-label'].fallback;
	}

	// ─── Component ────────────────────────────────────────────

	function _component(dom) {
		this.dom = dom;
		this._added = null; // what this instance wrote, so _restore() removes only that
		this.sync();
		return this;
	}

	_component.prototype.sync = function () {
		const external = _isExternal(this.dom);
		if (external && !this._added) this._decorate();
		else if (!external && this._added) this._restore();
	};

	_component.prototype._decorate = function () {
		const link = this.dom;
		if (link.getAttribute('data-ln-external-link') === 'processed') return; // authored opt-out

		const rel = ['noopener', 'noreferrer'].filter(token => !link.relList.contains(token));
		const hint = document.createElement('span');
		hint.setAttribute('data-ln-external-links-hint', '');
		hint.textContent = _hintText(link);
		this._added = { target: link.getAttribute('target'), rel: rel, hint: hint };

		link.target = '_blank';
		link.relList.add(...rel);
		link.appendChild(hint);
		link.setAttribute('data-ln-external-link', 'processed');

		dispatch(link, 'ln-external-links:processed', {
			link: link,
			href: link.href
		});
	};

	_component.prototype._restore = function () {
		const link = this.dom;
		const added = this._added;
		if (!added) return;
		this._added = null;

		added.hint.remove();
		if (added.target === null) link.removeAttribute('target');
		else link.setAttribute('target', added.target);
		link.relList.remove(...added.rel);
		if (!link.relList.length) link.removeAttribute('rel');
		link.removeAttribute('data-ln-external-link');
	};

	_component.prototype.destroy = function () {
		this._restore();
		delete this.dom[DOM_ATTRIBUTE];
	};

	// ─── Registration ─────────────────────────────────────────

	const constructor = registerComponent(DOM_SELECTOR, DOM_ATTRIBUTE, _component, 'ln-external-links', {
		attributes: ATTRIBUTES,
		onAttributeChange: function (el) { el[DOM_ATTRIBUTE].sync(); }
	});

	// Synchronous pass, for code that reads a link on the next line.
	constructor.process = function (container) {
		const root = container || document.body;
		constructor(root);
		for (const link of root.querySelectorAll(DOM_SELECTOR)) link[DOM_ATTRIBUTE].sync();
	};

	// ─── Page Language ────────────────────────────────────────

	ensureLocaleObserver();
	document.addEventListener('ln-core:locale-change', function () {
		for (const hint of document.querySelectorAll('[data-ln-external-links-hint]')) {
			hint.textContent = _hintText(hint.parentElement);
		}
	});

	// ─── Click Tracking ───────────────────────────────────────

	guardBody(function () {
		document.body.addEventListener('click', function (e) {
			const link = e.target.closest('a, area');
			if (!link) return;

			if (link.getAttribute('data-ln-external-link') === 'processed') {
				dispatch(link, 'ln-external-links:clicked', {
					link: link,
					href: link.href,
					text: link.textContent || link.title || ''
				});
			}
		});
	}, 'ln-external-links');
})();
