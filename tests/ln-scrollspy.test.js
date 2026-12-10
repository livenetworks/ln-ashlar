import test from 'node:test';
import assert from 'node:assert/strict';

import { fragmentId, pickActiveSection } from '../components/ln-scrollspy/src/scrollspy-model.js';

const s = (id, inZone = false, fullyVisible = false) => ({ id, inZone, fullyVisible });

test('pickActiveSection: nothing in the band → none active', () => {
	assert.equal(pickActiveSection([]), '');
	assert.equal(pickActiveSection([s('about'), s('work'), s('contact')]), '');
});

test('pickActiveSection: the lower of two sections in the band wins', () => {
	assert.equal(pickActiveSection([s('about', true), s('work'), s('contact')]), 'about');
	assert.equal(pickActiveSection([s('about', true), s('work', true), s('contact')]), 'work');
});

test('pickActiveSection: a fully visible last section wins at the page end', () => {
	assert.equal(pickActiveSection([s('about'), s('work', true), s('contact', false, true)]), 'contact');
	assert.equal(pickActiveSection([s('about'), s('work', true, true), s('contact')]), 'work', 'only the LAST section gets the end-of-page rule');
});

test('fragmentId', () => {
	assert.equal(fragmentId('#about'), 'about');
	assert.equal(fragmentId('#%D0%B7%D0%B0'), 'за');
	assert.equal(fragmentId('#'), '');
	assert.equal(fragmentId('/en/#about'), '');
	assert.equal(fragmentId(null), '');
});
