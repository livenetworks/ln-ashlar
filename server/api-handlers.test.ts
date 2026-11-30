import test from 'node:test';
import assert from 'node:assert/strict';
import {
	createDocuflowStore,
	formatFileSize,
	queryDocuments,
	type DocumentRecord,
} from './api-handlers.ts';

const SAMPLE_DOCS: DocumentRecord[] = [
	{
		id: 1,
		title: 'Security Policy #1',
		department: 'Operations',
		status: 'Approved',
		priority: 'Low',
		owner: 'Sofia Risteska',
		file_size: 11112,
		tags: ['iso', 'gdpr'],
		created_at: 1771556163,
		updated_at: 1776339624,
	},
	{
		id: 2,
		title: 'Incident Response Runbook',
		department: 'Engineering',
		status: 'Draft',
		priority: 'High',
		owner: 'Marko Petrovski',
		file_size: 2621440,
		tags: ['soc2', 'ops'],
		created_at: 1771556200,
		updated_at: 1776400000,
	},
	{
		id: 3,
		title: 'Annual Audit Checklist',
		department: 'Operations',
		status: 'Review',
		priority: 'Medium',
		owner: 'Elena Trajkova',
		file_size: 524288,
		tags: ['iso', 'audit'],
		created_at: 1771556300,
		updated_at: 1776500000,
	},
];

test('formatFileSize formats KB and MB cleanly', () => {
	assert.equal(formatFileSize(11112), '10.9 KB');
	assert.equal(formatFileSize(2621440), '2.5 MB');
});

test('queryDocuments filters by search tokens, wildcards, and facet params', () => {
	const searchResult = queryDocuments(SAMPLE_DOCS, { search: 'iso oper*' });
	assert.equal(searchResult.total, 3);
	assert.equal(searchResult.filtered, 2);
	assert.deepEqual(
		searchResult.data.map((d) => d.id),
		[1, 3]
	);

	const facetResult = queryDocuments(SAMPLE_DOCS, {
		department: 'Operations,Engineering',
		status: 'Approved,Draft',
		priority: 'High',
	});
	assert.equal(facetResult.filtered, 1);
	assert.equal(facetResult.data[0].id, 2);
	assert.equal(facetResult.data[0].file_size_display, '2.5 MB');
});

test('queryDocuments sorts and paginates correctly', () => {
	const result = queryDocuments(SAMPLE_DOCS, {
		sort_field: 'file_size',
		sort_dir: 'desc',
		limit: 2,
		offset: 0,
	});
	assert.equal(result.total, 3);
	assert.equal(result.filtered, 3);
	assert.deepEqual(
		result.data.map((d) => d.id),
		[2, 3]
	);
});

test('DocuFlow store handles CRUD, dependent package guard, bulk delete, and reset', () => {
	const store = createDocuflowStore();

	const initial = store.list('packages');
	assert.equal(initial.status, 200);
	assert.equal((initial.body as { data: unknown[] }).data.length, 4);

	// Creating a package increments next_id and returns 201
	const created = store.create('packages', { name: 'Custom', max_users: '50', active: '1' });
	assert.equal(created.status, 201);
	assert.equal((created.body as { id: number }).id, 5);
	assert.equal((created.body as { max_users: number }).max_users, 50);
	assert.equal((created.body as { active: boolean }).active, true);

	// Updating package works
	const updated = store.update('packages', 5, { name: 'Custom Pro', max_users: 75, active: true });
	assert.equal(updated.status, 200);
	assert.equal((updated.body as { name: string }).name, 'Custom Pro');

	// Deleting a package with dependent tenants returns 422
	const blockedDelete = store.destroy('packages', 1);
	assert.equal(blockedDelete.status, 422);
	assert.equal((blockedDelete.body as { code: string }).code, 'has_dependents');
	assert.equal((blockedDelete.body as { dependents: number }).dependents, 2);

	// Deleting package without dependents succeeds
	const okDelete = store.destroy('packages', 5);
	assert.equal(okDelete.status, 200);

	// Bulk delete tenants and reset restores seed state
	store.bulkDelete('tenants', [1, 2]);
	assert.equal((store.list('tenants').body as { data: unknown[] }).data.length, 3);

	const resetRes = store.reset();
	assert.equal(resetRes.status, 200);
	assert.equal((store.list('tenants').body as { data: unknown[] }).data.length, 5);
});
