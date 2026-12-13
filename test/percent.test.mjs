import assert from 'node:assert/strict';
import test from 'node:test';
import { clampPercent } from '../src/math.mjs';

test('clampPercent clamps values below 0 to 0', () => {
  assert.equal(clampPercent(-1), 0);
});

test('clampPercent returns values inside the inclusive range unchanged', () => {
  assert.equal(clampPercent(0), 0);
  assert.equal(clampPercent(37), 37);
  assert.equal(clampPercent(100), 100);
});

test('clampPercent clamps values above 100 to 100', () => {
  assert.equal(clampPercent(101), 100);
});
