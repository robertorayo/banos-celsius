// Vapor entre bandas: niebla con textura que se desplaza despacio y gotas de condensación.
// Todo en un canvas 2D por transición; el velo esmerilado de debajo lo pone CSS.

const ANCHO_TEXTURA = 512;
const ALTO_TEXTURA = 128;
// La franja de vapor mide la mitad que antes: menos gotas para que no se amontonen.
const GOTAS_POR_PIXEL = 110 / 1440;

const aRGB = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mezclar = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const azar = (min, max) => min + Math.random() * (max - min);
// Suma de tres azares: se concentra en el centro, como la niebla.
const centrado = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

// Ruido periódico en horizontal para que la textura empalme consigo misma al desplazarse.
function crearTexturaNiebla(semilla) {
  const celdasX = 6;
  const celdasY = 4;
  const rejillas = [];
  let s = semilla;
  const aleatorio = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let octava = 0; octava < 5; octava++) {
    const cx = celdasX << octava;
    const cy = celdasY << octava;
    rejillas.push({ cx, cy, valores: Array.from({ length: cx * (cy + 1) }, aleatorio) });
  }
  const suave = (t) => t * t * (3 - 2 * t);
  const lienzo = new OffscreenCanvas(ANCHO_TEXTURA, ALTO_TEXTURA);
  const ctx = lienzo.getContext('2d');
  const imagen = ctx.createImageData(ANCHO_TEXTURA, ALTO_TEXTURA);
  for (let y = 0; y < ALTO_TEXTURA; y++) {
    for (let x = 0; x < ANCHO_TEXTURA; x++) {
      let valor = 0;
      let amplitud = 0.5;
      for (const { cx, cy, valores } of rejillas) {
        const fx = (x / ANCHO_TEXTURA) * cx;
        const fy = (y / ALTO_TEXTURA) * cy;
        const x0 = Math.floor(fx);
        const y0 = Math.floor(fy);
        const x1 = (x0 + 1) % cx;
        const tx = suave(fx - x0);
        const ty = suave(fy - y0);
        const v = (xx, yy) => valores[yy * cx + xx];
        const arriba = v(x0, y0) + (v(x1, y0) - v(x0, y0)) * tx;
        const abajo = v(x0, y0 + 1) + (v(x1, y0 + 1) - v(x0, y0 + 1)) * tx;
        valor += amplitud * (arriba + (abajo - arriba) * ty);
        amplitud *= 0.5;
      }
      // Solo las partes densas del ruido se vuelven niebla visible: así salen jirones y no un velo uniforme.
      const alfa = Math.min(1, Math.max(0, valor * 2.1 - 0.78));
      const i = (y * ANCHO_TEXTURA + x) * 4;
      imagen.data[i] = 247; imagen.data[i + 1] = 242; imagen.data[i + 2] = 235;
      imagen.data[i + 3] = Math.round(alfa * 255);
    }
  }
  ctx.putImageData(imagen, 0, 0);
  return lienzo;
}

function colorDetras(arriba, abajo, t) {
  const bruma = aRGB('#EADFD5');
  return t < 0.5 ? mezclar(arriba, bruma, t * 2) : mezclar(bruma, abajo, (t - 0.5) * 2);
}

