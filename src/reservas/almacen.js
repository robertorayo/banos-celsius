// Las reservas solo viven en este navegador: es una demo y no hay servidor.

const CLAVE = 'banos-celsius:reservas';

function esReserva(valor) {
  return valor !== null
    && typeof valor === 'object'
    && typeof valor.id === 'string'
    && typeof valor.fecha === 'string'
    && typeof valor.franja === 'string'
    && Number.isInteger(valor.personas)
    && typeof valor.nombre === 'string';
}

export function leerReservas() {
  try {
    const guardadas = JSON.parse(localStorage.getItem(CLAVE) ?? '[]');
    // Lo que hay en localStorage lo puede editar cualquiera: se descarta lo que no tenga la forma esperada.
    return Array.isArray(guardadas) ? guardadas.filter(esReserva) : [];
  } catch {
    return [];
  }
}

function guardar(reservas) {
  localStorage.setItem(CLAVE, JSON.stringify(reservas));
}

export function crearLocalizador() {
  const letras = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const azar = crypto.getRandomValues(new Uint8Array(6));
  return Array.from(azar, (n) => letras[n % letras.length]).join('');
}

export function anadirReserva(reserva) {
  const reservas = leerReservas();
  reservas.push(reserva);
  guardar(reservas);
  return reservas;
}

export function cancelarReserva(id) {
  const reservas = leerReservas().filter((reserva) => reserva.id !== id);
  guardar(reservas);
  return reservas;
}
