# Estado

## Pendientes

- Los consejos de cada zona y «Paso N de 3 · …» del circuito son textos inventados para repasar.
- Probar en Safari el carril de tarjetas con teclado (flechas y scroll-snap) y con un lector de pantalla real.
- Pasar Georgia (logo y titulares) a una fuente libre servida desde la web (Fraunces o Source Serif) y el logo a trazos.
- Probar en un dispositivo real con «reducir movimiento» activado (en las DevTools ya se ve bien: sin recorrido sticky y con el primer vapor fuera de la portada).
- Medir INP y fluidez del scroll en un móvil real (shader y tres canvas de vapor). En traza de móvil emulado (CPU ×4, 4G lento): LCP 1,6 s y CLS 0. Lo que más pesa en el LCP es el CSS que bloquea el renderizado (~0,5 s).
- `esReserva` (`almacen.js`) solo comprueba tipos: acepta `personas` negativas o franjas inventadas desde `localStorage`, que alteran el aforo de la demo. Validar formato de fecha, franja en `FRANJAS` y personas entre 1 y el máximo, con test.
- Probar en un móvil real el final del tramo fijo de la portada (ScrollTrigger mide con `innerHeight` y el CSS con `svh`) y en un Safari 16, sin `@media (scripting)`.
- Repasar a mano el contenido inventado (precios, textos de zonas, opiniones, preguntas) si se quiere otro tono.
- Al desplegar en Vercel (`banos-celsius.vercel.app`): `canonical`, `og:url` y `og:image` absolutos, cabecera HSTS en `vercel.json`, y comprobar en la vista previa que la CSP no bloquea nada y que `404.html` responde 404.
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
- **Portada fija con `position: sticky` y no con el pin de GSAP:** el pin añadía 100svh al cargar el JavaScript y desplazaba el vapor ya visible (CLS 0,35). El recorrido lo reserva el CSS con `@media (scripting: enabled) and (prefers-reduced-motion: no-preference)`; GSAP solo mueve el agua. Sin WebGL la portada sigue fija ese tramo, con el agua plana quieta.
- **Las piezas de abajo entran con `opacity` y no con `autoAlpha`:** `visibility: hidden` las sacaba del tabulador y el foco saltaba del menú al pie sin pasar por el formulario.
- **Carril de tarjetas enfocable solo cuando desborda (`carriles.js`):** Safari no hace enfocables los contenedores con scroll, y en escritorio sería una parada vacía. Las flechas saltan una tarjeta entera porque con `scroll-snap` obligatorio el paso corto vuelve a la misma tarjeta, y sin animar porque el scroll suave con snap se pasaba de tarjeta.
- **Botón «Pausa» en la cinta (`cinta.js`):** WCAG 2.2.2 pide poder parar lo que se mueve más de 5 s, también en táctil. Aparece solo con JavaScript y sin movimiento reducido.
- **Velo de las fichas siempre oscuro (tinta al 15 %):** uno claro dejaba el texto neblina sobre terracota y agua por debajo de AA (3,4:1); el oscuro lo sube a más de 5:1.
- **Termómetro en cápsula clara y mercurio con salto de color:** el termómetro neblina se perdía sobre el vapor claro; la cápsula se lee sobre cualquier fondo. El mercurio no se mezcla de terracota a verde porque sale marrón.
- **Diseño:** portada del boceto B, termómetro fijo del A y bandas del B fundidas con vapor (velo, niebla con textura y gotas). Detalle en `DISENO.md`.
- **Paleta:** terracota `#A4472A`, agua fría `#2C6E6A`, vapor `#E6DED2`, bruma `#EADFD5`, neblina `#F4EEE4`, tinta `#231F1C`. Nada de verde con blanco como pareja principal (marca de bebidas Celsius).
