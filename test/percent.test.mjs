import assert from 'node:assert/strict';
import test from 'node:test';
import { clampPercent } from '../src/math.mjs';

test('clampPercent clamps negative values to 0', () => {
  assert.equal(clampPercent(-5), 0);
  assert.equal(clampPercent(-0.5), 0);
  assert.equal(clampPercent(-100), 0);
  assert.equal(clampPercent(-Number.MAX_VALUE), 0);
});

test('clampPercent returns fractional values inside the range unchanged', () => {
  assert.equal(clampPercent(0.5), 0.5);
  assert.equal(clampPercent(12.5), 12.5);
  assert.equal(clampPercent(99.9), 99.9);
  assert.equal(clampPercent(33.333), 33.333);
});

test('clampPercent clamps high values to 100', () => {
  assert.equal(clampPercent(101), 100);
  assert.equal(clampPercent(150), 100);
  assert.equal(clampPercent(1000), 100);
  assert.equal(clampPercent(Number.MAX_VALUE), 100);
});

test('clampPercent returns boundary and interior values unchanged', () => {
  assert.equal(clampPercent(0), 0);
  assert.equal(clampPercent(50), 50);
  assert.equal(clampPercent(100), 100);
});

test('clampPercent returns null for NaN and non-finite numbers', () => {
  assert.equal(clampPercent(NaN), null);
  assert.equal(clampPercent(Number.NaN), null);
  assert.equal(clampPercent(Infinity), null);
  assert.equal(clampPercent(-Infinity), null);
});

test('clampPercent returns null for string inputs', () => {
  assert.equal(clampPercent('50'), null);
  assert.equal(clampPercent(''), null);
  assert.equal(clampPercent('abc'), null);
  assert.equal(clampPercent('NaN'), null);
});

test('clampPercent returns null for other non-numeric inputs', () => {
  assert.equal(clampPercent(null), null);
  assert.equal(clampPercent(undefined), null);
  assert.equal(clampPercent(true), null);
  assert.equal(clampPercent({}), null);
  assert.equal(clampPercent([50]), null);
});
