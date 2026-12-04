import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { crearAgua } from './portada/agua.js';
import { crearVapor } from './circuito/vapor.js';

gsap.registerPlugin(ScrollTrigger);

const GRADOS_MAXIMOS = 90;

function montarPortada(animar) {
  const portada = document.querySelector('.portada');
  const agua = crearAgua({
    lienzo: portada.querySelector('.portada-agua'),
    aro: portada.querySelector('.aro'),
    animar,
  });
  if (!agua) portada.classList.add('sin-webgl');
  return agua;
}

function montarVapor(animar) {
  return [...document.querySelectorAll('.vapor')]
    .map((contenedor, i) => crearVapor(contenedor, { animar, semilla: 7 + i * 5 }))
    .filter(Boolean);
}

export function montarAnimaciones() {
  const medios = gsap.matchMedia();

  medios.add({
    movimiento: '(prefers-reduced-motion: no-preference)',
    reducido: '(prefers-reduced-motion: reduce)',
  }, ({ conditions }) => {
    const animar = conditions.movimiento;
    const agua = montarPortada(animar);
    const vapores = montarVapor(animar);
    const escala = document.querySelector('.escala');
    const mercurio = document.querySelector('.mercurio');

    // GSAP calcula las posiciones en el orden de creación: la portada fijada va primero
    // para que el resto cuente con el espacio que añade al fijarse.
    if (animar) {
      // La portada se queda fija mientras el agua sube y cubre el aro; al llegar arriba empieza el circuito.
      if (agua) {
        const nivel = { linea: 0.58 };
        gsap.to(nivel, {
          linea: -0.02,
          ease: 'none',
          onUpdate: () => agua.fijarLinea(nivel.linea),
          scrollTrigger: { trigger: '.portada', start: 'top top', end: '+=100%', scrub: 0.6, pin: true },
        });
      }

      gsap.timeline({
        scrollTrigger: { trigger: '.circuito', start: 'top top', end: 'bottom bottom', scrub: 0.6 },
      })
        .fromTo(mercurio, { scaleY: 42 / GRADOS_MAXIMOS }, { scaleY: 4 / GRADOS_MAXIMOS, ease: 'none' })
        .to(mercurio, { scaleY: 1, ease: 'none' });

      // Cada número cuenta hasta su temperatura al entrar; el HTML ya trae el valor final.
      for (const numero of document.querySelectorAll('.banda .num')) {
        const final = Number(numero.dataset.grados);
        const contador = { valor: 0 };
        gsap.to(contador, {
          valor: final,
          duration: 1.2,
          ease: 'power2.out',
          snap: { valor: 1 },
          onUpdate: () => { numero.textContent = `${contador.valor}°`; },
          scrollTrigger: { trigger: numero, start: 'top 80%', once: true },
        });
      }
    } else {
      gsap.set(mercurio, { scaleY: 42 / GRADOS_MAXIMOS });
    }

    // El termómetro cambia a tinta en la banda clara de la sauna para no perder contraste.
    ScrollTrigger.create({
      trigger: '.b90',
      start: 'top 55%',
      end: 'bottom top',
      onToggle: ({ isActive }) => escala.classList.toggle('en-sauna', isActive),
    });

    return () => {
      agua?.destruir();
      for (const vapor of vapores) vapor.destruir();
    };
  });

  return () => medios.revert();
}
