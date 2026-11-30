---
name: workspace-shell
classification: pattern
status: draft
domain: frontend
summary: Three-column full-height split workspace (navigation sidebar, flush grouped issue list/board, collapsible detail inspector) using the enterprise-edge skin and ln-ashlar primitives.
source:
  - demo/workspace/index.html
  - demo/workspace/workspace.css
  - demo/workspace/app.js
tags: [patterns, workspace, three-column, inspector, enterprise-edge, compact, layout]
---

# 🗂️ workspace-shell

---

## 1. Problem & Context

The default [`app-shell`](../css/app-shell.md) uses a fixed full-width global top header above a two-column sidebar and centered content wrapper. Issue trackers, project workspaces, and triage consoles often need a different macro topology:

- **Three Full-Height Panes (`100dvh`):** Left navigation sidebar, center edge-to-edge work canvas, and a collapsible right detail inspector — all reaching the top edge of the viewport with independent per-pane headers and 1px hairline dividers.
- **Skin vs. Layout Separation:** A structural skin (`data-skin="enterprise-edge"`) provides the visual craft (flat resting surfaces and inputs, preserved floating overlay shadows, crisp 3–16px radii, subtle button borders, fast transitions, and full-width container geometry), paired with `data-density="compact"`. The three-column grid itself is authored at the workspace layout/design layer.
- **Zero-Framework Interactivity:** Collapsible sidebar/inspector/tree panels (`ln-toggle`), filter & appearance menus (`ln-popover`), issue creation (`ln-modal` + `ln-validate`), and status feedback (`ln-toast`) run directly on native `ln-ashlar` components with a thin Layer 2 coordinator.

---

## 2. Complete HTML Markup

### Base HTML Markup

