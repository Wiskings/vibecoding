const { clamp, lerp, isPrime, factorial, fibonacci, gcd } = require('../src/mathUtils');

describe('clamp', () => {
  test('clamps value below min', () => {
    expect(clamp(-5, 0, 10)).toBe(0);
  });

  test('clamps value above max', () => {
    expect(clamp(15, 0, 10)).toBe(10);
  });

  test('returns value within range', () => {
    expect(clamp(5, 0, 10)).toBe(5);
  });

  test('handles value equal to min', () => {
    expect(clamp(0, 0, 10)).toBe(0);
  });

  test('handles value equal to max', () => {
    expect(clamp(10, 0, 10)).toBe(10);
  });

  test('handles min equal to max', () => {
    expect(clamp(5, 3, 3)).toBe(3);
  });

  test('handles negative range', () => {
    expect(clamp(-5, -10, -1)).toBe(-5);
  });

  test('returns NaN when min > max', () => {
    expect(clamp(5, 10, 0)).toBeNaN();
  });

  test('handles non-number value', () => {
    expect(clamp('hello', 0, 10)).toBeNaN();
  });

  test('handles NaN input', () => {
    expect(clamp(NaN, 0, 10)).toBeNaN();
  });

  test('handles Infinity', () => {
    expect(clamp(Infinity, 0, 10)).toBe(10);
    expect(clamp(-Infinity, 0, 10)).toBe(0);
  });

  test('handles zero range at zero', () => {
    expect(clamp(5, 0, 0)).toBe(0);
  });
});

describe('lerp', () => {
  test('returns start when t = 0', () => {
    expect(lerp(0, 10, 0)).toBe(0);
  });

  test('returns end when t = 1', () => {
    expect(lerp(0, 10, 1)).toBe(10);
  });

  test('returns midpoint when t = 0.5', () => {
    expect(lerp(0, 10, 0.5)).toBe(5);
  });

  test('extrapolates beyond t = 1', () => {
    expect(lerp(0, 10, 2)).toBe(20);
  });

  test('extrapolates below t = 0', () => {
    expect(lerp(0, 10, -1)).toBe(-10);
  });

  test('handles negative range', () => {
    expect(lerp(-10, -20, 0.5)).toBe(-15);
  });

  test('handles equal start and end', () => {
    expect(lerp(5, 5, 0.5)).toBe(5);
  });

  test('handles non-number input', () => {
    expect(lerp('a', 10, 0.5)).toBeNaN();
    expect(lerp(0, 'b', 0.5)).toBeNaN();
    expect(lerp(0, 10, 'c')).toBeNaN();
  });

  test('handles NaN input', () => {
    expect(lerp(NaN, 10, 0.5)).toBeNaN();
  });

  test('handles very small t values', () => {
    expect(lerp(0, 1000000, 0.000001)).toBeCloseTo(1, 0);
  });
});

describe('isPrime', () => {
  test('identifies 2 as prime', () => {
    expect(isPrime(2)).toBe(true);
  });

  test('identifies 3 as prime', () => {
    expect(isPrime(3)).toBe(true);
  });

  test('identifies large prime', () => {
    expect(isPrime(97)).toBe(true);
  });

  test('identifies 4 as not prime', () => {
    expect(isPrime(4)).toBe(false);
  });

  test('identifies 1 as not prime', () => {
    expect(isPrime(1)).toBe(false);
  });

  test('identifies 0 as not prime', () => {
    expect(isPrime(0)).toBe(false);
  });

  test('handles negative numbers', () => {
    expect(isPrime(-7)).toBe(false);
  });

  test('handles floating point (floors)', () => {
    expect(isPrime(7.9)).toBe(true);
  });

  test('handles non-number input', () => {
    expect(isPrime('hello')).toBe(false);
    expect(isPrime(null)).toBe(false);
  });

  test('handles Infinity', () => {
    expect(isPrime(Infinity)).toBe(false);
  });

  test('handles NaN', () => {
    expect(isPrime(NaN)).toBe(false);
  });

  test('identifies composite numbers', () => {
    expect(isPrime(9)).toBe(false);
    expect(isPrime(15)).toBe(false);
    expect(isPrime(100)).toBe(false);
  });

  test('identifies boundary primes', () => {
    expect(isPrime(11)).toBe(true);
    expect(isPrime(13)).toBe(true);
    expect(isPrime(17)).toBe(true);
    expect(isPrime(19)).toBe(true);
  });
});

