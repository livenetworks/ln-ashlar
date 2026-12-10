import { run, assert, BASE_URL } from './_harness.mjs';

// demo/admin/src/pages/ajax.html is a documentation-only page: it has no live
// ln-ajax demo (the data-ln-ajax markup appears only inside <pre><code> samples).
// The first part is therefore a smoke test of the page structure, taken from that source.
// The second part injects its own markup and checks which clicks and submits ln-ajax intercepts.

const PAGE_URL = BASE_URL + 'ajax.html';
const SECTION_TITLES = [
	'Overview & Philosophy',
	'Basics',
	'AJAX Links',
	'AJAX Forms',
	'JSON Response Protocol',
	'CSS classes for loading state',
	'CSRF Token',
	'API',
	'Events'
];
const LIFECYCLE_EVENTS = [
	'ln-ajax:before-start',
	'ln-ajax:start',
	'ln-ajax:success',
	'ln-ajax:error',
	'ln-ajax:complete',
	'ln-ajax:aborted'
];
const RESPONSE_FIELDS = ['title', 'content', 'message'];

run('demo/admin/ajax.html', async ({ page }) => {

	function section(title) {
		console.log(`\n--- ${title} ---`);
	}

	await page.goto(PAGE_URL, { waitUntil: 'load' });
	await page.waitForFunction(() => document.querySelectorAll('section.section-card').length > 0, { timeout: 10000 });

	section('Page shell');
	const title = await page.title();
	assert(title === 'AJAX — Ashlar', `Document title is "AJAX — Ashlar" (got "${title}")`);
	const h1 = await page.evaluate(() => (document.querySelector('h1') || {}).textContent);
	assert(h1 && h1.trim() === 'AJAX', 'h1 reads "AJAX"');

	section('Section cards');
	const headings = await page.evaluate(() => Array.from(document.querySelectorAll('section.section-card > header h3'))
		.map(h => h.textContent.trim()));
	assert(headings.length === SECTION_TITLES.length, `${SECTION_TITLES.length} section cards present (got ${headings.length})`);
	assert(headings.every((h, i) => h === SECTION_TITLES[i]), 'Section headings match source order');

	section('Basics table');
	const basics = await page.evaluate(() => {
		const card = Array.from(document.querySelectorAll('section.section-card'))
			.find(s => s.querySelector('header h3').textContent.trim() === 'Basics');
		return Array.from(card.querySelectorAll('tbody tr')).map(tr => tr.querySelector('code').textContent.trim());
	});
	assert(basics.length === 2, 'Basics table has 2 attribute rows');
	assert(basics[0] === 'data-ln-ajax' && basics[1] === 'data-ln-ajax="false"', 'Basics rows list data-ln-ajax and data-ln-ajax="false"');

	section('JSON response protocol table');
	const fields = await page.evaluate(() => {
		const card = Array.from(document.querySelectorAll('section.section-card'))
			.find(s => s.querySelector('header h3').textContent.trim() === 'JSON Response Protocol');
		return Array.from(card.querySelectorAll('tbody tr')).map(tr => tr.querySelector('code').textContent.trim());
	});
	assert(fields.length === RESPONSE_FIELDS.length && fields.every((f, i) => f === RESPONSE_FIELDS[i]),
		'Response fields are title, content, message');

	section('Lifecycle events table');
	const events = await page.evaluate(() => {
		const card = Array.from(document.querySelectorAll('section.section-card'))
			.find(s => s.querySelector('header h3').textContent.trim() === 'Events');
		return Array.from(card.querySelectorAll('tbody tr')).map(tr => tr.querySelector('code').textContent.trim());
	});
	assert(events.length === LIFECYCLE_EVENTS.length && events.every((e, i) => e === LIFECYCLE_EVENTS[i]),
		'Events table lists the 6 ln-ajax lifecycle events in order');

	section('Code samples');
	const preCount = await page.evaluate(() => document.querySelectorAll('section.section-card pre > code').length);
	assert(preCount === 8, `8 code samples present (got ${preCount})`);

	// ─── Interception of markup added after load ───────────────

	await page.evaluate(() => {
		window.__requests = [];
		window.fetch = (url, opts) => {
			window.__requests.push((opts && opts.method || 'GET') + ' ' + new URL(url, location.href).pathname);
			return Promise.resolve(new Response('{"content":{}}', { headers: { 'Content-Type': 'application/json' } }));
		};
		// Whatever ln-ajax does not intercept must not navigate away from the test.
		const stop = e => e.preventDefault();
		window.addEventListener('click', e => { if (e.target.closest('a')) stop(e); });
		window.addEventListener('submit', stop);
		document.body.insertAdjacentHTML('beforeend', '<section id="ajax-probe"></section>');
	});
	const settle = () => page.evaluate(() => new Promise(r => setTimeout(r, 50)));
	const insert = async (selector, html) => {
		await page.evaluate((s, h) => document.querySelector(s).insertAdjacentHTML('beforeend', h), selector, html);
		await settle();
	};
	const requestsAfterClick = async selector => {
		await page.evaluate(s => { window.__requests.length = 0; document.querySelector(s).click(); }, selector);
		await settle();
		return page.evaluate(() => window.__requests.join(', '));
	};

	section('Inserted root');
	await insert('#ajax-probe', '<nav id="probe-root" data-ln-ajax><a id="in-new-root" href="/probe/new-root">x</a></nav>');
	assert(await requestsAfterClick('#in-new-root') === 'GET /probe/new-root', 'Link of a root inserted after load is intercepted');

	section('Markup inserted into a live root (every ajax swap does this)');
	await insert('#probe-root', '<p><a id="in-live-root" href="/probe/live-root">x</a></p><a id="direct-link" href="/probe/direct">x</a>');
	assert(await requestsAfterClick('#in-live-root') === 'GET /probe/live-root', 'Nested link is intercepted');
	assert(await requestsAfterClick('#direct-link') === 'GET /probe/direct', 'Link inserted as a direct child is intercepted');
	await insert('#probe-root', '<form id="live-form" method="post" action="/probe/form"><button id="live-submit">x</button></form>');
	assert(await requestsAfterClick('#live-submit') === 'POST /probe/form', 'Form is intercepted, exactly once');

	section('Attribute set on an existing element');
	await insert('#ajax-probe', '<div id="late-root"><a id="late-link" href="/probe/late">x</a></div>');
	assert(await requestsAfterClick('#late-link') === '', 'Not intercepted before the attribute is set');
	await page.evaluate(() => document.getElementById('late-root').setAttribute('data-ln-ajax', ''));
	await settle();
	assert(await requestsAfterClick('#late-link') === 'GET /probe/late', 'Intercepted after the attribute is set');

	section('Opt-out and public API');
	await insert('#probe-root', '<a id="opted-out" href="/probe/off" data-ln-ajax="false">x</a>');
	assert(await requestsAfterClick('#opted-out') === '', 'data-ln-ajax="false" inside a live root is not intercepted');
	await page.evaluate(() => window.lnAjax.destroy(document.getElementById('probe-root')));
	assert(await requestsAfterClick('#in-live-root') === '', 'window.lnAjax.destroy(root) releases its links');
	await page.evaluate(() => window.lnAjax(document.getElementById('probe-root')));
	assert(await requestsAfterClick('#in-live-root') === 'GET /probe/live-root', 'window.lnAjax(root) attaches them again');
});
