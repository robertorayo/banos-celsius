const PASOS = { ArrowRight: 1, ArrowLeft: -1 };

// En móvil las tarjetas son un carril con scroll lateral sin nada enfocable dentro. Safari no
// hace enfocables esos contenedores por su cuenta, así que sin esto el teclado no llega a las
// últimas tarjetas. Solo se enfocan cuando desbordan: en escritorio sería una parada vacía.
export function montarCarriles() {
  const carriles = document.querySelectorAll('.tarifas-lista[aria-label]');
  if (carriles.length === 0) return;

  const ajustarFoco = (carril) => {
    if (carril.scrollWidth > carril.clientWidth) carril.tabIndex = 0;
    else carril.removeAttribute('tabindex');
  };
  const observador = new ResizeObserver((entradas) => {
    for (const { target } of entradas) ajustarFoco(target);
  });
  // El ancho del contenido cambia al llegar la fuente sin que cambie la caja del carril.
  document.fonts.ready.then(() => carriles.forEach(ajustarFoco));

  for (const carril of carriles) {
    observador.observe(carril);
    // Con scroll-snap, el paso corto de la flecha vuelve a encajar en la misma tarjeta y el
    // carril no avanza: la flecha salta una tarjeta entera. Sin animar, porque el scroll suave
    // combinado con el snap obligatorio se pasa de tarjeta en Chrome. El paso supone tarjetas
    // del mismo ancho que encajan por el inicio, como define estilos.css para el carril.
    carril.addEventListener('keydown', (evento) => {
      const sentido = PASOS[evento.key];
      const tarjeta = carril.firstElementChild;
      const conModificador = evento.altKey || evento.ctrlKey || evento.metaKey || evento.shiftKey;
      if (!sentido || conModificador || !tarjeta || !carril.hasAttribute('tabindex')) return;
      evento.preventDefault();
      const paso = tarjeta.offsetWidth + (parseFloat(getComputedStyle(carril).columnGap) || 0);
      const actual = Math.round(carril.scrollLeft / paso);
      carril.scrollTo({ left: (actual + sentido) * paso });
    });
  }
}
