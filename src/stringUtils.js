/**
 * String utility functions.
 */

function capitalize(str) {
  if (typeof str !== 'string') return '';
  if (str.length === 0) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function truncate(str, maxLength, suffix = '...') {
  if (typeof str !== 'string') return '';
  if (typeof maxLength !== 'number' || maxLength < 0) return '';
  if (str.length <= maxLength) return str;
  const truncatedLength = maxLength - suffix.length;
  if (truncatedLength <= 0) return suffix.slice(0, maxLength);
  return str.slice(0, truncatedLength) + suffix;
}

function isPalindrome(str) {
  if (typeof str !== 'string') return false;
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (cleaned.length === 0) return true;
  return cleaned === cleaned.split('').reverse().join('');
}

function countWords(str) {
  if (typeof str !== 'string') return 0;
  const trimmed = str.trim();
  if (trimmed.length === 0) return 0;
  return trimmed.split(/\s+/).length;
}

function camelToKebab(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

function repeat(str, count) {
  if (typeof str !== 'string') return '';
  if (typeof count !== 'number' || count < 0 || !Number.isFinite(count)) return '';
  count = Math.floor(count);
  return str.repeat(count);
}

module.exports = {
  capitalize,
  truncate,
  isPalindrome,
  countWords,
  camelToKebab,
  repeat,
};
