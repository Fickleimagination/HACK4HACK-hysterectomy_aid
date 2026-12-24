// Checks the hospital list and which three she is shown: node --test content/test_hospitals.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { HOSPITALS, nearest, TALUKAS } from '../public/advice/hospital-list.js';

globalThis.window = globalThis; // hospitals.js loads screen files that look for a browser
const { NEAR } = await import('../public/advice/hospitals.js');

const ids = found => found.map(one => one.id);

for (const taluka of Object.keys(TALUKAS)) {
  test(taluka + ': three hospitals, nearest first, one of them larger, whatever she rules out', () => {
    const ruledOut = [];
    for (let i = 0; i < 5; i++) {
      const found = nearest(taluka, ruledOut);
      assert.equal(found.length, 3);
      assert.ok(found.every(one => Number.isFinite(one.km)));
      assert.deepEqual(found.map(one => one.km), found.map(one => one.km).sort((a, b) => a - b));
      assert.ok(found.some(one => HOSPITALS[one.id].larger));
      assert.ok(!ids(found).some(id => ruledOut.includes(id)));
      ruledOut.push(found[0].id);
    }
  });
}

test('known answers', () => {
  assert.deepEqual(ids(nearest('beed')), ['beed', 'neknoor', 'raimoha']);
  assert.deepEqual(ids(nearest('beed', ['beed'])), ['neknoor', 'raimoha', 'georai']);
  assert.deepEqual(ids(nearest('ashti')), ['ashti', 'dhanora', 'neknoor']);
});

test('every name is in three languages and every phone number is whole', () => {
  for (const { name, phone } of Object.values(HOSPITALS)) {
    assert.ok(name.en && name.hi && name.mr);
    assert.match(phone, /^(0\d{4}-\d{6}|[6-9]\d{9})$/);
  }
  for (const words of Object.values(TALUKAS).concat(Object.values(NEAR))) assert.ok(words.en && words.hi && words.mr);
});
