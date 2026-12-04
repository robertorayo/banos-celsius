# Estado

## Pendientes

- Pasar Georgia (logo y titulares) a una fuente libre servida desde la web (Fraunces o Source Serif) y el logo a trazos.
- Probar en un dispositivo con «reducir movimiento» activado (no se pudo emular en el navegador integrado).
- Medir rendimiento (LCP, INP, CLS) en el navegador integrado antes de publicar, sobre todo en móvil, por el shader y los tres canvas de vapor.
- Repasar a mano el contenido inventado (precios, textos de zonas, opiniones, preguntas) si se quiere otro tono.
- Bajar el CLS de la portada (0,35 en Lighthouse móvil; objetivo < 0,1): grabar una traza de rendimiento para ver qué se mueve; lo más probable es el pin de ScrollTrigger al cargar GSAP.
- Al desplegar en Vercel (`banos-celsius.vercel.app`): `canonical`, `og:url` y `og:image` absolutos, cabecera HSTS en `vercel.json`, y comprobar en la vista previa que la CSP no bloquea nada y que `404.html` responde 404.
- Igualar la cabecera de las páginas legales y la 404 con la portada (`apple-touch-icon`, `manifest`, `theme-color`) y completar `site.webmanifest` (`short_name`, `start_url`, `lang`).
- Sin JavaScript el aro de la portada se ve entero: hacer que la capa de agua de `.sin-webgl` sea la opción por defecto.
- Menores: la regla del lunes está repetida (`DIA_CERRADO`, horario y dos mensajes); la autoría de las opiniones va dentro del `blockquote` (pasar a `figure` y `figcaption`); tests de `leerReservas` con datos manipulados y de `formatearEuros` con negativos.
- Propuestas de `claude-automation-recommender` sin decidir: `.claude/launch.json` con el servidor de desarrollo en un puerto fijo y GitHub Actions con `npm run check` en `develop` y en las PR a `main`.

## Decisiones

- **Negocio ficticio para portfolio:** Baños Celsius, baño de vapor y sauna de barrio en València. Lema «de 4 a 90 grados» (piscina fría 4 °C, caliente 42 °C, sauna 90 °C).
- **Formulario de muestra:** no hace falta que funcione como uno real, así que no se cubren el envío sin JavaScript, los fallos de `localStorage` ni el guardado del correo. Si algún día pasa a un negocio real, lo primero es validar en servidor y revisar esos tres puntos.
- **Despliegue:** Vercel en `banos-celsius.vercel.app`, sin dominio propio (negocio ficticio y sin indexar). Repo `banos-celsius` con `main` por defecto (producción) y el trabajo en `develop` (vistas previas).
- **Sin JavaScript** el botón «Menú» no se muestra (lo enseña `menu.js`), porque sin JS no podría abrir nada; el contenido se recorre con el scroll.
- **Reservas simuladas en el navegador** (`localStorage`), sin servidor. Aforo de 12 por franja, máximo 6 personas por reserva y 30 días de antelación, con tests en los límites. La ocupación de ejemplo sale de un hash de fecha y franja para que la demo parezca viva y sea siempre igual.
- **Stack:** HTML, CSS y JS sin framework, Vite (solo desarrollo) y GSAP. Shader de agua propio en WebGL y vapor en canvas 2D, sin librerías de shaders, porque hacen exactamente lo diseñado.
- **Precios en céntimos** en `src/datos/negocio.js`; Vite los escribe en el HTML al compilar para que estén como texto sin depender de JavaScript.
- **No se indexa** (`noindex` en las páginas y en `vercel.json`): al ser un negocio inventado, nadie debe encontrarlo en Google como si fuera real. Por eso no hay `sitemap.xml` ni JSON-LD.
- **De `identidad/` solo va al repo el kit aprobado**, sin las copias de los iconos de `public/` ni los PNG de favicon que no usa nadie. Los conceptos, lockups y renders descartados se quedan en local (`.gitignore`).
- **Logo «Línea de flotación»:** el ° medio sumergido, terracota arriba (calor) y verde azulado abajo (agua). Guía en `identidad/kit/GUIA.md`.
- **Diseño:** portada del boceto B, termómetro fijo del A y bandas del B fundidas con vapor (velo, niebla con textura y gotas). Detalle en `DISENO.md`.
- **Paleta:** terracota `#A4472A`, agua fría `#2C6E6A`, vapor `#E6DED2`, bruma `#EADFD5`, neblina `#F4EEE4`, tinta `#231F1C`. Nada de verde con blanco como pareja principal (marca de bebidas Celsius).
