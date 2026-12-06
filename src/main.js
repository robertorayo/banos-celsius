import { montarCarriles } from './carriles.js';
import { montarMenu } from './menu.js';
import { montarFormulario } from './reservas/formulario.js';

montarMenu();
montarFormulario();
montarCarriles();

// Las animaciones solo existen en la portada; las páginas legales comparten este archivo.
if (document.querySelector('.portada')) {
  const { montarAnimaciones } = await import('./animaciones.js');
  montarAnimaciones();
}