describe('factorial', () => {
  test('computes factorial of 0', () => {
    expect(factorial(0)).toBe(1);
  });

  test('computes factorial of 1', () => {
    expect(factorial(1)).toBe(1);
  });

  test('computes factorial of 5', () => {
    expect(factorial(5)).toBe(120);
  });

  test('computes factorial of 10', () => {
    expect(factorial(10)).toBe(3628800);
  });

  test('returns NaN for negative numbers', () => {
    expect(factorial(-1)).toBeNaN();
  });

  test('handles floating point (floors)', () => {
    expect(factorial(5.9)).toBe(120);
  });

  test('returns Infinity for very large input', () => {
    expect(factorial(171)).toBe(Infinity);
  });

  test('handles n = 170 (largest finite)', () => {
    expect(factorial(170)).not.toBe(Infinity);
    expect(Number.isFinite(factorial(170))).toBe(true);
  });

  test('handles non-number input', () => {
    expect(factorial('hello')).toBeNaN();
    expect(factorial(null)).toBeNaN();
  });

  test('handles Infinity', () => {
    expect(factorial(Infinity)).toBeNaN();
  });

  test('handles NaN', () => {
    expect(factorial(NaN)).toBeNaN();
  });
});

describe('fibonacci', () => {
  test('computes fibonacci(0) = 0', () => {
    expect(fibonacci(0)).toBe(0);
  });

  test('computes fibonacci(1) = 1', () => {
    expect(fibonacci(1)).toBe(1);
  });

  test('computes fibonacci(2) = 1', () => {
    expect(fibonacci(2)).toBe(1);
  });

  test('computes fibonacci(10) = 55', () => {
    expect(fibonacci(10)).toBe(55);
  });

  test('computes fibonacci(20) = 6765', () => {
    expect(fibonacci(20)).toBe(6765);
  });

  test('returns NaN for negative numbers', () => {
    expect(fibonacci(-1)).toBeNaN();
  });

  test('handles floating point (floors)', () => {
    expect(fibonacci(5.9)).toBe(5);
  });

  test('handles non-number input', () => {
    expect(fibonacci('hello')).toBeNaN();
    expect(fibonacci(null)).toBeNaN();
  });

  test('handles Infinity', () => {
    expect(fibonacci(Infinity)).toBeNaN();
  });

  test('computes fibonacci(3) = 2', () => {
    expect(fibonacci(3)).toBe(2);
  });

  test('computes fibonacci(4) = 3', () => {
    expect(fibonacci(4)).toBe(3);
  });
});

describe('gcd', () => {
  test('computes gcd of 12 and 8', () => {
    expect(gcd(12, 8)).toBe(4);
  });

  test('computes gcd of coprime numbers', () => {
    expect(gcd(7, 13)).toBe(1);
  });

  test('computes gcd when one is multiple of the other', () => {
    expect(gcd(15, 5)).toBe(5);
  });

  test('handles gcd(0, n)', () => {
    expect(gcd(0, 5)).toBe(5);
  });

  test('handles gcd(n, 0)', () => {
    expect(gcd(5, 0)).toBe(5);
  });

  test('handles gcd(0, 0)', () => {
    expect(gcd(0, 0)).toBe(0);
  });

  test('handles negative numbers', () => {
    expect(gcd(-12, 8)).toBe(4);
    expect(gcd(12, -8)).toBe(4);
    expect(gcd(-12, -8)).toBe(4);
  });

  test('handles floating point (floors)', () => {
    expect(gcd(12.9, 8.1)).toBe(4);
  });

  test('handles equal numbers', () => {
    expect(gcd(7, 7)).toBe(7);
  });

  test('handles non-number input', () => {
    expect(gcd('hello', 5)).toBeNaN();
    expect(gcd(5, null)).toBeNaN();
  });

  test('handles Infinity', () => {
    expect(gcd(Infinity, 5)).toBeNaN();
  });

  test('handles large numbers', () => {
    expect(gcd(1000000, 500000)).toBe(500000);
  });
});
