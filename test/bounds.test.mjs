import assert from 'node:assert/strict';
import test from 'node:test';
import { validBounds } from '../src/bounds.mjs';
import { add, clamp } from '../src/math.mjs';

test('validBounds accepts equal and ordered bounds', () => {
  assert.equal(validBounds(2, 2), true);
  assert.equal(validBounds(-5, -1), true);
});

test('validBounds rejects reversed bounds', () => {
  assert.equal(validBounds(5, -5), false);
});

test('clamp returns the lower bound when n is below it', () => {
  assert.equal(clamp(-10, -5, -1), -5);
});

test('clamp returns the upper bound when n is above it', () => {
  assert.equal(clamp(0, -5, -1), -1);
});

test('clamp returns n for interior values', () => {
  assert.equal(clamp(-3, -5, -1), -3);
});

test('clamp handles equal bounds', () => {
  assert.equal(clamp(3, 4, 4), 4);
  assert.equal(clamp(4, 4, 4), 4);
});

test('clamp returns null for reversed bounds', () => {
  assert.equal(clamp(1, 5, -5), null);
});

test('add export remains usable', () => {
  assert.equal(add(2, 3), 5);
});
