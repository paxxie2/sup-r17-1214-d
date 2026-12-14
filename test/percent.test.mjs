import assert from 'node:assert/strict';
import test from 'node:test';
import { clampPercent } from '../src/math.mjs';

// Independent exact reference for integer-valued inputs, built on BigInt.
// Expected values for the large-magnitude cases are derived from this
// reference, never from the clampPercent() implementation under test.
const referenceClampPercent = (value) => {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  const exact = BigInt(value); // integer-valued Numbers only
  if (exact < 0n) return 0;
  if (exact > 100n) return 100;
  return Number(exact);
};

test('clampPercent clamps negative values to 0', () => {
  assert.equal(clampPercent(-1), 0);
  assert.equal(clampPercent(-0.5), 0);
  assert.equal(clampPercent(-1000), 0);
});

test('clampPercent preserves fractional values inside the range', () => {
  assert.equal(clampPercent(12.5), 12.5);
  assert.equal(clampPercent(0.5), 0.5);
  assert.equal(clampPercent(99.999), 99.999);
  assert.equal(clampPercent(0.001), 0.001);
  assert.equal(clampPercent(Number.MIN_VALUE), Number.MIN_VALUE);
  // Fractional values outside the range move to the nearest bound.
  assert.equal(clampPercent(-0.001), 0);
  assert.equal(clampPercent(100.001), 100);
});

test('clampPercent clamps high values to 100 and keeps the boundaries', () => {
  assert.equal(clampPercent(101), 100);
  assert.equal(clampPercent(1000), 100);
  assert.equal(clampPercent(100), 100);
  assert.equal(clampPercent(0), 0);
});

test('clampPercent returns null for NaN', () => {
  assert.equal(clampPercent(NaN), null);
  assert.equal(clampPercent(Number.NaN), null);
});

test('clampPercent returns null for string inputs without coercion', () => {
  assert.equal(clampPercent('50'), null);
  assert.equal(clampPercent(''), null);
  assert.equal(clampPercent('  50  '), null);
  assert.equal(clampPercent('1e2'), null);
  assert.equal(clampPercent('abc'), null);
  assert.equal(clampPercent('-1'), null);
  assert.equal(clampPercent('NaN'), null);
});

test('clampPercent returns null for other non-finite and non-numeric inputs', () => {
  assert.equal(clampPercent(Infinity), null);
  assert.equal(clampPercent(-Infinity), null);
  assert.equal(clampPercent(null), null);
  assert.equal(clampPercent(undefined), null);
  assert.equal(clampPercent(true), null);
  assert.equal(clampPercent(false), null);
  assert.equal(clampPercent([50]), null);
  assert.equal(clampPercent({}), null);
  assert.equal(clampPercent(50n), null);
});

test('clampPercent matches an exact BigInt reference for very large magnitudes', () => {
  // Guard the reference itself against a silently broken expectation source.
  assert.equal(referenceClampPercent(2 ** 60), 100);
  assert.equal(referenceClampPercent(-(2 ** 60)), 0);
  assert.equal(referenceClampPercent(50), 50);

  // Powers of two and the integer-valued double limits convert to BigInt
  // exactly, so the reference expectations carry no rounding error.
  const cases = [
    2 ** 60,
    2 ** 100,
    -(2 ** 60),
    -(2 ** 100),
    Number.MAX_SAFE_INTEGER,
    -Number.MAX_SAFE_INTEGER,
    Number.MAX_VALUE,
    -Number.MAX_VALUE,
    0,
    1,
    50,
    99,
    100
  ];

  for (const value of cases) {
    assert.equal(
      clampPercent(value),
      referenceClampPercent(value),
      `clampPercent(${value})`
    );
  }
});
