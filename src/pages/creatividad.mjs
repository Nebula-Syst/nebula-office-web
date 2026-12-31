import { art, byId, icon } from '../data.mjs';

const PANELS = ['photo-studio', 'vector-studio', 'video-studio', 'audio-studio', 'music-studio', '3d-studio'];

export default {
  path: '/creatividad/',
  title: 'Creatividad | Nebula Office',
  description: 'Foto, vídeo, dibujo vectorial, sonido, música y 3D: los seis estudios de Nebula Office.',
  className: 'creatividad',
  body: `<div class="ancho">
<h1>Hazlo tú</h1>
<p class="entrada">Foto, vídeo, dibujo, sonido, música y 3D. Seis estudios en la misma suite, en camino a Nebula Office.</p>
<div class="paneles">${PANELS.map((id) => `<article class="panel ${id}"><div class="lienzo">${art(`panel-${id}`)}</div><div class="rotulo">${icon(id, 44)}<div><h2><a href="/${id}/descargar/">${byId(id).name}</a></h2><p>${byId(id).desc}</p></div></div></article>`).join('\n')}</div>
<section class="cierre seccion"><h2>Y todavía hay más</h2><a class="boton" href="/apps/">Ver todas las apps</a></section>
</div>`,
};
