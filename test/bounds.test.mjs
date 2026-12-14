import assert from 'node:assert/strict';
import test from 'node:test';
import { validBounds } from '../src/bounds.mjs';
import { clamp } from '../src/math.mjs';

test('validBounds accepts ordered bounds', () => {
  assert.equal(validBounds(1, 5), true);
  assert.equal(validBounds(-5, -1), true);
  assert.equal(validBounds(0, 0), true);
});

test('validBounds accepts equal bounds', () => {
  assert.equal(validBounds(3, 3), true);
  assert.equal(validBounds(-7, -7), true);
});

test('validBounds rejects reversed bounds', () => {
  assert.equal(validBounds(5, 1), false);
  assert.equal(validBounds(-1, -5), false);
  assert.equal(validBounds(0, -1), false);
});

test('clamp returns null when bounds are invalid', () => {
  assert.equal(clamp(3, 5, 1), null);
  assert.equal(clamp(-3, -1, -5), null);
  assert.equal(clamp(0, 0, -1), null);
});

test('clamp returns the lower bound below the interval', () => {
  assert.equal(clamp(0, 1, 5), 1);
  assert.equal(clamp(-10, -5, -1), -5);
  assert.equal(clamp(1, 2, 5), 2);
});

test('clamp returns the upper bound above the interval', () => {
  assert.equal(clamp(6, 1, 5), 5);
  assert.equal(clamp(0, -5, -1), -1);
  assert.equal(clamp(5, 1, 5), 5);
});

test('clamp returns n inside the interval', () => {
  assert.equal(clamp(3, 1, 5), 3);
  assert.equal(clamp(-3, -5, -1), -3);
  assert.equal(clamp(1, 1, 5), 1);
});

test('clamp returns the shared bound for equal bounds', () => {
  assert.equal(clamp(1, 4, 4), 4);
  assert.equal(clamp(4, 4, 4), 4);
  assert.equal(clamp(9, 4, 4), 4);
  assert.equal(clamp(-9, -4, -4), -4);
});

test('clamp handles large finite safe integers exactly', () => {
  const loBig = -(2n ** 52n);
  const hiBig = 2n ** 52n;
  const belowBig = loBig - 1n;
  const aboveBig = hiBig + 1n;
  const insideBig = hiBig - 1n;
  const lo = Number(loBig);
  const hi = Number(hiBig);

  assert.equal(validBounds(lo, hi), true);
  assert.equal(clamp(Number(belowBig), lo, hi), lo);
  assert.equal(clamp(Number(aboveBig), lo, hi), hi);
  assert.equal(clamp(Number(insideBig), lo, hi), Number(insideBig));
});
