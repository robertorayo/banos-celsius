// Agua de la portada en WebGL: solo pinta por debajo de la línea de flotación,
// con oleaje en la superficie, cáusticas y el aro del logo refractado bajo el agua.

const VERTICES = `
attribute vec2 posicion;
void main() { gl_Position = vec4(posicion, 0.0, 1.0); }
`;

const FRAGMENTOS = `
precision highp float;
uniform vec2 uResolucion;
uniform float uTiempo;
uniform float uLinea;      // px desde arriba
uniform vec3 uAro;         // centro x, centro y (px desde arriba), radio exterior
uniform float uRadioInterior;
uniform vec3 uAgua;
uniform vec3 uProfundo;
uniform vec3 uNeblina;

float azar(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float ruido(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(azar(i), azar(i + vec2(1.0, 0.0)), u.x),
             mix(azar(i + vec2(0.0, 1.0)), azar(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float valor = 0.0;
  float amplitud = 0.5;
  for (int i = 0; i < 4; i++) {
    valor += amplitud * ruido(p);
    p *= 2.03;
    amplitud *= 0.5;
  }
  return valor;
}

// Red de líneas brillantes que se deforman despacio, como la luz en el fondo de una piscina.
float causticas(vec2 uv, float t) {
  vec2 w = uv;
  for (int i = 0; i < 3; i++) {
    float k = float(i);
    w += 0.45 * vec2(sin(w.y * 1.9 + t * 0.5 + k * 1.7), cos(w.x * 1.7 - t * 0.4 + k * 2.3));
  }
  float r = abs(sin(w.x * 1.6) * sin(w.y * 1.6));
  return pow(1.0 - r, 7.0);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uResolucion.y - gl_FragCoord.y);
  float t = uTiempo;

  float ola = sin(p.x * 0.012 + t * 1.3) * 2.5 + sin(p.x * 0.031 - t * 0.9) * 1.2;
  float bajo = p.y - (uLinea + ola);
  float alfa = smoothstep(-1.0, 1.0, bajo);
  if (alfa <= 0.0) { gl_FragColor = vec4(0.0); return; }

  float profundidad = clamp(bajo / uResolucion.y, 0.0, 1.0);
  vec2 q = p * 0.004;
  vec2 desvio = vec2(fbm(q + vec2(t * 0.08, 0.0)), fbm(q * 1.3 + vec2(5.2, t * 0.06))) - 0.5;
  vec2 refractado = p + desvio * 22.0 * (0.4 + profundidad);

  float d = length(refractado - uAro.xy);
  float enAro = smoothstep(uRadioInterior - 1.5, uRadioInterior + 1.5, d)
              * (1.0 - smoothstep(uAro.z - 1.5, uAro.z + 1.5, d));

  vec3 color = mix(uAgua, uProfundo, smoothstep(0.0, 0.9, profundidad));
  float luz = causticas(p * 0.006, t);
  color += vec3(0.92, 0.96, 0.93) * luz * 0.12 * (1.0 - profundidad * 0.6);
  color = mix(color, uNeblina * (0.9 + 0.1 * luz), enAro * 0.9);
  color = mix(color, uNeblina, exp(-bajo * 0.35) * 0.35);

  gl_FragColor = vec4(color * alfa, alfa);
}
`;

const aRGB = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

function compilar(gl, tipo, codigo) {
  const shader = gl.createShader(tipo);
  gl.shaderSource(shader, codigo);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const error = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(error);
  }
  return shader;
}

export function crearAgua({ lienzo, aro, animar }) {
  const gl = lienzo.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  if (!gl) return null;

  let programa;
  try {
    programa = gl.createProgram();
    gl.attachShader(programa, compilar(gl, gl.VERTEX_SHADER, VERTICES));
    gl.attachShader(programa, compilar(gl, gl.FRAGMENT_SHADER, FRAGMENTOS));
    gl.linkProgram(programa);
    if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(programa));
  } catch (error) {
    console.warn('El agua de la portada no se ha podido dibujar:', error);
    return null;
  }
  gl.useProgram(programa);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const posicion = gl.getAttribLocation(programa, 'posicion');
  gl.enableVertexAttribArray(posicion);
  gl.vertexAttribPointer(posicion, 2, gl.FLOAT, false, 0, 0);

  const u = (nombre) => gl.getUniformLocation(programa, nombre);
  const estilo = getComputedStyle(document.documentElement);
  const color = (variable) => aRGB(estilo.getPropertyValue(variable).trim());
  gl.uniform3fv(u('uAgua'), color('--color-agua'));
  gl.uniform3fv(u('uNeblina'), color('--color-neblina'));
  gl.uniform3fv(u('uProfundo'), aRGB('#1B4E4B'));

  const estado = { linea: 0.58, escala: 1, visible: true, cuadro: 0 };
  const inicio = performance.now();

  function medir() {
    // Más de 1,5 píxeles por punto no se nota en un degradado de agua y duplica el trabajo de la GPU.
    estado.escala = Math.min(window.devicePixelRatio || 1, 1.5);
    lienzo.width = Math.round(lienzo.clientWidth * estado.escala);
    lienzo.height = Math.round(lienzo.clientHeight * estado.escala);
    gl.viewport(0, 0, lienzo.width, lienzo.height);
  }

  function dibujar(ahora) {
    const s = estado.escala;
    const caja = lienzo.getBoundingClientRect();
    const cajaAro = aro.getBoundingClientRect();
    const radio = (cajaAro.width / 2) * s;
    gl.uniform2f(u('uResolucion'), lienzo.width, lienzo.height);
    gl.uniform1f(u('uTiempo'), (ahora - inicio) / 1000);
    gl.uniform1f(u('uLinea'), estado.linea * lienzo.height);
    gl.uniform3f(
      u('uAro'),
      (cajaAro.left - caja.left + cajaAro.width / 2) * s,
      (cajaAro.top - caja.top + cajaAro.height / 2) * s,
      radio,
    );
    // El hueco del aro mide 44/78 del radio exterior, igual que en el símbolo.
    gl.uniform1f(u('uRadioInterior'), radio * (44 / 78));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function bucle(ahora) {
    if (estado.visible) dibujar(ahora);
    estado.cuadro = requestAnimationFrame(bucle);
  }

  const observador = new ResizeObserver(() => { medir(); if (!animar) dibujar(performance.now()); });
  observador.observe(lienzo);
  const visibilidad = new IntersectionObserver(([entrada]) => { estado.visible = entrada.isIntersecting; });
  visibilidad.observe(lienzo);

  medir();
  if (animar) estado.cuadro = requestAnimationFrame(bucle);
  else dibujar(performance.now());

  return {
    fijarLinea(valor) {
      estado.linea = valor;
      if (!animar) dibujar(performance.now());
    },
    destruir() {
      cancelAnimationFrame(estado.cuadro);
      observador.disconnect();
      visibilidad.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(programa);
    },
  };
}
