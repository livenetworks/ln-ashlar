/* ==========================================================================
   ln-ashlar Workspace Coordinator (Layer 2)
   Coordinates:
     - Skin / Mode / Density switching (live comparison)
     - List / Board view toggle
     - Multi-criteria Status + Label + Search filtering
     - Status cycling on click + live Progress metrics & SVG chart update
     - Project vs Issue inspector switching
     - New Issue modal creation via ln-modal & ln-toast
   ========================================================================== */
(function () {
	'use strict';

	const STATUS_ORDER = ['backlog', 'in-progress', 'done', 'icebox'];
	const STATUS_META = {
		'in-progress': { label: 'In Progress', icon: '#ws-status-in-progress' },
		'backlog':     { label: 'Backlog',     icon: '#ws-status-backlog' },
		'icebox':      { label: 'Icebox',      icon: '#ws-status-icebox' },
		'done':        { label: 'Done',        icon: '#ws-status-done' },
	};

	const root = document.documentElement;
	const groupsContainer = document.getElementById('issue-groups');
	const emptyState = document.getElementById('issues-empty-state');
	const visibleSummary = document.getElementById('visible-issues-summary');
	const searchInput = document.getElementById('issue-search-input');
	const activeFilterPill = document.getElementById('active-filter-pill');
	const activeFilterText = document.getElementById('active-filter-text');

	let nextIssueNumber = 355;
	let activeNavAssignee = null;

	function notify(type, title, message) {
		window.dispatchEvent(new CustomEvent('ln-toast:enqueue', {
			detail: { type, title, message },
		}));
	}

	function closePopover(id) {
		const el = document.getElementById(id);
		if (el && el.lnPopover && typeof el.lnPopover.close === 'function') {
			el.lnPopover.close();
		}
	}

	// ─── 1. Appearance Switchers (Mode, Skin, Density) ────────────────────
	function syncAppearanceButtons() {
		const mode = root.getAttribute('data-mode') || 'light';
		const skin = root.getAttribute('data-skin') || 'default';
		const density = root.getAttribute('data-density') || 'compact';

		document.querySelectorAll('[data-ws-mode]').forEach((btn) => {
			btn.toggleAttribute('aria-current', btn.getAttribute('data-ws-mode') === mode);
			if (btn.getAttribute('data-ws-mode') === mode) btn.setAttribute('aria-current', 'true');
		});
		document.querySelectorAll('[data-ws-skin]').forEach((btn) => {
			btn.toggleAttribute('aria-current', btn.getAttribute('data-ws-skin') === skin);
			if (btn.getAttribute('data-ws-skin') === skin) btn.setAttribute('aria-current', 'true');
		});
		document.querySelectorAll('[data-ws-density]').forEach((btn) => {
			btn.toggleAttribute('aria-current', btn.getAttribute('data-ws-density') === density);
			if (btn.getAttribute('data-ws-density') === density) btn.setAttribute('aria-current', 'true');
		});
	}

	document.addEventListener('click', (e) => {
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

		// List / Board view toggle
		const viewBtn = e.target.closest('[data-set-view]');
		if (viewBtn) {
			setViewMode(viewBtn.getAttribute('data-set-view'));
		}
	});

	function setViewMode(mode) {
		groupsContainer.setAttribute('data-view', mode);
		document.querySelectorAll('[data-set-view]').forEach((btn) => {
			btn.setAttribute('aria-pressed', btn.getAttribute('data-set-view') === mode ? 'true' : 'false');
		});
	}

	// ─── 2. Filtering, Search & Group Counts ──────────────────────────────
	function getCheckedValues(name) {
		return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`))
			.map((input) => input.value);
	}

	function applyFiltersAndCounts() {
		const statuses = getCheckedValues('filter-status');
		const tags = getCheckedValues('filter-tag');
		const query = (searchInput ? searchInput.value : '').trim().toLowerCase();

		const allRows = Array.from(document.querySelectorAll('.issue-row'));
		let visibleTotal = 0;

		allRows.forEach((row) => {
			const statusMatch = statuses.length === 0 || statuses.includes(row.dataset.status);
			const tagMatch = tags.length === 0 || tags.includes(row.dataset.tag);
			const assigneeMatch = !activeNavAssignee || row.dataset.assignee === activeNavAssignee;
			const textMatch = !query || row.textContent.toLowerCase().includes(query);

			const visible = statusMatch && tagMatch && assigneeMatch && textMatch;
			row.classList.toggle('hidden', !visible);
			if (visible) visibleTotal++;
		});

		// Update per-group counts and hide empty groups when filtered
		const hasFilter = statuses.length > 0 || tags.length > 0 || Boolean(query) || Boolean(activeNavAssignee);
		document.querySelectorAll('.issue-group').forEach((group) => {
			const key = group.dataset.group;
			const visibleInGroup = group.querySelectorAll('.issue-row:not(.hidden)').length;
			const countEl = group.querySelector(`[data-group-count="${key}"]`);
			if (countEl) {
				countEl.value = String(visibleInGroup);
				countEl.textContent = String(visibleInGroup);
			}
			group.hidden = hasFilter && visibleInGroup === 0;
		});

		emptyState.hidden = visibleTotal > 0;
		visibleSummary.textContent = visibleTotal === 1 ? '1 issue' : `${visibleTotal} issues`;

		// Active filter indicator pill
		const parts = [];
		if (activeNavAssignee) parts.push('Assigned to me');
		if (statuses.length > 0) parts.push(`Status: ${statuses.map((s) => STATUS_META[s].label).join(', ')}`);
		if (tags.length > 0) parts.push(`Label: ${tags.join(', ')}`);
		if (query) parts.push(`“${query}”`);

		if (parts.length > 0) {
			activeFilterText.textContent = parts.join(' · ');
			activeFilterPill.hidden = false;
		} else {
			activeFilterPill.hidden = true;
		}

		updateProgressMetrics();
	}

	function updateProgressMetrics() {
		const allRows = Array.from(document.querySelectorAll('.issue-row'));
		const total = allRows.length;
		const started = allRows.filter((r) => r.dataset.status === 'in-progress').length;
		const completed = allRows.filter((r) => r.dataset.status === 'done').length;
		const backlog = allRows.filter((r) => r.dataset.status === 'backlog').length;

		const startedPct = total ? Math.round((started / total) * 100) : 0;
		const completedPct = total ? Math.round((completed / total) * 100) : 0;
		const activePct = total ? Math.round(((started + completed) / total) * 100) : 0;

		const scopeEl = document.getElementById('metric-scope');
		const startedEl = document.getElementById('metric-started');
		const completedEl = document.getElementById('metric-completed');
		const triageEl = document.getElementById('triage-count');
		const engPctEl = document.getElementById('engineering-pct');

		if (scopeEl) {
			scopeEl.value = String(total);
			scopeEl.textContent = String(total);
		}
		if (startedEl) {
			startedEl.value = String(startedPct);
			startedEl.textContent = `${started} · ${startedPct}%`;
		}
		if (completedEl) {
			completedEl.value = String(completedPct);
			completedEl.textContent = `${completed} · ${completedPct}%`;
		}
		if (triageEl) {
			triageEl.value = String(backlog);
			triageEl.textContent = String(backlog);
		}
		if (engPctEl) {
			engPctEl.value = String(activePct);
			engPctEl.textContent = `${activePct}%`;
		}

		// Update SVG completed curve endpoint smoothly based on completion ratio
		const endY = Math.round(92 - (completedPct / 100) * 68);
		const completedLine = document.getElementById('chart-completed-line');
		const completedArea = document.getElementById('chart-completed-area');
		if (completedLine && completedArea) {
			const dLine = `M 0 84 C 38 80, 68 96, 104 86 C 140 74, 172 60, 204 66 C 236 70, 256 ${Math.min(100, endY + 14)}, 280 ${endY}`;
			completedLine.setAttribute('d', dLine);
			completedArea.setAttribute('d', `M 0 114 L 0 84 C 38 80, 68 96, 104 86 C 140 74, 172 60, 204 66 C 236 70, 256 ${Math.min(100, endY + 14)}, 280 ${endY} L 280 114 Z`);
		}
	}

	function resetAllFilters() {
		activeNavAssignee = null;
		document.querySelectorAll('#filter-popover input[type="checkbox"]').forEach((cb) => {
			cb.checked = false;
		});
		if (searchInput) searchInput.value = '';
		applyFiltersAndCounts();
	}

	document.getElementById('filter-popover')?.addEventListener('change', applyFiltersAndCounts);
	document.getElementById('reset-popover-filters-btn')?.addEventListener('click', () => {
		resetAllFilters();
		closePopover('filter-popover');
	});
	document.getElementById('clear-all-filters-btn')?.addEventListener('click', resetAllFilters);
	document.getElementById('empty-reset-btn')?.addEventListener('click', resetAllFilters);

	searchInput?.addEventListener('input', applyFiltersAndCounts);
	document.getElementById('issue-search-clear')?.addEventListener('click', () => {
		if (searchInput) {
			searchInput.value = '';
			searchInput.focus();
		}
		applyFiltersAndCounts();
	});

	// Keyboard shortcut: "/" opens search
	document.addEventListener('keydown', (e) => {
		if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
			e.preventDefault();
			const bar = document.getElementById('issue-search-bar');
			if (bar) bar.setAttribute('data-ln-toggle', 'open');
			searchInput?.focus();
		}
	});

	// ─── 3. Sidebar Navigation Quick Filters ──────────────────────────────
	document.querySelector('#workspace-sidebar nav')?.addEventListener('click', (e) => {
		const link = e.target.closest('a');
		if (!link) return;
		e.preventDefault();

		document.querySelectorAll('#workspace-sidebar nav a[aria-current="page"]').forEach((el) => {
			el.removeAttribute('aria-current');
		});
		link.setAttribute('aria-current', 'page');

		resetAllFilters();
		if (link.dataset.navView === 'board') {
			setViewMode('board');
		} else {
			setViewMode('list');
		}

		if (link.dataset.navFilter === 'mine') {
			activeNavAssignee = 'DN';
		}
		if (link.dataset.navStatus) {
			const cb = document.querySelector(`input[name="filter-status"][value="${link.dataset.navStatus}"]`);
			if (cb) cb.checked = true;
		}
		if (link.dataset.navTag) {
			const cb = document.querySelector(`input[name="filter-tag"][value="${link.dataset.navTag}"]`);
			if (cb) cb.checked = true;
		}
		applyFiltersAndCounts();
	});

	// ─── 4. Status Cycling & Row Selection -> Inspector Sync ──────────────
	const inspectorTitle = document.getElementById('inspector-title');
	const inspectorDesc = document.getElementById('inspector-desc');
	const inspectorStatus = document.getElementById('inspector-status');
	const inspectorLead = document.getElementById('inspector-lead');
	const inspectorDate = document.getElementById('inspector-date');
	const inspectorBackBtn = document.getElementById('inspector-back-btn');

	function showProjectInInspector() {
		document.querySelectorAll('.issue-row[data-selected="true"]').forEach((el) => {
			el.removeAttribute('data-selected');
		});
		inspectorTitle.textContent = 'Project Hotek Chain';
		inspectorDesc.textContent = 'Lightning fast and lower gas fees';
		inspectorStatus.innerHTML = `<svg class="status-icon in-progress" aria-hidden="true"><use href="#ws-status-in-progress"></use></svg><span>In Progress</span>`;
		inspectorLead.innerHTML = `<span class="avatar-circle" data-member="PO" aria-hidden="true">PO</span><span>Prince Ojakorotu</span>`;
		inspectorDate.innerHTML = `<svg class="ln-icon" aria-hidden="true"><use href="#ws-calendar"></use></svg><span>Feb 18</span>`;
		inspectorBackBtn.hidden = true;
	}

	function showIssueInInspector(row) {
		document.querySelectorAll('.issue-row[data-selected="true"]').forEach((el) => {
			el.removeAttribute('data-selected');
		});
		row.setAttribute('data-selected', 'true');

		const statusKey = row.dataset.status;
		const meta = STATUS_META[statusKey];
		const title = row.querySelector('.issue-title-btn')?.textContent || '';

		inspectorTitle.textContent = `${row.dataset.id} · ${title}`;
		inspectorDesc.textContent = row.dataset.desc || 'No additional description provided.';
		inspectorStatus.innerHTML = `<svg class="status-icon ${statusKey}" aria-hidden="true"><use href="${meta.icon}"></use></svg><span>${meta.label}</span>`;
		inspectorLead.innerHTML = `<span class="avatar-circle" data-member="${row.dataset.assignee}" aria-hidden="true">${row.dataset.assignee}</span><span>${row.dataset.owner}</span>`;
		inspectorDate.innerHTML = `<svg class="ln-icon" aria-hidden="true"><use href="#ws-calendar"></use></svg><span></span>`;
		inspectorDate.querySelector('span').textContent = row.dataset.due || '';
		inspectorBackBtn.hidden = false;

		const inspector = document.getElementById('workspace-inspector');
		if (inspector && inspector.getAttribute('data-ln-toggle') === 'close') {
			inspector.setAttribute('data-ln-toggle', 'open');
		}
	}

	groupsContainer.addEventListener('click', (e) => {
		const cycleBtn = e.target.closest('.status-cycle-btn');
		if (cycleBtn) {
			const row = cycleBtn.closest('.issue-row');
			const current = row.dataset.status;
			const next = STATUS_ORDER[(STATUS_ORDER.indexOf(current) + 1) % STATUS_ORDER.length];
			const nextMeta = STATUS_META[next];

			row.dataset.status = next;
			const iconSvg = cycleBtn.querySelector('.status-icon');
			if (iconSvg) {
				iconSvg.setAttribute('class', `status-icon ${next}`);
				const use = iconSvg.querySelector('use');
				if (use) use.setAttribute('href', nextMeta.icon);
			}

			const targetList = document.querySelector(`[data-group-list="${next}"]`);
			if (targetList) targetList.prepend(row);

			applyFiltersAndCounts();
			if (row.getAttribute('data-selected') === 'true') {
				showIssueInInspector(row);
			}
			notify('info', row.dataset.id, `Moved to ${nextMeta.label}`);
			return;
		}

		const titleBtn = e.target.closest('.issue-title-btn');
		if (titleBtn) {
			const row = titleBtn.closest('.issue-row');
			showIssueInInspector(row);
		}
	});

	inspectorBackBtn?.addEventListener('click', showProjectInInspector);
	document.getElementById('project-overview-btn')?.addEventListener('click', showProjectInInspector);

	// ─── 5. New Issue Creation (ln-modal) ─────────────────────────────────
	document.addEventListener('click', (e) => {
		const trigger = e.target.closest('[data-ln-modal-for="new-issue-modal"]');
		if (trigger && trigger.dataset.defaultStatus) {
			const statusSelect = document.getElementById('issue-status-input');
			if (statusSelect) statusSelect.value = trigger.dataset.defaultStatus;
		}
	});

	const newIssueForm = document.getElementById('new-issue-form');
	newIssueForm?.addEventListener('submit', (e) => {
		e.preventDefault();
		const titleInput = document.getElementById('issue-title-input');
		const title = titleInput.value.trim();
		if (title.length < 3) {
			titleInput.focus();
			return;
		}

		const status = document.getElementById('issue-status-input').value;
		const tag = document.getElementById('issue-tag-input').value;
		const [initials, owner] = document.getElementById('issue-assignee-input').value.split('|');
		const due = document.getElementById('issue-due-input').value.trim() || 'Feb 24';
		const desc = document.getElementById('issue-desc-input').value.trim() || 'Created from workspace quick modal.';
		const id = `ENG-${nextIssueNumber++}`;
		const meta = STATUS_META[status];

		const li = document.createElement('li');
		li.className = 'issue-row is-new';
		li.dataset.id = id;
		li.dataset.status = status;
		li.dataset.tag = tag;
		li.dataset.assignee = initials;
		li.dataset.owner = owner;
		li.dataset.due = due;
		li.dataset.desc = desc;

		li.innerHTML = `
			<span class="priority-icon" title="Normal priority"><svg class="ln-icon" aria-hidden="true"><use href="#ws-dots"></use></svg></span>
			<span class="issue-id">${id}</span>
			<button type="button" class="status-cycle-btn" aria-label="Cycle status for ${id}" title="Click to advance status">
				<svg class="status-icon ${status}" aria-hidden="true"><use href="${meta.icon}"></use></svg>
			</button>
			<button type="button" class="issue-title-btn"></button>
			<div class="issue-meta">
				<span class="issue-tag" data-tag="${tag}">${tag}</span>
				<span class="issue-due"><svg class="ln-icon" aria-hidden="true"><use href="#ws-calendar"></use></svg> <span class="issue-due-text"></span></span>
				<span class="issue-date-plain"></span>
				<span class="avatar-circle" data-member="${initials}" title="${owner}">${initials}</span>
			</div>
		`;
		li.querySelector('.issue-title-btn').textContent = title;
		li.querySelector('.issue-due-text').textContent = due;
		li.querySelector('.issue-date-plain').textContent = due;

		const targetList = document.querySelector(`[data-group-list="${status}"]`);
		if (targetList) targetList.prepend(li);

		newIssueForm.reset();
		const modal = document.getElementById('new-issue-modal');
		modal?.dispatchEvent(new CustomEvent('ln-modal:request-close', { bubbles: true }));

		applyFiltersAndCounts();
		showIssueInInspector(li);
		notify('success', `${id} created`, `Added to ${meta.label}`);
	});

	// ─── 6. Secondary Interactive Actions (Star, Updates, Docs, Links, Invite) ─
	document.getElementById('star-project-btn')?.addEventListener('click', function () {
		const starred = this.getAttribute('aria-pressed') === 'true';
		this.setAttribute('aria-pressed', starred ? 'false' : 'true');
		notify('info', starred ? 'Removed from favorites' : 'Starred project', 'Project Hotek Chain');
	});

	document.getElementById('subscribe-btn')?.addEventListener('click', function () {
		const active = this.getAttribute('aria-pressed') === 'true';
		this.setAttribute('aria-pressed', active ? 'false' : 'true');
		notify('info', active ? 'Notifications muted' : 'Subscribed', 'Project Hotek Chain activity updates');
	});

	document.getElementById('updates-btn')?.addEventListener('click', () => {
		notify('info', 'Project Update', 'Engineering velocity is on track for the Feb 18 target milestone.');
	});

	document.getElementById('invite-members-btn')?.addEventListener('click', () => {
		notify('success', 'Invite link copied', 'Workspace invite URL copied to clipboard.');
	});

	let docCounter = 3;
	document.getElementById('add-doc-btn')?.addEventListener('click', () => {
		const body = document.getElementById('inspector-docs-body');
		body?.setAttribute('data-ln-toggle', 'open');
		const list = document.getElementById('docs-list');
		if (list) {
			const li = document.createElement('li');
			li.innerHTML = `<a href="#doc-${docCounter}"><svg class="ln-icon" aria-hidden="true"><use href="#ws-file"></use></svg><span>Sprint Notes #${docCounter++}</span></a>`;
			list.appendChild(li);
		}
		notify('success', 'Document added', 'New sprint note attached to Project Hotek Chain.');
	});

	let linkCounter = 3;
	document.getElementById('add-link-btn')?.addEventListener('click', () => {
		const body = document.getElementById('inspector-links-body');
		body?.setAttribute('data-ln-toggle', 'open');
		const list = document.getElementById('links-list');
		if (list) {
			const li = document.createElement('li');
			li.innerHTML = `<a href="../admin/index.html"><svg class="ln-icon" aria-hidden="true"><use href="#ws-link"></use></svg><span>Release Preview #${linkCounter++}</span></a>`;
			list.appendChild(li);
		}
		notify('success', 'Link added', 'Resource link attached to Project Hotek Chain.');
	});

	// Initial sync
	syncAppearanceButtons();
	applyFiltersAndCounts();
})();
