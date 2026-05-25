/**
 * Object utility functions.
 */

function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime());
  if (obj instanceof RegExp) return new RegExp(obj.source, obj.flags);
  if (Array.isArray(obj)) return obj.map((item) => deepClone(item));

  const cloned = {};
  for (const key of Object.keys(obj)) {
    cloned[key] = deepClone(obj[key]);
  }
  return cloned;
}

function get(obj, path, defaultValue = undefined) {
  if (obj === null || obj === undefined) return defaultValue;
  if (typeof path !== 'string' || path === '') return defaultValue;

  const keys = path.split('.').reduce((acc, part) => {
    const bracketMatch = part.match(/^([^[]+)?\[(\d+)\]$/);
    if (bracketMatch) {
      if (bracketMatch[1]) acc.push(bracketMatch[1]);
      acc.push(Number(bracketMatch[2]));
    } else {
      acc.push(part);
    }
    return acc;
  }, []);

  let current = obj;
  for (const key of keys) {
    if (current === null || current === undefined) return defaultValue;
    current = current[key];
  }
  return current === undefined ? defaultValue : current;
}

function pick(obj, keys) {
  if (obj === null || typeof obj !== 'object') return {};
  if (!Array.isArray(keys)) return {};
  const result = {};
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      result[key] = obj[key];
    }
  }
  return result;
}

function omit(obj, keys) {
  if (obj === null || typeof obj !== 'object') return {};
  if (!Array.isArray(keys)) return { ...obj };
  const keySet = new Set(keys);
  const result = {};
  for (const key of Object.keys(obj)) {
    if (!keySet.has(key)) {
      result[key] = obj[key];
    }
  }
  return result;
}

function merge(target, ...sources) {
  if (target === null || typeof target !== 'object') return {};
  const result = { ...target };

  for (const source of sources) {
    if (source === null || typeof source !== 'object' || Array.isArray(source)) continue;
    for (const key of Object.keys(source)) {
      if (
        typeof result[key] === 'object' &&
        result[key] !== null &&
        !Array.isArray(result[key]) &&
        typeof source[key] === 'object' &&
        source[key] !== null &&
        !Array.isArray(source[key])
      ) {
        result[key] = merge(result[key], source[key]);
      } else {
        result[key] = source[key];
      }
    }
  }
  return result;
}

module.exports = {
  deepClone,
  get,
  pick,
  omit,
  merge,
};