```html
<html lang="en" data-mode="light" data-skin="enterprise-edge" data-density="compact">
<body>
	<!-- Toast Stack -->
	<ul data-ln-toast>
		<template data-ln-template="ln-toast-item">
			<li data-ln-toast-item data-ln-attr="class:type">
				<section class="content">
					<header>
						<strong class="title" data-ln-field="title"></strong>
						<button type="button" data-ln-toast-close aria-label="Close notification">&times;</button>
					</header>
					<main class="body" data-ln-field="message"></main>
				</section>
			</li>
		</template>
	</ul>

	<div id="workspace-shell">
		<!-- Column 1: Left Navigation Sidebar -->
		<aside id="workspace-sidebar" data-ln-toggle="open" aria-label="Workspace navigation">
			<header>
				<a href="/" class="workspace-brand"><span>Ashlar</span></a>
				<button type="button" data-ln-toggle-for="workspace-sidebar" aria-label="Collapse sidebar">&lsaquo;</button>
			</header>

			<div class="sidebar-quick-actions">
				<button type="button" data-ln-modal-for="new-issue-modal">New issue</button>
				<button type="button" data-ln-toggle-for="issue-search-bar" aria-label="Search issues">Search</button>
			</div>

			<nav aria-label="Primary sections">
				<ul>
					<li><a href="#inbox">Inbox</a></li>
					<li><a href="#my-issues">My issues</a></li>
				</ul>
				<span class="nav-group-label">Your Teams</span>
				<ul>
					<li>
						<button type="button" class="nav-tree-trigger" data-ln-toggle-for="team-engineering-tree" aria-expanded="true">
							<span>Engineering</span>
						</button>
						<div id="team-engineering-tree" class="nav-sub-tree" data-ln-toggle="open">
							<ul>
								<li><a href="#triage"><span>Triage</span><data value="2">2</data></a></li>
								<li><a href="#projects" aria-current="page"><span>Projects</span></a></li>
							</ul>
						</div>
					</li>
				</ul>
			</nav>
		</aside>

		<!-- Column 2: Center Main Pane -->
		<main id="workspace-main">
			<header>
				<div class="project-heading">
					<button type="button" id="project-overview-btn">Project Hotek Chain</button>
				</div>
				<div class="main-header-controls">
					<button type="button" data-ln-popover-for="views-popover">Views</button>
					<button type="button" data-ln-toggle-for="workspace-inspector" aria-label="Toggle inspector">Inspector</button>
				</div>
			</header>

			<div class="workspace-popover" data-ln-popover id="views-popover">
				<section>
					<h4>Mode</h4>
					<ul class="popover-option-list">
						<li><button type="button" data-ws-mode="light" aria-current="true">Light</button></li>
						<li><button type="button" data-ws-mode="dark">Dark</button></li>
					</ul>
				</section>
			</div>

			<section id="workspace-toolbar" aria-label="Issue filters">
				<button type="button" data-ln-popover-for="filter-popover">+ Filter</button>
				<div id="issue-search-bar" data-ln-toggle="close">
					<search aria-label="Filter issues">
						<input type="search" id="issue-search-input" placeholder="Search issues…" aria-label="Search issues">
					</search>
				</div>
			</section>

			<div class="workspace-popover" data-ln-popover id="filter-popover">
				<ul class="filter-checkbox-list">
					<li><label><input type="checkbox" name="filter-status" value="in-progress"> In Progress</label></li>
					<li><label><input type="checkbox" name="filter-status" value="backlog"> Backlog</label></li>
					<li><label><input type="checkbox" name="filter-status" value="done"> Done</label></li>
				</ul>
			</div>

			<div id="issue-canvas">
				<div id="issue-groups" data-view="list">
					<section class="issue-group" data-group="in-progress">
						<header>
							<span class="issue-group-title">
								<span>In Progress</span>
								<data data-group-count="in-progress" value="1">1</data>
							</span>
							<button type="button" data-ln-modal-for="new-issue-modal" aria-label="Add issue">+</button>
						</header>
						<ul class="issue-rows" data-group-list="in-progress">
							<li class="issue-row" data-id="ENG-345" data-status="in-progress">
								<span class="issue-id">ENG-345</span>
								<button type="button" class="status-cycle-btn" aria-label="Cycle status for ENG-345"></button>
								<button type="button" class="issue-title-btn">Push new update</button>
							</li>
						</ul>
					</section>
				</div>
			</div>
		</main>

		<!-- Column 3: Collapsible Right Inspector -->
		<aside id="workspace-inspector" data-ln-toggle="open" aria-label="Project details">
			<header>
				<button type="button" data-ln-toggle-for="workspace-inspector" aria-label="Close inspector">&times;</button>
			</header>
			<section class="inspector-section">
				<h2>Project Hotek Chain</h2>
				<dl class="properties-list">
					<dt>Status</dt><dd>In Progress</dd>
					<dt>Lead</dt><dd>Prince Ojakorotu</dd>
					<dt>Team</dt><dd>ENG</dd>
				</dl>
			</section>
		</aside>
	</div>

	<!-- Create Issue Modal -->
	<dialog class="ln-modal" data-ln-modal id="new-issue-modal">
		<form id="new-issue-form" novalidate>
			<header>
				<h3>New Issue</h3>
				<button type="button" data-ln-modal-close aria-label="Close">&times;</button>
			</header>
			<main>
				<div class="form-element">
					<label for="issue-title-input">Title</label>
					<input id="issue-title-input" name="title" type="text" required minlength="3" data-ln-validate>
					<ul data-ln-validate-errors>
						<li class="hidden" data-ln-validate-error="required">Issue title is required</li>
						<li class="hidden" data-ln-validate-error="tooShort">Title must be at least 3 characters</li>
					</ul>
				</div>
			</main>
			<footer>
				<button type="button" data-ln-modal-close>Cancel</button>
				<button type="submit">Create Issue</button>
			</footer>
		</form>
	</dialog>
</body>
</html>
```

### Variant 1: Enterprise Edge Skin Token Contract

```css
[data-skin="enterprise-edge"] {
	--max-w-container: 100%;
	--max-w-container-expanded: 100%;

	--radius-xs: 0.1875rem;
	--radius-sm: 0.3125rem;
	--radius-md: 0.4375rem;
	--radius-lg: 0.625rem;
	--radius-xl: 0.875rem;
	--radius-2xl: 1rem;
	--radius-full: 9999px;

	--shadow-xs: none;
	--shadow-sm: none;
	--shadow-resting: none;
	--surface-highlight: inset 0 0 0 0 transparent;

	--btn-bg: var(--bg-base);
	--btn-border: var(--border-subtle);
	--btn-border-hover: var(--border-strong);

	--transition-fast: 0.1s cubic-bezier(0.2, 0, 0, 1);
	--transition-base: 0.16s cubic-bezier(0.2, 0, 0, 1);
	--transition-slow: 0.22s cubic-bezier(0.2, 0, 0, 1);
	--transition: var(--transition-base);
	--easing-spring: var(--easing-standard);

	--tint-hover: 5%;
	--tint-selected: 9%;
	--tint-active: 12%;
}
```

