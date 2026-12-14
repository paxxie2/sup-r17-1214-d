import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { add, clamp } from '../src/math.mjs';
import { validBounds } from '../src/bounds.mjs';

test('clamp returns the shared bound when bounds are equal', () => {
  assert.equal(clamp(5, 3, 3), 3);
  assert.equal(clamp(2, 3, 3), 3);
  assert.equal(clamp(4, 3, 3), 3);
});

test('clamp handles negative bounds', () => {
  assert.equal(clamp(-10, -5, -1), -5);
  assert.equal(clamp(0, -5, -1), -1);
  assert.equal(clamp(-3, -5, -1), -3);
});

test('clamp leaves interior and boundary values unchanged', () => {
  assert.equal(clamp(4, 1, 9), 4);
  assert.equal(clamp(1, 1, 9), 1);
  assert.equal(clamp(9, 1, 9), 9);
});

test('clamp returns null when the lower bound exceeds the upper bound', () => {
  assert.equal(clamp(4, 9, 1), null);
  assert.equal(clamp(-1, 0, -2), null);
});

test('validBounds compares finite bounds', () => {
  assert.equal(validBounds(3, 3), true);
  assert.equal(validBounds(-5, -1), true);
  assert.equal(validBounds(9, 1), false);
});

test('clamp is wired to validBounds from src/bounds.mjs', () => {
  const source = readFileSync(new URL('../src/math.mjs', import.meta.url), 'utf8');
  assert.ok(source.includes('./bounds.mjs'));
  assert.ok(source.includes('validBounds'));
});

test('add remains exported with its previous behavior', () => {
  assert.equal(typeof add, 'function');
  assert.equal(add(-3, 2), -1);
});
