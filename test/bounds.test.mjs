import assert from 'node:assert/strict';
import test from 'node:test';
import { clamp } from '../src/math.mjs';

// Independent exact reference implementation built on BigInt.
// Expected values for the large-number cases are derived from this reference,
// never from the clamp() implementation under test.
const referenceClamp = (n, lo, hi) => {
  const bN = BigInt(n);
  const bLo = BigInt(lo);
  const bHi = BigInt(hi);
  if (bLo > bHi) return null;
  if (bN < bLo) return bLo;
  if (bN > bHi) return bHi;
  return bN;
};

test('clamp returns n when both bounds are equal', () => {
  assert.equal(clamp(5, 5, 5), 5);
  assert.equal(clamp(-2, -2, -2), -2);
  assert.equal(clamp(0, 0, 0), 0);
  // Outside an equal-bounds interval the single bound wins.
  assert.equal(clamp(9, 5, 5), 5);
  assert.equal(clamp(-9, 5, 5), 5);
});

test('clamp handles negative values and negative bounds', () => {
  assert.equal(clamp(-10, -5, 0), -5);
  assert.equal(clamp(-1, -5, 0), -1);
  assert.equal(clamp(3, -5, 0), 0);
  assert.equal(clamp(-7, -9, -2), -7);
  assert.equal(clamp(-100, -9, -2), -9);
  assert.equal(clamp(100, -9, -2), -2);
});

test('clamp returns interior values unchanged and clamps at the edges', () => {
  assert.equal(clamp(4, 1, 9), 4);
  assert.equal(clamp(1, 1, 9), 1);
  assert.equal(clamp(9, 1, 9), 9);
  assert.equal(clamp(0, 1, 9), 1);
  assert.equal(clamp(10, 1, 9), 9);
});

test('clamp returns null when the lower bound exceeds the upper bound', () => {
  assert.equal(clamp(4, 9, 1), null);
  assert.equal(clamp(0, 1, -1), null);
  assert.equal(clamp(-5, 0, -10), null);
  assert.equal(clamp(5, 5, 4), null);
});

test('clamp matches an exact BigInt reference for very large magnitudes', () => {
  // Powers of two are exactly representable as IEEE-754 doubles, so the
  // BigInt-derived expectations convert back to Numbers without loss.
  const two60 = 2 ** 60;
  const two61 = 2 ** 61;
  const two62 = 2 ** 62;

  const cases = [
    [two62, -two61, two61],
    [-two62, -two61, two61],
    [two60, -two61, two61],
    [-two60, -two61, two61],
    [two60, two61, -two61]
  ];

  for (const [n, lo, hi] of cases) {
    const expected = referenceClamp(n, lo, hi);
    const actual = clamp(n, lo, hi);
    if (expected === null) {
      assert.equal(actual, null, `clamp(${n}, ${lo}, ${hi}) should be null`);
    } else {
      assert.equal(actual, Number(expected), `clamp(${n}, ${lo}, ${hi})`);
    }
  }
});
