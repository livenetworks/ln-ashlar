export interface DocumentRecord {
	id: number;
	title: string;
	department: string;
	status: string;
	priority: string;
	owner: string;
	file_size: number;
	tags: string[];
	created_at: number;
	updated_at: number;
}

export interface FormattedDocumentRecord extends DocumentRecord {
	file_size_display: string;
	updated_display: string;
}

export interface DocumentQueryParams {
	search?: string;
	q?: string;
	department?: string;
	status?: string;
	priority?: string;
	sort_field?: string;
	sort_by?: string;
	sort_dir?: string;
	limit?: string | number;
	offset?: string | number;
}

export interface DocumentQueryResult {
	data: FormattedDocumentRecord[];
	total: number;
	filtered: number;
}

const ALLOWED_DOCUMENT_SORT_FIELDS = new Set<keyof DocumentRecord>([
	'id',
	'title',
	'department',
	'status',
	'priority',
	'owner',
	'file_size',
	'created_at',
	'updated_at',
]);

const NUMERIC_DOCUMENT_FIELDS = new Set<keyof DocumentRecord>([
	'id',
	'file_size',
	'created_at',
	'updated_at',
]);

function escapeRegex(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildWildcardRegex(token: string): RegExp {
	const escaped = escapeRegex(token).replace(/\\\*/g, '.*').replace(/(\.\*)+/g, '.*');
	return new RegExp(escaped, 'i');
}

function parseCsvParam(raw: string | undefined): Set<string> | null {
	if (!raw) return null;
	const parts = raw
		.split(',')
		.map((part) => part.trim())
		.filter(Boolean);
	return parts.length > 0 ? new Set(parts) : null;
}

export function formatFileSize(bytes: number): string {
	if (bytes >= 1048576) {
		return `${Math.round((bytes / 1048576) * 10) / 10} MB`;
	}
	return `${Math.round((bytes / 1024) * 10) / 10} KB`;
}

export function formatUnixDate(unixSeconds: number): string {
	if (!Number.isFinite(unixSeconds) || unixSeconds <= 0) {
		return '1970-01-01';
	}
	return new Date(unixSeconds * 1000).toISOString().slice(0, 10);
}

export function queryDocuments(
	records: readonly DocumentRecord[],
	params: DocumentQueryParams
): DocumentQueryResult {
	const grandTotal = records.length;

	const searchRaw = (params.search ?? params.q ?? '').trim();
	const tokenRegexes = searchRaw
		? searchRaw
				.split(/\s+/)
				.filter(Boolean)
				.map(buildWildcardRegex)
		: [];

	const deptFilter = parseCsvParam(params.department);
	const statusFilter = parseCsvParam(params.status);
	const priorityFilter = parseCsvParam(params.priority);

	let rows = records.filter((rec) => {
		if (deptFilter && !deptFilter.has(rec.department)) return false;
		if (statusFilter && !statusFilter.has(rec.status)) return false;
		if (priorityFilter && !priorityFilter.has(rec.priority)) return false;

		if (tokenRegexes.length > 0) {
			const tagsStr = JSON.stringify(rec.tags ?? []);
			const fields = [rec.title, rec.department, rec.owner, tagsStr, rec.status, rec.priority];
			for (const rx of tokenRegexes) {
				if (!fields.some((field) => rx.test(field))) {
					return false;
				}
			}
		}
		return true;
	});

	const filteredCount = rows.length;

	const sortField = (params.sort_field ?? params.sort_by ?? '').trim() as keyof DocumentRecord;
	if (sortField && ALLOWED_DOCUMENT_SORT_FIELDS.has(sortField)) {
		const isDesc = (params.sort_dir ?? '').toLowerCase() === 'desc';
		const dir = isDesc ? -1 : 1;
		rows = [...rows].sort((a, b) => {
			if (NUMERIC_DOCUMENT_FIELDS.has(sortField)) {
				return dir * (Number(a[sortField]) - Number(b[sortField]));
			}
			const av = String(a[sortField] ?? '').toLowerCase();
			const bv = String(b[sortField] ?? '').toLowerCase();
			if (av < bv) return -1 * dir;
			if (av > bv) return 1 * dir;
			return 0;
		});
	}

	const limit = Math.max(0, Number.parseInt(String(params.limit ?? 0), 10) || 0);
	const offset = Math.max(0, Number.parseInt(String(params.offset ?? 0), 10) || 0);
	const sliced = limit > 0 ? rows.slice(offset, offset + limit) : rows;

	const formatted: FormattedDocumentRecord[] = sliced.map((rec) => ({
		...rec,
		id: Number(rec.id),
		file_size: Number(rec.file_size),
		created_at: Number(rec.created_at),
		updated_at: Number(rec.updated_at),
		tags: Array.isArray(rec.tags) ? rec.tags : [],
		file_size_display: formatFileSize(Number(rec.file_size)),
		updated_display: formatUnixDate(Number(rec.updated_at)),
	}));

	return {
		data: formatted,
		total: grandTotal,
		filtered: filteredCount,
	};
}

// ─── DocuFlow In-Memory CRUD Store ──────────────────────────

export interface DocuflowPackage {
	id: number;
	name: string;
	max_users: number;
	max_guests: number;
	max_standards: number;
	max_documents: number;
	max_storage: number;
	active: boolean;
}

export interface DocuflowTenant {
	id: number;
	name: string;
	slug: string;
	custom_domain: string;
	package_id: number;
	auth_method: string;
	doc_numbering_scheme: string;
	review_interval: number;
	brand_primary: string;
	brand_secondary: string;
	read_confirmation: boolean;
	active: boolean;
}

export type DocuflowEntityName = 'packages' | 'tenants';

export interface DocuflowSeedData {
	packages: DocuflowPackage[];
	tenants: DocuflowTenant[];
	next_id: {
		packages: number;
		tenants: number;
	};
}

export interface ApiResponse {
	status: number;
	body: unknown;
}

export function createDefaultDocuflowSeed(): DocuflowSeedData {
	return {
		packages: [
			{
				id: 1,
				name: 'Starter',
				max_users: 5,
				max_guests: 2,
				max_standards: 1,
				max_documents: 100,
				max_storage: 5,
				active: true,
			},
			{
				id: 2,
				name: 'Professional',
				max_users: 25,
				max_guests: 10,
				max_standards: 5,
				max_documents: 1000,
				max_storage: 50,
				active: true,
			},
			{
				id: 3,
				name: 'Enterprise',
				max_users: 0,
				max_guests: 100,
				max_standards: 50,
				max_documents: 100000,
				max_storage: 500,
				active: true,
			},
			{
				id: 4,
				name: 'Legacy',
				max_users: 10,
				max_guests: 0,
				max_standards: 2,
				max_documents: 250,
				max_storage: 10,
				active: false,
			},
		],
		tenants: [
			{
				id: 1,
				name: 'Acme Corp',
				slug: 'acme',
				custom_domain: '',
				package_id: 1,
				auth_method: 'Local',
				doc_numbering_scheme: '{TYPE}-{SEQ:4}',
				review_interval: 365,
				brand_primary: '#2563eb',
				brand_secondary: '#1e40af',
				read_confirmation: true,
				active: true,
			},
			{
				id: 2,
				name: 'Globex',
				slug: 'globex',
				custom_domain: 'globex.example.com',
				package_id: 1,
				auth_method: 'LDAP',
				doc_numbering_scheme: '{TYPE}-{SEQ:4}',
				review_interval: 365,
				brand_primary: '#16a34a',
				brand_secondary: '#15803d',
				read_confirmation: false,
				active: true,
			},
			{
				id: 3,
				name: 'Initech',
				slug: 'initech',
				custom_domain: '',
				package_id: 2,
				auth_method: 'Local',
				doc_numbering_scheme: '{TYPE}-{SEQ:4}',
				review_interval: 365,
				brand_primary: '#dc2626',
				brand_secondary: '#b91c1c',
				read_confirmation: true,
				active: true,
			},
			{
				id: 4,
				name: 'Umbrella',
				slug: 'umbrella',
				custom_domain: 'umbrella.example.com',
				package_id: 2,
				auth_method: 'LDAP',
				doc_numbering_scheme: '{TYPE}-{SEQ:4}',
				review_interval: 365,
				brand_primary: '#7c3aed',
				brand_secondary: '#6d28d9',
				read_confirmation: false,
				active: true,
			},
			{
				id: 5,
				name: 'Wayne Enterprises',
				slug: 'wayne',
				custom_domain: '',
				package_id: 3,
				auth_method: 'Local',
				doc_numbering_scheme: '{TYPE}-{SEQ:4}',
				review_interval: 365,
				brand_primary: '#0f172a',
				brand_secondary: '#1e293b',
				read_confirmation: true,
				active: true,
			},
		],
		next_id: {
			packages: 5,
			tenants: 6,
		},
	};
}

function toBool(value: unknown, fallback = false): boolean {
	if (value === undefined || value === null) return fallback;
	if (typeof value === 'boolean') return value;
	if (typeof value === 'number') return value !== 0;
	const str = String(value).toLowerCase().trim();
	if (str === '' || str === '0' || str === 'false' || str === 'off') return false;
	return true;
}

function toInt(value: unknown, fallback = 0): number {
	const parsed = Number.parseInt(String(value ?? ''), 10);
	return Number.isNaN(parsed) ? fallback : parsed;
}

function pickPackageFields(body: Record<string, unknown>): Omit<DocuflowPackage, 'id'> {
	return {
		name: body.name !== undefined ? String(body.name) : '',
		max_users: toInt(body.max_users, 0),
		max_guests: toInt(body.max_guests, 0),
		max_standards: toInt(body.max_standards, 0),
		max_documents: toInt(body.max_documents, 0),
		max_storage: toInt(body.max_storage, 0),
		active: toBool(body.active, false),
	};
}

function pickTenantFields(body: Record<string, unknown>): Omit<DocuflowTenant, 'id'> {
	return {
		name: body.name !== undefined ? String(body.name) : '',
		slug: body.slug !== undefined ? String(body.slug) : '',
		custom_domain: body.custom_domain !== undefined ? String(body.custom_domain) : '',
		package_id: toInt(body.package_id, 0),
		auth_method: body.auth_method !== undefined ? String(body.auth_method) : 'Local',
		doc_numbering_scheme:
			body.doc_numbering_scheme !== undefined ? String(body.doc_numbering_scheme) : '{TYPE}-{SEQ:4}',
		review_interval: toInt(body.review_interval, 365),
		brand_primary: body.brand_primary !== undefined ? String(body.brand_primary) : '#000000',
		brand_secondary: body.brand_secondary !== undefined ? String(body.brand_secondary) : '#000000',
		read_confirmation: toBool(body.read_confirmation, false),
		active: toBool(body.active, false),
	};
}

export function createDocuflowStore(initialSeed?: DocuflowSeedData) {
	const seedSource = initialSeed ?? createDefaultDocuflowSeed();
	let packages = new Map<number, DocuflowPackage>();
	let tenants = new Map<number, DocuflowTenant>();
	let nextId = { packages: 1, tenants: 1 };

	function hydrate(seed: DocuflowSeedData): void {
		packages = new Map(seed.packages.map((item) => [Number(item.id), { ...item, id: Number(item.id) }]));
		tenants = new Map(seed.tenants.map((item) => [Number(item.id), { ...item, id: Number(item.id) }]));
		nextId = {
			packages: Number(seed.next_id?.packages ?? seed.packages.length + 1),
			tenants: Number(seed.next_id?.tenants ?? seed.tenants.length + 1),
		};
	}

	hydrate(seedSource);

	return {
		reset(): ApiResponse {
			hydrate(seedSource);
			return { status: 200, body: { ok: true } };
		},

		list(entity: DocuflowEntityName, searchRaw = ''): ApiResponse {
			let items: Array<DocuflowPackage | DocuflowTenant> =
				entity === 'packages' ? [...packages.values()] : [...tenants.values()];
			const search = searchRaw.trim();

			if (search !== '') {
				const tokenRegexes = search
					.split(/\s+/)
					.filter(Boolean)
					.map(buildWildcardRegex);

				items = items.filter((item) => {
					const searchable = Object.values(item)
						.map((val) => (typeof val === 'object' && val !== null ? JSON.stringify(val) : String(val)))
						.join(' ');
					return tokenRegexes.every((rx) => rx.test(searchable));
				});
			}

			return {
				status: 200,
				body: {
					data: items,
					deleted: [],
					synced_at: Math.floor(Date.now() / 1000),
				},
			};
		},

		create(entity: DocuflowEntityName, body: Record<string, unknown>): ApiResponse {
			if (entity === 'packages') {
				const id = nextId.packages++;
				const record: DocuflowPackage = { id, ...pickPackageFields(body) };
				packages.set(id, record);
				return { status: 201, body: record };
			}
			const id = nextId.tenants++;
			const record: DocuflowTenant = { id, ...pickTenantFields(body) };
			tenants.set(id, record);
			return { status: 201, body: record };
		},

		update(entity: DocuflowEntityName, id: number, body: Record<string, unknown>): ApiResponse {
			if (entity === 'packages') {
				const existing = packages.get(id);
				if (!existing) return { status: 404, body: { error: 'Not found' } };
				const updated: DocuflowPackage = { ...existing, ...pickPackageFields(body), id };
				packages.set(id, updated);
				return { status: 200, body: updated };
			}
			const existing = tenants.get(id);
			if (!existing) return { status: 404, body: { error: 'Not found' } };
			const updated: DocuflowTenant = { ...existing, ...pickTenantFields(body), id };
			tenants.set(id, updated);
			return { status: 200, body: updated };
		},

		destroy(entity: DocuflowEntityName, id: number): ApiResponse {
			if (entity === 'packages') {
				if (!packages.has(id)) return { status: 404, body: { error: 'Not found' } };
				let dependents = 0;
				for (const tenant of tenants.values()) {
					if (tenant.package_id === id) dependents++;
				}
				if (dependents > 0) {
					return {
						status: 422,
						body: {
							error: 'Package has dependent tenants',
							code: 'has_dependents',
							dependents,
						},
					};
				}
				packages.delete(id);
				return { status: 200, body: { ok: true } };
			}
			if (!tenants.has(id)) return { status: 404, body: { error: 'Not found' } };
			tenants.delete(id);
			return { status: 200, body: { ok: true } };
		},

		bulkDelete(entity: DocuflowEntityName, ids: unknown[]): ApiResponse {
			const map = entity === 'packages' ? packages : tenants;
			for (const rawId of ids) {
				const id = toInt(rawId, -1);
				if (id > 0) map.delete(id);
			}
			return { status: 200, body: { ok: true } };
		},
	};
}
