<p align="center">
  <a href="https://banos-celsius.vercel.app">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="identidad/kit/horizontal-negativo.svg">
      <img src="identidad/kit/horizontal-dos-tintas.svg" alt="Baños Celsius" width="420">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://github.com/robertorayo/banos-celsius/actions/workflows/check.yml"><img src="https://github.com/robertorayo/banos-celsius/actions/workflows/check.yml/badge.svg?branch=develop" alt="Check"></a>
  <img src="https://img.shields.io/badge/HTML5-231f1c?style=flat-square&logo=html5&logoColor=f4eee4" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS-231f1c?style=flat-square&logo=css&logoColor=f4eee4" alt="CSS">
  <img src="https://img.shields.io/badge/JavaScript-231f1c?style=flat-square&logo=javascript&logoColor=f4eee4" alt="JavaScript">
  <img src="https://img.shields.io/badge/GSAP-231f1c?style=flat-square&logo=greensock&logoColor=f4eee4" alt="GSAP">
  <img src="https://img.shields.io/badge/WebGL-231f1c?style=flat-square&logo=webgl&logoColor=f4eee4" alt="WebGL">
  <img src="https://img.shields.io/badge/Vite-231f1c?style=flat-square&logo=vite&logoColor=f4eee4" alt="Vite">
  <img src="https://img.shields.io/badge/Vercel-231f1c?style=flat-square&logo=vercel&logoColor=f4eee4" alt="Vercel">
</p>

<p align="center">
  <a href="https://banos-celsius.vercel.app"><img src="https://img.shields.io/badge/Ver_la_web-banos--celsius.vercel.app-a4472a?style=for-the-badge&labelColor=231f1c" alt="Ver la web"></a>
</p>

<p align="center">
  <i>Web de un baño de vapor y sauna de barrio en València.<br>
  De 4 a 90 grados: piscina caliente, piscina fría y sauna en un circuito de 90 minutos.</i>
</p>

> [!NOTE]
> Baños Celsius es un negocio inventado para mi portfolio: los precios, las opiniones y la dirección son de ejemplo, y la reserva no se envía a ningún sitio. Por eso la web no se indexa en buscadores.

<p align="center">
  <img src="docs/img/portada.jpg" alt="Portada de Baños Celsius: fondo verde azulado con el agua en movimiento, el símbolo del grado medio sumergido en terracota y el titular «De 4 a 90 grados»." width="100%">
</p>

## Qué tiene

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>🌊 Agua en la portada</h4>
      Un shader propio en WebGL dibuja el agua bajo la línea de flotación: oleaje, cáusticas y el aro del logo refractado bajo la superficie. La portada se queda fija un tramo con <code>position: sticky</code> mientras GSAP mueve el agua con el scroll. Sin WebGL, el agua se queda plana y quieta.
    </td>
    <td width="50%" valign="top">
      <h4>🌡️ El circuito, paso a paso</h4>
      Piscina caliente a 42 °C, piscina fría a 4 °C y sauna a 90 °C, cada una con su ficha, su tiempo y un consejo. Un termómetro fijo en el lateral sigue la temperatura de la zona en la que estás, y el vapor se dibuja en canvas 2D.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h4>📅 Reserva de franjas</h4>
      Franjas de 90 minutos con aforo de 12 personas, hasta 6 por reserva y 30 días de antelación; los lunes cierra. La reserva se simula en el navegador con <code>localStorage</code> y la ocupación de ejemplo sale de un hash de la fecha y la franja, así que la demo es siempre igual.
    </td>
    <td valign="top">
      <h4>💶 Tarifas, masajes y bonos</h4>
      Los precios viven en un solo archivo y en céntimos (enteros). Vite los escribe en el HTML al compilar, así que se leen como texto aunque no cargue el JavaScript.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h4>♿ Accesibilidad</h4>
      Carriles de tarjetas que se recorren con el teclado, barra superior con la sección actual marcada (<code>aria-current</code>), contraste AA en los textos y una versión sin recorridos para <code>prefers-reduced-motion</code>.
    </td>
    <td valign="top">
      <h4>🔒 Cabeceras de seguridad</h4>
      CSP estricta (<code>'self'</code> en scripts, estilos y fuentes), HSTS, <code>nosniff</code> y <code>Permissions-Policy</code> en <a href="vercel.json"><code>vercel.json</code></a>. La fuente Fraunces se sirve desde el propio dominio, sin pedir nada a terceros.
    </td>
  </tr>
</table>

<p align="center">
  <img src="docs/img/circuito.jpg" alt="Sección del circuito: fondo terracota con «42°» en grande, el termómetro en el lateral y la ficha de la piscina caliente con su tiempo, la siguiente zona y un consejo." width="100%">
</p>

## Identidad

El logo es el símbolo de grado medio sumergido: el aro en terracota es el calor y la franja verde azulada, el agua fría. El kit con todas las versiones, los colores y el uso está en [`identidad/kit/GUIA.md`](identidad/kit/GUIA.md), y la dirección visual de la web en [`DISENO.md`](DISENO.md).

| Terracota | Agua fría | Vapor | Neblina | Tinta |
|---|---|---|---|---|
| `#A4472A` | `#2C6E6A` | `#E6DED2` | `#F4EEE4` | `#231F1C` |

## Tecnología

HTML, CSS y JavaScript sin framework. Vite compila y GSAP (con ScrollTrigger) mueve el agua y las entradas de las secciones. El shader del agua y el vapor están hechos a mano, sin librerías.

```
*.html                página principal, aviso legal, privacidad, cookies y 404
src/portada/agua.js   shader de agua en WebGL
src/circuito/vapor.js vapor en canvas 2D
src/reservas/         aforo, guardado en el navegador y formulario
src/datos/            datos del negocio y precios en céntimos
tests/                tests con node:test (aforo, guardado y dinero)
identidad/kit/        logo, colores y guía de uso
```

Las reglas de la reserva con umbral (aforo, personas por reserva, antelación, longitud del nombre y del correo) tienen tests justo por debajo, en el valor exacto y justo por encima del límite. GitHub Actions pasa `npm run check` (tests y build) en cada push a `develop` y en las pull requests a `main`.

## Ejecutar en local

Hace falta Node.js 22.

```bash
npm install
npm run dev      # servidor de desarrollo
npm run check    # tests y build
```

## Despliegue

Vercel: `main` es producción en [banos-celsius.vercel.app](https://banos-celsius.vercel.app) y `develop` genera vistas previas.
