---
version: alpha
name: "Baños Celsius"
description: "Landing de un baño de vapor y sauna de barrio en Valencia (negocio ficticio para portfolio): sobria en la portada, húmeda y cálida en el recorrido de 42 °C a 4 °C y a 90 °C."
colors:
  primary: "#A4472A"
  secondary: "#2C6E6A"
  neutral: "#E6DED2"
  mist: "#EADFD5"
  background: "#F4EEE4"
  text: "#231F1C"
typography:
  display:
    fontFamily: "Fraunces Variable, Georgia, serif"
    fontSize: clamp(88px, 14vw, 200px)
    fontWeight: 400
    lineHeight: 0.8
    letterSpacing: -0.04em
  h1:
    fontFamily: "Fraunces Variable, Georgia, serif"
    fontSize: clamp(40px, 7vw, 104px)
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: 0em
  label:
    fontFamily: "system-ui, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "system-ui, 'Segoe UI', sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: 0px
  full: 999px
spacing:
  sm: 12px
  md: 24px
  lg: clamp(24px, 4vw, 56px)
motion:
  base:
    duration: 250ms
    timingFunction: ease-out
  scroll:
    duration: "ligado al scroll (scrub)"
    timingFunction: linear
components:
  button-primary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 16px 26px
  button-outline:
    backgroundColor: transparent
    textColor: "{colors.text}"
    borderColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 9px 18px
---

## Overview

Parte del boceto B, «Línea de flotación» (estilo Minimalism & Swiss del catálogo), para la portada y las bandas de color, y del boceto A, «Editorial cálido», para el termómetro fijo. La portada es el propio logo convertido en página. El circuito se lee como un recorrido de temperatura con vapor entre zonas. Debe sentirse húmedo, cálido y de barrio, nunca un spa genérico.

## Colors

- **Terracota `#A4472A`**: el calor. Aro de la portada, banda de 42 °C y acentos.
- **Agua fría `#2C6E6A`**: el agua. Bloque inferior de la portada y banda de 4 °C.
- **Vapor `#E6DED2`**: la sauna. Banda de 90 °C.
- **Bruma `#EADFD5`**: color base bajo cada transición de vapor, para que la mezcla terracota-verde no salga marrón.
- **Neblina `#F4EEE4`**: fondo general, texto sobre las bandas oscuras y botón principal.
- **Tinta `#231F1C`**: texto sobre fondos claros.

Contraste comprobado sobre Neblina: terracota 5,18 : 1, agua 5,13 : 1, tinta 14,17 : 1 (todos pasan AA). Neblina sobre terracota o sobre agua da lo mismo, porque el contraste es simétrico.

## Typography

- Titulares y números: Fraunces variable (OFL), servida desde la propia web con `@fontsource-variable/fraunces` y precargada. Usa el eje de tamaño óptico: los números de las bandas van fijos en `opsz` 40 porque con el máximo los trazos finos se pierden sobre el color.
- Texto, etiquetas y botones: `system-ui`.
- Los números de temperatura son el elemento gráfico principal de cada banda.

## Layout

- Portada a pantalla completa con la línea de flotación al 58 % de la altura: el aro queda arriba y el bloque de agua abajo, con el titular y el botón «Reservar una franja».
- Circuito en dos columnas: el termómetro a la izquierda, con un ancho de `clamp(56px, 9vw, 140px)`, y las bandas a la derecha, con el número grande y el texto de cada zona al lado.
- Cada banda ocupa al menos el alto de la pantalla (`100svh`): el número a un lado y, al otro, una ficha de cristal empañado con el paso del circuito, el texto, cuánto tiempo, qué va después y un consejo. Detrás del número, el aro del logo muy tenue con parallax.
- Entre el circuito y el resto, dos cintas inclinadas en sentidos opuestos que se abren en V sin taparse (la separación crece con el ancho de pantalla para que la oscura nunca corte el texto de la terracota) y corren en sentidos contrarios: la oscura con el lema y las temperaturas, la terracota en cursiva con los pasos del circuito. Las frases alternan relleno y contorno y el separador es el símbolo del logo.
- Secciones de abajo a todo el ancho, fundidas con la anterior por un degradado largo de nueve puntos en curva smoothstep en su parte de arriba (de terracota a agua pasando por la bruma), cada una con un color de la paleta: masajes en bruma con tarjetas, tarifas en tinta con el circuito destacado en terracota, reserva en un panel con sombra desplazada en agua, opiniones en terracota, «Dónde» en agua y preguntas en neblina con un + que gira. Las tarjetas son un carril deslizable en móvil.
- En móvil, el número va encima del texto y el termómetro se estrecha y pierde sus marcas. El menú se despliega en un panel redondeado bajo la cápsula.