function dibujarGota(ctx, x, y, r, fondo) {
  // Una gota sobre cristal empañado deja ver el color de detrás más limpio y saturado,
  // con el borde oscuro, la luz concentrada abajo y un brillo pequeño arriba a la izquierda.
  const limpio = fondo.map((v) => Math.round(v * 0.82));
  const [lr, lg, lb] = limpio;

  let g = ctx.createRadialGradient(x, y + r * 0.35, 0, x, y + r * 0.35, r * 1.1);
  g.addColorStop(0, 'rgba(26,18,12,0.22)');
  g.addColorStop(1, 'rgba(26,18,12,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(x, y + r * 0.35, r * 1.05, r * 0.9, 0, 0, Math.PI * 2); ctx.fill();

  g = ctx.createRadialGradient(x, y - r * 0.1, r * 0.1, x, y, r);
  g.addColorStop(0, `rgba(${lr},${lg},${lb},0.35)`);
  g.addColorStop(0.7, `rgba(${lr},${lg},${lb},0.5)`);
  g.addColorStop(1, 'rgba(26,18,12,0.55)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(x, y, r, r * 1.08, 0, 0, Math.PI * 2); ctx.fill();

  g = ctx.createRadialGradient(x, y + r * 0.5, 0, x, y + r * 0.5, r * 0.6);
  g.addColorStop(0, 'rgba(255,255,255,0.6)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(x, y + r * 0.45, r * 0.7, r * 0.5, 0, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.beginPath(); ctx.ellipse(x - r * 0.33, y - r * 0.38, r * 0.2, r * 0.15, -0.6, 0, Math.PI * 2); ctx.fill();
}

export function crearVapor(contenedor, { animar, semilla }) {
  const lienzo = contenedor.querySelector('canvas');
  const ctx = lienzo?.getContext('2d');
  // Sin vapor la página sigue entera: el velo de CSS queda igual y el resto de animaciones se montan.
  if (!ctx || typeof OffscreenCanvas === 'undefined' || !contenedor.dataset.arriba || !contenedor.dataset.abajo) return null;
  const arriba = aRGB(contenedor.dataset.arriba);
  const abajo = aRGB(contenedor.dataset.abajo);
  const textura = crearTexturaNiebla(semilla);
  const capaGotas = document.createElement('canvas');
  const estado = { ancho: 0, alto: 0, escala: 1, visible: false, cuadro: 0, gotas: [], caidas: [], proximaCaida: 0 };

  function sembrarGotas() {
    const { ancho, alto, escala } = estado;
    capaGotas.width = ancho * escala;
    capaGotas.height = alto * escala;
    const c = capaGotas.getContext('2d');
    c.scale(escala, escala);
    estado.gotas = Array.from({ length: Math.round(ancho * GOTAS_POR_PIXEL) }, () => {
      const r = Math.random() < 0.04 ? azar(7, 11) : 0.8 + Math.pow(Math.random(), 2.4) * 5.5;
      return { x: azar(0, ancho), y: alto * (0.5 + centrado() * 0.3), r };
    });
    for (const { x, y, r } of estado.gotas) dibujarGota(c, x, y, r, colorDetras(arriba, abajo, y / alto));
  }

  function medir() {
    estado.escala = Math.min(window.devicePixelRatio || 1, 2);
    estado.ancho = lienzo.clientWidth;
    estado.alto = lienzo.clientHeight;
    lienzo.width = estado.ancho * estado.escala;
    lienzo.height = estado.alto * estado.escala;
    sembrarGotas();
  }

  function lanzarCaida(ahora) {
    const grandes = estado.gotas.filter((gota) => gota.r > 5);
    if (grandes.length === 0) return;
    const origen = grandes[Math.floor(Math.random() * grandes.length)];
    estado.caidas.push({ x: origen.x, y: origen.y, r: origen.r * 1.1, recorrido: azar(40, 120), inicio: ahora, duracion: azar(1400, 2200) });
  }

  function dibujar(ahora) {
    const { ancho, alto, escala } = estado;
    ctx.setTransform(escala, 0, 0, escala, 0, 0);
    ctx.clearRect(0, 0, ancho, alto);

    // La niebla se desliza de lado muy despacio; se dibuja dos veces para que empalme sin corte.
    const desplazamiento = ((ahora / 1000) * 9) % ancho;
    ctx.globalAlpha = 0.9;
    ctx.drawImage(textura, -desplazamiento, 0, ancho, alto);
    ctx.drawImage(textura, ancho - desplazamiento, 0, ancho, alto);
    ctx.globalAlpha = 1;

    ctx.drawImage(capaGotas, 0, 0, ancho, alto);

    if (animar && ahora > estado.proximaCaida) {
      lanzarCaida(ahora);
      estado.proximaCaida = ahora + azar(3000, 6000);
    }
    estado.caidas = estado.caidas.filter((caida) => ahora - caida.inicio < caida.duracion + 3000);
    for (const caida of estado.caidas) {
      const t = Math.min(1, (ahora - caida.inicio) / caida.duracion);
      const avance = caida.recorrido * (1 - Math.pow(1 - t, 3));
      const desvanecer = Math.max(0, 1 - Math.max(0, ahora - caida.inicio - caida.duracion) / 3000);
      // El rastro es el cristal limpio por donde ha pasado la gota.
      const rastro = ctx.createLinearGradient(0, caida.y, 0, caida.y + avance);
      rastro.addColorStop(0, 'rgba(26,18,12,0)');
      rastro.addColorStop(1, `rgba(26,18,12,${0.14 * desvanecer})`);
      ctx.fillStyle = rastro;
      ctx.fillRect(caida.x - caida.r * 0.35, caida.y, caida.r * 0.7, avance);
      if (desvanecer > 0) {
        ctx.globalAlpha = desvanecer;
        dibujarGota(ctx, caida.x, caida.y + avance, caida.r, colorDetras(arriba, abajo, (caida.y + avance) / alto));
        ctx.globalAlpha = 1;
      }
    }
  }

  function bucle(ahora) {
    if (estado.visible) dibujar(ahora);
    estado.cuadro = requestAnimationFrame(bucle);
  }

  const redimension = new ResizeObserver(() => { medir(); dibujar(performance.now()); });
  redimension.observe(lienzo);
  const visibilidad = new IntersectionObserver(([entrada]) => { estado.visible = entrada.isIntersecting; }, { rootMargin: '100px' });
  visibilidad.observe(lienzo);

  medir();
  dibujar(performance.now());
  if (animar) estado.cuadro = requestAnimationFrame(bucle);

  return {
    destruir() {
      cancelAnimationFrame(estado.cuadro);
      redimension.disconnect();
      visibilidad.disconnect();
    },
  };
}
