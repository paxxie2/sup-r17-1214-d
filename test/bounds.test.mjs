import assert from 'node:assert/strict';
import test from 'node:test';
import { clamp } from '../src/math.mjs';

test('clamp returns n when both bounds are equal', () => {
  assert.equal(clamp(5, 5, 5), 5);
  assert.equal(clamp(0, 0, 0), 0);
});

test('clamp handles negative bounds', () => {
  assert.equal(clamp(-10, -5, -1), -5);
  assert.equal(clamp(0, -5, -1), -1);
  assert.equal(clamp(-3, -5, -1), -3);
});

test('clamp returns n for interior values and bound edges', () => {
  assert.equal(clamp(3, 1, 9), 3);
  assert.equal(clamp(1, 1, 9), 1);
  assert.equal(clamp(9, 1, 9), 9);
});
