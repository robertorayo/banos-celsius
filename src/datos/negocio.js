// Datos del negocio ficticio. Precios en céntimos (enteros) para no arrastrar errores de coma flotante.

export const AFORO_POR_FRANJA = 12;
export const MAX_PERSONAS_POR_RESERVA = 6;
export const MAX_DIAS_ANTELACION = 30;

// getDay(): 0 domingo … 6 sábado. El lunes se cierra para mantenimiento del agua.
// Si cambia el día de cierre, cambian con él los dos textos de abajo y las dos filas del horario.
export const DIA_CERRADO = 1;
export const NOMBRE_DIA_CERRADO = 'Lunes';
export const AVISO_DIA_CERRADO = 'Los lunes está cerrado';

export const FRANJAS = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00', '20:30'];
export const DURACION_FRANJA_MIN = 90;

export const HORARIO = [
  { dias: 'Martes a domingo', horas: '10:00 – 22:00' },
  { dias: NOMBRE_DIA_CERRADO, horas: 'Cerrado' },
];

export const ZONAS = [
  {
    id: 'caliente',
    grados: 42,
    nombre: 'Piscina caliente',
    texto: 'Agua a 42 °C para empezar despacio. Diez minutos bastan para que el cuerpo suelte el día.',
  },
  {
    id: 'fria',
    grados: 4,
    nombre: 'Piscina fría',
    texto: 'Un minuto a 4 °C. El contraste cierra los poros, despierta la circulación y deja la piel tirante.',
  },
  {
    id: 'sauna',
    grados: 90,
    nombre: 'Sauna',
    texto: 'Calor seco a 90 °C en madera de abeto. Entre ocho y doce minutos, y vuelta a empezar.',
  },
];

export const CIRCUITO = { nombre: 'Circuito de 90 minutos', precioCentimos: 2400 };

export const MASAJES = [
  { nombre: 'Masaje relajante', minutos: 30, precioCentimos: 3500 },
  { nombre: 'Masaje relajante', minutos: 60, precioCentimos: 5500 },
  { nombre: 'Masaje con piedras calientes', minutos: 60, precioCentimos: 6500 },
];

export const BONOS = [
  { nombre: 'Bono de 5 circuitos', detalle: 'Caduca a los 6 meses', precioCentimos: 10800 },
  { nombre: 'Bono de 10 circuitos', detalle: 'Caduca a los 12 meses', precioCentimos: 19200 },
  { nombre: 'Tarjeta regalo para dos', detalle: 'Circuito de 90 minutos para dos personas', precioCentimos: 4600 },
];

export const DIRECCION = {
  calle: 'Carrer del Vapor, 4',
  ciudad: '46011 València',
  telefono: '960 000 000',
};
