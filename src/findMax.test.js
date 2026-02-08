import { describe, test, expect } from 'vitest';
import { findMax } from './findMax.js';

describe('findMax function', () => {
  test('finds max in [1, 2, 3, 4] to be 4', () => {
    expect(findMax([1, 2, 3, 4])).toBe(4);
  });

  test('finds max in [-10, -5, -1] to be -1', () => {
    expect(findMax([-10, -5, -1])).toBe(-1);
  });
});
