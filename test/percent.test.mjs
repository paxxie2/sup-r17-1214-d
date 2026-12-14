import assert from 'node:assert/strict';
import test from 'node:test';
import { add, clamp, clampPercent } from '../src/math.mjs';

test('clampPercent is exported alongside the previous math exports', () => {
  assert.equal(typeof clampPercent, 'function');
  assert.equal(typeof clamp, 'function');
  assert.equal(typeof add, 'function');
});

test('clampPercent clamps negative values to 0', () => {
  assert.equal(clampPercent(-1), 0);
  assert.equal(clampPercent(-0.5), 0);
  assert.equal(clampPercent(-1000), 0);
});

test('clampPercent returns fractional interior values unchanged', () => {
  assert.equal(clampPercent(12.5), 12.5);
  assert.equal(clampPercent(0.5), 0.5);
  assert.equal(clampPercent(99.999), 99.999);
});

test('clampPercent clamps high values to 100', () => {
  assert.equal(clampPercent(150), 100);
  assert.equal(clampPercent(100.0001), 100);
  assert.equal(clampPercent(1e9), 100);
});

test('clampPercent returns the 0 and 100 boundaries unchanged', () => {
  assert.equal(clampPercent(0), 0);
  assert.equal(clampPercent(100), 100);
});

test('clampPercent returns null for NaN and non-finite numbers', () => {
  assert.equal(clampPercent(NaN), null);
  assert.equal(clampPercent(Infinity), null);
  assert.equal(clampPercent(-Infinity), null);
});

test('clampPercent returns null for string inputs', () => {
  assert.equal(clampPercent('50'), null);
  assert.equal(clampPercent('12.5'), null);
  assert.equal(clampPercent(''), null);
});

test('clampPercent returns null for other non-numeric inputs', () => {
  assert.equal(clampPercent(null), null);
  assert.equal(clampPercent(undefined), null);
  assert.equal(clampPercent(true), null);
  assert.equal(clampPercent([50]), null);
  assert.equal(clampPercent({ value: 50 }), null);
});
