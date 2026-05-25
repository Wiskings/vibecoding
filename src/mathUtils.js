/**
 * Math utility functions.
 */

function clamp(value, min, max) {
  if (typeof value !== 'number' || typeof min !== 'number' || typeof max !== 'number') {
    return NaN;
  }
  if (Number.isNaN(value) || Number.isNaN(min) || Number.isNaN(max)) return NaN;
  if (min > max) return NaN;
  return Math.min(Math.max(value, min), max);
}

function lerp(start, end, t) {
  if (typeof start !== 'number' || typeof end !== 'number' || typeof t !== 'number') {
    return NaN;
  }
  if (Number.isNaN(start) || Number.isNaN(end) || Number.isNaN(t)) return NaN;
  return start + (end - start) * t;
}

function isPrime(n) {
  if (typeof n !== 'number' || !Number.isFinite(n)) return false;
  n = Math.floor(n);
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function factorial(n) {
  if (typeof n !== 'number' || !Number.isFinite(n)) return NaN;
  n = Math.floor(n);
  if (n < 0) return NaN;
  if (n === 0 || n === 1) return 1;
  if (n > 170) return Infinity;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function fibonacci(n) {
  if (typeof n !== 'number' || !Number.isFinite(n)) return NaN;
  n = Math.floor(n);
  if (n < 0) return NaN;
  if (n === 0) return 0;
  if (n === 1) return 1;
  let a = 0;
  let b = 1;
  for (let i = 2; i <= n; i++) {
    const temp = a + b;
    a = b;
    b = temp;
  }
  return b;
}

function gcd(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') return NaN;
  if (!Number.isFinite(a) || !Number.isFinite(b)) return NaN;
  a = Math.abs(Math.floor(a));
  b = Math.abs(Math.floor(b));
  if (a === 0 && b === 0) return 0;
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

module.exports = {
  clamp,
  lerp,
  isPrime,
  factorial,
  fibonacci,
  gcd,
};
