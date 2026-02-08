import { describe, test, expect } from 'vitest';
import { subtract } from './subtract.js';

describe('subtract function', () => {
  test('subtracts 5 - 3 to equal 2', () => {
    expect(subtract(5, 3)).toBe(2);
  });

  test('subtracts 3 - 7 to equal -4', () => {
    expect(subtract(3, 7)).toBe(-4);
  });
});
