// WCAG 2.2.2: lo que se mueve solo durante más de 5 s tiene que poder pararse, también en
// pantallas táctiles, donde no hay hover.
export function montarCinta() {
  const cinta = document.querySelector('.cinta');
  const boton = cinta?.querySelector('.cinta-pausa');
  if (!boton) return;
  boton.hidden = false;

  boton.addEventListener('click', () => {
    const pausada = cinta.classList.toggle('pausada');
    boton.setAttribute('aria-pressed', String(pausada));
  });
}
