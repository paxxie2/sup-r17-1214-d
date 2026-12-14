import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { countPositive } from '../src/math.mjs';

test('countPositive is exported as a function', () => {
  assert.equal(typeof countPositive, 'function');
});

test('countPositive returns 0 for an empty array', () => {
  assert.equal(countPositive([]), 0);
});

test('countPositive does not count zero', () => {
  assert.equal(countPositive([0, 0, 0]), 0);
  assert.equal(countPositive([-0, 0, -0]), 0);
});

test('countPositive counts mixed signs', () => {
  assert.equal(countPositive([-2, -1, 0, 1, 3]), 2);
});

test('countPositive counts duplicates individually', () => {
  assert.equal(countPositive([2, 2, 2, -2]), 3);
  assert.equal(countPositive([5, 5, 5, 5]), 4);
});

test('countPositive only counts values strictly greater than zero', () => {
  assert.equal(countPositive([0.5, -0.5, 0]), 1);
  assert.equal(countPositive([Number.MIN_VALUE]), 1);
  assert.equal(countPositive([-Number.MIN_VALUE]), 0);
});

test('countPositive handles extreme finite magnitudes', () => {
  assert.equal(
    countPositive([Number.MAX_VALUE, -Number.MAX_VALUE, 0, Number.MAX_SAFE_INTEGER]),
    2,
  );
});

test('countPositive matches an exact BigInt reference on a large input', () => {
  const exact = Array.from({ length: 1000 }, (_, i) => BigInt(i % 50) * 7n - 100n);
  const values = exact.map(Number);
  const expected = exact.filter((value) => value > 0n).length;

  assert.equal(values.length, 1000);
  assert.equal(countPositive(values), expected);
});

test('src/math.mjs contains no notification or network code', () => {
  const source = readFileSync(new URL('../src/math.mjs', import.meta.url), 'utf8').toLowerCase();
  const forbidden = [
    'http',
    'https',
    'net',
    'dns',
    'tls',
    'socket',
    'fetch',
    'webhook',
    'notify',
    'notification',
  ];

  for (const token of forbidden) {
    assert.equal(source.includes(token), false, `src/math.mjs must not contain "${token}"`);
  }
});
