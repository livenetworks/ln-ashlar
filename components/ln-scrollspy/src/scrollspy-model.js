// ==========================================================================
// ln-scrollspy — pure model (no DOM)
// ==========================================================================

/**
 * Picks the active section from the observed geometry.
 *
 * A section is "in the zone" when it overlaps the activation band at the top
 * of the viewport. When several overlap (a boundary inside the band), the one
 * further down the document wins: its top has crossed the line most recently.
 * At the end of the page the last section may be too short to ever reach the
 * band, so a fully visible last section wins outright.
 *
 * @param {Array<{ id: string, inZone: boolean, fullyVisible: boolean }>} sections
 *        in document order
 * @returns {string} active id, or '' when no section is active
 */
export function pickActiveSection(sections) {
	if (!sections.length) return '';
	const last = sections[sections.length - 1];
	if (last.fullyVisible) return last.id;
	for (let i = sections.length - 1; i >= 0; i--) {
		if (sections[i].inZone) return sections[i].id;
	}
	return '';
}

/**
 * Extracts the fragment id from an in-page href ("#about" → "about").
 * @param {string|null} href
 * @returns {string} '' when the href is not a non-empty fragment
 */
export function fragmentId(href) {
	if (!href || href.charAt(0) !== '#' || href.length < 2) return '';
	try {
		return decodeURIComponent(href.slice(1));
	} catch (_) {
		return href.slice(1);
	}
}
