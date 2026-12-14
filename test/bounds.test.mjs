import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { validBounds } from '../src/bounds.mjs';
import { add, clamp } from '../src/math.mjs';

test('validBounds accepts equal bounds', () => {
  assert.equal(validBounds(4, 4), true);
});

test('validBounds accepts ordered negative and positive bounds', () => {
  assert.equal(validBounds(-5, -1), true);
  assert.equal(validBounds(1, 3), true);
});

test('validBounds rejects reversed bounds', () => {
  assert.equal(validBounds(3, 1), false);
});

test('clamp returns the value when bounds are equal', () => {
  assert.equal(clamp(4, 4, 4), 4);
});

test('clamp handles negative bounds', () => {
  assert.equal(clamp(-10, -5, -1), -5);
  assert.equal(clamp(0, -5, -1), -1);
  assert.equal(clamp(-3, -5, -1), -3);
});

test('clamp handles boundary and interior values', () => {
  assert.equal(clamp(1, 1, 3), 1);
  assert.equal(clamp(3, 1, 3), 3);
  assert.equal(clamp(2, 1, 3), 2);
});

test('clamp returns null when the lower bound exceeds the upper bound', () => {
  assert.equal(clamp(2, 3, 1), null);
});

test('add export is preserved', () => {
  assert.equal(add(2, 3), 5);
});

test('clamp delegates bound validation to validBounds', () => {
  const source = readFileSync(new URL('../src/math.mjs', import.meta.url), 'utf8');
  assert.match(
    source,
    /import\s*\{[^}]*\bvalidBounds\b[^}]*\}\s*from\s*['"]\.\/bounds\.mjs['"]/,
  );
  assert.match(source, /\bvalidBounds\s*\(\s*lo\s*,\s*hi\s*\)/);
});
