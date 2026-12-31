import { apps, art } from '../data.mjs';

const office = apps.filter((a) => a.area === 'Ofimática');
const sheet = (a) => {
  return `<li><a class="hoja" href="/${a.id}/${a.ready ? '' : 'descargar/'}" style="--pliegue:${a.fold}">${art(`hoja-${a.id}`)}<strong>${a.name}</strong><span>${a.desc}</span><small${a.ready ? ' class="si"' : ''}>${a.ready ? 'Disponible' : 'En camino'}</small></a></li>`;
};

export default {
  path: '/ofimatica/',
  title: 'Ofimática | Nebula Office',
  description: 'Documentos, hojas de cálculo, presentaciones y notas. Las apps de Nebula Office para el trabajo de cada día.',
  className: 'ofimatica',
  body: `<div class="ancho">
<div class="titular"><h1>Lo de cada día, sobre la mesa</h1><p class="entrada">Documentos, hojas, presentaciones y notas. Nueve apps que se reparten el trabajo de una oficina.</p></div>
<ul class="mesa">${office.map(sheet).join('\n')}</ul>
<section class="cierre seccion"><h2>Notes y Mark ya se pueden descargar</h2><div class="botones"><a class="boton" href="/notes/descargar/">Descargar Notes</a><a class="boton" href="/mark/descargar/">Descargar Mark</a></div></section>
</div>`,
};
