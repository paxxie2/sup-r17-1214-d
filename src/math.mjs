export const add = (a, b) => a + b;

export const clamp = (n, lo, hi) => {
  if (lo > hi) return null;
  if (n < lo) return lo;
  if (n > hi) return hi;
  return n;
};
