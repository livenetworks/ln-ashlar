// ==========================================================================
// ln-reveal — pure model (no DOM)
// ==========================================================================

/**
 * First decision for a bare `data-ln-reveal` host, taken from its first
 * intersection report. Anything the visitor can already see (fully or partly)
 * or has scrolled past stays visible — hiding it would flash on load. Only
 * content still below the viewport is armed.
 *
 * @param {number} top             host's top edge, viewport px
 * @param {number} bottom          host's bottom edge, viewport px
 * @param {number} viewportHeight
 * @returns {'idle'|'shown'}
 */
export function initialRevealState(top, bottom, viewportHeight) {
	if (bottom <= 0) return 'shown';
	if (top < viewportHeight) return 'shown';
	return 'idle';
}

/**
 * Stagger delay for the n-th host revealed in the same batch (hosts that
 * enter the viewport together — a row of cards — cascade instead of popping
 * in at once).
 *
 * @param {number} index  0-based position in the batch
 * @param {number} step   ms between hosts
 * @param {number} max    cap, so long batches don't lag
 * @returns {number} ms
 */
export function staggerDelay(index, step, max) {
	return Math.min(Math.max(0, index) * step, max);
}
