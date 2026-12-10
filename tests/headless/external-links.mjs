import { run, assert, BASE_URL } from './_harness.mjs';

// Every fact below is read from demo/admin/src/pages/external-links.html (live demos)
// and components/ln-external-links/src/ln-external-links.js. The page is served from
// localhost, so example.com / github.com etc. are external; "/", "#...", mailto:, tel: are not.

const PAGE_URL = BASE_URL + 'external-links.html';
const HINT = '(opens in new tab)';

const EXTERNAL_HREFS = [
	'https://github.com',
	'https://www.mozilla.org',
	'https://example.com/page',
	'https://en.wikipedia.org/wiki/Tabnabbing'
];
const INTERNAL_COUNT = 5;

run('demo/admin/external-links.html', async ({ page }) => {

	function section(title) {
		console.log(`\n--- ${title} ---`);
	}

	// Component decorates on load; wait for the first demo link to carry the marker.
	async function load() {
		await page.goto(PAGE_URL, { waitUntil: 'load' });
		await page.waitForFunction(() => {
			const a = document.querySelector('#external-links-demo article a');
			return a && a.getAttribute('data-ln-external-link') === 'processed';
		}, { timeout: 10000 });
		// Block real navigation / new tabs from click-driven tests; propagation is untouched.
		await page.evaluate(() => {
			window.addEventListener('click', e => e.preventDefault(), true);
		});
	}

	// Snapshot of a link by selector.
	const linkInfo = selector => page.evaluate(sel => {
		const a = document.querySelector(sel);
		if (!a) return null;
		const hints = a.querySelectorAll(':scope > span[data-ln-external-links-hint]');
		const last = a.lastElementChild;
		return {
			target: a.getAttribute('target'),
			rel: a.getAttribute('rel'),
			marker: a.getAttribute('data-ln-external-link'),
			hintCount: hints.length,
			hintText: hints.length ? hints[0].textContent : null,
			hintIsLast: !!last && last.hasAttribute('data-ln-external-links-hint')
		};
	}, selector);

	// ─── Live demo: decorated vs untouched ─────────────────────

	section('Live demo: external links are decorated');
	await load();

	const external = await page.evaluate(() => {
		const articles = document.querySelectorAll('#external-links-demo article');
		return Array.from(articles[0].querySelectorAll('a')).map(a => ({
			href: a.getAttribute('href'),
			target: a.getAttribute('target'),
			rel: a.getAttribute('rel'),
			marker: a.getAttribute('data-ln-external-link'),
			hints: Array.from(a.querySelectorAll(':scope > span[data-ln-external-links-hint]')).map(s => s.textContent),
			lastIsHint: !!a.lastElementChild && a.lastElementChild.hasAttribute('data-ln-external-links-hint')
		}));
	});
	assert(external.length === EXTERNAL_HREFS.length, `${EXTERNAL_HREFS.length} external demo links`);
	assert(external.every((l, i) => l.href === EXTERNAL_HREFS[i]), 'External hrefs match the markup');
	assert(external.every(l => l.target === '_blank'), 'Every external link has target="_blank"');
	assert(external.every(l => l.rel === 'noopener noreferrer'), 'Every external link has rel="noopener noreferrer"');
	assert(external.every(l => l.marker === 'processed'), 'Every external link carries data-ln-external-link="processed"');
	assert(external.every(l => l.hints.length === 1 && l.hints[0] === HINT), 'Exactly one "(opens in new tab)" hint span per external link');
	assert(external.every(l => l.lastIsHint), 'Hint span is the last child of the link');

	section('Live demo: sr-only hint is visually clipped');
	const hintBox = await page.evaluate(() => {
		const s = document.querySelector('#external-links-demo article a > span[data-ln-external-links-hint]');
		const r = s.getBoundingClientRect();
		return { w: r.width, h: r.height };
	});
	assert(hintBox.w <= 1 && hintBox.h <= 1, 'sr-only hint is clipped to a 1x1 box (not visible to sighted users)');

	section('Live demo: internal links are untouched');
	const internal = await page.evaluate(() => {
		const articles = document.querySelectorAll('#external-links-demo article');
		return Array.from(articles[1].querySelectorAll('a')).map(a => ({
			target: a.getAttribute('target'),
			rel: a.getAttribute('rel'),
			marker: a.getAttribute('data-ln-external-link'),
			hints: a.querySelectorAll('[data-ln-external-links-hint]').length
		}));
	});
	assert(internal.length === INTERNAL_COUNT, `${INTERNAL_COUNT} internal demo links`);
	assert(internal.every(l => l.target === null && l.rel === null && l.marker === null && l.hints === 0),
		'Relative, anchor, mailto: and tel: links get no target, rel, marker or hint');

	// ─── rel merge ─────────────────────────────────────────────

	section('rel="me" merge');
	const merged = await linkInfo('a[href="https://livenetworks.mk"]');
	assert(merged.rel === 'me noopener noreferrer', 'Authored rel="me" is preserved and noopener noreferrer appended');
	assert(merged.target === '_blank', 'rel-merge link has target="_blank"');
	assert(merged.marker === 'processed', 'rel-merge link is marked processed');
	assert(merged.hintCount === 1 && merged.hintIsLast, 'rel-merge link has the sr-only hint appended');

	// ─── Whitelist hatch ───────────────────────────────────────

	section('Pre-marked link is skipped');
	const hatch = await linkInfo('a[href="https://oauth.example.com/return"]');
	assert(hatch.marker === 'processed', 'Pre-marked link keeps its marker');
	assert(hatch.target === null, 'Pre-marked external link gets no target="_blank"');
	assert(hatch.rel === null, 'Pre-marked external link gets no rel');
	assert(hatch.hintCount === 0, 'Pre-marked external link gets no sr-only hint');

	// ─── Events: processed + clicked ───────────────────────────

	section('Event log: clicked');
	await page.click('#demo-event-clear');
	assert(await page.$eval('#demo-event-log', el => el.children.length) === 0, 'Clear log empties the event log');

	await page.click('#external-links-demo article a[href="https://example.com/page"]');
	await page.waitForFunction(() => document.querySelectorAll('#demo-event-log li').length === 1, { timeout: 5000 });
	const clickedText = await page.$eval('#demo-event-log li', li => li.textContent);
	assert(clickedText.includes('clicked — https://example.com/page'), 'Click on external link logs clicked with its href');
	assert(clickedText.includes('Example.com' + HINT), 'clicked detail.text includes the sr-only hint suffix');

	section('Clicked: internal link does not dispatch');
	await page.click('#external-links-demo article:nth-of-type(2) a[href="/"]');
	const afterInternal = await page.$$eval('#demo-event-log li', els => els.length);
	assert(afterInternal === 1, 'Click on internal link adds no log entry');

	section('Clicked: event detail and bubbling');
	const detail = await page.evaluate(() => new Promise(resolve => {
		const link = document.querySelector('#external-links-demo article a[href="https://github.com"]');
		document.addEventListener('ln-external-links:clicked', e => resolve({
			target: e.target === link,
			link: e.detail.link === link,
			href: e.detail.href,
			text: e.detail.text,
			cancelable: e.cancelable
		}), { once: true });
		link.click();
	}));
	assert(detail.target && detail.link, 'clicked fires on the link and detail.link is that link');
	assert(detail.href === 'https://github.com/', 'clicked detail.href is link.href');
	assert(detail.text === 'GitHub' + HINT, 'clicked detail.text is textContent including hint');
	assert(detail.cancelable === false, 'clicked is not cancelable');

	section('Clear log button');
	await page.click('#demo-event-clear');
	assert(await page.$eval('#demo-event-log', el => el.children.length) === 0, 'Log is empty after Clear');

	// ─── Translated hint ───────────────────────────────────────

	section('data-ln-external-links-label: live demo');
	const labelHints = await page.$$eval('#external-links-label-demo ul a > [data-ln-external-links-hint]', els => els.map(s => s.textContent));
	assert(labelHints.length === 3, 'Each of the 3 demo links carries one hint');
	assert(labelHints[0] === '(се отвора во нов таб)', 'Label on an ancestor sets the hint text');
	assert(labelHints[1] === '(öffnet in neuem Tab)', 'The nearest label wins over an outer one');
	assert(labelHints[2] === HINT, 'A blank label falls back to the default text');

	section('data-ln-external-links-label: on <html>');
	const onRoot = await page.evaluate(() => {
		const root = document.documentElement;
		const before = document.querySelector('#external-links-demo article a [data-ln-external-links-hint]').textContent;
		const hintOf = a => a.querySelector('[data-ln-external-links-hint]').textContent;
		const decorate = (markup, attach) => {
			const host = document.createElement('section');
			host.innerHTML = markup;
			if (attach) document.body.appendChild(host);
			window.lnExternalLinks.process(host);
			const text = hintOf(host.querySelector('a'));
			host.remove();
			return text;
		};
		root.setAttribute('data-ln-external-links-label', '  (root)  ');
		const result = {
			attached: decorate('<a href="https://label.example.org/1">x</a>', true),
			detached: decorate('<a href="https://label.example.org/2">x</a>', false),
			onLink: decorate('<a href="https://label.example.org/3" data-ln-external-links-label="(link)">x</a>', true),
			asText: decorate('<a href="https://label.example.org/4" data-ln-external-links-label="&lt;b&gt;x&lt;/b&gt;">x</a>', true),
			alreadyDecorated: document.querySelector('#external-links-demo article a [data-ln-external-links-hint]').textContent === before
		};
		root.removeAttribute('data-ln-external-links-label');
		result.removed = decorate('<a href="https://label.example.org/5">x</a>', true);
		return result;
	});
	assert(onRoot.attached === '(root)', 'Label on <html> applies to the whole page, trimmed');
	assert(onRoot.detached === '(root)', 'Label on <html> applies to a detached subtree passed to process()');
	assert(onRoot.onLink === '(link)', 'Label on the link itself wins over <html>');
	assert(onRoot.asText === '<b>x</b>', 'Label is inserted as text, never parsed as HTML');
	assert(onRoot.alreadyDecorated, 'Changing the label does not rewrite links decorated earlier');
	assert(onRoot.removed === HINT, 'Without a label the default text is used');

	// ─── Dynamic insertion ─────────────────────────────────────

	section('Dynamic insertion');
	await page.click('#demo-event-clear');
	await page.click('#demo-insert-link');
	await page.waitForFunction(() => {
		const a = document.querySelector('#demo-insert-target a[href="https://duckduckgo.com"]');
		return a && a.getAttribute('data-ln-external-link') === 'processed';
	}, { timeout: 5000 });
	const inserted = await linkInfo('#demo-insert-target a[href="https://duckduckgo.com"]');
	assert(inserted.target === '_blank' && inserted.rel === 'noopener noreferrer', 'Inserted external link is decorated (target + rel)');
	assert(inserted.hintCount === 1 && inserted.hintText === HINT, 'Inserted external link gets the sr-only hint');
	const insertedInternal = await linkInfo('#demo-insert-target a[href="/dashboard"]');
	assert(insertedInternal.target === null && insertedInternal.rel === null && insertedInternal.marker === null && insertedInternal.hintCount === 0,
		'Inserted internal link is untouched');
	const processedLogged = await page.$$eval('#demo-event-log li', els => els.map(li => li.textContent));
	assert(processedLogged.length === 1 && processedLogged[0].includes('processed — https://duckduckgo.com/'),
		'processed event for the inserted link is logged exactly once');

	await page.click('#demo-insert-link');
	await page.waitForFunction(() => document.querySelectorAll('#demo-insert-target article').length === 2, { timeout: 5000 });
	await page.waitForFunction(() => Array.from(document.querySelectorAll('#demo-insert-target a[href="https://duckduckgo.com"]'))
		.every(a => a.getAttribute('data-ln-external-link') === 'processed'), { timeout: 5000 });
	assert(await page.$$eval('#demo-insert-target a[href="https://duckduckgo.com"] > span[data-ln-external-links-hint]', els => els.length) === 2,
		'Second batch decorated; each link has exactly one hint (idempotent)');

	await page.click('#demo-insert-clear');
	assert(await page.$eval('#demo-insert-target', el => el.children.length) === 0, 'Clear empties the insertion target');

	// ─── href mutation ─────────────────────────────────────────

	section('href mutation redecorates');
	await load();
	const stateText = () => page.$eval('#demo-mutating-state', el => el.textContent);
	const initialState = await stateText();
	assert(initialState.includes('[initial]'), 'State panel shows [initial] on load');
	assert(initialState.includes('href:    /dashboard'), 'Initial href is /dashboard');
	assert(initialState.includes('target:  (unset)') && initialState.includes('rel:     (unset)') && initialState.includes('marker:  (unset)'),
		'Initial link has no target, rel or marker');
	assert(initialState.includes('sr-only: absent'), 'Initial link has no sr-only hint');

	await page.click('#demo-href-flip');
	await page.waitForFunction(() => document.getElementById('demo-mutating-state').textContent.includes('[after ln-external-links:processed]'), { timeout: 5000 });
	const flipped = await stateText();
	assert(flipped.includes('href:    https://example.com'), 'Flipped href is https://example.com');
	assert(flipped.includes('target:  _blank'), 'After flip target is _blank');
	assert(flipped.includes('rel:     noopener noreferrer'), 'After flip rel is noopener noreferrer');
	assert(flipped.includes('marker:  processed'), 'After flip marker is processed');
	assert(flipped.includes('sr-only: present'), 'After flip sr-only hint is present');
	assert(await page.$$eval('#demo-mutating-link > span[data-ln-external-links-hint]', els => els.length) === 1, 'Exactly one hint span on the flipped link');

	section('Reset restores internal state');
	await page.click('#demo-href-reset');
	const reset = await stateText();
	assert(reset.includes('[reset]') && reset.includes('href:    /dashboard'), 'Reset restores href /dashboard');
	assert(reset.includes('target:  (unset)') && reset.includes('rel:     (unset)') && reset.includes('marker:  (unset)') && reset.includes('sr-only: absent'),
		'Reset clears target, rel, marker and hint');

	section('Flip again after reset redecorates');
	await page.click('#demo-href-flip');
	await page.waitForFunction(() => {
		const a = document.getElementById('demo-mutating-link');
		return a.getAttribute('data-ln-external-link') === 'processed' && a.querySelectorAll('[data-ln-external-links-hint]').length === 1;
	}, { timeout: 5000 });
	assert(true, 'Second flip decorates again with a single hint');

	// ─── API ───────────────────────────────────────────────────

	section('window.lnExternalLinks.process');
	assert(await page.evaluate(() => typeof window.lnExternalLinks.process === 'function'), 'window.lnExternalLinks.process is a function');
	const reprocessed = await page.evaluate(() => {
		const host = document.createElement('section');
		host.innerHTML = '<a href="https://api-test.example.org/x">x</a>';
		const a = host.firstElementChild;
		// Detached subtree: the observer cannot see it, so only the explicit call decorates it.
		window.lnExternalLinks.process(host);
		window.lnExternalLinks.process(host);
		return {
			marker: a.getAttribute('data-ln-external-link'),
			target: a.getAttribute('target'),
			hints: a.querySelectorAll('[data-ln-external-links-hint]').length
		};
	});
	assert(reprocessed.marker === 'processed' && reprocessed.target === '_blank', 'process(container) decorates links in a detached subtree synchronously');
	assert(reprocessed.hints === 1, 'process() twice is idempotent (one hint)');

	// The component decodes every text node it is given, author .sr-only included, so the input is encoded.
	section('Obfuscator: author .sr-only content is decoded and kept beside the hint');
	await page.evaluate(() => {
		document.body.insertAdjacentHTML('beforeend', '<a id="obf-sr-regression" href="uggcf://rknzcyr.bet/k" data-ln-obfuscator>Grkg<span class="sr-only">xrrc</span></a>');
	});
	await page.evaluate(() => new Promise(r => setTimeout(r, 300)));
	const obfSr = await page.evaluate(() => {
		const a = document.getElementById('obf-sr-regression');
		const authored = a.querySelectorAll('span.sr-only');
		return {
			hints: a.querySelectorAll('[data-ln-external-links-hint]').length,
			authored: authored.length,
			authoredText: authored.length ? authored[0].textContent : null
		};
	});
	assert(obfSr.hints === 1, 'Obfuscated link carries exactly one marked hint');
	assert(obfSr.authored === 1 && obfSr.authoredText === 'keep', 'Author-written .sr-only content is preserved');

	// ─── Own traces only ───────────────────────────────────────

	section('href changes from external to internal: the author markup returns');
	const restored = await page.evaluate(async () => {
		const settle = () => new Promise(r => setTimeout(r, 50));
		document.body.insertAdjacentHTML('beforeend',
			'<p id="restore-demo"><a href="https://example.org/a">plain</a><a href="https://example.org/b" target="report" rel="me noopener">authored</a></p>');
		await settle();
		const links = [...document.querySelectorAll('#restore-demo a')];
		const decorated = links.map(a => a.target + '|' + a.rel);
		links.forEach(a => a.setAttribute('href', '/internal'));
		await settle();
		const internal = links.map(a => a.outerHTML);
		links.forEach(a => a.setAttribute('href', 'https://example.org/c'));
		await settle();
		return { decorated, internal, again: links.map(a => a.querySelectorAll('[data-ln-external-links-hint]').length) };
	});
	assert(restored.decorated[0] === '_blank|noopener noreferrer' && restored.decorated[1] === '_blank|me noopener noreferrer', 'Both links are decorated while external');
	assert(restored.internal[0] === '<a href="/internal">plain</a>', 'Plain link returns to exactly what the author wrote');
	assert(restored.internal[1] === '<a href="/internal" target="report" rel="me noopener">authored</a>', 'Authored target and rel are restored, not removed');
	assert(restored.again.every(n => n === 1), 'Back to external: decorated again, one hint each');

	section('process() is synchronous');
	const sync = await page.evaluate(() => {
		const host = document.createElement('p');
		host.innerHTML = '<a href="https://example.org/s">s</a>';
		document.body.appendChild(host);
		const link = host.firstChild;
		window.lnExternalLinks.process(host);
		const inserted = link.target;
		link.setAttribute('href', '/internal');
		window.lnExternalLinks.process(host);
		const internal = link.outerHTML;
		link.setAttribute('href', 'https://example.org/s');
		window.lnExternalLinks.process(host);
		return { inserted, internal, external: link.target };
	});
	assert(sync.inserted === '_blank' && sync.external === '_blank', 'A new link and a link that became external are decorated on the same line');
	assert(sync.internal === '<a href="/internal">s</a>', 'A link that became internal is restored on the same line');

	section('Only http(s) links are decorated');
	const schemes = await page.evaluate(async () => {
		document.body.insertAdjacentHTML('beforeend', '<p id="scheme-demo"><a href="ftp://example.org/f">f</a><a href="uggcf://rknzcyr.bet/k">encoded</a></p>');
		await new Promise(r => setTimeout(r, 50));
		return [...document.querySelectorAll('#scheme-demo a')].map(a => a.hasAttribute('data-ln-external-link'));
	});
	assert(schemes.every(v => v === false), 'ftp: and an encoded scheme are left alone');

	section('Editable content is never decorated');
	const editable = await page.evaluate(async () => {
		const settle = () => new Promise(r => setTimeout(r, 50));
		document.body.insertAdjacentHTML('beforeend', '<div id="editable-demo" contenteditable="true"><a href="https://example.org/e">e</a></div>');
		await settle();
		const host = document.getElementById('editable-demo');
		const inserted = host.innerHTML;
		host.querySelector('a').setAttribute('href', 'https://example.org/e2');
		await settle();
		return { inserted, edited: host.innerHTML };
	});
	assert(editable.inserted === '<a href="https://example.org/e">e</a>', 'Inserted with its editor: untouched');
	assert(editable.edited === '<a href="https://example.org/e2">e</a>', 'URL changed inside the editor: untouched');

	section('Language change refreshes the hint');
	const relabelled = await page.evaluate(async () => {
		const root = document.documentElement;
		const read = () => document.querySelector('#external-links-demo article a [data-ln-external-links-hint]').textContent;
		const settle = () => new Promise(r => setTimeout(r, 50));
		const lang = root.getAttribute('lang');
		root.setAttribute('lang', 'mk');
		root.setAttribute('data-ln-external-links-label', '(се отвора во нов таб)');
		await settle();
		const mk = read();
		root.setAttribute('lang', lang);
		root.removeAttribute('data-ln-external-links-label');
		await settle();
		return { mk, back: read() };
	});
	assert(relabelled.mk === '(се отвора во нов таб)', 'Changing lang together with the label updates decorated links');
	assert(relabelled.back === HINT, 'Changing back restores the default text');

	// ─── Confirm-before-leaving interstitial ───────────────────

	section('Interstitial: plain click opens the modal');
	await load();
	const modalOpen = () => page.$eval('#external-link-modal', d => d.open);
	assert(await modalOpen() === false, 'Modal is closed initially');

	await page.click('#demo-interstitial-links a[href="https://example.com"]');
	await page.waitForFunction(() => document.getElementById('external-link-modal').open, { timeout: 5000 });
	assert(await page.$eval('#external-link-modal', d => d.getAttribute('data-ln-modal')) === 'open', 'Modal host has data-ln-modal="open"');
	assert(await page.$eval('#external-link-url', el => el.textContent) === 'https://example.com/', 'Modal shows the clicked link URL');

	section('Interstitial: Cancel closes the modal');
	await page.click('#external-link-modal footer button[data-ln-modal-close]');
	await page.waitForFunction(() => !document.getElementById('external-link-modal').open, { timeout: 5000 });
	assert(await modalOpen() === false, 'Cancel closes the modal');

	section('Interstitial: Continue opens the URL and closes');
	await page.evaluate(() => {
		window.__opened = [];
		window.open = (...args) => { window.__opened.push(args); return null; };
	});
	await page.click('#demo-interstitial-links a[href="https://www.mozilla.org"]');
	await page.waitForFunction(() => document.getElementById('external-link-modal').open, { timeout: 5000 });
	assert(await page.$eval('#external-link-url', el => el.textContent) === 'https://www.mozilla.org/', 'Modal shows the second link URL');
	await page.click('#external-link-confirm');
	await page.waitForFunction(() => !document.getElementById('external-link-modal').open, { timeout: 5000 });
	const opened = await page.evaluate(() => window.__opened);
	assert(opened.length === 1 && opened[0][0] === 'https://www.mozilla.org/' && opened[0][1] === '_blank' && opened[0][2] === 'noopener,noreferrer',
		'Continue calls window.open(url, "_blank", "noopener,noreferrer") once');

	section('Interstitial: modifier-key click bypasses the modal');
	await page.keyboard.down('Control');
	await page.click('#demo-interstitial-links a[href="https://example.com"]');
	await page.keyboard.up('Control');
	await page.evaluate(() => new Promise(r => setTimeout(r, 0)));
	assert(await modalOpen() === false, 'Ctrl+click does not open the modal');
});
