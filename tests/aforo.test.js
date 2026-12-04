import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validarReserva, plazasLibres, fechaLocal, ocupacionSimulada } from '../src/reservas/aforo.js';
import { AFORO_POR_FRANJA } from '../src/datos/negocio.js';

// Martes 8 de diciembre de 2026 a las 9:00, antes de la primera franja.
const AHORA = new Date(2026, 11, 8, 9, 0);
const BASE = { fecha: '2026-12-08', franja: '10:00', personas: 2, nombre: 'Lucía', email: 'lucia@ejemplo.es' };

function validar(cambios = {}, contexto = {}) {
  return validarReserva({ ...BASE, ...cambios }, { reservas: [], ahora: AHORA, ...contexto });
}

function reservasDe(personas) {
  return [{ fecha: BASE.fecha, franja: BASE.franja, personas }];
}

test('una reserva correcta es válida', () => {
  assert.deepEqual(validar(), { valida: true, errores: {} });
});

test('aforo: con 10 ocupadas caben 2, con 11 no', () => {
  assert.equal(validar({ personas: 2 }, { reservas: reservasDe(10) }).valida, true);
  assert.equal(validar({ personas: 2 }, { reservas: reservasDe(11) }).errores.personas, 'Solo queda 1 plaza en esta franja.');
  assert.equal(validar({ personas: 4 }, { reservas: reservasDe(9) }).errores.personas, 'Solo quedan 3 plazas en esta franja.');
});

test('aforo: justo por debajo, en el límite y por encima de 12', () => {
  const total = (ocupadas, personas) => validar({ personas }, { reservas: reservasDe(ocupadas) });
  assert.equal(total(10, 1).valida, true, '11 de 12');
  assert.equal(total(11, 1).valida, true, '12 de 12');
  assert.equal(total(12, 1).errores.personas, 'Esta franja está completa.', '13 de 12');
});

test('aforo: la ocupación simulada cuenta igual que las reservas guardadas', () => {
  assert.equal(validar({ personas: 1 }, { ocupacionBase: 11 }).valida, true);
  assert.equal(validar({ personas: 1 }, { ocupacionBase: 12 }).valida, false);
});

test('plazasLibres nunca baja de cero', () => {
  assert.equal(plazasLibres({ fecha: BASE.fecha, franja: BASE.franja, reservas: reservasDe(15) }), 0);
});

test('la ocupación simulada deja siempre al menos una plaza y es estable', () => {
  for (const franja of ['10:00', '13:00', '20:30']) {
    const ocupacion = ocupacionSimulada('2026-12-08', franja);
    assert.ok(ocupacion >= 0 && ocupacion < AFORO_POR_FRANJA);
    assert.equal(ocupacionSimulada('2026-12-08', franja), ocupacion);
  }
});

test('personas por reserva: 0, 1, 6 y 7', () => {
  assert.equal(validar({ personas: 0 }).valida, false);
  assert.equal(validar({ personas: 1 }).valida, true);
  assert.equal(validar({ personas: 5 }).valida, true);
  assert.equal(validar({ personas: 6 }).valida, true);
  assert.equal(validar({ personas: 7 }).valida, false);
});

test('personas debe ser un entero', () => {
  assert.equal(validar({ personas: 2.5 }).valida, false);
  assert.equal(validar({ personas: '2' }).valida, false);
});

test('antelación: 29, 30 y 31 días', () => {
  assert.equal(validar({ fecha: '2027-01-06' }).valida, true, '29 días');
  assert.equal(validar({ fecha: '2027-01-07' }).valida, true, '30 días');
  assert.match(validar({ fecha: '2027-01-08' }).errores.fecha, /30 días/, '31 días');
});

test('fechas pasadas, imposibles y lunes', () => {
  assert.equal(validar({ fecha: '2026-12-06' }).errores.fecha, 'Esa fecha ya ha pasado.');
  assert.equal(validar({ fecha: '2026-02-31' }).errores.fecha, 'Elige una fecha válida.');
  assert.equal(validar({ fecha: '2026-12-14' }).errores.fecha, 'Los lunes está cerrado.');
  assert.equal(fechaLocal('2026-2-3'), null);
});

test('franja: inexistente, ya empezada y justo antes de empezar', () => {
  assert.equal(validar({ franja: '09:00' }).errores.franja, 'Elige una franja.');
  const a = (h, m) => ({ ahora: new Date(2026, 11, 8, h, m) });
  assert.equal(validar({ franja: '10:00' }, a(9, 59)).valida, true);
  assert.equal(validar({ franja: '10:00' }, a(10, 0)).errores.franja, 'Esa franja ya ha empezado.');
  assert.equal(validar({ franja: '10:00' }, a(10, 1)).errores.franja, 'Esa franja ya ha empezado.');
});

test('nombre: 1, 2, 60 y 61 caracteres, sin contar espacios de los lados', () => {
  assert.equal(validar({ nombre: 'A' }).valida, false);
  assert.equal(validar({ nombre: '  Al  ' }).valida, true);
  assert.equal(validar({ nombre: 'a'.repeat(60) }).valida, true);
  assert.equal(validar({ nombre: 'a'.repeat(61) }).valida, false);
});

test('correo: formato y longitud de 120 y 121', () => {
  assert.equal(validar({ email: 'sin-arroba' }).valida, false);
  const dominio = '@ejemplo.es';
  assert.equal(validar({ email: 'a'.repeat(120 - dominio.length) + dominio }).valida, true);
  assert.equal(validar({ email: 'a'.repeat(121 - dominio.length) + dominio }).valida, false);
});
