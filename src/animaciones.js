import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { crearAgua } from './portada/agua.js';
import { crearVapor } from './circuito/vapor.js';

gsap.registerPlugin(ScrollTrigger, SplitText);

const GRADOS_MAXIMOS = 90;
const GRADOS_REPOSO = 42;
const GRADOS_MINIMOS = 4;
const UMBRAL_FRIO = (GRADOS_REPOSO + GRADOS_MINIMOS) / 2;

function montarPortada(animar) {
  const portada = document.querySelector('.portada');
  const agua = crearAgua({
    lienzo: portada.querySelector('.portada-agua'),
    aro: portada.querySelector('.aro'),
    animar,
  });
  if (agua) portada.classList.add('con-webgl');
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
    const termometro = document.querySelector('.termometro');
    const mercurio = document.querySelector('.mercurio');
    const lectura = document.querySelector('.lectura');
    const divisiones = [];

    if (animar) {
      // La portada se queda fija (sticky en CSS) mientras el agua sube y cubre el aro; al llegar arriba empieza el circuito.
      if (agua) {
        const nivel = { linea: 0.58 };
        gsap.to(nivel, {
          linea: -0.02,
          ease: 'none',
          onUpdate: () => agua.fijarLinea(nivel.linea),
          scrollTrigger: { trigger: '.portada-recorrido', start: 'top top', end: 'bottom bottom', scrub: 0.6 },
        });
      }

      // La lectura de debajo dice los grados que marca el mercurio en cada momento. El color salta
      // de terracota a verde agua a medio camino entre el reposo y la piscina fría en lugar de
      // mezclarse, porque la mezcla de los dos sale marrón.
      gsap.timeline({
        scrollTrigger: { trigger: '.circuito', start: 'top top', end: 'bottom bottom', scrub: 0.6 },
        onUpdate: () => {
          const grados = Math.round(gsap.getProperty(mercurio, 'scaleY') * GRADOS_MAXIMOS);
          lectura.textContent = `${grados}°`;
          termometro.classList.toggle('frio', grados < UMBRAL_FRIO);
        },
      })
        .fromTo(mercurio, { scaleY: GRADOS_REPOSO / GRADOS_MAXIMOS }, { scaleY: GRADOS_MINIMOS / GRADOS_MAXIMOS, ease: 'none' })
        .to(mercurio, { scaleY: 1, ease: 'none' });

      // El aro de fondo de cada banda y de algunas secciones se desplaza más despacio que el contenido.
      for (const banda of document.querySelectorAll('.banda, .seccion-masajes, .seccion-opiniones, .seccion-donde')) {
        gsap.fromTo(banda, { '--desfase': '-80px' }, {
          '--desfase': '80px',
          ease: 'none',
          scrollTrigger: { trigger: banda, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      }

      // La ficha entra por partes: el cristal, el icono que se dibuja, el texto en cascada y las
      // barras de tiempo que se llenan hasta los minutos de cada zona.
      for (const ficha of document.querySelectorAll('.ficha')) {
        const trazos = ficha.querySelectorAll('.ficha-icono path');
        for (const trazo of trazos) {
          const largo = trazo.getTotalLength();
          gsap.set(trazo, { strokeDasharray: largo, strokeDashoffset: largo });
        }
        gsap.timeline({ scrollTrigger: { trigger: ficha, start: 'top 85%', once: true } })
          .from(ficha, { y: 50, opacity: 0, duration: 0.9, ease: 'power3.out' })
          .from(ficha.querySelector('.ficha-numero'), { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, 0.25)
          .to(trazos, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut', stagger: 0.08 }, 0.3)
          .from(ficha.querySelectorAll('.ficha-paso, h3, .ficha-texto, .ficha-datos, .ficha-consejo'), {
            y: 24, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.09,
          }, 0.35)
          .from(ficha.querySelectorAll('.ficha-reloj i'), { scaleX: 0, duration: 1, ease: 'power3.out', stagger: 0.25 }, 0.8);
      }

      // Los titulares de las secciones suben por líneas desde una ranura. SplitText deja el texto
      // completo en un aria-label para que el lector de pantalla no lo lea troceado.
      for (const titulo of document.querySelectorAll('.seccion > h2')) {
        const partido = SplitText.create(titulo, { type: 'lines', mask: 'lines', autoSplit: true,
          onSplit: (self) => gsap.from(self.lines, {
            yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.08,
            scrollTrigger: { trigger: titulo, start: 'top 88%', once: true },
          }) });
        divisiones.push(partido);
      }

      // Las secciones de abajo entran en cascada al aparecer. Solo se ocultan aquí, con JavaScript
      // ya en marcha, para que el contenido nunca desaparezca si el script falla. Se usa opacity y
      // no autoAlpha: visibility:hidden sacaría el formulario y las preguntas del orden del tabulador.
      const piezas = '.seccion > .nota, .entradilla, .aviso-demo, .tarifas-lista li, .formulario, .opiniones figure, .donde-columnas > *, details';
      gsap.set(piezas, { opacity: 0, y: 30 });
      ScrollTrigger.batch(piezas, {
        start: 'top 90%',
        once: true,
        onEnter: (lote) => gsap.to(lote, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.1 }),
      });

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
      gsap.set(mercurio, { scaleY: GRADOS_REPOSO / GRADOS_MAXIMOS });
    }

    return () => {
      termometro.classList.remove('frio');
      lectura.textContent = `${GRADOS_REPOSO}°`;
      agua?.destruir();
      document.querySelector('.portada').classList.remove('con-webgl');
      for (const vapor of vapores) vapor.destruir();
      for (const division of divisiones) division.revert();
    };
  });

  return () => medios.revert();
}
