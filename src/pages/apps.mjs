import { apps, areas, esc, icon } from '../data.mjs';

const card = (a) => {
  const inner = `${icon(a.id, 60)}<span><span class="nombre">${a.name}${a.ready ? ' <span class="pastilla">Disponible</span>' : ''}</span><span>${a.desc}</span>${a.instead ? `<small>En lugar de ${a.instead}</small>` : ''}</span>`;
  return `<li data-area="${a.area}"${a.ready ? ' data-lista' : ''} data-texto="${esc(`${a.name} ${a.area} ${a.desc} ${a.instead} ${a.search}`)}">${a.ready ? `<a href="/${a.id}/">${inner}</a>` : `<div>${inner}</div>`}</li>`;
};

export default {
  path: '/apps/',
  title: 'Todas las apps | Nebula Office',
  description: `Las ${apps.length} apps de Nebula Office, por áreas. Busca por nombre, por tarea o por el programa que usas ahora.`,
  className: 'catalogo',
  script: 'catalogo',
  body: `<div class="ancho">
<h1>¿Qué necesitas hacer?</h1>
<form role="search" id="filtro" hidden>
<label for="buscar">Busca por nombre, por tarea o por el programa que usas ahora</label>
<input id="buscar" type="search" placeholder="Excel, facturas…" autocomplete="off">
<div class="filtros" role="group" aria-label="Área">${['Todas', 'Disponibles', ...areas].map((name, i) => `<button type="button" aria-pressed="${i === 0}">${name}</button>`).join('')}</div>
</form>
<p class="cuenta"><span id="cuenta" role="status">${apps.length} apps</span>. Las que no dicen «Disponible» están en camino.</p>
<ul class="fichas">${apps.map(card).join('\n')}</ul>
<p id="nada" hidden>No hay ninguna app que encaje. Prueba con otra palabra o elige «Todas».</p>
</div>`,
};
