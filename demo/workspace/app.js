/* ==========================================================================
   ln-ashlar Workspace Coordinator (Layer 2)
   Coordinates:
     - Inline JSON store seeding into ln-data-store (IndexedDB)
     - Data mappers & computed presenters for ws_issues, ws_inbox, ws_teams
     - Multi-page SPA route initialization via ln-router:navigated
     - Projects List / Board view synced with ln-filter & ln-search
     - Issue Inspector via ln-fill (data-ln-fillable) & template cloning
     - Modal CRUD completion (ln-modal + ln-form + ln-validate + ln-toast)
     - Appearance switching (Mode, Skin, Density)
   ========================================================================== */
(function () {
	'use strict';

	const STATUS_ORDER = ['backlog', 'in-progress', 'done', 'icebox'];
	const STATUS_META = {
		'in-progress': { label: 'In Progress', icon: '#ws-status-in-progress' },
		'backlog':     { label: 'Backlog',     icon: '#ws-status-backlog' },
		'icebox':      { label: 'Icebox',      icon: '#ws-status-icebox' },
		'done':        { label: 'Done',        icon: '#ws-status-done' }
	};

	const OWNERS = {
		PO: 'Prince Ojakorotu',
		DN: 'Design Nerd',
		AM: 'Ana Markovska',
		KL: 'Kiril Lazarov',
		SR: 'Stefan Ristov'
	};

	const TEAM_TAG_MAP = {
		Engineering: 'Infra',
		Design: 'Design',
		Product: 'Magic'
	};

	const SEED_MAP = [
		{ storeId: 'ws_issues', scriptId: 'ws-seed-issues' },
		{ storeId: 'ws_inbox',  scriptId: 'ws-seed-inbox' },
		{ storeId: 'ws_teams',  scriptId: 'ws-seed-teams' }
	];

	const root = document.documentElement;
	const inspectorEl = document.getElementById('workspace-inspector');
	const issuesCoordEl = document.getElementById('ws_issues-coordinator');
	const issuesStoreEl = document.getElementById('ws_issues');
	const inboxCoordEl = document.getElementById('ws_inbox-coordinator');
	const inboxStoreEl = document.getElementById('ws_inbox');
	const teamsCoordEl = document.getElementById('ws_teams-coordinator');
	const teamsStoreEl = document.getElementById('ws_teams');

	let nextIssueNumber = 355;
	let currentViewMode = 'list';
	let selectedIssueId = null;
	let pendingViewMode = null;
	let docCounter = 3;
	let linkCounter = 3;

	function notify(type, title, message) {
		window.dispatchEvent(new CustomEvent('ln-toast:enqueue', {
			detail: { type: type, title: title, message: message }
		}));
	}

	function readSeedJson(scriptId) {
		const el = document.getElementById(scriptId);
		if (!el || !el.textContent) return [];
		try {
			const parsed = JSON.parse(el.textContent);
			return Array.isArray(parsed) ? parsed : [];
		} catch (_) {
			return [];
		}
	}

	// ─── 1. Data Mappers, Presenters & Inline JSON Seeding ────────────────
	function registerMappersAndPresenters() {
		if (window.lnCore && typeof window.lnCore.registerDataMapper === 'function') {
			window.lnCore.registerDataMapper('ws_issues', {
				ingress: function (r) { return r; },
				egress: function (r) {
					const out = Object.assign({}, r);
					if (!out.code) out.code = 'ENG-' + (nextIssueNumber++);
					if (out.assignee && OWNERS[out.assignee]) out.owner = OWNERS[out.assignee];
					else if (!out.owner) out.owner = 'Design Nerd';
					if (!out.priority) out.priority = 'Medium';
					if (!out.due) out.due = '2026-02-24';
					if (!out.desc) out.desc = 'Created from workspace modal.';
					return out;
				}
			});

			window.lnCore.registerDataMapper('ws_teams', {
				ingress: function (r) { return r; },
				egress: function (r) {
					const out = Object.assign({}, r);
					if (out.initials) out.initials = String(out.initials).toUpperCase().slice(0, 3);
					if (out.capacity != null && out.capacity !== '') out.capacity = Math.max(10, Math.min(100, Number(out.capacity) || 75));
					else out.capacity = 75;
					if (!out.status) out.status = 'Active';
					if (out.email && window.lnObfuscator) {
						const obfEmail = window.lnObfuscator.obfuscate(String(out.email).trim());
						out.emailText = obfEmail;
						out.emailHref = window.lnObfuscator.obfuscate('mailto:') + obfEmail;
						delete out.email;
					} else if (!out.emailText) {
						const fallback = window.lnObfuscator ? window.lnObfuscator.obfuscate('team@ashlar.software') : 'team@ashlar.software';
						out.emailText = fallback;
						out.emailHref = (window.lnObfuscator ? window.lnObfuscator.obfuscate('mailto:') : 'mailto:') + fallback;
					}
					return out;
				}
			});
		}

		if (issuesStoreEl && issuesStoreEl.lnDataStore) {
			issuesStoreEl.lnDataStore.setPresenters({
				computed: {
					statusLabel: function (r) { return (STATUS_META[r.status] || STATUS_META['in-progress']).label; },
					statusIcon: function (r) { return (STATUS_META[r.status] || STATUS_META['in-progress']).icon; },
					statusIconClass: function (r) { return 'status-icon ' + (r.status || 'in-progress'); },
					priorityLabel: function (r) { return (r.priority || 'Medium') + ' priority'; },
					cycleAriaLabel: function (r) { return 'Cycle status for ' + (r.code || r.id); }
				}
			});
		}

		if (inboxStoreEl && inboxStoreEl.lnDataStore) {
			inboxStoreEl.lnDataStore.setPresenters({
				computed: {
					isUnread: function (r) { return r.unread === 'true' || r.unread === true; },
					readActionLabel: function (r) { return (r.unread === 'true' || r.unread === true) ? 'Mark read' : 'Mark unread'; }
				}
			});
		}

		if (teamsStoreEl && teamsStoreEl.lnDataStore) {
			teamsStoreEl.lnDataStore.setPresenters({
				computed: {
					teamTag: function (r) { return TEAM_TAG_MAP[r.team] || 'Magic'; }
				}
			});
		}
	}

	function seedStoreFromInlineJson(entry) {
		const storeEl = document.getElementById(entry.storeId);
		if (!storeEl) return;

		function applySeed() {
			const store = storeEl.lnDataStore;
			if (!store) return;
			const records = readSeedJson(entry.scriptId);
			if (records.length > 0) {
				store.applySync(records, [], Math.floor(Date.now() / 1000));
			}
		}

		storeEl.addEventListener('ln-data-store:initialized', function (e) {
			if (!e.detail || !e.detail.hasCache || e.detail.count === 0) {
				applySeed();
			}
		});

		const inst = storeEl.lnDataStore;
		if (inst && inst.isInitialized && (!inst.hasCache || inst.totalCount === 0)) {
			applySeed();
		}
	}

	// ─── 2. Appearance Switchers (Mode, Skin, Density) ────────────────────
	function syncAppearanceButtons() {
		const mode = root.getAttribute('data-mode') || 'light';
		const skin = root.getAttribute('data-skin') || 'default';
		const density = root.getAttribute('data-density') || 'compact';

		document.querySelectorAll('[data-ws-mode]').forEach(function (btn) {
			if (btn.getAttribute('data-ws-mode') === mode) btn.setAttribute('aria-current', 'true');
			else btn.removeAttribute('aria-current');
		});
		document.querySelectorAll('[data-ws-skin]').forEach(function (btn) {
			if (btn.getAttribute('data-ws-skin') === skin) btn.setAttribute('aria-current', 'true');
			else btn.removeAttribute('aria-current');
		});
		document.querySelectorAll('[data-ws-density]').forEach(function (btn) {
			if (btn.getAttribute('data-ws-density') === density) btn.setAttribute('aria-current', 'true');
			else btn.removeAttribute('aria-current');
		});
	}

	document.addEventListener('click', function (e) {
		const modeBtn = e.target.closest('[data-ws-mode]');
		if (modeBtn) {
			const val = modeBtn.getAttribute('data-ws-mode');
			root.setAttribute('data-mode', val);
			try { localStorage.setItem('ln-ws-mode', val); } catch (_) {}
			syncAppearanceButtons();
			return;
		}

		const skinBtn = e.target.closest('[data-ws-skin]');
		if (skinBtn) {
			const val = skinBtn.getAttribute('data-ws-skin');
			if (val === 'default') root.removeAttribute('data-skin');
			else root.setAttribute('data-skin', val);
			try { localStorage.setItem('ln-ws-skin', val); } catch (_) {}
			syncAppearanceButtons();
			return;
		}

		const densityBtn = e.target.closest('[data-ws-density]');
		if (densityBtn) {
			const val = densityBtn.getAttribute('data-ws-density');
			root.setAttribute('data-density', val);
			try { localStorage.setItem('ln-ws-density', val); } catch (_) {}
			syncAppearanceButtons();
			return;
		}

		const viewBtn = e.target.closest('[data-set-view]');
		if (viewBtn) {
			setViewMode(viewBtn.getAttribute('data-set-view'));
			return;
		}

		const navViewLink = e.target.closest('[data-nav-view]');
		if (navViewLink) {
			pendingViewMode = navViewLink.getAttribute('data-nav-view');
		}
	});

	function setViewMode(mode) {
		currentViewMode = mode === 'board' ? 'board' : 'list';
		const groups = document.getElementById('issue-groups');
		if (groups) groups.setAttribute('data-view', currentViewMode);
		document.querySelectorAll('[data-set-view]').forEach(function (btn) {
			btn.setAttribute('aria-pressed', btn.getAttribute('data-set-view') === currentViewMode ? 'true' : 'false');
		});
	}

	// ─── 3. Progress Metrics & Inspector Sync (ln-fill) ───────────────────
	function updateProgressMetrics() {
		const store = issuesStoreEl && issuesStoreEl.lnDataStore;
		if (!store || !store.canServe) return;

		store.getAll({}).then(function (res) {
			const all = res.data || [];
			const total = all.length;
			const started = all.filter(function (r) { return r.status === 'in-progress'; }).length;
			const completed = all.filter(function (r) { return r.status === 'done'; }).length;

			const startedPct = total ? Math.round((started / total) * 100) : 0;
			const completedPct = total ? Math.round((completed / total) * 100) : 0;
			const activePct = total ? Math.round(((started + completed) / total) * 100) : 0;

			const startedEl = document.getElementById('metric-started');
			const completedEl = document.getElementById('metric-completed');
			const engPctEl = document.getElementById('engineering-pct');

			if (startedEl) {
				startedEl.value = String(startedPct);
				startedEl.textContent = started + ' · ' + startedPct + '%';
			}
			if (completedEl) {
				completedEl.value = String(completedPct);
				completedEl.textContent = completed + ' · ' + completedPct + '%';
			}
			if (engPctEl) {
				engPctEl.value = String(activePct);
				engPctEl.textContent = activePct + '%';
			}

			const endY = Math.round(92 - (completedPct / 100) * 68);
			const completedLine = document.getElementById('chart-completed-line');
			const completedArea = document.getElementById('chart-completed-area');
			if (completedLine && completedArea) {
				const dLine = 'M 0 84 C 38 80, 68 96, 104 86 C 140 74, 172 60, 204 66 C 236 70, 256 ' + Math.min(100, endY + 14) + ', 280 ' + endY;
				completedLine.setAttribute('d', dLine);
				completedArea.setAttribute('d', 'M 0 114 L 0 84 C 38 80, 68 96, 104 86 C 140 74, 172 60, 204 66 C 236 70, 256 ' + Math.min(100, endY + 14) + ', 280 ' + endY + ' L 280 114 Z');
			}

			// Sync Views stacked progress bar if currently mounted
			const stackedBar = document.getElementById('ws-status-stacked-bar');
			if (stackedBar) {
				stackedBar.setAttribute('data-ln-progress-max', String(Math.max(1, total)));
				const bars = stackedBar.querySelectorAll('[data-ln-progress]');
				const backlog = all.filter(function (r) { return r.status === 'backlog'; }).length;
				if (bars[0]) bars[0].setAttribute('data-ln-progress', String(completed));
				if (bars[1]) bars[1].setAttribute('data-ln-progress', String(started));
				if (bars[2]) bars[2].setAttribute('data-ln-progress', String(backlog));
			}
		});
	}

	function showProjectInInspector() {
		selectedIssueId = null;
		document.querySelectorAll('.issue-row[data-selected="true"]').forEach(function (el) {
			el.removeAttribute('data-selected');
		});
		if (!inspectorEl || !window.lnCore) return;
		window.lnCore.lnFill(inspectorEl, {
			heading: 'Project Hotek Chain',
			desc: 'Lightning fast and lower gas fees',
			statusLabel: 'In Progress',
			statusIcon: '#ws-status-in-progress',
			statusIconClass: 'status-icon in-progress',
			assignee: 'PO',
			owner: 'Prince Ojakorotu',
			due: '2026-02-18',
			team: 'ENG',
			isIssue: false
		});
	}

	function showIssueInInspector(record) {
		if (!record || !inspectorEl || !window.lnCore) return;
		selectedIssueId = String(record.id);

		document.querySelectorAll('.issue-row[data-selected="true"]').forEach(function (el) {
			el.removeAttribute('data-selected');
		});
		const activeRow = document.querySelector('.issue-row[data-id="' + CSS.escape(selectedIssueId) + '"]');
		if (activeRow) activeRow.setAttribute('data-selected', 'true');

		const meta = STATUS_META[record.status] || STATUS_META['in-progress'];
		const code = record.code || record.id;

		window.lnCore.lnFill(inspectorEl, {
			heading: code + ' · ' + (record.title || ''),
			desc: record.desc || 'No additional description provided.',
			statusLabel: meta.label,
			statusIcon: meta.icon,
			statusIconClass: 'status-icon ' + (record.status || 'in-progress'),
			assignee: record.assignee || 'DN',
			owner: record.owner || OWNERS[record.assignee] || 'Design Nerd',
			due: record.due || '2026-02-18',
			team: 'ENG',
			isIssue: true
		});

		const editBtn = document.getElementById('inspector-edit-btn');
		if (editBtn) {
			editBtn.setAttribute('data-ln-fill-id', String(record.id));
			editBtn.setAttribute('data-ln-fill-code', code);
			editBtn.setAttribute('data-ln-fill-title', record.title || '');
			editBtn.setAttribute('data-ln-fill-desc', record.desc || '');
			editBtn.setAttribute('data-ln-fill-status', record.status || 'in-progress');
			editBtn.setAttribute('data-ln-fill-tag', record.tag || 'Magic');
			editBtn.setAttribute('data-ln-fill-assignee', record.assignee || 'PO');
			editBtn.setAttribute('data-ln-fill-due', record.due || '2026-02-18');
		}

		if (inspectorEl.getAttribute('data-ln-toggle') === 'close') {
			inspectorEl.setAttribute('data-ln-toggle', 'open');
		}
	}

	function openIssueById(id) {
		const store = issuesStoreEl && issuesStoreEl.lnDataStore;
		if (!store || !id) return;
		store.getById(id).then(function (rec) {
			if (rec) showIssueInInspector(rec);
		});
	}

	// ─── 4. Route Views (Projects, My Issues, Triage) ─────────────────────
	function renderProjectsView() {
		const groupsWrap = document.getElementById('issue-groups');
		const store = issuesStoreEl && issuesStoreEl.lnDataStore;
		const coord = issuesCoordEl && issuesCoordEl.lnDataCoordinator;
		if (!groupsWrap || !store || !coord || !store.canServe) return;

		const query = coord._currentQuery();
		store.getAll(query).then(function (res) {
			if (!document.getElementById('issue-groups')) return;

			const records = res.data || [];
			const byGroup = { 'in-progress': [], backlog: [], icebox: [], done: [] };
			records.forEach(function (rec) {
				const bucket = byGroup[rec.status] ? rec.status : 'backlog';
				byGroup[bucket].push(rec);
			});

			const hasFilter = Boolean(query.search) || Object.keys(query.filters || {}).length > 0;

			Object.keys(byGroup).forEach(function (statusKey) {
				const groupEl = groupsWrap.querySelector('.issue-group[data-group="' + statusKey + '"]');
				const listEl = groupsWrap.querySelector('[data-group-list="' + statusKey + '"]');
				const countEl = groupsWrap.querySelector('[data-group-count="' + statusKey + '"]');
				const items = byGroup[statusKey];

				if (listEl) {
					const frag = document.createDocumentFragment();
					items.forEach(function (rec) {
						const clone = window.lnCore.cloneTemplate('ws-issue-row', 'workspace');
						if (!clone) return;
						window.lnCore.fill(clone, rec);
						const li = clone.firstElementChild;
						if (li && selectedIssueId && String(rec.id) === selectedIssueId) {
							li.setAttribute('data-selected', 'true');
						}
						frag.appendChild(clone);
					});
					listEl.replaceChildren(frag);
				}

				if (countEl) {
					countEl.value = String(items.length);
					countEl.textContent = String(items.length);
				}
				if (groupEl) {
					groupEl.hidden = hasFilter && items.length === 0;
				}
			});

			const emptyState = document.getElementById('issues-empty-state');
			if (emptyState) emptyState.hidden = records.length > 0;

			const visibleSummary = document.getElementById('visible-issues-summary');
			if (visibleSummary) {
				visibleSummary.textContent = records.length === 1 ? '1 issue' : records.length + ' issues';
			}

			const activeFilterPill = document.getElementById('active-filter-pill');
			const activeFilterText = document.getElementById('active-filter-text');
			if (activeFilterPill && activeFilterText) {
				const parts = [];
				if (query.filters && query.filters.status && query.filters.status.length) {
					parts.push('Status: ' + query.filters.status.map(function (s) {
						return (STATUS_META[s] && STATUS_META[s].label) || s;
					}).join(', '));
				}
				if (query.filters && query.filters.tag && query.filters.tag.length) {
					parts.push('Label: ' + query.filters.tag.join(', '));
				}
				if (query.search) parts.push('“' + query.search + '”');

				activeFilterText.textContent = parts.join(' · ');
				activeFilterPill.hidden = parts.length === 0;
			}
		});
	}

	function renderMyIssuesView() {
		const queueList = document.getElementById('my-priority-queue');
		const store = issuesStoreEl && issuesStoreEl.lnDataStore;
		if (!queueList || !store || !store.canServe) return;

		store.getAll({ filters: { assignee: ['DN'] } }).then(function (res) {
			if (!document.getElementById('my-priority-queue')) return;
			const items = res.data || [];
			const frag = document.createDocumentFragment();

			items.forEach(function (rec) {
				const clone = window.lnCore.cloneTemplate('ws-sortable-item', 'workspace');
				if (!clone) return;
				window.lnCore.fill(clone, rec);
				frag.appendChild(clone);
			});

			queueList.replaceChildren(frag);

			const progressEl = document.getElementById('my-focus-progress');
			if (progressEl && items.length) {
				const doneCount = items.filter(function (r) { return r.status === 'done'; }).length;
				const pct = Math.round(((doneCount + items.length) / (items.length * 2)) * 100);
				progressEl.setAttribute('data-ln-progress', String(pct));
			}
		});
	}

	function renderTriageView() {
		const triageList = document.getElementById('triage-queue-list');
		const store = issuesStoreEl && issuesStoreEl.lnDataStore;
		if (!triageList || !store || !store.canServe) return;

		store.getAll({ filters: { status: ['backlog'] } }).then(function (res) {
			if (!document.getElementById('triage-queue-list')) return;
			const items = res.data || [];
			const frag = document.createDocumentFragment();

			items.forEach(function (rec) {
				const clone = window.lnCore.cloneTemplate('ws-triage-item', 'workspace');
				if (!clone) return;
				window.lnCore.fill(clone, rec);
				frag.appendChild(clone);
			});

			triageList.replaceChildren(frag);
		});
	}

	function renderActiveRouteViews() {
		updateProgressMetrics();
		renderProjectsView();
		renderMyIssuesView();
		renderTriageView();
	}

	function resetIssueQuery() {
		if (issuesStoreEl && issuesStoreEl.getAttribute('data-ln-search')) {
			issuesStoreEl.setAttribute('data-ln-search', '');
		}
		if (issuesCoordEl) {
			issuesCoordEl.removeAttribute('data-ln-data-coordinator-filters');
			issuesCoordEl.removeAttribute('data-ln-data-coordinator-search');
			issuesCoordEl.removeAttribute('data-ln-data-coordinator-sort-field');
			issuesCoordEl.removeAttribute('data-ln-data-coordinator-sort-direction');
		}
		document.querySelectorAll('[data-ln-filter="ws_issues"] [data-ln-filter-reset]').forEach(function (resetInput) {
			if (!resetInput.checked) {
				resetInput.checked = true;
				resetInput.dispatchEvent(new Event('change', { bubbles: true }));
			}
		});
		const popover = document.getElementById('filter-popover');
		if (popover && popover.lnPopover && typeof popover.lnPopover.close === 'function') {
			popover.lnPopover.close();
		}
	}

	// ─── 5. Cycle Status & Delegate Issue/Table/List Interactions ─────────
	function cycleIssueStatus(id) {
		const store = issuesStoreEl && issuesStoreEl.lnDataStore;
		if (!store || !issuesCoordEl || !id) return;
		store.getById(id).then(function (rec) {
			if (!rec) return;
			const next = STATUS_ORDER[(STATUS_ORDER.indexOf(rec.status) + 1) % STATUS_ORDER.length];
			issuesCoordEl.dispatchEvent(new CustomEvent('ln-data-coordinator:request-update', {
				detail: { id: rec.id, data: { status: next } }
			}));
			notify('info', rec.code || rec.id, 'Moved to ' + STATUS_META[next].label);
			if (selectedIssueId === String(rec.id)) {
				showIssueInInspector(Object.assign({}, rec, { status: next }));
			}
		});
	}

	document.addEventListener('click', function (e) {
		// Cycle status ring on Projects or My Issues
		const cycleBtn = e.target.closest('.status-cycle-btn');
		if (cycleBtn) {
			const row = cycleBtn.closest('.issue-row');
			if (row && row.dataset.id) cycleIssueStatus(row.dataset.id);
			return;
		}

		// Issue title click -> inspect issue in right pane
		const titleBtn = e.target.closest('.issue-title-btn');
		if (titleBtn) {
			const row = titleBtn.closest('.issue-row');
			if (row && row.dataset.id) openIssueById(row.dataset.id);
			return;
		}

		// Triage accept -> promote backlog item to in-progress
		const acceptBtn = e.target.closest('.ws-triage-accept');
		if (acceptBtn) {
			const row = acceptBtn.closest('.issue-row');
			if (row && row.dataset.id && issuesCoordEl) {
				issuesCoordEl.dispatchEvent(new CustomEvent('ln-data-coordinator:request-update', {
					detail: { id: row.dataset.id, data: { status: 'in-progress' } }
				}));
				notify('success', row.dataset.id, 'Accepted into In Progress');
			}
			return;
		}

		// Triage dismiss (gated by ln-confirm)
		const dismissBtn = e.target.closest('.ws-triage-dismiss');
		if (dismissBtn) {
			const row = dismissBtn.closest('.issue-row');
			if (row && row.dataset.id && issuesCoordEl) {
				issuesCoordEl.dispatchEvent(new CustomEvent('ln-data-coordinator:request-delete', {
					detail: { id: row.dataset.id }
				}));
				notify('info', row.dataset.id, 'Dismissed from triage');
			}
			return;
		}

		// Clear / Reset filters on Projects route
		if (e.target.closest('#reset-popover-filters-btn, #clear-all-filters-btn, #empty-reset-btn')) {
			resetIssueQuery();
			return;
		}

		// Sidebar Search trigger: navigate home if needed and open search bar
		if (e.target.closest('#sidebar-search-btn')) {
			const searchBar = document.getElementById('issue-search-bar');
			if (searchBar) {
				const next = searchBar.getAttribute('data-ln-toggle') === 'open' ? 'close' : 'open';
				searchBar.setAttribute('data-ln-toggle', next);
				if (next === 'open') document.getElementById('issue-search-input')?.focus();
			} else if (window.lnRouter) {
				window.lnRouter.navigate('./');
			}
			return;
		}

		// Bulk delete modal trigger on /issues table
		if (e.target.closest('#bulk-delete-issues-btn')) {
			const tableEl = document.getElementById('ws-issues-table');
			const ids = Array.from((tableEl && tableEl.lnTable && tableEl.lnTable.selectedIds) || []);
			if (!ids.length) return;
			const modal = document.getElementById('bulk-delete-modal');
			const summary = document.getElementById('bulk-delete-summary');
			if (summary && window.lnCore) {
				window.lnCore.lnFill(summary, {
					count: String(ids.length),
					codes: ids.join(', ')
				});
			}
			if (modal) modal.setAttribute('data-ln-modal', 'open');
			return;
		}

		// Group "+" button sets default status after ln-fill resets the form
		const statusTrigger = e.target.closest('[data-default-status]');
		if (statusTrigger) {
			const statusSelect = document.getElementById('issue-status-input');
			if (statusSelect) statusSelect.value = statusTrigger.dataset.defaultStatus;
		}
	});

	// Bulk delete confirmation modal submit
	document.getElementById('bulk-delete-form')?.addEventListener('submit', function (e) {
		e.preventDefault();
		const tableEl = document.getElementById('ws-issues-table');
		const ids = Array.from((tableEl && tableEl.lnTable && tableEl.lnTable.selectedIds) || []);
		if (ids.length && issuesCoordEl) {
			issuesCoordEl.dispatchEvent(new CustomEvent('ln-data-coordinator:request-bulk-delete', {
				detail: { ids: ids }
			}));
			notify('success', 'Deleted ' + ids.length + ' issues', 'Removed selected items from store.');
		}
		document.getElementById('bulk-delete-modal')?.setAttribute('data-ln-modal', 'close');
	});

	// ─── 6. Table, List, Sortable & Keyboard Events ───────────────────────
	document.addEventListener('ln-table:row-click', function (e) {
		if (!e.detail || e.detail.table !== 'ws_issues' || !e.detail.record) return;
		showIssueInInspector(e.detail.record);
	});

	document.addEventListener('ln-table:row-action', function (e) {
		if (!e.detail || e.detail.table !== 'ws_issues') return;
		if (e.detail.action === 'delete' && issuesCoordEl) {
			issuesCoordEl.dispatchEvent(new CustomEvent('ln-data-coordinator:request-delete', {
				detail: { id: e.detail.id }
			}));
			if (selectedIssueId === String(e.detail.id)) showProjectInInspector();
			notify('info', 'Issue deleted', 'Removed ' + (e.detail.record?.code || e.detail.id));
		}
	});

	document.addEventListener('ln-list:item-action', function (e) {
		const d = e.detail;
		if (!d) return;

		if (d.list === 'ws_inbox' && inboxCoordEl && inboxStoreEl && inboxStoreEl.lnDataStore) {
			if (d.action === 'toggle-read') {
				inboxStoreEl.lnDataStore.getById(d.id).then(function (rec) {
					if (!rec) return;
					const nextUnread = (rec.unread === 'true' || rec.unread === true) ? 'false' : 'true';
					inboxCoordEl.dispatchEvent(new CustomEvent('ln-data-coordinator:request-update', {
						detail: { id: rec.id, data: { unread: nextUnread } }
					}));
				});
			} else if (d.action === 'archive') {
				inboxCoordEl.dispatchEvent(new CustomEvent('ln-data-coordinator:request-delete', {
					detail: { id: d.id }
				}));
				notify('info', 'Notification archived', d.record?.issueCode || '');
			}
		}

		if (d.list === 'ws_teams' && teamsCoordEl && d.action === 'delete') {
			teamsCoordEl.dispatchEvent(new CustomEvent('ln-data-coordinator:request-delete', {
				detail: { id: d.id }
			}));
			notify('info', 'Member removed', d.record?.name || '');
		}
	});

	document.addEventListener('ln-list:item-click', function (e) {
		const d = e.detail;
		if (!d) return;
		if (d.list === 'ws_inbox' && d.record && d.record.issueCode) {
			openIssueById(d.record.issueCode);
		}
	});

	document.addEventListener('ln-sortable:reordered', function (e) {
		if (!e.detail || e.target.id !== 'my-priority-queue') return;
		notify('success', 'Queue reprioritized', 'Moved item from position ' + (e.detail.oldIndex + 1) + ' to ' + (e.detail.newIndex + 1) + '.');
	});

	// Ensure "/" key opens the collapsible search bar before ln-key focuses it
	document.addEventListener('ln-key:before-trigger', function (e) {
		if (!e.detail || e.detail.target?.id !== 'issue-search-input') return;
		const bar = document.getElementById('issue-search-bar');
		if (bar) bar.setAttribute('data-ln-toggle', 'open');
	});

	// Prefill decoded email in #member-modal when editing a team member
	document.getElementById('member-modal')?.addEventListener('ln-modal:open', function () {
		const form = document.getElementById('member-form');
		if (!form || this.getAttribute('data-ln-modal-mode') !== 'edit') return;
		const idInput = form.querySelector('input[name="id"]');
		const emailInput = form.querySelector('input[name="email"]');
		if (!idInput || !emailInput || !idInput.value || !teamsStoreEl || !teamsStoreEl.lnDataStore) return;
		teamsStoreEl.lnDataStore.getById(idInput.value).then(function (rec) {
			if (rec && rec.emailText && window.lnObfuscator) {
				emailInput.value = window.lnObfuscator.deobfuscate(rec.emailText);
				emailInput.dispatchEvent(new Event('input', { bubbles: true }));
			}
		});
	});

	// ─── 7. Store Lifecycle & Modal Auto-Close ────────────────────────────
	if (issuesStoreEl) {
		['ln-data-store:ready', 'ln-data-store:created', 'ln-data-store:updated', 'ln-data-store:deleted', 'ln-data-store:synced'].forEach(function (ev) {
			issuesStoreEl.addEventListener(ev, function (e) {
				if (ev === 'ln-data-store:created' || ev === 'ln-data-store:updated') {
					document.getElementById('issue-modal')?.setAttribute('data-ln-modal', 'close');
					const rec = e.detail && e.detail.record;
					if (rec) {
						notify('success', (rec.code || rec.id) + (ev.endsWith('created') ? ' created' : ' updated'), rec.title || '');
						if (selectedIssueId === String(rec.id) || ev.endsWith('created')) {
							showIssueInInspector(rec);
						}
					}
				}
				renderActiveRouteViews();
			});
		});
	}

	if (teamsStoreEl) {
		['ln-data-store:created', 'ln-data-store:updated'].forEach(function (ev) {
			teamsStoreEl.addEventListener(ev, function (e) {
				document.getElementById('member-modal')?.setAttribute('data-ln-modal', 'close');
				const rec = e.detail && e.detail.record;
				if (rec) {
					notify('success', ev.endsWith('created') ? 'Member invited' : 'Member updated', rec.name || '');
				}
			});
		});
	}

	// React to ln-data-coordinator query attribute mutations (driven by ln-filter / ln-search)
	if (issuesCoordEl) {
		const queryObserver = new MutationObserver(function () {
			renderProjectsView();
		});
		queryObserver.observe(issuesCoordEl, {
			attributes: true,
			attributeFilter: [
				'data-ln-data-coordinator-search',
				'data-ln-data-coordinator-filters',
				'data-ln-data-coordinator-sort-field',
				'data-ln-data-coordinator-sort-direction'
			]
		});
	}

	// ─── 8. Inspector Actions & Router Lifecycle ──────────────────────────
	document.getElementById('inspector-back-btn')?.addEventListener('click', showProjectInInspector);
	document.getElementById('inspector-delete-btn')?.addEventListener('click', function () {
		if (!selectedIssueId || !issuesCoordEl) return;
		const idToDelete = selectedIssueId;
		issuesCoordEl.dispatchEvent(new CustomEvent('ln-data-coordinator:request-delete', {
			detail: { id: idToDelete }
		}));
		showProjectInInspector();
		notify('info', idToDelete, 'Issue deleted');
	});

	document.addEventListener('click', function (e) {
		if (e.target.closest('#project-overview-btn')) {
			showProjectInInspector();
			return;
		}
		const starBtn = e.target.closest('#star-project-btn');
		if (starBtn) {
			const starred = starBtn.getAttribute('aria-pressed') === 'true';
			starBtn.setAttribute('aria-pressed', starred ? 'false' : 'true');
			notify('info', starred ? 'Removed from favorites' : 'Starred project', 'Project Hotek Chain');
		}
	});

	document.getElementById('subscribe-btn')?.addEventListener('click', function () {
		const active = this.getAttribute('aria-pressed') === 'true';
		this.setAttribute('aria-pressed', active ? 'false' : 'true');
		notify('info', active ? 'Notifications muted' : 'Subscribed', 'Project Hotek Chain activity updates');
	});

	document.getElementById('updates-btn')?.addEventListener('click', function () {
		notify('info', 'Project Update', 'Engineering velocity is on track for the Feb 18 target milestone.');
	});

	function appendInspectorResource(listId, bodyId, data) {
		const body = document.getElementById(bodyId);
		if (body) body.setAttribute('data-ln-toggle', 'open');
		const list = document.getElementById(listId);
		if (!list || !window.lnCore) return;
		const clone = window.lnCore.cloneTemplate('ws-resource-item', 'workspace');
		if (!clone) return;
		window.lnCore.fill(clone, data);
		list.appendChild(clone);
	}

	document.getElementById('add-doc-btn')?.addEventListener('click', function () {
		appendInspectorResource('docs-list', 'inspector-docs-body', {
			href: 'roadmaps',
			icon: '#ws-file',
			label: 'Sprint Notes #' + (docCounter++)
		});
		notify('success', 'Document added', 'New sprint note attached to Project Hotek Chain.');
	});

	document.getElementById('add-link-btn')?.addEventListener('click', function () {
		appendInspectorResource('links-list', 'inspector-links-body', {
			href: '../admin/index.html',
			icon: '#ws-link',
			label: 'Release Preview #' + (linkCounter++)
		});
		notify('success', 'Link added', 'Resource link attached to Project Hotek Chain.');
	});

	document.getElementById('reset-demo-btn')?.addEventListener('click', function () {
		if (!window.lnDataStore || typeof window.lnDataStore.clearAll !== 'function') return;
		window.lnDataStore.clearAll().then(function () {
			SEED_MAP.forEach(function (entry) {
				const storeEl = document.getElementById(entry.storeId);
				if (storeEl && storeEl.lnDataStore) {
					const records = readSeedJson(entry.scriptId);
					storeEl.lnDataStore.applySync(records, [], Math.floor(Date.now() / 1000));
				}
			});
			resetIssueQuery();
			showProjectInInspector();
			notify('success', 'Demo data reset', 'Restored all workspace stores from inline JSON.');
		});
	});

	// Route transitions inside #workspace-outlet
	document.addEventListener('ln-router:navigated', function (e) {
		if (!e.detail || e.detail.region !== '__primary__') return;
		resetIssueQuery();
		if (pendingViewMode) {
			setViewMode(pendingViewMode);
			pendingViewMode = null;
		} else {
			setViewMode(currentViewMode);
		}
		renderActiveRouteViews();
	});

	// ─── Boot ─────────────────────────────────────────────────────────────
	registerMappersAndPresenters();
	SEED_MAP.forEach(seedStoreFromInlineJson);
	syncAppearanceButtons();
	renderActiveRouteViews();
})();
