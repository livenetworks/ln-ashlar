import test from 'node:test';
import assert from 'node:assert/strict';

import { initialRevealState, staggerDelay } from '../components/ln-reveal/src/reveal-model.js';

test('initialRevealState: visible or passed content is never hidden', () => {
	assert.equal(initialRevealState(100, 300, 800), 'shown', 'fully in view');
	assert.equal(initialRevealState(750, 1100, 800), 'shown', 'partly in view at the bottom edge');
	assert.equal(initialRevealState(-600, -100, 800), 'shown', 'already scrolled past (deep link)');
	assert.equal(initialRevealState(-100, 200, 800), 'shown', 'straddles the top edge');
});

test('initialRevealState: content below the viewport is armed', () => {
	assert.equal(initialRevealState(800, 1000, 800), 'idle');
	assert.equal(initialRevealState(2400, 2600, 800), 'idle');
});

test('staggerDelay steps and caps', () => {
	assert.equal(staggerDelay(0, 90, 450), 0);
	assert.equal(staggerDelay(2, 90, 450), 180);
	assert.equal(staggerDelay(9, 90, 450), 450);
	assert.equal(staggerDelay(-1, 90, 450), 0);
});
