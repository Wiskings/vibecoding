const { deepClone, get, pick, omit, merge } = require('../src/objectUtils');

describe('deepClone', () => {
  test('clones a simple object', () => {
    const obj = { a: 1, b: 'hello', c: true };
    const cloned = deepClone(obj);
    expect(cloned).toEqual(obj);
    expect(cloned).not.toBe(obj);
  });

  test('clones nested objects', () => {
    const obj = { a: { b: { c: 1 } } };
    const cloned = deepClone(obj);
    expect(cloned).toEqual(obj);
    expect(cloned.a).not.toBe(obj.a);
    expect(cloned.a.b).not.toBe(obj.a.b);
  });

  test('clones arrays', () => {
    const obj = { arr: [1, 2, [3, 4]] };
    const cloned = deepClone(obj);
    expect(cloned).toEqual(obj);
    expect(cloned.arr).not.toBe(obj.arr);
    expect(cloned.arr[2]).not.toBe(obj.arr[2]);
  });

  test('clones Date objects', () => {
    const date = new Date('2024-01-01');
    const cloned = deepClone(date);
    expect(cloned).toEqual(date);
    expect(cloned).not.toBe(date);
    expect(cloned instanceof Date).toBe(true);
  });

  test('clones RegExp objects', () => {
    const regex = /test/gi;
    const cloned = deepClone(regex);
    expect(cloned.source).toBe(regex.source);
    expect(cloned.flags).toBe(regex.flags);
    expect(cloned).not.toBe(regex);
  });

  test('handles null', () => {
    expect(deepClone(null)).toBe(null);
  });

  test('handles primitives', () => {
    expect(deepClone(42)).toBe(42);
    expect(deepClone('hello')).toBe('hello');
    expect(deepClone(true)).toBe(true);
    expect(deepClone(undefined)).toBe(undefined);
  });

  test('modifications to clone do not affect original', () => {
    const obj = { a: { b: 1 }, arr: [1, 2] };
    const cloned = deepClone(obj);
    cloned.a.b = 999;
    cloned.arr.push(3);
    expect(obj.a.b).toBe(1);
    expect(obj.arr).toEqual([1, 2]);
  });

  test('handles empty object', () => {
    expect(deepClone({})).toEqual({});
  });

  test('handles empty array', () => {
    expect(deepClone([])).toEqual([]);
  });
});

describe('get', () => {
  const obj = {
    a: {
      b: {
        c: 42,
      },
      d: [1, 2, 3],
    },
    e: 'hello',
    f: null,
  };

  test('gets deeply nested value', () => {
    expect(get(obj, 'a.b.c')).toBe(42);
  });

  test('gets top-level value', () => {
    expect(get(obj, 'e')).toBe('hello');
  });

  test('gets array element by index', () => {
    expect(get(obj, 'a.d[1]')).toBe(2);
  });

  test('returns default for non-existent path', () => {
    expect(get(obj, 'a.x.y')).toBe(undefined);
    expect(get(obj, 'a.x.y', 'default')).toBe('default');
  });

  test('returns default for null in path', () => {
    expect(get(obj, 'f.x', 'default')).toBe('default');
  });

  test('handles null object', () => {
    expect(get(null, 'a.b')).toBe(undefined);
    expect(get(null, 'a.b', 'default')).toBe('default');
  });

  test('handles undefined object', () => {
    expect(get(undefined, 'a.b', 'default')).toBe('default');
  });

  test('handles empty path', () => {
    expect(get(obj, '')).toBe(undefined);
    expect(get(obj, '', 'default')).toBe('default');
  });

  test('handles non-string path', () => {
    expect(get(obj, 123, 'default')).toBe('default');
  });

  test('returns value even if it is null', () => {
    expect(get(obj, 'f')).toBe(null);
  });

  test('returns value even if it is 0', () => {
    const testObj = { val: 0 };
    expect(get(testObj, 'val', 'default')).toBe(0);
  });

  test('returns value even if it is false', () => {
    const testObj = { val: false };
    expect(get(testObj, 'val', 'default')).toBe(false);
  });

  test('returns value even if it is empty string', () => {
    const testObj = { val: '' };
    expect(get(testObj, 'val', 'default')).toBe('');
  });
});

