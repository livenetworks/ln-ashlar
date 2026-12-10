// ==========================================================================
// ln-core — Motion preferences
// ==========================================================================
// Shared by the presentation components that animate on their own
// (ln-count, ln-typewriter, ln-marquee). CSS-only motion gates itself with
// @include motion-safe; JS-driven motion asks here instead.
// ==========================================================================

/**
 * True when the user asked the OS to reduce motion. Read live on every call:
 * the setting can change while the page is open.
 * @returns {boolean}
 */
export function prefersReducedMotion() {
	if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
	return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
