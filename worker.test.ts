import test from 'node:test';
import assert from 'node:assert/strict';
import { createWorkerHandler, type WorkerEnv } from './worker.ts';

function createMockEnv(files: Record<string, string>): WorkerEnv {
	return {
		ASSETS: {
			async fetch(input: RequestInfo | URL): Promise<Response> {
				const url = new URL(input instanceof Request ? input.url : input.toString());
				const body = files[url.pathname];
				if (body === undefined) {
					return new Response('Not Found', { status: 404 });
				}
				const contentType = url.pathname.endsWith('.json')
					? 'application/json'
					: 'text/html; charset=utf-8';
				return new Response(body, {
					status: 200,
					headers: { 'content-type': contentType },
				});
			},
		},
	};
}

const MOCK_ENV = createMockEnv({
	'/index.html': '<h1>Ashlar Demos</h1>',
	'/admin/index.html': '<h1>Admin Dashboard</h1>',
	'/admin/accordion.html': '<h1>Accordion Demo</h1>',
	'/spa/index.html': '<h1>DocuFlow SPA</h1>',
	'/docuflow/index.html': '<h1>DocuFlow Admin</h1>',
	'/admin/data/documents.json': JSON.stringify({
		data: [
			{
				id: 1,
				title: 'Security Policy #1',
				department: 'Operations',
				status: 'Approved',
				priority: 'Low',
				owner: 'Sofia Risteska',
				file_size: 20480,
				tags: ['iso'],
				created_at: 1771556163,
				updated_at: 1776339624,
			},
			{
				id: 2,
				title: 'Deploy Runbook',
				department: 'Engineering',
				status: 'Draft',
				priority: 'High',
				owner: 'Marko Petrovski',
				file_size: 2097152,
				tags: ['cloudflare'],
				created_at: 1771556200,
				updated_at: 1776400000,
			},
		],
	}),
});

test('Worker serves Admin documents API on both /admin/data/api.php and /demo/admin/data/api.php', async () => {
	const worker = createWorkerHandler();

	const res = await worker.fetch(
		new Request('https://demo.ashlar.software/admin/data/api.php?search=cloudflare&limit=10'),
		MOCK_ENV
	);
	assert.equal(res.status, 200);
	const body = (await res.json()) as { total: number; filtered: number; data: Array<{ id: number; file_size_display: string }> };
	assert.equal(body.total, 2);
	assert.equal(body.filtered, 1);
	assert.equal(body.data[0].id, 2);
	assert.equal(body.data[0].file_size_display, '2 MB');

	const prefixedRes = await worker.fetch(
		new Request('https://demo.ashlar.software/demo/admin/data/api.php?department=Operations'),
		MOCK_ENV
	);
	assert.equal(prefixedRes.status, 200);
	const prefixedBody = (await prefixedRes.json()) as { filtered: number };
	assert.equal(prefixedBody.filtered, 1);
});

test('Worker serves DocuFlow CRUD API and reset endpoint', async () => {
	const worker = createWorkerHandler();

	const listRes = await worker.fetch(
		new Request('https://demo.ashlar.software/docuflow/api/packages'),
		MOCK_ENV
	);
	assert.equal(listRes.status, 200);
	const listBody = (await listRes.json()) as { data: unknown[] };
	assert.equal(listBody.data.length, 4);

	const createRes = await worker.fetch(
		new Request('https://demo.ashlar.software/demo/docuflow/api/packages', {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({ name: 'Cloudflare Tier', max_users: 100, active: true }),
		}),
		MOCK_ENV
	);
	assert.equal(createRes.status, 201);
	const created = (await createRes.json()) as { id: number; name: string };
	assert.equal(created.id, 5);
	assert.equal(created.name, 'Cloudflare Tier');

	const resetRes = await worker.fetch(
		new Request('https://demo.ashlar.software/docuflow/api/reset'),
		MOCK_ENV
	);
	assert.equal(resetRes.status, 200);

	const afterReset = (await (
		await worker.fetch(new Request('https://demo.ashlar.software/docuflow/api/packages'), MOCK_ENV)
	).json()) as { data: unknown[] };
	assert.equal(afterReset.data.length, 4);
});

test('Worker blocks raw .php scripts and resolves SPA deep links', async () => {
	const worker = createWorkerHandler();

	const phpRes = await worker.fetch(
		new Request('https://demo.ashlar.software/docuflow/api.php'),
		MOCK_ENV
	);
	assert.equal(phpRes.status, 404);

	const spaDeepLink = await worker.fetch(
		new Request('https://demo.ashlar.software/spa/packages'),
		MOCK_ENV
	);
	assert.equal(spaDeepLink.status, 200);
	assert.equal(await spaDeepLink.text(), '<h1>DocuFlow SPA</h1>');

	const missingAsset = await worker.fetch(
		new Request('https://demo.ashlar.software/spa/nonexistent.js'),
		MOCK_ENV
	);
	assert.equal(missingAsset.status, 404);
});

test('Worker preserves .html URLs and resolves directory index.html with html_handling = none', async () => {
	const worker = createWorkerHandler();

	const rootRes = await worker.fetch(new Request('https://demo.ashlar.software/'), MOCK_ENV);
	assert.equal(rootRes.status, 200);
	assert.equal(await rootRes.text(), '<h1>Ashlar Demos</h1>');

	const htmlRes = await worker.fetch(
		new Request('https://demo.ashlar.software/admin/accordion.html'),
		MOCK_ENV
	);
	assert.equal(htmlRes.status, 200);
	assert.equal(await htmlRes.text(), '<h1>Accordion Demo</h1>');

	const dirSlashRes = await worker.fetch(
		new Request('https://demo.ashlar.software/admin/'),
		MOCK_ENV
	);
	assert.equal(dirSlashRes.status, 200);
	assert.equal(await dirSlashRes.text(), '<h1>Admin Dashboard</h1>');

	const dirNoSlashRes = await worker.fetch(
		new Request('https://demo.ashlar.software/admin'),
		MOCK_ENV
	);
	assert.equal(dirNoSlashRes.status, 302);
	assert.equal(dirNoSlashRes.headers.get('location'), 'https://demo.ashlar.software/admin/');
});
