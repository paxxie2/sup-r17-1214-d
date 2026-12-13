import assert from 'node:assert/strict';
import test from 'node:test';
import { clamp } from '../src/math.mjs';

test('clamp returns n when bounds are equal', () => {
  assert.equal(clamp(5, 5, 5), 5);
  assert.equal(clamp(0, 0, 0), 0);
  assert.equal(clamp(5, 5, 9), 5);
  assert.equal(clamp(9, 1, 9), 9);
});

test('clamp handles negative bounds', () => {
  assert.equal(clamp(-10, -3, 3), -3);
  assert.equal(clamp(10, -3, 3), 3);
  assert.equal(clamp(-1, -3, 3), -1);
  assert.equal(clamp(-3, -3, 3), -3);
});

test('clamp returns interior values unchanged', () => {
  assert.equal(clamp(2, 0, 5), 2);
  assert.equal(clamp(0.5, 0, 1), 0.5);
});
