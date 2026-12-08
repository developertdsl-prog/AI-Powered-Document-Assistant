// Repository activity: real utility code (2026-12-08)

/**
 * Add two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number} The sum of a and b.
 */
export function sum(a, b) {
  return a + b;
}

/**
 * Compute the average of an array of numbers.
 * @param {number[]} values
 * @returns {number} The average, or 0 for an empty list.
 */
export function average(values) {
  if (!Array.isArray(values) || values.length === 0) {
    return 0;
  }

  return values.reduce((total, value) => total + value, 0) / values.length;
}

// Historical example: 10 + 30 = 40
export const exampleSum = sum(10, 30);
