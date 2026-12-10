import {
	createDefaultDocuflowSeed,
	createDocuflowStore,
	queryDocuments,
	type DocuflowEntityName,
	type DocuflowSeedData,
	type DocumentQueryParams,
	type DocumentRecord,
} from './server/api-handlers.ts';

export interface AssetsFetcher {
	fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

export interface WorkerEnv {
	ASSETS: AssetsFetcher;
}

function jsonResponse(payload: unknown, status = 200): Response {
	return new Response(JSON.stringify(payload), {
		status,
		headers: {
			'content-type': 'application/json; charset=utf-8',
			'cache-control': 'no-store',
		},
	});
}

function stripDemoPrefix(pathname: string): string {
	if (pathname === '/demo' || pathname === '/demo/') return '/';
	if (pathname.startsWith('/demo/')) return pathname.slice('/demo'.length);
	return pathname;
}

function hasFileExtension(pathname: string): boolean {
	const lastSegment = pathname.split('/').pop() ?? '';
	return /\.[a-z0-9]{1,8}$/i.test(lastSegment);
}

export function createWorkerHandler() {
	let documentsPromise: Promise<DocumentRecord[]> | null = null;
	let docuflowStorePromise: Promise<ReturnType<typeof createDocuflowStore>> | null = null;

	async function getDocuments(env: WorkerEnv, origin: string): Promise<DocumentRecord[]> {
		if (!documentsPromise) {
			documentsPromise = (async () => {
				try {
					const res = await env.ASSETS.fetch(new Request(new URL('/admin/data/documents.json', origin)));
					if (!res.ok) return [];
					const parsed = (await res.json()) as { data?: DocumentRecord[] };
					return Array.isArray(parsed.data) ? parsed.data : [];
				} catch {
					return [];
				}
			})();
		}
		return documentsPromise;
	}

	async function getDocuflowStore(
		env: WorkerEnv,
		origin: string
	): Promise<ReturnType<typeof createDocuflowStore>> {
		if (!docuflowStorePromise) {
			docuflowStorePromise = (async () => {
				try {
					const res = await env.ASSETS.fetch(new Request(new URL('/docuflow/data/db.json', origin)));
					if (res.ok) {
						const parsed = (await res.json()) as Partial<DocuflowSeedData>;
						if (Array.isArray(parsed.packages) && Array.isArray(parsed.tenants)) {
							const maxPkgId = parsed.packages.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0);
							const maxTenantId = parsed.tenants.reduce(
								(max, t) => Math.max(max, Number(t.id) || 0),
								0
							);
							return createDocuflowStore({
								packages: parsed.packages,
								tenants: parsed.tenants,
								next_id: {
									packages: Number(parsed.next_id?.packages ?? maxPkgId + 1),
									tenants: Number(parsed.next_id?.tenants ?? maxTenantId + 1),
								},
							});
						}
					}
				} catch {
					// Fall back to default built-in seed data
				}
				return createDocuflowStore(createDefaultDocuflowSeed());
			})();
		}
		return docuflowStorePromise;
	}

	async function handleDocuflowApi(
		request: Request,
		url: URL,
		apiSubpath: string,
		env: WorkerEnv
	): Promise<Response> {
		const store = await getDocuflowStore(env, url.origin);
		const segments = apiSubpath.split('/').filter(Boolean);
		const entity = segments[0] ?? '';
		const tail = segments[1] ?? null;

		if (entity === 'reset') {
			const result = store.reset();
			return jsonResponse(result.body, result.status);
		}

		if (entity !== 'packages' && entity !== 'tenants') {
			return jsonResponse({ error: 'Unknown entity' }, 404);
		}

		const typedEntity: DocuflowEntityName = entity;
		const method = request.method.toUpperCase();

		let body: Record<string, unknown> = {};
		if (method === 'POST' || method === 'PUT' || method === 'DELETE') {
			const raw = await request.text();
			if (raw.trim() !== '') {
				try {
					const parsed = JSON.parse(raw);
					if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
						body = parsed as Record<string, unknown>;
					} else {
						return jsonResponse({ error: 'Invalid JSON' }, 400);
					}
				} catch {
					return jsonResponse({ error: 'Invalid JSON' }, 400);
				}
			}
		}

