import { guardBody, dispatch, dispatchCancelable, shouldInterceptLink, observeAttributes, observeLifecycle } from '../../ln-core';

(function () {
	const DOM_SELECTOR = 'data-ln-ajax';
	const DOM_ATTRIBUTE = 'lnAjax';
	const SCOPE_ATTR = 'data-ln-data-coordinator-scope';
	// Interactive descendants of an ajax link that handle their own click.
	const NESTED_CONTROL_SELECTOR = 'button, input, select, textarea, label, summary, [role="button"], [data-ln-sortable-handle]';

	if (window[DOM_ATTRIBUTE] !== undefined) return;

	// A GET response writes document-wide (title, ids, history), so a newer GET
	// supersedes the in-flight one wherever it started. Other methods are never aborted.
	let abortInflightGet = null;

	// ─── Attribute Contract (SSOT) ──────────────────────────
	const ATTRIBUTES = {
		'data-ln-ajax':                  { type: 'marker', description: 'Enables AJAX interception of form submissions and anchor clicks within container' },
		'data-ln-data-coordinator-scope': { type: 'string', description: 'Excludes form from ln-ajax interception to let data coordinator handle submission' }
	};

	function _constructor(domRoot) {
		if (!domRoot.hasAttribute(DOM_SELECTOR)) return;
		if (domRoot[DOM_ATTRIBUTE]) return;
		domRoot[DOM_ATTRIBUTE] = true;

		const items = findElements(domRoot);
		_attachLinksAjax(items.links);
		_attachFormsAjax(items.forms);
	}

	function _attachLinksAjax(links) {
		for (const link of links) {
			if (link[DOM_ATTRIBUTE + 'Trigger']) continue;

			// Skip external links — CORS blocks them and they should open normally
			if (link.hostname && link.hostname !== window.location.hostname) continue;

			const href = link.getAttribute('href');
			if (href && href.includes('#')) continue;

			const handler = function (e) {
				if (!shouldInterceptLink(e, link)) return;
				// A control nested inside the link (delete button in a card,
				// sortable handle, checkbox…) owns its click — the link must
				// not hijack it, or preventDefault here cancels its action.
				const control = e.target.closest(NESTED_CONTROL_SELECTOR);
				if (control && control !== link && link.contains(control)) return;

				e.preventDefault();
				const url = link.getAttribute('href');
				if (url) {
					_makeAjaxRequest('GET', url, null, link);
				}
			};

			link.addEventListener('click', handler);
			link[DOM_ATTRIBUTE + 'Trigger'] = handler;
		}
	}

	function _attachFormsAjax(forms) {
		for (const form of forms) {
			if (form[DOM_ATTRIBUTE + 'Trigger']) continue;

			if (form.hasAttribute(SCOPE_ATTR)) {
				if (!form[DOM_ATTRIBUTE + 'ScopeWarned']) {
					form[DOM_ATTRIBUTE + 'ScopeWarned'] = true;
					console.warn('[ln-ajax] Form has data-ln-data-coordinator-scope — the ln-data-coordinator write pipeline takes precedence; skipping ajax interception for this form.');
				}
				continue;
			}

			const handler = function (e) {
				if (e.defaultPrevented) return; // a prior handler (e.g. a validation gate) already blocked this submit
				e.preventDefault();
				const method = form.method.toUpperCase();
				const action = form.action;
				const formData = new FormData(form);

				for (const btn of form.querySelectorAll('button, input[type="submit"]')) {
					btn.disabled = true;
				}

				_makeAjaxRequest(method, action, formData, form, function () {
					for (const btn of form.querySelectorAll('button, input[type="submit"]')) {
						btn.disabled = false;
					}
				});
			};

			form.addEventListener('submit', handler);
			form[DOM_ATTRIBUTE + 'Trigger'] = handler;
		}
	}

	function _destroy(domRoot) {
		if (!domRoot[DOM_ATTRIBUTE]) return;

		const items = findElements(domRoot);
		for (const link of items.links) {
			if (link[DOM_ATTRIBUTE + 'Trigger']) {
				link.removeEventListener('click', link[DOM_ATTRIBUTE + 'Trigger']);
				delete link[DOM_ATTRIBUTE + 'Trigger'];
			}
		}
		for (const form of items.forms) {
			if (form[DOM_ATTRIBUTE + 'Trigger']) {
				form.removeEventListener('submit', form[DOM_ATTRIBUTE + 'Trigger']);
				delete form[DOM_ATTRIBUTE + 'Trigger'];
			}
		}

		delete domRoot[DOM_ATTRIBUTE];
	}

	function _makeAjaxRequest(method, url, data, element, callback) {
		const before = dispatchCancelable(element, 'ln-ajax:before-start', { method: method, url: url });
		if (before.defaultPrevented) return;

		if (method === 'GET' && abortInflightGet) abortInflightGet();

		dispatch(element, 'ln-ajax:start', { method: method, url: url });

		element.classList.add('ln-ajax--loading');
		const spinner = document.createElement('span');
		spinner.className = 'ln-ajax-spinner';
		element.appendChild(spinner);

		function _cleanup() {
			element.classList.remove('ln-ajax--loading');
			const s = element.querySelector('.ln-ajax-spinner');
			if (s) s.remove();
			if (callback) callback();
		}

		let finalUrl = url;

		const csrfToken = document.querySelector('meta[name="csrf-token"]');
		const token = csrfToken ? csrfToken.getAttribute('content') : null;

		if (data instanceof FormData && token) {
			data.append('_token', token);
		}

		const options = {
			method: method,
			headers: {
				'X-Requested-With': 'XMLHttpRequest',
				'Accept': 'application/json'
			}
		};

		if (token) {
			options.headers['X-CSRF-TOKEN'] = token;
		}

		if (method === 'GET' && data) {
			const params = new URLSearchParams(data);
			finalUrl = url + (url.includes('?') ? '&' : '?') + params.toString();
		} else if (method !== 'GET' && data) {
			options.body = data;
		}

		let abort = null;
		if (method === 'GET') {
			const controller = new AbortController();
			options.signal = controller.signal;
			abort = function () {
				abortInflightGet = null;
				controller.abort();
				_cleanup();
				dispatch(element, 'ln-ajax:aborted', { method: method, url: finalUrl });
			};
			abortInflightGet = abort;
		}

		fetch(finalUrl, options)
			.then(function (response) {
				const ok = response.ok;
				const status = response.status;
				return response.text().then(function (text) {
					let data = null;
					let parseError = null;
					if (text && text.trim()) {
						try {
							data = JSON.parse(text);
						} catch (err) {
							parseError = err;
						}
					}
					return { ok: ok, status: status, data: data, parseError: parseError };
				});
			})
			.then(function (result) {
				if (abort && abortInflightGet === abort) abortInflightGet = null;
				const status = result.status;
				const data = result.data;
				const parseError = result.parseError;

				if (result.ok && !parseError) {
					if (data && data.title) {
						document.title = data.title;
					}

					if (data && data.content) {
						for (const targetId in data.content) {
							const targetElement = document.getElementById(targetId);
							if (targetElement) {
								targetElement.innerHTML = data.content[targetId];
							}
						}
					}

					if (element.tagName === 'A') {
						const historyUrl = element.getAttribute('href');
						if (historyUrl) {
							window.history.pushState({ ajax: true }, '', historyUrl);
						}
					} else if (element.tagName === 'FORM' && element.method.toUpperCase() === 'GET') {
						window.history.pushState({ ajax: true }, '', finalUrl);
					}

					dispatch(element, 'ln-ajax:success', { method: method, url: finalUrl, data: data });
				} else {
					dispatch(element, 'ln-ajax:error', {
						method: method,
						url: finalUrl,
						status: status,
						data: data,
						error: parseError || null
					});
				}

				_cleanup();
				dispatch(element, 'ln-ajax:complete', { method: method, url: finalUrl });
			})
			.catch(function (error) {
				// Superseded: abort() already cleaned up and emitted ln-ajax:aborted
				if (error && error.name === 'AbortError') return;
				if (abort && abortInflightGet === abort) abortInflightGet = null;
				// True network failure / DNS / offline (fetch itself threw)
				dispatch(element, 'ln-ajax:error', { method: method, url: finalUrl, status: 0, data: null, error: error });
				_cleanup();
				dispatch(element, 'ln-ajax:complete', { method: method, url: finalUrl });
			});
	}

	// Local findElements — intentional divergence from ln-core helper: returns { links, forms } partition, not per-element constructors.
	function findElements(domRoot) {
		const items = { links: [], forms: [] };

		if (domRoot.tagName === 'A' && domRoot.getAttribute(DOM_SELECTOR) !== 'false') {
			items.links.push(domRoot);
		} else if (domRoot.tagName === 'FORM' && domRoot.getAttribute(DOM_SELECTOR) !== 'false') {
			items.forms.push(domRoot);
		} else {
			items.links = Array.from(domRoot.querySelectorAll('a:not([data-ln-ajax="false"])'));
			items.forms = Array.from(domRoot.querySelectorAll('form:not([data-ln-ajax="false"])'));
		}

		return items;
	}

	function _domObserver() {
		guardBody(function () {
			observeLifecycle({
				onInit: function (node) {
					_constructor(node);

					if (!node.hasAttribute(DOM_SELECTOR)) {
						for (const el of node.querySelectorAll('[' + DOM_SELECTOR + ']')) {
							_constructor(el);
						}

						const ajaxRoot = node.closest && node.closest('[' + DOM_SELECTOR + ']');
						if (ajaxRoot && ajaxRoot.getAttribute(DOM_SELECTOR) !== 'false') {
							const items = findElements(node);
							_attachLinksAjax(items.links);
							_attachFormsAjax(items.forms);
						}
					}
				}
			});

			observeAttributes([DOM_SELECTOR], function (el) {
				_constructor(el);
			});
		}, 'ln-ajax');
	}

	function _initializeAll() {
		for (const element of document.querySelectorAll('[' + DOM_SELECTOR + ']')) {
			_constructor(element);
		}
	}

	window[DOM_ATTRIBUTE] = _constructor;
	window[DOM_ATTRIBUTE].destroy = _destroy;

	_domObserver();

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', _initializeAll);
	} else {
		_initializeAll();
	}
})();
