// Reglas de la reserva. Funciones puras: no tocan el DOM ni el almacenamiento, para poder probarlas.
// La web es estática, así que esta validación es la única; en un negocio real se repetiría en el servidor.

import {
  AFORO_POR_FRANJA,
  MAX_PERSONAS_POR_RESERVA,
  MAX_DIAS_ANTELACION,
  DIA_CERRADO,
  AVISO_DIA_CERRADO,
  FRANJAS,
} from '../datos/negocio.js';

const PATRON_FECHA = /^\d{4}-\d{2}-\d{2}$/;
const PATRON_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MS_POR_DIA = 86_400_000;

export function fechaLocal(fecha) {
  if (typeof fecha !== 'string' || !PATRON_FECHA.test(fecha)) return null;
  const [anio, mes, dia] = fecha.split('-').map(Number);
  const resultado = new Date(anio, mes - 1, dia);
  // new Date corrige fechas imposibles (31 de febrero → 3 de marzo); si cambia, no era válida.
  if (resultado.getFullYear() !== anio || resultado.getMonth() !== mes - 1 || resultado.getDate() !== dia) {
    return null;
  }
  return resultado;
}

export function aTextoFecha(fecha) {
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');
  return `${fecha.getFullYear()}-${mes}-${dia}`;
}

export function diasDesde(hoy, fecha) {
  const inicioHoy = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  // Math.round absorbe la hora de diferencia de los cambios de horario de verano.
  return Math.round((fecha - inicioHoy) / MS_POR_DIA);
}

export function estaAbierto(fecha) {
  return fecha.getDay() !== DIA_CERRADO;
}

function inicioDeFranja(fecha, franja) {
  const [horas, minutos] = franja.split(':').map(Number);
  return new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate(), horas, minutos);
}

export function franjaYaEmpezada(fecha, franja, ahora) {
  return inicioDeFranja(fecha, franja) <= ahora;
}

// Ocupación de ejemplo para que el aforo se vea vivo en la demo: siempre la misma para cada fecha y franja.
export function ocupacionSimulada(fecha, franja) {
  let hash = 0;
  for (const caracter of `${fecha}|${franja}`) hash = (hash * 31 + caracter.charCodeAt(0)) >>> 0;
  return hash % AFORO_POR_FRANJA;
}

export function personasReservadas(reservas, fecha, franja) {
  return reservas
    .filter((reserva) => reserva.fecha === fecha && reserva.franja === franja)
    .reduce((total, reserva) => total + reserva.personas, 0);
}

export function plazasLibres({ fecha, franja, reservas, ocupacionBase = 0 }) {
  const ocupadas = ocupacionBase + personasReservadas(reservas, fecha, franja);
  return Math.max(0, AFORO_POR_FRANJA - ocupadas);
}

export function validarReserva(datos, { reservas, ahora, ocupacionBase = 0 }) {
  const errores = {};
  const fecha = fechaLocal(datos.fecha);

  if (!fecha) {
    errores.fecha = 'Elige una fecha válida.';
  } else {
    const dias = diasDesde(ahora, fecha);
    if (dias < 0) errores.fecha = 'Esa fecha ya ha pasado.';
    else if (dias > MAX_DIAS_ANTELACION) errores.fecha = `Se reserva con ${MAX_DIAS_ANTELACION} días de antelación como mucho.`;
    else if (!estaAbierto(fecha)) errores.fecha = `${AVISO_DIA_CERRADO}.`;
  }

  if (!FRANJAS.includes(datos.franja)) {
    errores.franja = 'Elige una franja.';
  } else if (fecha && !errores.fecha && franjaYaEmpezada(fecha, datos.franja, ahora)) {
    errores.franja = 'Esa franja ya ha empezado.';
  }

  const personas = datos.personas;
  if (!Number.isInteger(personas) || personas < 1 || personas > MAX_PERSONAS_POR_RESERVA) {
    errores.personas = `Entre 1 y ${MAX_PERSONAS_POR_RESERVA} personas por reserva.`;
  } else if (!errores.fecha && !errores.franja) {
    const libres = plazasLibres({ fecha: datos.fecha, franja: datos.franja, reservas, ocupacionBase });
    if (personas > libres) {
      if (libres === 0) errores.personas = 'Esta franja está completa.';
      else if (libres === 1) errores.personas = 'Solo queda 1 plaza en esta franja.';
      else errores.personas = `Solo quedan ${libres} plazas en esta franja.`;
    }
  }

  const nombre = typeof datos.nombre === 'string' ? datos.nombre.trim() : '';
  if (nombre.length < 2 || nombre.length > 60) errores.nombre = 'Escribe tu nombre (entre 2 y 60 caracteres).';

  const email = typeof datos.email === 'string' ? datos.email.trim() : '';
  if (email.length > 120 || !PATRON_EMAIL.test(email)) errores.email = 'Escribe un correo válido.';

  return { valida: Object.keys(errores).length === 0, errores };
}
