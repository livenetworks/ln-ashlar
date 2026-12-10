// ==========================================================================
// ln-typewriter — pure model (no DOM)
// ==========================================================================
// One step of the type → hold → erase → next-phrase loop. Lengths are in
// code points (Array.from), so the cut never splits a surrogate pair.
// ==========================================================================

/**
 * @typedef {{ index: number, chars: number, phase: 'type'|'hold'|'erase' }} TypewriterState
 * @typedef {{ type: number, erase: number, hold: number, gap: number }} TypewriterTiming
 */

/**
 * Advances the loop by one step.
 * @param {TypewriterState} state
 * @param {number[]} lengths  phrase lengths in code points
 * @param {TypewriterTiming} timing  ms
 * @returns {{ state: TypewriterState, wait: number }}  next state and the delay before the step after it
 */
export function typewriterStep(state, lengths, timing) {
	const index = state.index;

	if (state.phase === 'hold') {
		return { state: { index: index, chars: state.chars, phase: 'erase' }, wait: timing.erase };
	}

	if (state.phase === 'erase') {
		const chars = state.chars - 1;
		if (chars <= 0) {
			return { state: { index: (index + 1) % lengths.length, chars: 0, phase: 'type' }, wait: timing.gap };
		}
		return { state: { index: index, chars: chars, phase: 'erase' }, wait: timing.erase };
	}

	const chars = state.chars + 1;
	if (chars >= lengths[index]) {
		return { state: { index: index, chars: lengths[index], phase: 'hold' }, wait: timing.hold };
	}
	return { state: { index: index, chars: chars, phase: 'type' }, wait: timing.type };
}

/**
 * The visible part of a phrase.
 * @param {string} text
 * @param {number} chars code points to keep
 * @returns {string}
 */
export function typedText(text, chars) {
	return Array.from(text).slice(0, Math.max(0, chars)).join('');
}
