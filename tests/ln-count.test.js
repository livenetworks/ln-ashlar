import test from 'node:test';
import assert from 'node:assert/strict';

import { countFrame, easeOutCubic, parseCountTarget } from '../components/ln-count/src/count-model.js';

test('easeOutCubic clamps and eases', () => {
	assert.equal(easeOutCubic(0), 0);
	assert.equal(easeOutCubic(1), 1);
	assert.equal(easeOutCubic(-1), 0);
	assert.equal(easeOutCubic(2), 1);
	assert.ok(easeOutCubic(0.5) > 0.5, 'ease-out runs ahead of linear');
});

test('parseCountTarget prefers the machine value', () => {
	assert.deepEqual(parseCountTarget('7993', '7.993', '.', ','), { value: 7993, decimals: 0 });
	assert.deepEqual(parseCountTarget('99.9', 'whatever', ',', '.'), { value: 99.9, decimals: 1 });
});

test('parseCountTarget reads localized text when there is no value', () => {
	assert.deepEqual(parseCountTarget(null, '7.993', '.', ','), { value: 7993, decimals: 0 });   // mk
	assert.deepEqual(parseCountTarget(null, '7,993', ',', '.'), { value: 7993, decimals: 0 });   // en
	assert.deepEqual(parseCountTarget('', '12,5', '.', ','), { value: 12.5, decimals: 1 });
	assert.deepEqual(parseCountTarget(null, ' 20 ', ',', '.'), { value: 20, decimals: 0 });
});

test('parseCountTarget rejects non-numeric hosts', () => {
	assert.equal(parseCountTarget(null, 'MSc', ',', '.'), null);
	assert.equal(parseCountTarget('abc', '', ',', '.'), null);
	assert.equal(parseCountTarget(null, '', ',', '.'), null);
});

test('countFrame lands exactly on the target and keeps decimals', () => {
	assert.equal(countFrame(20, 0, 0), 0);
	assert.equal(countFrame(20, 1, 0), 20);
	assert.equal(countFrame(99.9, 1, 1), 99.9);
	const mid = countFrame(7993, 0.5, 0);
	assert.ok(Number.isInteger(mid) && mid > 3996 && mid < 7993);
});
