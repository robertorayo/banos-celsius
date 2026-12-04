import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatearEuros } from '../src/datos/dinero.js';

test('formatea céntimos enteros', () => {
  assert.equal(formatearEuros(2400), '24 €');
  assert.equal(formatearEuros(1), '0,01 €');
  assert.equal(formatearEuros(19205), '192,05 €');
  assert.equal(formatearEuros(0), '0 €');
});

test('rechaza importes que no sean céntimos enteros', () => {
  assert.throws(() => formatearEuros(24.5), TypeError);
});

test('formatea importes negativos con el signo delante', () => {
  assert.equal(formatearEuros(-1), '-0,01 €');
  assert.equal(formatearEuros(-2400), '-24 €');
  assert.equal(formatearEuros(-19205), '-192,05 €');
});
