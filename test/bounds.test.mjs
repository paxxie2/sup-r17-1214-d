import assert from 'node:assert/strict';
import test from 'node:test';
import { validBounds } from '../src/bounds.mjs';
import { clamp } from '../src/math.mjs';

test('clamp returns the shared bound when bounds are equal', () => {
  assert.equal(clamp(5, 5, 5), 5);
  assert.equal(clamp(-2, 5, 5), 5);
  assert.equal(clamp(9, 5, 5), 5);
});

test('clamp handles negative bounds', () => {
  assert.equal(clamp(-10, -5, -1), -5);
  assert.equal(clamp(0, -5, -1), -1);
  assert.equal(clamp(-3, -5, -1), -3);
});

test('clamp returns interior and boundary values unchanged', () => {
  assert.equal(clamp(3, 0, 10), 3);
  assert.equal(clamp(0, 0, 10), 0);
  assert.equal(clamp(10, 0, 10), 10);
});

test('clamp returns null when the lower bound exceeds the upper bound', () => {
  assert.equal(clamp(3, 10, 0), null);
  assert.equal(clamp(-1, 1, -1), null);
});

test('validBounds accepts equal and ordered finite bounds', () => {
  assert.equal(validBounds(2, 2), true);
  assert.equal(validBounds(-4, 7), true);
});

test('validBounds rejects reversed finite bounds', () => {
  assert.equal(validBounds(7, -4), false);
});
