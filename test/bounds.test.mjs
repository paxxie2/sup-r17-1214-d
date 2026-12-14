import assert from 'node:assert/strict';
import test from 'node:test';
import { validBounds } from '../src/bounds.mjs';
import { clamp } from '../src/math.mjs';

test('clamp returns the bound when lo and hi are equal', () => {
  assert.equal(clamp(5, 5, 5), 5);
  assert.equal(clamp(-4, -4, -4), -4);
  assert.equal(clamp(0, 7, 7), 7);
  assert.equal(clamp(100, 100, 100), 100);
});

test('clamp handles negative bounds', () => {
  assert.equal(clamp(-10, -5, -1), -5);
  assert.equal(clamp(0, -5, -1), -1);
  assert.equal(clamp(-3, -5, -1), -3);
  assert.equal(clamp(-7, -7, -7), -7);
});

test('clamp returns interior values unchanged', () => {
  assert.equal(clamp(3, 1, 9), 3);
  assert.equal(clamp(0, -2, 2), 0);
  assert.equal(clamp(1.5, 1, 2), 1.5);
});

test('clamp returns lo below the range and hi above the range', () => {
  assert.equal(clamp(1, 1, 9), 1);
  assert.equal(clamp(0, 1, 9), 1);
  assert.equal(clamp(9, 1, 9), 9);
  assert.equal(clamp(10, 1, 9), 9);
  assert.equal(clamp(-1, 0, 0), 0);
});

test('clamp returns null when the lower bound exceeds the upper bound', () => {
  assert.equal(clamp(5, 10, 1), null);
  assert.equal(clamp(-2, 0, -8), null);
  assert.equal(clamp(0, 1, -1), null);
});

test('validBounds accepts equal and ordered finite bounds', () => {
  assert.equal(validBounds(3, 3), true);
  assert.equal(validBounds(0, 0), true);
  assert.equal(validBounds(1.5, 1.5), true);
  assert.equal(validBounds(-5, 2), true);
  assert.equal(validBounds(-0.5, 0.5), true);
  assert.equal(validBounds(-10, -1), true);
});

test('validBounds rejects reversed finite bounds', () => {
  assert.equal(validBounds(2, -5), false);
  assert.equal(validBounds(0.5, -0.5), false);
  assert.equal(validBounds(10, 1), false);
  assert.equal(validBounds(0, -8), false);
});
