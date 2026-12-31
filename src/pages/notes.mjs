import { icon, shot } from '../data.mjs';

const task = (text, done) => `<li class="${done ? 'hecha' : ''}">${text}</li>`;

export default {
  path: '/notes/',
  nav: '/ofimatica/',
  title: 'Notes | Nebula Office',
  description: 'Un cuaderno libre donde escribes en cualquier punto de la página. Para Windows, macOS y Linux, sin cuentas.',
  className: 'ficha-notes',
  body: `<div class="ancho"><section class="pliego">
<p class="app">${icon('notes', 48, false)}Notes</p>
<h1>Escribe donde quieras</h1>
<p class="entrada">Haz clic en cualquier punto de la página y empieza. Notes no te pide que sigas el orden de los renglones.</p>
<a class="boton morado" href="/notes/descargar/">Descargar Notes</a>
<div class="apuntes">
<div><h2>Tareas que se marcan</h2><p>Y etiquetas para lo importante, las ideas o las dudas.</p><ul class="tareas">${task('Reservar la Alhambra', true)}${task('Billetes de tren', true)}${task('Avisar en el hotel', false)}</ul></div>
<div><h2>Dibujos a mano</h2><p>Con ratón, dedo o lápiz, encima o al lado del texto.</p><svg viewBox="0 -8 300 100" aria-hidden="true"><path d="M6 44c18-46 36-46 36 0s18 34 40-4 36-26 34 8 18 28 40-6 32-22 34 6 16 20 34-2 24-14 34 0 20 6 36-10" fill="none" stroke="#7a28d0" stroke-width="5" stroke-linecap="round"/></svg></div>
<div><h2>Tablas y cuentas</h2><p>Junto a imágenes, ecuaciones y grabaciones.</p><table><tbody><tr><th scope="row">Tren</th><td>96 €</td></tr><tr><th scope="row">Hotel</th><td>140 €</td></tr><tr><th scope="row">Comidas</th><td>90 €</td></tr></tbody></table></div>
</div></section>
<section class="seccion"><h2>Cuadernos, secciones y páginas</h2><p class="entrada">Ordena como en una libreta de anillas y busca en todo cuando no recuerdes dónde lo apuntaste.</p>
<figure>${shot('notes', 'Notes con el cuaderno Viaje a Granada: secciones a la izquierda y una página con tareas, una idea y una tabla de gastos')}<figcaption>Los menús están en inglés por ahora.</figcaption></figure></section>
<section class="seccion cierre"><div><h2>Tus notas viven en una carpeta</h2><p class="entrada">Sin cuenta y sin servidor. En Windows están aquí, y puedes hacer una copia cuando quieras:</p><p class="ruta"><code>%APPDATA%\\com.nebulasyst.office.notes\\notes</code></p></div>
<div class="bajar"><span>Windows, macOS y Linux</span><a class="boton" href="/notes/descargar/">Descargar Notes</a></div></section></div>`,
};
