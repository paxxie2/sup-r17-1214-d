import assert from 'node:assert/strict';
import test from 'node:test';
import { clamp } from '../src/math.mjs';

test('clamp returns the bound when lo and hi are equal', () => {
  assert.equal(clamp(5, 5, 5), 5);
  assert.equal(clamp(1, 5, 5), 5);
  assert.equal(clamp(9, 5, 5), 5);
});

test('clamp handles negative bounds', () => {
  assert.equal(clamp(-10, -5, -1), -5);
  assert.equal(clamp(0, -5, -1), -1);
  assert.equal(clamp(-3, -5, -1), -3);
});

test('clamp returns interior and boundary values unchanged', () => {
  assert.equal(clamp(3, 1, 5), 3);
  assert.equal(clamp(1, 1, 5), 1);
  assert.equal(clamp(5, 1, 5), 5);
});
