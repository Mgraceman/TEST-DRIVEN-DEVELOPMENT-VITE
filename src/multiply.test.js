import { describe, test, expect } from 'vitest';
import { multiply } from './multiply.js';

describe('multiply function', () => {
  test('multiplies 4 * 5 to equal 20', () => {
    expect(multiply(4, 5)).toBe(20);
  });

  test('multiplies -2 * 3 to equal -6', () => {
    expect(multiply(-2, 3)).toBe(-6);
  });
});
