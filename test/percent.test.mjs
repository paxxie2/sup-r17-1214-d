import assert from 'node:assert/strict';
import test from 'node:test';
import { clampPercent } from '../src/math.mjs';

test('clampPercent clamps below the lower bound to 0', () => {
  assert.equal(clampPercent(-1), 0);
});

test('clampPercent keeps the lower bound unchanged', () => {
  assert.equal(clampPercent(0), 0);
});

test('clampPercent returns interior values unchanged', () => {
  assert.equal(clampPercent(37), 37);
});

test('clampPercent keeps the upper bound unchanged', () => {
  assert.equal(clampPercent(100), 100);
});

test('clampPercent clamps above the upper bound to 100', () => {
  assert.equal(clampPercent(101), 100);
});
