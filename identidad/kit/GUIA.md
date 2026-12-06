# Baños Celsius · Guía de uso del logo

Negocio ficticio para portfolio: baño de vapor y sauna de barrio en Valencia.

## La idea

El símbolo de grado (°) medio sumergido. Arriba, el aro en terracota es el calor y el vapor; abajo, la franja verde azulada es el agua fría. Donde el aro entra en el agua se recorta en blanco, como su reflejo. Lema: *de 4 a 90 grados* (piscina fría, piscina caliente a 42 °C y sauna).

## Versiones

| Archivo | Cuándo |
|---|---|
| `horizontal-dos-tintas.svg` | Versión principal: cabecera de la web, firma, cartelería |
| `vertical-dos-tintas.svg` | Formatos cuadrados o verticales: redes, portada, bolsa |
| `simbolo-dos-tintas.svg` | El símbolo solo, cuando el nombre ya aparece cerca |
| `simbolo-pequeno*.svg` | Por debajo de 32 px (favicon): aro más grueso y huecos más anchos |
| `*-negro.svg` / `*-black.svg` | Impresión a una tinta |
| `*-mono-a4472a.svg` | Una tinta en terracota |
| `simbolo-negativo.svg`, `horizontal-negativo.svg` | Sobre fondo oscuro (aro algo más fino para compensar el brillo) |
| `logotipo-solo.svg` | Solo el nombre, cuando no cabe el símbolo |
| `web/` | favicon, iconos de app, `site.webmanifest` y el fragmento para el `<head>` |

## Color

| Nombre | HEX | RGB | Uso | Contraste sobre Neblina |
|---|---|---|---|---|
| Terracota | `#A4472A` | 164 71 42 | Aro del símbolo, acentos, botones | 5,18 : 1 |
| Agua fría | `#2C6E6A` | 44 110 106 | Franja del símbolo, enlaces secundarios | 5,13 : 1 |
| Tinta | `#231F1C` | 35 31 28 | Texto y fondos oscuros | 14,17 : 1 |
| Neblina | `#F4EEE4` | 244 238 228 | Fondo general | — |

Los cuatro pasan AA para texto normal (4,5 : 1) sobre Neblina y sobre blanco.

## Tipografía

El logotipo y el lema usan **Fraunces** (licencia OFL) en peso 400, regular y cursiva, con el tamaño óptico ajustado al cuerpo de cada texto. En los SVG del kit van **convertidos a trazos**, así que se ven igual sin la fuente instalada. La web usa la misma Fraunces para titulares y números.

Las diapositivas de `diapositivas/` y `presentacion.html` son de la presentación de conceptos y siguen en Georgia: no se usan como logo.

## Espacio de respeto y tamaños mínimos

- Alrededor del logo, deja libre como mínimo **la altura de la franja de agua** del símbolo.
- Símbolo: 16 px mínimo, con la versión pequeña por debajo de 32 px.
- Horizontal: 140 px de ancho mínimo; por debajo, usa solo el símbolo. El lema se puede quitar por debajo de 240 px.

## Fondos

- Bien: Neblina, blanco, Tinta (versión en negativo), fotos oscuras y uniformes (versión en negativo).
- Mal: terracota o verde azulado de fondo con el símbolo a dos tintas, fotos con mucho detalle.

## Usos incorrectos

- Cambiar los colores de arriba y abajo (el calor va arriba y el agua abajo).
- Rellenar el recorte blanco del aro dentro del agua.
- Deformar, girar o añadir sombras, degradados o contornos.
- Ondular la línea del agua (es recta a propósito: se lee mejor pequeña y evita el tópico de spa).
- Usar verde y blanco como pareja principal (se parecería a la marca de bebidas Celsius).

## Comprobaciones hechas

- Auditoría SVG: 100/100 en el símbolo principal y a dos tintas, 99/100 en el pequeño (sin texto vivo, sin filtros, una o dos tintas).
- Revisado a 16, 24, 32 y 64 px, en negativo y en maquetas (rótulo, web, tarjeta regalo, bolsa, perfil social y pestaña).
- No hay búsqueda de marcas registradas: al ser un negocio ficticio, no hace falta; si algún día fuese real, sí.

## Próximo

Bocetos de la landing con esta identidad. La línea del agua del símbolo puede ser la base de la animación con el scroll.
