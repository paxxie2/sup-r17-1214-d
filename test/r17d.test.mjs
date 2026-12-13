import assert from 'node:assert/strict';
import test from 'node:test';
import { add, clamp } from '../src/math.mjs';

test('clamp returns n inside the range', () => assert.equal(clamp(5, 0, 10), 5));
test('clamp returns lo below the range and at the lower boundary', () => {
  assert.equal(clamp(-3, 0, 10), 0);
  assert.equal(clamp(0, 0, 10), 0);
});
test('clamp returns hi above the range and at the upper boundary', () => {
  assert.equal(clamp(42, 0, 10), 10);
  assert.equal(clamp(10, 0, 10), 10);
});
test('add export is preserved', () => assert.equal(add(-3, 2), -1));
