// ==========================================================================
// ln-count — pure model (no DOM)
// ==========================================================================

import { cleanNumericString } from '../../ln-core/number.js';

/**
 * Ease-out cubic: fast start, gentle landing on the final value.
 * @param {number} t progress 0..1
 * @returns {number}
 */
export function easeOutCubic(t) {
	const p = Math.min(1, Math.max(0, t));
	return 1 - Math.pow(1 - p, 3);
}

/**
 * Resolves the number to count to. The machine value wins (`<data value>`);
 * otherwise the authored text is read with the page locale's separators.
 *
 * @param {string|null} valueAttr  raw `value` attribute, or null
 * @param {string} text            authored text content
 * @param {string} groupSep        locale group separator
 * @param {string} decimalSep      locale decimal separator
 * @returns {{ value: number, decimals: number } | null}  null when not numeric
 */
export function parseCountTarget(valueAttr, text, groupSep, decimalSep) {
	const hasValue = valueAttr != null && String(valueAttr).trim() !== '';
	const raw = hasValue
		? String(valueAttr).trim()
		: cleanNumericString(String(text || ''), groupSep, decimalSep);
	if (!/^-?\d+(\.\d+)?$/.test(raw)) return null;
	const dot = raw.indexOf('.');
	return {
		value: parseFloat(raw),
		decimals: dot === -1 ? 0 : raw.length - dot - 1
	};
}

/**
 * The value to show at a given point of the run.
 * @param {number} target
 * @param {number} progress 0..1 (linear time)
 * @param {number} decimals
 * @returns {number}
 */
export function countFrame(target, progress, decimals) {
	const factor = Math.pow(10, decimals);
	return Math.round(target * easeOutCubic(progress) * factor) / factor;
}
