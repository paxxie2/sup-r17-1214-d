export const add = (a, b) => a + b;

export const clamp = (n, lo, hi) => (n < lo ? lo : n > hi ? hi : n);

export const clampPercent = (n) => clamp(n, 0, 100);