---

## 3. Included Components

| Component | Role in the Pattern |
|---|---|
| [`ln-toggle`](../components/ln-toggle.md) | Collapses/expands the left sidebar, right inspector pane, nested team tree, inline search bar, and inspector resource sections via `data-ln-toggle="open|close"` and CSS `:has()`. |
| [`ln-popover`](../components/ln-popover.md) | Top-layer floating panels for `+ Filter` checkboxes and the `Views` switcher (mode, skin, density) with preserved `--shadow-floating`. |
| [`ln-modal`](../components/ln-modal.md) | Native `<dialog>` creation modal triggered from both the sidebar CTA and each status group's `+` button. |
| [`ln-validate`](../components/ln-validate.md) | Native constraint validation and inline error visibility inside the New Issue form. |
| [`ln-toast`](../components/ln-toast.md) | Non-blocking feedback notifications dispatched via `ln-toast:enqueue` on issue creation and status transitions. |
| [`theming`](../css/theming.md) | Polarity-agnostic `[data-skin="enterprise-edge"]` token overrides cascading cleanly across `data-mode="light"` and `data-mode="dark"`. |
| [`density`](../css/density.md) | `data-density="compact"` supplies the tight typography, row height, and control rhythm beneath the skin. |

---

## 4. Data Flow

```text
User Action                     Component / DOM State               Coordinator Reaction
─────────────────────────────   ──────────────────────────────────  ──────────────────────────────────────
Toggle pane / tree button   ──► ln-toggle writes data-ln-toggle  ──► CSS :has() collapses grid column
Filter / search input       ──► checkboxes / search value        ──► toggles .hidden on .issue-row & updates <data> counts
Click status ring button    ──► updates row data-status          ──► moves <li> to target group, recalculates Progress & SVG curve, dispatches ln-toast:enqueue
Click issue title           ──► sets row data-selected="true"    ──► syncs right inspector Properties & opens pane if closed
Submit New Issue modal      ──► ln-validate gates submit         ──► prepends new <li>, dispatches ln-modal:request-close & ln-toast:enqueue
```

---

## 5. Common Pitfalls

> [!CAUTION]
> 1. **Do Not Expect a Skin Alone to Produce a 3-Column Shell:** `data-skin` governs visual tokens (radii, shadows, borders, tints, motion, `--panel-header-bg`) and surface/edge rules (for example, `demo/themes/enterprise-edge.css` layers an edge-to-edge canvas, sunken block headers, and flush sticky-header tables onto the 2-column [`app-shell`](../css/app-shell.md)). Moving from a fixed full-width header + 2-column shell to 3 full-height panes still requires workspace grid CSS and markup.
> 2. **Always Pair With `data-density="compact"`:** Under R6 in [`theming`](../css/theming.md), geometric tokens (`--font-size`, `--padding-y`, `--gap`, `--density-row-h`) are owned by `[data-density]`, not `[data-skin]`.
> 3. **Zero `--shadow-xs` and `--shadow-sm` Alongside `--shadow-resting`:** Inputs read `--shadow-xs` directly and nested `[data-theme]` islands re-derive `--shadow-resting: var(--shadow-sm)`. Leave `--shadow-md` and `--shadow-xl` intact so popovers and modals retain elevation.
> 4. **Always Rebind `--transition: var(--transition-base)`:** Without rebinding `--transition` on the `[data-skin]` rule, elements reading `var(--transition)` stay frozen on `:root`'s default timing.
> 5. **Sanitize Dynamic DOM Updates:** Never interpolate user-entered form values (issue titles, dates, descriptions) into `innerHTML`; assign them via `.textContent`.

---

## 6. Related Patterns & Components

- [`modal-crud`](./modal-crud.md) — Shared declarative create/edit modal pattern with `data-ln-fill-*`.
- [`app-shell`](../css/app-shell.md) — Standard two-column fixed-header application shell.
- [`theming`](../css/theming.md) — Modes, themes, structural skins, and contrast budgets.
- [`density`](../css/density.md) — Compact, comfortable, and spacious geometric tiers.
- [`scss-architecture`](../doctrine/scss-architecture.md) — Token layers, skins vs. designs, and CSSOM invariants.
