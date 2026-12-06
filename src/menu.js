export function montarMenu() {
  const boton = document.querySelector('.menu-boton');
  const menu = document.getElementById('menu');
  if (!boton || !menu) return;
  boton.hidden = false;

  const cerrar = () => {
    menu.classList.remove('abierto');
    boton.setAttribute('aria-expanded', 'false');
  };

  boton.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto');
    boton.setAttribute('aria-expanded', String(abierto));
  });
  menu.addEventListener('click', (evento) => { if (evento.target.closest('a')) cerrar(); });
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && menu.classList.contains('abierto')) {
      cerrar();
      boton.focus();
    }
  });

  montarIndicador(menu);
}

// Marca con aria-current el enlace de la sección que ocupa el centro de la pantalla y desliza
// hasta él la píldora oscura.
function montarIndicador(menu) {
  const enlacePorSeccion = new Map();
  for (const enlace of menu.querySelectorAll('a[href^="#"]')) {
    const seccion = document.getElementById(enlace.getAttribute('href').slice(1));
    if (seccion) enlacePorSeccion.set(seccion, enlace);
  }
  if (enlacePorSeccion.size === 0) return;

  const indicador = document.createElement('span');
  indicador.className = 'menu-indicador';
  indicador.setAttribute('aria-hidden', 'true');
  menu.prepend(indicador);

  let activo = null;
  const colocar = () => {
    if (!activo) {
      indicador.classList.remove('visible');
      return;
    }
    indicador.style.setProperty('--indicador-x', `${activo.offsetLeft}px`);
    indicador.style.setProperty('--indicador-ancho', `${activo.offsetWidth}px`);
    indicador.classList.add('visible');
  };
  const marcar = (enlace) => {
    if (enlace === activo) return;
    activo?.removeAttribute('aria-current');
    enlace?.setAttribute('aria-current', 'true');
    activo = enlace;
    colocar();
  };

  // La franja de detección es una línea en el centro de la pantalla: la sección que la cruza es la actual.
  const visibles = new Set();
  const observador = new IntersectionObserver((entradas) => {
    for (const { target, isIntersecting } of entradas) {
      if (isIntersecting) visibles.add(target);
      else visibles.delete(target);
    }
    const actual = [...enlacePorSeccion.keys()].find((s) => visibles.has(s));
    marcar(enlacePorSeccion.get(actual) ?? null);
  }, { rootMargin: '-50% 0px -50% 0px' });
  enlacePorSeccion.forEach((_, seccion) => observador.observe(seccion));

  // El ancho de los enlaces cambia al llegar Fraunces y al girar el móvil.
  new ResizeObserver(colocar).observe(menu);
}
