import { icon, shot } from '../data.mjs';

const m = (t) => `<i>${t}</i>`;
const KEYS = [['Ctrl K', 'Buscar documentos y comandos'], ['Ctrl 1, 2, 3', 'Editar, dividir o leer'], ['Ctrl .', 'Quedarte solo con el texto'], ['Ctrl P', 'Imprimir o guardar en PDF']];
// A la izquierda, el Markdown; a la derecha, lo mismo ya con formato. El primero es decorativo.
const band = (source, result) => `<section class="franja"><pre aria-hidden="true">${source}</pre><div>${result}</div></section>`;

export default {
  path: '/mark/',
  nav: '/ofimatica/',
  title: 'Mark | Nebula Office',
  description: 'Un editor de Markdown que enseña el resultado mientras tecleas. Para Windows, Linux y Android, sin cuentas.',
  className: 'ficha-mark',
  body: `${band(`${m('# ')}Escribe a la izquierda,
lee a la derecha

Mark es un editor de Markdown que
enseña el resultado ${m('**')}mientras
tecleas${m('**')}.

${m('[')}Descargar Mark${m('](descargar)')}`, `<p class="app">${icon('mark', 44, false)}Mark</p><h1>Escribe a la izquierda, lee a la derecha</h1><p>Mark es un editor de Markdown que enseña el resultado <strong>mientras tecleas</strong>.</p><a class="boton" href="/mark/descargar/">Descargar Mark</a>`)}
${band(`${m('## ')}Archivos normales

Tus documentos son ${m('`.md`')} en tu
carpeta de Documentos.

${m('- [x] ')}Se abren con cualquier editor
${m('- [x] ')}Las imágenes van al lado
${m('- [ ] ')}Crear una cuenta`, `<h2>Archivos normales</h2><p>Tus documentos son <code>.md</code> en tu carpeta de Documentos.</p><ul class="tareas"><li class="hecha">Se abren con cualquier editor</li><li class="hecha">Las imágenes van al lado</li><li>Crear una cuenta</li></ul>`)}
<div class="muestra"><div class="ancho">${shot('mark', 'Mark con el documento de bienvenida: índice a la izquierda, texto en Markdown en el centro y vista previa a la derecha')}</div></div>
${band(`${m('## ')}Sin levantar las manos

${m('| ')}Atajo${m(' | ')}Qué hace${m(' |')}
${m('| --- | --- |')}
${KEYS.map(([k, t]) => `${m('| ')}${k}${m(' | ')}${t}${m(' |')}`).join('\n')}`, `<h2>Sin levantar las manos</h2><table><tbody>${KEYS.map(([k, t]) => `<tr><th scope="row">${k}</th><td>${t}</td></tr>`).join('')}</tbody></table>`)}
${band(`${m('> ')}Windows, Linux, Android y web.
${m('> ')}Todavía no hay versión para macOS.`, '<h2>Windows, Linux, Android y web</h2><p>Todavía no hay versión para macOS.</p><a class="boton" href="/mark/descargar/">Descargar Mark</a>')}`,
};
