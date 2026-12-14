import assert from 'node:assert/strict';
import test from 'node:test';
import { clampPercent } from '../src/math.mjs';

test('clampPercent clamps negative values to 0', () => {
  assert.equal(clampPercent(-1), 0);
  assert.equal(clampPercent(-0.5), 0);
  assert.equal(clampPercent(-100), 0);
  assert.equal(clampPercent(Number.MIN_SAFE_INTEGER), 0);
});

test('clampPercent returns fractional values inside the range unchanged', () => {
  assert.equal(clampPercent(0), 0);
  assert.equal(clampPercent(0.125), 0.125);
  assert.equal(clampPercent(0.1), 0.1);
  assert.equal(clampPercent(12.5), 12.5);
  assert.equal(clampPercent(99.999), 99.999);
  assert.equal(clampPercent(100), 100);
});

test('clampPercent clamps high values to 100', () => {
  assert.equal(clampPercent(100.0000001), 100);
  assert.equal(clampPercent(101), 100);
  assert.equal(clampPercent(1000), 100);
  assert.equal(clampPercent(Number.MAX_SAFE_INTEGER), 100);
  assert.equal(clampPercent(Number.MAX_VALUE), 100);
});

test('clampPercent returns null for NaN and infinities', () => {
  assert.equal(clampPercent(NaN), null);
  assert.equal(clampPercent(Number.NaN), null);
  assert.equal(clampPercent(Infinity), null);
  assert.equal(clampPercent(-Infinity), null);
});

test('clampPercent returns null for string inputs', () => {
  assert.equal(clampPercent('50'), null);
  assert.equal(clampPercent('0'), null);
  assert.equal(clampPercent('100'), null);
  assert.equal(clampPercent(''), null);
  assert.equal(clampPercent('abc'), null);
  assert.equal(clampPercent(' 42 '), null);
});

test('clampPercent returns null for other non-number inputs', () => {
  assert.equal(clampPercent(null), null);
  assert.equal(clampPercent(undefined), null);
  assert.equal(clampPercent(true), null);
  assert.equal(clampPercent(false), null);
  assert.equal(clampPercent({}), null);
  assert.equal(clampPercent([]), null);
  assert.equal(clampPercent(50n), null);
  assert.equal(clampPercent(() => 50), null);
  assert.equal(clampPercent(Symbol('50')), null);
});

test('clampPercent matches an exact BigInt reference for large magnitudes', () => {
  const LO = 0n;
  const HI = 100n;
  const reference = (big) => (big < LO ? LO : big > HI ? HI : big);
  const inputs = [
    -(2n ** 61n),
    -(2n ** 53n),
    -101n,
    -1n,
    0n,
    1n,
    99n,
    100n,
    101n,
    2n ** 53n,
    2n ** 61n,
  ];

  for (const big of inputs) {
    assert.equal(
      clampPercent(Number(big)),
      Number(reference(big)),
      `clampPercent(${big}) should match the exact reference`,
    );
  }
});
