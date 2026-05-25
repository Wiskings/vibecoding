/**
 * Array utility functions.
 */

function chunk(arr, size) {
  if (!Array.isArray(arr)) return [];
  if (typeof size !== 'number' || size <= 0 || !Number.isFinite(size)) return [];
  size = Math.floor(size);
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

function flatten(arr, depth = 1) {
  if (!Array.isArray(arr)) return [];
  if (typeof depth !== 'number' || depth < 0) return [...arr];
  depth = Math.floor(depth);

  function flattenHelper(array, currentDepth) {
    const result = [];
    for (const item of array) {
      if (Array.isArray(item) && currentDepth < depth) {
        result.push(...flattenHelper(item, currentDepth + 1));
      } else {
        result.push(item);
      }
    }
    return result;
  }

  return flattenHelper(arr, 0);
}

function unique(arr) {
  if (!Array.isArray(arr)) return [];
  return [...new Set(arr)];
}

function intersection(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) return [];
  const set2 = new Set(arr2);
  return [...new Set(arr1.filter((item) => set2.has(item)))];
}

function difference(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) return [];
  const set2 = new Set(arr2);
  return arr1.filter((item) => !set2.has(item));
}

function rotate(arr, positions) {
  if (!Array.isArray(arr) || arr.length === 0) return [];
  if (typeof positions !== 'number' || !Number.isFinite(positions)) return [...arr];
  const len = arr.length;
  const normalizedPos = ((positions % len) + len) % len;
  return [...arr.slice(normalizedPos), ...arr.slice(0, normalizedPos)];
}

module.exports = {
  chunk,
  flatten,
  unique,
  intersection,
  difference,
  rotate,
};
