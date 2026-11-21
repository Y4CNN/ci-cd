import assert from 'node:assert/strict';
import test from 'node:test';
import { add, multiply } from '../dist/calculator.js';

test('add returns the sum of two numbers', () => {
  assert.equal(add(2, 3), 5);
});

test('multiply returns the product of two numbers', () => {
  assert.equal(multiply(4, 3), 12);
});
