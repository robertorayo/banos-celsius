import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import {
  AFORO_POR_FRANJA, BONOS, CIRCUITO, DIRECCION, HORARIO, MASAJES,
} from './src/datos/negocio.js';
import { formatearEuros } from './src/datos/dinero.js';

const escapar = (texto) => String(texto)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const fila = (nombre, detalle, precioCentimos) => `<li><span class="tarifa-nombre">${escapar(nombre)}</span>`
  + `<span class="tarifa-detalle">${escapar(detalle)}</span>`
  + `<span class="tarifa-precio">${escapar(formatearEuros(precioCentimos))}</span></li>`;

// Precios, horario y dirección salen de negocio.js y se escriben en el HTML al compilar:
// así llegan como texto a buscadores y lectores sin depender de JavaScript.
const valores = {
  aforo: String(AFORO_POR_FRANJA),
  circuito: fila(CIRCUITO.nombre, 'Las tres zonas, a tu ritmo', CIRCUITO.precioCentimos),
  masajes: MASAJES.map((m) => fila(m.nombre, `${m.minutos} minutos`, m.precioCentimos)).join(''),
  bonos: BONOS.map((b) => fila(b.nombre, b.detalle, b.precioCentimos)).join(''),
  horario: HORARIO.map((h) => `<tr><th scope="row">${escapar(h.dias)}</th><td>${escapar(h.horas)}</td></tr>`).join(''),
  calle: escapar(DIRECCION.calle),
  ciudad: escapar(DIRECCION.ciudad),
  telefono: escapar(DIRECCION.telefono),
};

function datosDelNegocio() {
  return {
    name: 'datos-del-negocio',
    transformIndexHtml(html) {
      return html.replace(/\{\{(\w+)\}\}/g, (marca, clave) => {
        if (!(clave in valores)) throw new Error(`Falta el dato «${clave}» en vite.config.js`);
        return valores[clave];
      });
    },
  };
}

export default defineConfig({
  plugins: [datosDelNegocio()],
  build: {
    rollupOptions: {
      input: {
        inicio: resolve(import.meta.dirname, 'index.html'),
        avisoLegal: resolve(import.meta.dirname, 'aviso-legal.html'),
        privacidad: resolve(import.meta.dirname, 'privacidad.html'),
        cookies: resolve(import.meta.dirname, 'cookies.html'),
        noEncontrada: resolve(import.meta.dirname, '404.html'),
      },
    },
  },
});
