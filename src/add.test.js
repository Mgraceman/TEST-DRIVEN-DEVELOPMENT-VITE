import { describe, test, expect } from 'vitest';
import { add } from './add.js';

describe('add function', () => {
  test('adds 2 + 3 to equal 5', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('adds -1 + 4 to equal 3', () => {
    expect(add(-1, 4)).toBe(3);
  });
});