		if (method === 'GET' && !tail) {
			const searchRaw = url.searchParams.get('search') ?? url.searchParams.get('q') ?? '';
			const result = store.list(typedEntity, searchRaw);
			return jsonResponse(result.body, result.status);
		}
		if (method === 'POST' && !tail) {
			const result = store.create(typedEntity, body);
			return jsonResponse(result.body, result.status);
		}
		if (method === 'PUT' && tail) {
			const result = store.update(typedEntity, Number.parseInt(tail, 10), body);
			return jsonResponse(result.body, result.status);
		}
		if (method === 'DELETE' && tail === 'bulk-delete') {
			const ids = Array.isArray(body.ids) ? body.ids : [];
			const result = store.bulkDelete(typedEntity, ids);
			return jsonResponse(result.body, result.status);
		}
		if (method === 'DELETE' && tail) {
			const result = store.destroy(typedEntity, Number.parseInt(tail, 10));
			return jsonResponse(result.body, result.status);
		}

		return jsonResponse({ error: 'Method not allowed' }, 405);
	}

	return {
		async fetch(request: Request, env: WorkerEnv): Promise<Response> {
			const url = new URL(request.url);
			const normalizedPath = stripDemoPrefix(url.pathname);

			// 1. Admin Documents API (replaces demo/admin/data/api.php)
			if (normalizedPath === '/admin/data/api.php') {
				if (request.method.toUpperCase() !== 'GET') {
					return jsonResponse({ error: 'Method not allowed' }, 405);
				}
				const docs = await getDocuments(env, url.origin);
				const params: DocumentQueryParams = {
					search: url.searchParams.get('search') ?? undefined,
					q: url.searchParams.get('q') ?? undefined,
					department: url.searchParams.get('department') ?? undefined,
					status: url.searchParams.get('status') ?? undefined,
					priority: url.searchParams.get('priority') ?? undefined,
					sort_field: url.searchParams.get('sort_field') ?? undefined,
					sort_by: url.searchParams.get('sort_by') ?? undefined,
					sort_dir: url.searchParams.get('sort_dir') ?? undefined,
					limit: url.searchParams.get('limit') ?? undefined,
					offset: url.searchParams.get('offset') ?? undefined,
				};
				return jsonResponse(queryDocuments(docs, params), 200);
			}

			// 2. DocuFlow REST API (replaces demo/docuflow/api.php)
			if (normalizedPath === '/docuflow/api' || normalizedPath.startsWith('/docuflow/api/')) {
				const subpath = normalizedPath.slice('/docuflow/api'.length);
				return handleDocuflowApi(request, url, subpath, env);
			}

			// 3. Block direct access to any other PHP script
			if (normalizedPath.toLowerCase().endsWith('.php')) {
				return jsonResponse({ error: 'Not found' }, 404);
			}

			// 4. Static assets lookup (rewriting /demo/* transparently to ./* in demo directory)
			// With html_handling = "none", resolve trailing-slash directory paths to index.html
			const assetUrl = new URL(url.toString());
			assetUrl.pathname = normalizedPath.endsWith('/')
				? `${normalizedPath}index.html`
				: normalizedPath;
			const assetResponse = await env.ASSETS.fetch(new Request(assetUrl, request));

			if (assetResponse.status !== 404) {
				return assetResponse;
			}

			// 5. SPA deep-link fallbacks for /spa/*, /docuflow/*, and /workspace/*
			const method = request.method.toUpperCase();
			if ((method === 'GET' || method === 'HEAD') && !hasFileExtension(normalizedPath)) {
				if (normalizedPath === '/spa' || normalizedPath.startsWith('/spa/')) {
					return env.ASSETS.fetch(new Request(new URL('/spa/index.html', url.origin), request));
				}
				if (normalizedPath === '/docuflow' || normalizedPath.startsWith('/docuflow/')) {
					return env.ASSETS.fetch(new Request(new URL('/docuflow/index.html', url.origin), request));
				}
				if (normalizedPath === '/workspace' || normalizedPath.startsWith('/workspace/')) {
					return env.ASSETS.fetch(new Request(new URL('/workspace/index.html', url.origin), request));
				}

				// Directory without trailing slash (e.g. /admin -> /admin/) so relative links resolve properly
				const dirIndexProbe = await env.ASSETS.fetch(
					new Request(new URL(`${normalizedPath}/index.html`, url.origin), { method: 'HEAD' })
				);
				if (dirIndexProbe.status !== 404) {
					const redirectUrl = new URL(url.toString());
					redirectUrl.pathname = `${url.pathname}/`;
					return Response.redirect(redirectUrl.toString(), 302);
				}
			}

			return assetResponse;
		},
	};
}

export default createWorkerHandler();
