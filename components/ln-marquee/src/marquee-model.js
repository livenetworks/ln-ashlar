// ==========================================================================
// ln-marquee — pure model (no DOM)
// ==========================================================================

/**
 * How many copies of the item set the track needs. The track scrolls by
 * exactly half its width (translateX(-50%)), so it must hold an EVEN number
 * of sets, and each half must be at least as wide as the visible strip —
 * otherwise a gap opens before the loop wraps.
 *
 * @param {number} setWidth        width of one set of items, px
 * @param {number} containerWidth  width of the visible strip, px
 * @returns {number} total sets, original included (always even, ≥ 2)
 */
export function marqueeSetCount(setWidth, containerWidth) {
	if (!(setWidth > 0)) return 2;
	const perHalf = Math.max(1, Math.ceil(containerWidth / setWidth));
	return perHalf * 2;
}
