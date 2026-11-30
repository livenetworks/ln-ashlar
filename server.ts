import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';
import {
	createDefaultDocuflowSeed,
	createDocuflowStore,
	queryDocuments,
	type DocuflowEntityName,
	type DocuflowSeedData,
	type DocumentQueryParams,
	type DocumentRecord,
} from './server/api-handlers.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = __dirname;
const DEMO_DIR = path.join(ROOT_DIR, 'demo');

// Load Admin demo documents dataset into memory once
function loadDocumentsDataset(): DocumentRecord[] {
	const jsonPath = path.join(DEMO_DIR, 'admin', 'data', 'documents.json');
	try {
		const raw = fs.readFileSync(jsonPath, 'utf8');
		const parsed = JSON.parse(raw) as { data?: DocumentRecord[] };
		return Array.isArray(parsed.data) ? parsed.data : [];
	} catch (err) {
		console.warn('[server] Failed to load demo/admin/data/documents.json:', err);
		return [];
	}
}

// Load DocuFlow seed data from db.json if present, falling back to built-in seed
function loadDocuflowSeed(): DocuflowSeedData {
	const dbPath = path.join(DEMO_DIR, 'docuflow', 'data', 'db.json');
	try {
		const raw = fs.readFileSync(dbPath, 'utf8');
		const parsed = JSON.parse(raw) as Partial<DocuflowSeedData>;
		if (Array.isArray(parsed.packages) && Array.isArray(parsed.tenants)) {
			const maxPkgId = parsed.packages.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0);
			const maxTenantId = parsed.tenants.reduce((max, t) => Math.max(max, Number(t.id) || 0), 0);
			return {
				packages: parsed.packages,
				tenants: parsed.tenants,
				next_id: {
					packages: Number(parsed.next_id?.packages ?? maxPkgId + 1),
					tenants: Number(parsed.next_id?.tenants ?? maxTenantId + 1),
				},
			};
		}
	} catch (err) {
		console.warn('[server] Falling back to default DocuFlow seed:', err);
	}
	return createDefaultDocuflowSeed();
}

const documents = loadDocumentsDataset();
const docuflowStore = createDocuflowStore(loadDocuflowSeed());

const app = express();
app.disable('x-powered-by');
app.use(express.json());

// ─── 1. Admin Documents API (replaces demo/admin/data/api.php) ────────
function handleAdminDocumentsApi(req: Request, res: Response): void {
	const q = req.query as Record<string, string | undefined>;
	const params: DocumentQueryParams = {
		search: q.search,
		q: q.q,
		department: q.department,
		status: q.status,
		priority: q.priority,
		sort_field: q.sort_field,
		sort_by: q.sort_by,
		sort_dir: q.sort_dir,
		limit: q.limit,
		offset: q.offset,
	};
	res.json(queryDocuments(documents, params));
}

app.get(['/admin/data/api.php', '/demo/admin/data/api.php'], handleAdminDocumentsApi);

// ─── 2. DocuFlow REST API (replaces demo/docuflow/api.php) ────────────
function createDocuflowRouter() {
	const router = express.Router();

	router.all('/reset', (_req: Request, res: Response) => {
		const result = docuflowStore.reset();
		res.status(result.status).json(result.body);
	});

	router.all(['/:entity', '/:entity/:tail'], (req: Request, res: Response) => {
		const rawEntity = req.params.entity;
		const entity = Array.isArray(rawEntity) ? rawEntity[0] : rawEntity;
		if (entity !== 'packages' && entity !== 'tenants') {
			res.status(404).json({ error: 'Unknown entity' });
			return;
		}
		const typedEntity: DocuflowEntityName = entity;
		const rawTail = req.params.tail;
		const tail = Array.isArray(rawTail) ? rawTail[0] : rawTail;
		const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;

		if (req.method === 'GET' && !tail) {
			const searchRaw = String(req.query.search ?? req.query.q ?? '');
			const result = docuflowStore.list(typedEntity, searchRaw);
			res.status(result.status).json(result.body);
			return;
		}
		if (req.method === 'POST' && !tail) {
			const result = docuflowStore.create(typedEntity, body);
			res.status(result.status).json(result.body);
			return;
		}
		if (req.method === 'PUT' && tail) {
			const result = docuflowStore.update(typedEntity, Number.parseInt(tail, 10), body);
			res.status(result.status).json(result.body);
			return;
		}
		if (req.method === 'DELETE' && tail === 'bulk-delete') {
			const ids = Array.isArray(body.ids) ? body.ids : [];
			const result = docuflowStore.bulkDelete(typedEntity, ids);
			res.status(result.status).json(result.body);
			return;
		}
		if (req.method === 'DELETE' && tail) {
			const result = docuflowStore.destroy(typedEntity, Number.parseInt(tail, 10));
			res.status(result.status).json(result.body);
			return;
		}
		res.status(405).json({ error: 'Method not allowed' });
	});

	return router;
}

const docuflowRouter = createDocuflowRouter();
app.use('/docuflow/api', docuflowRouter);
app.use('/demo/docuflow/api', docuflowRouter);

// Prevent raw PHP scripts from ever being served as static text
app.use((req, res, next) => {
	if (req.path.toLowerCase().endsWith('.php')) {
		res.status(404).json({ error: 'Not found' });
		return;
	}
	next();
});

// ─── 3. Static Asset Serving (mirrors root .htaccess) ─────────────────
app.use('/demo', express.static(DEMO_DIR, { index: 'index.html' }));
app.use('/', express.static(DEMO_DIR, { index: 'index.html' }));

// Allow direct access to repository asset/component/doc folders if referenced
for (const dir of ['assets', 'components', 'docs', 'docs-mcp']) {
	const fullDir = path.join(ROOT_DIR, dir);
	if (fs.existsSync(fullDir)) {
		app.use(`/${dir}`, express.static(fullDir));
	}
}

// ─── 4. SPA Deep-Link Fallbacks (mirrors demo/spa/.htaccess) ──────────
const spaIndex = path.join(DEMO_DIR, 'spa', 'index.html');
const docuflowIndex = path.join(DEMO_DIR, 'docuflow', 'index.html');
const workspaceIndex = path.join(DEMO_DIR, 'workspace', 'index.html');

app.get(['/spa', '/spa/{*splat}', '/demo/spa', '/demo/spa/{*splat}'], (_req: Request, res: Response) => {
	res.sendFile(spaIndex);
});

app.get(['/docuflow', '/docuflow/{*splat}', '/demo/docuflow', '/demo/docuflow/{*splat}'], (_req: Request, res: Response) => {
	res.sendFile(docuflowIndex);
});

app.get(['/workspace', '/workspace/{*splat}', '/demo/workspace', '/demo/workspace/{*splat}'], (_req: Request, res: Response) => {
	res.sendFile(workspaceIndex);
});

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.listen(PORT, HOST, () => {
	console.log(`ln-ashlar demo server running at http://${HOST}:${PORT}`);
});
