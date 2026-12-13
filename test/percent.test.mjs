import assert from 'node:assert/strict';
import test from 'node:test';
import { clampPercent } from '../src/math.mjs';

test('clampPercent clamps values below the lower bound', () => {
  assert.equal(clampPercent(-1), 0);
});

test('clampPercent returns the boundary values', () => {
  assert.equal(clampPercent(0), 0);
  assert.equal(clampPercent(100), 100);
});

test('clampPercent returns interior values unchanged', () => {
  assert.equal(clampPercent(37), 37);
});

test('clampPercent clamps values above the upper bound', () => {
  assert.equal(clampPercent(101), 100);
});
