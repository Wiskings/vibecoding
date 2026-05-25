const { capitalize, truncate, isPalindrome, countWords, camelToKebab, repeat } = require('../src/stringUtils');

describe('capitalize', () => {
  test('capitalizes the first letter of a lowercase string', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  test('returns same string if already capitalized', () => {
    expect(capitalize('Hello')).toBe('Hello');
  });

  test('handles single character', () => {
    expect(capitalize('a')).toBe('A');
  });

  test('handles empty string', () => {
    expect(capitalize('')).toBe('');
  });

  test('handles non-string input (null)', () => {
    expect(capitalize(null)).toBe('');
  });

  test('handles non-string input (undefined)', () => {
    expect(capitalize(undefined)).toBe('');
  });

  test('handles non-string input (number)', () => {
    expect(capitalize(123)).toBe('');
  });

  test('handles string with leading space', () => {
    expect(capitalize(' hello')).toBe(' hello');
  });

  test('handles string with special characters', () => {
    expect(capitalize('!hello')).toBe('!hello');
  });

  test('handles string with numbers at start', () => {
    expect(capitalize('1abc')).toBe('1abc');
  });

  test('handles all uppercase string', () => {
    expect(capitalize('HELLO')).toBe('HELLO');
  });

  test('handles unicode characters', () => {
    expect(capitalize('über')).toBe('Über');
  });
});

describe('truncate', () => {
  test('does not truncate string shorter than maxLength', () => {
    expect(truncate('hello', 10)).toBe('hello');
  });

  test('truncates string longer than maxLength with default suffix', () => {
    expect(truncate('hello world', 8)).toBe('hello...');
  });

  test('truncates with custom suffix', () => {
    expect(truncate('hello world', 8, '--')).toBe('hello --');
  });

  test('handles maxLength of 0', () => {
    expect(truncate('hello', 0)).toBe('');
  });

  test('handles maxLength equal to string length', () => {
    expect(truncate('hello', 5)).toBe('hello');
  });

  test('handles maxLength of 1 with default suffix', () => {
    expect(truncate('hello', 1)).toBe('.');
  });

  test('handles maxLength of 3 with default suffix', () => {
    expect(truncate('hello', 3)).toBe('...');
  });

  test('handles empty string', () => {
    expect(truncate('', 5)).toBe('');
  });

  test('handles negative maxLength', () => {
    expect(truncate('hello', -1)).toBe('');
  });

  test('handles non-string input', () => {
    expect(truncate(123, 5)).toBe('');
  });

  test('handles non-number maxLength', () => {
    expect(truncate('hello', 'abc')).toBe('');
  });

  test('handles maxLength less than suffix length', () => {
    expect(truncate('hello world', 2)).toBe('..');
  });
});

describe('isPalindrome', () => {
  test('detects simple palindrome', () => {
    expect(isPalindrome('racecar')).toBe(true);
  });

  test('detects palindrome with mixed case', () => {
    expect(isPalindrome('RaceCar')).toBe(true);
  });

  test('detects palindrome with spaces and punctuation', () => {
    expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true);
  });

  test('returns false for non-palindrome', () => {
    expect(isPalindrome('hello')).toBe(false);
  });

  test('handles single character', () => {
    expect(isPalindrome('a')).toBe(true);
  });

  test('handles empty string', () => {
    expect(isPalindrome('')).toBe(true);
  });

  test('handles string with only special chars', () => {
    expect(isPalindrome('!!!')).toBe(true);
  });

  test('handles non-string input', () => {
    expect(isPalindrome(null)).toBe(false);
    expect(isPalindrome(123)).toBe(false);
  });

  test('handles numeric palindrome in string', () => {
    expect(isPalindrome('12321')).toBe(true);
  });

  test('handles two character palindrome', () => {
    expect(isPalindrome('aa')).toBe(true);
  });

  test('handles two character non-palindrome', () => {
    expect(isPalindrome('ab')).toBe(false);
  });
});

describe('countWords', () => {
  test('counts words in simple sentence', () => {
    expect(countWords('hello world')).toBe(2);
  });

  test('counts single word', () => {
    expect(countWords('hello')).toBe(1);
  });

  test('handles empty string', () => {
    expect(countWords('')).toBe(0);
  });

  test('handles string with only whitespace', () => {
    expect(countWords('   ')).toBe(0);
  });

  test('handles multiple spaces between words', () => {
    expect(countWords('hello    world')).toBe(2);
  });

  test('handles tabs and newlines', () => {
    expect(countWords('hello\tworld\nnew')).toBe(3);
  });

  test('handles leading and trailing spaces', () => {
    expect(countWords('  hello world  ')).toBe(2);
  });

  test('handles non-string input', () => {
    expect(countWords(null)).toBe(0);
    expect(countWords(undefined)).toBe(0);
    expect(countWords(123)).toBe(0);
  });
});

describe('camelToKebab', () => {
  test('converts camelCase to kebab-case', () => {
    expect(camelToKebab('camelCase')).toBe('camel-case');
  });

  test('converts multiple humps', () => {
    expect(camelToKebab('myVariableName')).toBe('my-variable-name');
  });

  test('handles single word', () => {
    expect(camelToKebab('hello')).toBe('hello');
  });

  test('handles empty string', () => {
    expect(camelToKebab('')).toBe('');
  });

  test('handles already kebab-case', () => {
    expect(camelToKebab('already-kebab')).toBe('already-kebab');
  });

  test('handles consecutive uppercase letters', () => {
    expect(camelToKebab('parseHTML')).toBe('parse-html');
  });

  test('handles non-string input', () => {
    expect(camelToKebab(null)).toBe('');
  });

  test('handles string starting with uppercase', () => {
    expect(camelToKebab('HelloWorld')).toBe('hello-world');
  });

  test('handles numbers in string', () => {
    expect(camelToKebab('item2Value')).toBe('item2-value');
  });
});

describe('repeat', () => {
  test('repeats string specified number of times', () => {
    expect(repeat('ab', 3)).toBe('ababab');
  });

  test('repeats single character', () => {
    expect(repeat('x', 5)).toBe('xxxxx');
  });

  test('handles count of 0', () => {
    expect(repeat('hello', 0)).toBe('');
  });

  test('handles count of 1', () => {
    expect(repeat('hello', 1)).toBe('hello');
  });

  test('handles empty string', () => {
    expect(repeat('', 100)).toBe('');
  });

  test('handles negative count', () => {
    expect(repeat('hello', -1)).toBe('');
  });

  test('handles non-integer count (floors it)', () => {
    expect(repeat('ab', 2.9)).toBe('abab');
  });

  test('handles non-string input', () => {
    expect(repeat(123, 3)).toBe('');
  });

  test('handles non-number count', () => {
    expect(repeat('hello', 'abc')).toBe('');
  });

  test('handles Infinity count', () => {
    expect(repeat('hello', Infinity)).toBe('');
  });

  test('handles NaN count', () => {
    expect(repeat('hello', NaN)).toBe('');
  });
});
