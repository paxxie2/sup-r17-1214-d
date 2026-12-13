import assert from 'node:assert/strict';
import test from 'node:test';
import { clamp } from '../src/math.mjs';

test('clamp returns the bound when the bounds are equal', () => {
  assert.equal(clamp(5, 3, 3), 3);
  assert.equal(clamp(1, 3, 3), 3);
  assert.equal(clamp(9, 3, 3), 3);
});

test('clamp handles negative bounds and values', () => {
  assert.equal(clamp(-10, -5, 5), -5);
  assert.equal(clamp(10, -5, 5), 5);
  assert.equal(clamp(-1, -5, 5), -1);
});

test('clamp returns interior values unchanged, including bound-equal values', () => {
  assert.equal(clamp(4, 0, 10), 4);
  assert.equal(clamp(0, 0, 10), 0);
  assert.equal(clamp(10, 0, 10), 10);
});

test('clamp returns null when the lower bound exceeds the upper bound', () => {
  assert.equal(clamp(5, 10, 0), null);
  assert.equal(clamp(-1, 2, -2), null);
  assert.equal(clamp(100, 1, 0), null);
});
