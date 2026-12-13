import assert from 'node:assert/strict';
import test from 'node:test';
import { clamp } from '../src/math.mjs';

test('clamp returns the single bound when lo equals hi', () => {
  assert.equal(clamp(5, 5, 5), 5);
  assert.equal(clamp(0, 3, 3), 3);
  assert.equal(clamp(9, 3, 3), 3);
});

test('clamp handles negative bounds', () => {
  assert.equal(clamp(-10, -5, 5), -5);
  assert.equal(clamp(-1, -5, 5), -1);
  assert.equal(clamp(7, -5, -2), -2);
  assert.equal(clamp(-9, -5, -2), -5);
});

test('clamp returns interior and boundary values unchanged', () => {
  assert.equal(clamp(3, 1, 5), 3);
  assert.equal(clamp(1, 1, 5), 1);
  assert.equal(clamp(5, 1, 5), 5);
});
