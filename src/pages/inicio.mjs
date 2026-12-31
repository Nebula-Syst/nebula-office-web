import { apps, areas, byId, icon, shot } from '../data.mjs';

// Las apps giran en cuatro órbitas alrededor del logo: [cuántas, radio en % del ancho].
const RINGS = [[7, 17.5], [11, 26.5], [15, 35.5], [20, 44.5]];
const FIRST = ['documents', 'spreadsheet', 'notes', 'presentation', 'mark', 'whiteboard', 'pdf'];
const order = [...FIRST.map(byId), ...apps.filter((a) => !FIRST.includes(a.id))];
if (RINGS.reduce((n, [count]) => n + count, 0) !== apps.length) throw new Error('Las órbitas de la portada no cuadran con el número de apps');

let next = 0;
const dome = RINGS.map(([count, r]) => {
  const ring = `<span class="orbita" style="left:${50 - r}%;bottom:${4 - 2 * r}%;width:${2 * r}%;height:${4 * r}%"></span>`;
  return ring + Array.from({ length: count }, (_, i) => {
    const angle = Math.PI * (1 - (i + 0.5) / count);
    const x = 50 + r * Math.cos(angle);
    const y = 2 * r * Math.sin(angle) + 4;
    return `<span class="astro" style="left:${x.toFixed(2)}%;bottom:${y.toFixed(2)}%">${icon(order[next++].id, 64, false)}</span>`;
  }).join('');
}).join('\n');

const WORDS = { 8: 'Ocho', 9: 'Nueve', 10: 'Diez' };
const LANDING = { Ofimática: '/ofimatica/', Creatividad: '/creatividad/', Finanzas: '/negocios/', Negocios: '/negocios/' };
const index = areas.map((area) => `<div class="area"><h3>${LANDING[area] ? `<a href="${LANDING[area]}">${area}</a>` : area}</h3>
<ul>${apps.filter((a) => a.area === area).map((a) => `<li><a href="/${a.id}/${a.ready ? '' : 'descargar/'}">${icon(a.id, 34)}${a.name}</a></li>`).join('')}</ul></div>`).join('\n');

const card = (id, alt) => `<a class="lista" href="/${id}/">${shot(`${id}-dark`, alt)}<span class="nombre">${icon(id, 44)}${byId(id).name}</span><span>${byId(id).desc}</span></a>`;

export default {
  path: '/',
  title: 'Nebula Office: todo tu trabajo, una sola suite',
  description: `${apps.length} apps libres para escribir, calcular, diseñar, cobrar y organizarte. Notes y Mark ya se pueden descargar.`,
  className: 'inicio',
  body: `<section class="portada ancho">
<h1>Todo tu trabajo, <span class="degradado">una sola suite</span></h1>
<p>${apps.length} apps libres para escribir, calcular, diseñar, cobrar y organizarte. Dos ya se pueden descargar y las demás están en camino.</p>
<div class="botones"><a class="boton" href="/apps/">Ver todas las apps</a><a class="boton cristal" href="/apps/?area=Disponibles">Ver las disponibles</a></div>
</section>
<div class="cielo" aria-hidden="true"><div class="cupula">${dome}<img class="sol" src="/favicon.svg" width="160" height="160" alt=""></div></div>
<div class="suelo">
<section class="ancho seccion"><h2>${WORDS[areas.length] ?? areas.length} áreas, un mismo sitio</h2><p class="entrada">Instala solo las que necesites: cada app va por separado.</p>
${index}</section>
<section class="ancho seccion"><h2>Empieza ya con estas dos</h2><p class="entrada">Notes y Mark ya se pueden descargar. Las demás irán llegando.</p>
<div class="listas">${card('notes', 'Notes en modo oscuro, con una página sobre un viaje a Granada')}${card('mark', 'Mark en modo oscuro, con el texto en Markdown a la izquierda y el resultado a la derecha')}</div></section>
<section class="ancho seccion tuyo"><div><h2>Lo que haces es tuyo</h2><p class="entrada">Los documentos son archivos en tu ordenador. Una nube de Nebula podrá llegar más adelante, y siempre será opcional.</p></div>
<dl>${[['Cuentas de Nebula que crear', 'Ninguna'], ['Dónde se guarda', 'En tu equipo'], ['Código', 'Público'], ['Precio', 'Gratis']].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
</div>`,
};
