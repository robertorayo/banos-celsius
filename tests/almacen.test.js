import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { leerReservas } from '../src/reservas/almacen.js';

const CLAVE = 'banos-celsius:reservas';
const VALIDA = { id: 'ABC234', fecha: '2026-12-08', franja: '10:00', personas: 2, nombre: 'Lucía' };

// Sustituto mínimo de localStorage: Node no lo trae activo sin --localstorage-file.
const guardado = new Map();
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (clave) => (guardado.has(clave) ? guardado.get(clave) : null),
    setItem: (clave, valor) => guardado.set(clave, String(valor)),
  },
});

beforeEach(() => guardado.clear());

test('sin nada guardado devuelve una lista vacía', () => {
  assert.deepEqual(leerReservas(), []);
});

test('devuelve las reservas con la forma esperada', () => {
  localStorage.setItem(CLAVE, JSON.stringify([VALIDA]));
  assert.deepEqual(leerReservas(), [VALIDA]);
});

test('con JSON roto devuelve una lista vacía', () => {
  localStorage.setItem(CLAVE, '[{"id":');
  assert.deepEqual(leerReservas(), []);
});

test('si lo guardado no es una lista devuelve una lista vacía', () => {
  for (const valor of ['{"id":"ABC234"}', '"texto"', '42', 'null']) {
    localStorage.setItem(CLAVE, valor);
    assert.deepEqual(leerReservas(), [], valor);
  }
});

test('descarta las entradas manipuladas y conserva las buenas', () => {
  localStorage.setItem(CLAVE, JSON.stringify([
    VALIDA,
    null,
    'ABC234',
    { ...VALIDA, personas: '2' },
    { ...VALIDA, personas: 2.5 },
    { ...VALIDA, id: 7 },
    { ...VALIDA, fecha: undefined },
    { ...VALIDA, nombre: { texto: 'Lucía' } },
  ]));
  assert.deepEqual(leerReservas(), [VALIDA]);
});