## Elevation & Depth

Diseño plano. La profundidad la da el vapor: un velo esmerilado (`backdrop-filter: blur`), una niebla con textura de ruido y gotas de condensación con brillo y sombra propios.

## Shapes

Esquinas rectas en botones y recuadros del contenido. Son redondas el aro del °, el termómetro y la barra superior, que es una cápsula como el termómetro (con su menú, su botón «Reservar» y la etiqueta del paso de cada ficha).

## Motion

- **Portada:** shader de agua solo bajo la línea de flotación. Con el scroll, la línea del agua sube hasta cubrir el aro y da paso al circuito.
- **Termómetro (efecto principal):** fijo mientras se recorre el circuito, dentro de una cápsula clara con sombra para leerse sobre cualquier fondo, también sobre el vapor. El mercurio sube y baja ligado al scroll (42 → 4 → 90) con la lectura en grados debajo; es terracota y salta a verde agua por debajo de 23°, sin mezclar los dos colores.
- **Entradas:** las fichas entran por partes (cristal, número, icono que se dibuja, texto en cascada y barras de tiempo que se llenan). Los titulares de las secciones suben por líneas desde una ranura (SplitText). Los bloques de abajo suben y aparecen una vez, en cascada.
- **Cinta:** en bucle continuo, sin pausa ni al pasar el ratón (decisión de diseño); solo se para con movimiento reducido.
- **Barra superior:** siempre visible; una píldora oscura se desliza hasta la sección en la que estás y una línea fina marca lo leído.
- **Números:** cuentan hasta su temperatura al aparecer.
- **Vapor:** la niebla se desplaza muy despacio de lado. De vez en cuando, una gota gorda resbala y deja un rastro.
- **Rendimiento:** niebla y gotas en `canvas` o WebGL, nunca un elemento HTML por gota. El número de gotas depende del ancho de la pantalla.
- **`prefers-reduced-motion`:** termómetro quieto en su posición, números ya escritos, niebla y gotas estáticas, sin shader animado, cinta quieta y titulares sin partir.

## Voice & Content Strategy

- Tono cercano, de barrio, sin jerga de spa.
- Lema: «de 4 a 90 grados».
- Botones: «Reservar», «Reservar una franja».
- Textos de cada zona, fotos y precios: [pendiente: textos reales; nada de cifras inventadas fuera de las temperaturas y el aforo]
- Mensajes de reserva: [pendiente: textos para franja llena, reserva hecha y error de validación]

## Components

- **Botón principal:** fondo neblina, texto tinta y esquinas rectas. [pendiente: estado hover y foco visible]
- **«Reservar» de la barra:** píldora terracota con flecha; pasa a tinta al pasar por encima.
- **Barra superior:** cápsula flotante de 58 px separada 12 px de los bordes, neblina translúcida con desenfoque y sombra.
- **Ficha de zona:** número del paso en contorno saliendo por la esquina, icono de línea con vaho que sube, etiqueta del paso en píldora, barra de minutos sobre 12 y consejo en caja propia.
- **Termómetro:** cápsula neblina translúcida de 76 px (40 px en móvil), tubo de 10 px, bulbo de 28 px, marcas de 90°, 42° y 4° en su sitio real de la escala y lectura en Georgia.

## Do's and Don'ts

- Sí: el blanco del vapor siempre en medio de cada cambio de color, con textura y gotas. Nunca una franja plana.
- Sí: la línea del agua recta, igual que en el logo.
- No: degradado directo de terracota a verde azulado, porque en la mitad sale marrón grisáceo.
- No: cortes duros entre bandas.
- No: regueros largos y rígidos en las gotas, porque parecen lluvia o palitos.
- No: shader a pantalla completa en tonos terracota (era el boceto A); en la portada se descartó.
- No: verde con blanco como pareja principal, para no parecerse a la marca de bebidas Celsius.
