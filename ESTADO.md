# Estado

## Pendientes

- Los consejos de cada zona y «Paso N de 3 · …» del circuito son textos inventados para repasar.
- Probar en Safari el carril de tarjetas con teclado (flechas y scroll-snap) y con un lector de pantalla real.
- Probar en un dispositivo real con «reducir movimiento» activado (en las DevTools ya se ve bien: sin recorrido sticky y con el primer vapor fuera de la portada).
- Medir INP y fluidez del scroll en un móvil real (shader, tres canvas de vapor y ahora dos cintas). En traza de móvil emulado (CPU ×4, 4G lento) sobre el build: LCP 1,87 s y CLS 0 con Fraunces precargada (antes 1,6 s con Georgia). Lo que más pesa sigue siendo el CSS que bloquea el renderizado (~0,5 s).
- `esReserva` (`almacen.js`) solo comprueba tipos: acepta `personas` negativas o franjas inventadas desde `localStorage`, que alteran el aforo de la demo. Validar formato de fecha, franja en `FRANJAS` y personas entre 1 y el máximo, con test.
- Probar en un móvil real el final del tramo fijo de la portada (ScrollTrigger mide con `innerHeight` y el CSS con `svh`) y en un Safari 16, sin `@media (scripting)`.
- Repasar a mano el contenido inventado (precios, textos de zonas, opiniones, preguntas) si se quiere otro tono.
- En la primera vista previa de Vercel: comprobar que la CSP no bloquea nada (fuentes incluidas) y que `404.html` responde 404.
- Las diapositivas de `identidad/kit/diapositivas/` y `presentacion.html` siguen en Georgia (son de la presentación de conceptos).

## Decisiones

- **README para el escaparate de GitHub:** logo del kit (versión negativa en tema oscuro con `<picture>`), insignias en tinta y terracota y capturas en `docs/img/`, como los README del agente de citas y Shenron.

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
- **Cinta sin pausa:** se quitaron el botón «Pausa» y la pausa al pasar el ratón por decisión de diseño de Roberto, sabiendo que WCAG 2.2.2 pide poder parar lo que se mueve más de 5 s. Se mantiene que se pare con «reducir movimiento» y que sea `aria-hidden`.
- **Velo de las fichas siempre oscuro (tinta al 15 %):** uno claro dejaba el texto neblina sobre terracota y agua por debajo de AA (3,4:1); el oscuro lo sube a más de 5:1.
- **Termómetro en cápsula clara y mercurio con salto de color:** el termómetro neblina se perdía sobre el vapor claro; la cápsula se lee sobre cualquier fondo. El mercurio no se mezcla de terracota a verde porque sale marrón.
- **Diseño:** portada del boceto B, termómetro fijo del A y bandas del B fundidas con vapor (velo, niebla con textura y gotas). Detalle en `DISENO.md`.
- **Fraunces por npm (`@fontsource-variable/fraunces`)** y no descargada a mano: Vite la empaqueta con hash, sin pedir nada a terceros, y la precarga del HTML apunta al mismo archivo. Se usa el corte con eje de tamaño óptico (67 KB el latino).
- **Logo a trazos** con fontTools y uharfbuzz (para el kerning) en un venv temporal, fuera del proyecto. PNG de 1200 px renderizados con Edge sin interfaz.
- **CSS crítico sin meter en línea:** la CSP (`style-src 'self'`) lo bloquearía, y moverla a una `<meta>` con hash no compensa ~0,5 s en 4G lento con el LCP ya por debajo de 2,5 s.
- **Barra superior en cápsula, siempre visible** (Roberto prefiere que no se aparte al bajar), con la sección actual marcada (`aria-current`) por una píldora deslizante (`menu.js`).
- **Fundidos entre secciones con `border-image` en degradado** de nueve puntos en curva smoothstep (con pocos puntos en línea recta se veían escalones). El texto empieza cuando el fondo lleva cerca del 90 % de su color; en «Dónde», que acaba en agua, casi al final.
- **Fichas de las zonas compactas** (unos 450 px de alto a 900 px de pantalla) para que no toquen la niebla de arriba ni la de abajo.
- **`overflow-x: clip` en `main` y no en `body`:** en `body` se traslada al viewport y Chrome en Android ensancha igualmente la página por los aros decorativos.
- **GitHub Actions** (`check.yml`): `npm run check` en cada push a `develop` y en las PR a `main`.
- **`canonical` y `og:url` absolutos aunque haya `noindex`:** se dejan para el día que se quite el `noindex`; mientras, no cambian nada.
- **Servidor «build» de `.claude/launch.json` con `npm run preview:build`:** el lanzador no pasa los argumentos por una shell, así que `&&` no sirve ahí; el script compila y luego sirve, para no enseñar un `dist/` viejo.
- **Paleta:** terracota `#A4472A`, agua fría `#2C6E6A`, vapor `#E6DED2`, bruma `#EADFD5`, neblina `#F4EEE4`, tinta `#231F1C`. Nada de verde con blanco como pareja principal (marca de bebidas Celsius).