describe('pick', () => {
  test('picks specified keys', () => {
    const obj = { a: 1, b: 2, c: 3 };
    expect(pick(obj, ['a', 'c'])).toEqual({ a: 1, c: 3 });
  });

  test('ignores keys that do not exist', () => {
    const obj = { a: 1, b: 2 };
    expect(pick(obj, ['a', 'x'])).toEqual({ a: 1 });
  });

  test('handles empty keys array', () => {
    const obj = { a: 1, b: 2 };
    expect(pick(obj, [])).toEqual({});
  });

  test('handles null object', () => {
    expect(pick(null, ['a'])).toEqual({});
  });

  test('handles non-array keys', () => {
    expect(pick({ a: 1 }, 'a')).toEqual({});
  });

  test('picks keys with falsy values', () => {
    const obj = { a: 0, b: false, c: null, d: '' };
    expect(pick(obj, ['a', 'b', 'c', 'd'])).toEqual({ a: 0, b: false, c: null, d: '' });
  });

  test('handles empty object', () => {
    expect(pick({}, ['a', 'b'])).toEqual({});
  });
});

describe('omit', () => {
  test('omits specified keys', () => {
    const obj = { a: 1, b: 2, c: 3 };
    expect(omit(obj, ['b'])).toEqual({ a: 1, c: 3 });
  });

  test('omits multiple keys', () => {
    const obj = { a: 1, b: 2, c: 3, d: 4 };
    expect(omit(obj, ['b', 'd'])).toEqual({ a: 1, c: 3 });
  });

  test('ignores keys that do not exist', () => {
    const obj = { a: 1, b: 2 };
    expect(omit(obj, ['x', 'y'])).toEqual({ a: 1, b: 2 });
  });

  test('handles empty keys array', () => {
    const obj = { a: 1, b: 2 };
    expect(omit(obj, [])).toEqual({ a: 1, b: 2 });
  });

  test('handles null object', () => {
    expect(omit(null, ['a'])).toEqual({});
  });

  test('handles non-array keys', () => {
    const obj = { a: 1, b: 2 };
    expect(omit(obj, 'a')).toEqual({ a: 1, b: 2 });
  });

  test('handles empty object', () => {
    expect(omit({}, ['a'])).toEqual({});
  });

  test('returns all keys when omitting none that match', () => {
    const obj = { a: 1, b: 2, c: 3 };
    expect(omit(obj, ['x'])).toEqual({ a: 1, b: 2, c: 3 });
  });
});

describe('merge', () => {
  test('merges two flat objects', () => {
    expect(merge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 });
  });

  test('overwrites values for same keys', () => {
    expect(merge({ a: 1 }, { a: 2 })).toEqual({ a: 2 });
  });

  test('deep merges nested objects', () => {
    const target = { a: { b: 1, c: 2 } };
    const source = { a: { c: 3, d: 4 } };
    expect(merge(target, source)).toEqual({ a: { b: 1, c: 3, d: 4 } });
  });

  test('replaces arrays (does not deep merge arrays)', () => {
    const target = { arr: [1, 2, 3] };
    const source = { arr: [4, 5] };
    expect(merge(target, source)).toEqual({ arr: [4, 5] });
  });

  test('handles multiple sources', () => {
    expect(merge({ a: 1 }, { b: 2 }, { c: 3 })).toEqual({ a: 1, b: 2, c: 3 });
  });

  test('later sources override earlier ones', () => {
    expect(merge({ a: 1 }, { a: 2 }, { a: 3 })).toEqual({ a: 3 });
  });

  test('handles null target', () => {
    expect(merge(null, { a: 1 })).toEqual({});
  });

  test('skips null sources', () => {
    expect(merge({ a: 1 }, null, { b: 2 })).toEqual({ a: 1, b: 2 });
  });

  test('skips array sources', () => {
    expect(merge({ a: 1 }, [1, 2], { b: 2 })).toEqual({ a: 1, b: 2 });
  });

  test('handles empty objects', () => {
    expect(merge({}, {})).toEqual({});
    expect(merge({ a: 1 }, {})).toEqual({ a: 1 });
    expect(merge({}, { a: 1 })).toEqual({ a: 1 });
  });

  test('deeply merges multiple levels', () => {
    const target = { a: { b: { c: 1 } } };
    const source = { a: { b: { d: 2 } } };
    expect(merge(target, source)).toEqual({ a: { b: { c: 1, d: 2 } } });
  });

  test('does not mutate the target', () => {
    const target = { a: 1, b: { c: 2 } };
    const result = merge(target, { b: { d: 3 } });
    expect(target).toEqual({ a: 1, b: { c: 2 } });
    expect(result).toEqual({ a: 1, b: { c: 2, d: 3 } });
  });
});
