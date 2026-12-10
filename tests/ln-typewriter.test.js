import test from 'node:test';
import assert from 'node:assert/strict';

import { typedText, typewriterStep } from '../components/ln-typewriter/src/typewriter-model.js';

const timing = { type: 70, erase: 35, hold: 1800, gap: 350 };

test('typewriterStep: hold → erase → next phrase → type → hold', () => {
	const lengths = [3, 2];
	let r = typewriterStep({ index: 0, chars: 3, phase: 'hold' }, lengths, timing);
	assert.deepEqual(r, { state: { index: 0, chars: 3, phase: 'erase' }, wait: 35 });

	r = typewriterStep(r.state, lengths, timing);
	assert.deepEqual(r.state, { index: 0, chars: 2, phase: 'erase' });
	r = typewriterStep(r.state, lengths, timing);
	r = typewriterStep(r.state, lengths, timing);
	assert.deepEqual(r, { state: { index: 1, chars: 0, phase: 'type' }, wait: 350 }, 'erased → gap → next phrase');

	r = typewriterStep(r.state, lengths, timing);
	assert.deepEqual(r, { state: { index: 1, chars: 1, phase: 'type' }, wait: 70 });
	r = typewriterStep(r.state, lengths, timing);
	assert.deepEqual(r, { state: { index: 1, chars: 2, phase: 'hold' }, wait: 1800 }, 'complete → hold');
});

test('typewriterStep wraps to the first phrase', () => {
	const r = typewriterStep({ index: 1, chars: 1, phase: 'erase' }, [3, 2], timing);
	assert.equal(r.state.index, 0);
});

test('typedText cuts by code point', () => {
	assert.equal(typedText('Аудитор', 3), 'Ауд');
	assert.equal(typedText('a😀b', 2), 'a😀');
	assert.equal(typedText('abc', 0), '');
	assert.equal(typedText('abc', 10), 'abc');
});
