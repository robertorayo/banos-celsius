import {
  AVISO_DIA_CERRADO, FRANJAS, MAX_DIAS_ANTELACION, MAX_PERSONAS_POR_RESERVA,
} from '../datos/negocio.js';
import {
  aTextoFecha, estaAbierto, fechaLocal, franjaYaEmpezada, ocupacionSimulada, plazasLibres, validarReserva,
} from './aforo.js';
import { anadirReserva, cancelarReserva, crearLocalizador, leerReservas } from './almacen.js';

const CAMPOS = ['fecha', 'franja', 'personas', 'nombre', 'email'];
const formatoFecha = new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });

function opcion(valor, texto, desactivada = false) {
  const elemento = document.createElement('option');
  elemento.value = valor;
  elemento.textContent = texto;
  elemento.disabled = desactivada;
  return elemento;
}

export function montarFormulario() {
  const formulario = document.querySelector('.formulario');
  if (!formulario) return;
  const campo = (nombre) => formulario.elements.namedItem(nombre);
  const confirmacion = document.querySelector('.confirmacion');
  const bloqueReservas = document.querySelector('.mis-reservas');

  const hoy = new Date();
  const limite = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + MAX_DIAS_ANTELACION);
  campo('fecha').min = aTextoFecha(hoy);
  campo('fecha').max = aTextoFecha(limite);

  for (let n = 1; n <= MAX_PERSONAS_POR_RESERVA; n++) {
    campo('personas').append(opcion(String(n), n === 1 ? '1 persona' : `${n} personas`));
  }
  campo('personas').value = '2';

  function mostrarError(nombre, mensaje = '') {
    const control = campo(nombre);
    document.getElementById(`error-${nombre}`).textContent = mensaje;
    if (mensaje) control.setAttribute('aria-invalid', 'true');
    else control.removeAttribute('aria-invalid');
  }

  function actualizarFranjas() {
    const selector = campo('franja');
    const texto = campo('fecha').value;
    const fecha = fechaLocal(texto);
    const anterior = selector.value;
    selector.replaceChildren();

    if (!fecha) {
      selector.append(opcion('', 'Elige primero el día'));
      return;
    }
    if (!estaAbierto(fecha)) {
      selector.append(opcion('', AVISO_DIA_CERRADO));
      return;
    }
    selector.append(opcion('', 'Elige una franja'));
    const reservas = leerReservas();
    const ahora = new Date();
    for (const franja of FRANJAS) {
      if (franjaYaEmpezada(fecha, franja, ahora)) continue;
      const libres = plazasLibres({ fecha: texto, franja, reservas, ocupacionBase: ocupacionSimulada(texto, franja) });
      const detalle = libres === 0 ? 'completa' : `${libres} ${libres === 1 ? 'plaza libre' : 'plazas libres'}`;
      selector.append(opcion(franja, `${franja} · ${detalle}`, libres === 0));
    }
    if (selector.options.length === 1) selector.options[0].textContent = 'No quedan franjas este día';
    if ([...selector.options].some((o) => o.value === anterior && !o.disabled)) selector.value = anterior;
  }

  function pintarReservas() {
    const lista = bloqueReservas.querySelector('ul');
    const ahora = new Date();
    const reservas = leerReservas()
      .filter((r) => { const f = fechaLocal(r.fecha); return f && !franjaYaEmpezada(f, r.franja, ahora); })
      .sort((a, b) => `${a.fecha}${a.franja}`.localeCompare(`${b.fecha}${b.franja}`));
    lista.replaceChildren();
    bloqueReservas.hidden = reservas.length === 0;
    for (const reserva of reservas) {
      const fila = document.createElement('li');
      const texto = document.createElement('span');
      texto.textContent = `${formatoFecha.format(fechaLocal(reserva.fecha))}, ${reserva.franja} · `
        + `${reserva.personas} ${reserva.personas === 1 ? 'persona' : 'personas'} · localizador ${reserva.id}`;
      const boton = document.createElement('button');
      boton.type = 'button';
      boton.textContent = 'Cancelar';
      boton.setAttribute('aria-label', `Cancelar la reserva ${reserva.id}`);
      boton.addEventListener('click', () => {
        cancelarReserva(reserva.id);
        confirmacion.textContent = `Reserva ${reserva.id} cancelada.`;
        actualizarFranjas();
        pintarReservas();
      });
      fila.append(texto, boton);
      lista.append(fila);
    }
  }

  campo('fecha').addEventListener('change', () => {
    mostrarError('fecha');
    mostrarError('franja');
    actualizarFranjas();
  });

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    confirmacion.textContent = '';
    const datos = {
      fecha: campo('fecha').value,
      franja: campo('franja').value,
      personas: Number(campo('personas').value),
      nombre: campo('nombre').value,
      email: campo('email').value,
    };
    const { valida, errores } = validarReserva(datos, {
      reservas: leerReservas(),
      ahora: new Date(),
      ocupacionBase: ocupacionSimulada(datos.fecha, datos.franja),
    });
    for (const nombre of CAMPOS) mostrarError(nombre, errores[nombre]);
    if (!valida) {
      campo(CAMPOS.find((nombre) => errores[nombre])).focus();
      return;
    }

    const reserva = { ...datos, nombre: datos.nombre.trim(), email: datos.email.trim(), id: crearLocalizador() };
    anadirReserva(reserva);
    confirmacion.textContent = `Hecho, ${reserva.nombre}: ${formatoFecha.format(fechaLocal(reserva.fecha))} a las ${reserva.franja}, `
      + `${reserva.personas} ${reserva.personas === 1 ? 'persona' : 'personas'}. Tu localizador es ${reserva.id}.`;
    formulario.reset();
    campo('personas').value = '2';
    actualizarFranjas();
    pintarReservas();
  });

  pintarReservas();
}
