const { chunk, flatten, unique, intersection, difference, rotate } = require('../src/arrayUtils');

describe('chunk', () => {
  test('splits array into chunks of specified size', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  test('handles chunk size equal to array length', () => {
    expect(chunk([1, 2, 3], 3)).toEqual([[1, 2, 3]]);
  });

  test('handles chunk size larger than array length', () => {
    expect(chunk([1, 2, 3], 5)).toEqual([[1, 2, 3]]);
  });

  test('handles chunk size of 1', () => {
    expect(chunk([1, 2, 3], 1)).toEqual([[1], [2], [3]]);
  });

  test('handles empty array', () => {
    expect(chunk([], 3)).toEqual([]);
  });

  test('handles chunk size of 0', () => {
    expect(chunk([1, 2, 3], 0)).toEqual([]);
  });

  test('handles negative chunk size', () => {
    expect(chunk([1, 2, 3], -1)).toEqual([]);
  });

  test('handles non-array input', () => {
    expect(chunk('hello', 2)).toEqual([]);
    expect(chunk(null, 2)).toEqual([]);
  });

  test('handles non-number size', () => {
    expect(chunk([1, 2, 3], 'abc')).toEqual([]);
  });

  test('handles float size (floors it)', () => {
    expect(chunk([1, 2, 3, 4, 5], 2.7)).toEqual([[1, 2], [3, 4], [5]]);
  });

  test('handles Infinity size', () => {
    expect(chunk([1, 2, 3], Infinity)).toEqual([]);
  });

  test('handles single element array', () => {
    expect(chunk([42], 3)).toEqual([[42]]);
  });
});

describe('flatten', () => {
  test('flattens one level by default', () => {
    expect(flatten([1, [2, 3], [4, [5]]])).toEqual([1, 2, 3, 4, [5]]);
  });

  test('flattens to specified depth', () => {
    expect(flatten([1, [2, [3, [4]]]], 2)).toEqual([1, 2, 3, [4]]);
  });

  test('flattens deeply nested with large depth', () => {
    expect(flatten([1, [2, [3, [4]]]], 10)).toEqual([1, 2, 3, 4]);
  });

  test('does not flatten at depth 0', () => {
    expect(flatten([1, [2, 3]], 0)).toEqual([1, [2, 3]]);
  });

  test('handles empty array', () => {
    expect(flatten([])).toEqual([]);
  });

  test('handles already flat array', () => {
    expect(flatten([1, 2, 3])).toEqual([1, 2, 3]);
  });

  test('handles non-array input', () => {
    expect(flatten('hello')).toEqual([]);
    expect(flatten(null)).toEqual([]);
  });

  test('handles negative depth', () => {
    expect(flatten([1, [2, 3]], -1)).toEqual([1, [2, 3]]);
  });

  test('handles mixed types in array', () => {
    expect(flatten([1, 'hello', [true, null], [undefined]])).toEqual([1, 'hello', true, null, undefined]);
  });

  test('handles array with empty arrays', () => {
    expect(flatten([[], [1], [], [2, 3], []])).toEqual([1, 2, 3]);
  });
});

describe('unique', () => {
  test('removes duplicate numbers', () => {
    expect(unique([1, 2, 2, 3, 3, 3])).toEqual([1, 2, 3]);
  });

  test('removes duplicate strings', () => {
    expect(unique(['a', 'b', 'a', 'c', 'b'])).toEqual(['a', 'b', 'c']);
  });

  test('handles empty array', () => {
    expect(unique([])).toEqual([]);
  });

  test('handles array with no duplicates', () => {
    expect(unique([1, 2, 3])).toEqual([1, 2, 3]);
  });

  test('handles non-array input', () => {
    expect(unique(null)).toEqual([]);
    expect(unique('hello')).toEqual([]);
  });

  test('preserves order of first occurrence', () => {
    expect(unique([3, 1, 2, 1, 3])).toEqual([3, 1, 2]);
  });

  test('handles mixed types (uses strict equality)', () => {
    expect(unique([1, '1', true, 1, '1'])).toEqual([1, '1', true]);
  });

  test('handles NaN values', () => {
    expect(unique([NaN, NaN, 1])).toEqual([NaN, 1]);
  });

  test('handles single element', () => {
    expect(unique([42])).toEqual([42]);
  });
});

describe('intersection', () => {
  test('finds common elements', () => {
    expect(intersection([1, 2, 3, 4], [3, 4, 5, 6])).toEqual([3, 4]);
  });

  test('returns empty for no common elements', () => {
    expect(intersection([1, 2], [3, 4])).toEqual([]);
  });

  test('handles empty first array', () => {
    expect(intersection([], [1, 2, 3])).toEqual([]);
  });

  test('handles empty second array', () => {
    expect(intersection([1, 2, 3], [])).toEqual([]);
  });

  test('handles both empty arrays', () => {
    expect(intersection([], [])).toEqual([]);
  });

  test('handles non-array input', () => {
    expect(intersection(null, [1, 2])).toEqual([]);
    expect(intersection([1, 2], null)).toEqual([]);
  });

  test('removes duplicates in result', () => {
    expect(intersection([1, 1, 2, 2], [1, 2, 2])).toEqual([1, 2]);
  });

  test('handles identical arrays', () => {
    expect(intersection([1, 2, 3], [1, 2, 3])).toEqual([1, 2, 3]);
  });

  test('handles string elements', () => {
    expect(intersection(['a', 'b', 'c'], ['b', 'c', 'd'])).toEqual(['b', 'c']);
  });
});

describe('difference', () => {
  test('finds elements in first array not in second', () => {
    expect(difference([1, 2, 3, 4], [3, 4, 5, 6])).toEqual([1, 2]);
  });

  test('returns all elements if no overlap', () => {
    expect(difference([1, 2], [3, 4])).toEqual([1, 2]);
  });

  test('returns empty if all elements are in second', () => {
    expect(difference([1, 2], [1, 2, 3])).toEqual([]);
  });

  test('handles empty first array', () => {
    expect(difference([], [1, 2, 3])).toEqual([]);
  });

  test('handles empty second array', () => {
    expect(difference([1, 2, 3], [])).toEqual([1, 2, 3]);
  });

  test('handles non-array input', () => {
    expect(difference(null, [1, 2])).toEqual([]);
    expect(difference([1, 2], null)).toEqual([]);
  });

  test('preserves duplicates from first array', () => {
    expect(difference([1, 1, 2, 2, 3], [2])).toEqual([1, 1, 3]);
  });

  test('handles string elements', () => {
    expect(difference(['a', 'b', 'c'], ['b'])).toEqual(['a', 'c']);
  });
});

describe('rotate', () => {
  test('rotates array left by positive positions', () => {
    expect(rotate([1, 2, 3, 4, 5], 2)).toEqual([3, 4, 5, 1, 2]);
  });

  test('rotates array right by negative positions', () => {
    expect(rotate([1, 2, 3, 4, 5], -2)).toEqual([4, 5, 1, 2, 3]);
  });

  test('handles rotation by 0', () => {
    expect(rotate([1, 2, 3], 0)).toEqual([1, 2, 3]);
  });

  test('handles rotation equal to array length', () => {
    expect(rotate([1, 2, 3], 3)).toEqual([1, 2, 3]);
  });

  test('handles rotation larger than array length', () => {
    expect(rotate([1, 2, 3], 5)).toEqual([3, 1, 2]);
  });

  test('handles empty array', () => {
    expect(rotate([], 2)).toEqual([]);
  });

  test('handles single element', () => {
    expect(rotate([1], 5)).toEqual([1]);
  });

  test('handles non-array input', () => {
    expect(rotate('hello', 2)).toEqual([]);
    expect(rotate(null, 2)).toEqual([]);
  });

  test('handles non-number positions', () => {
    expect(rotate([1, 2, 3], 'abc')).toEqual([1, 2, 3]);
  });

  test('handles Infinity positions', () => {
    expect(rotate([1, 2, 3], Infinity)).toEqual([1, 2, 3]);
  });

  test('handles negative rotation larger than array length', () => {
    expect(rotate([1, 2, 3], -5)).toEqual([2, 3, 1]);
  });
});
