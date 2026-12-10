import test from 'node:test';
import assert from 'node:assert/strict';

import { marqueeSetCount } from '../components/ln-marquee/src/marquee-model.js';

test('marqueeSetCount: always an even number of sets, at least two', () => {
	assert.equal(marqueeSetCount(2000, 1440), 2, 'one set already covers the strip');
	assert.equal(marqueeSetCount(1440, 1440), 2);
	assert.equal(marqueeSetCount(600, 1440), 6, 'each half needs 3 sets');
	assert.equal(marqueeSetCount(0, 1440), 2, 'unmeasurable → minimum');
});
