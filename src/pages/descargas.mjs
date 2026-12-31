import { byId, icon, pending, ready, releases } from '../data.mjs';

const SYSTEMS = [
  ['windows', 'Windows', ['Windows puede decir que no conoce al editor, porque los instaladores aún no están firmados.', 'Pulsa «Más información» y después «Ejecutar de todas formas».']],
  ['macos', 'macOS', ['La app aún no está firmada por Apple, así que macOS la bloqueará la primera vez.', 'Ábrela desde Ajustes del Sistema, en Privacidad y seguridad, con «Abrir igualmente».']],
  ['linux', 'Linux', ['Para usar el AppImage, dale permiso de ejecución y ábrelo.', 'El .deb y el .rpm no se actualizan solos: vuelve aquí para la siguiente versión.']],
  ['android', 'Android', ['El teléfono te pedirá permiso para instalar apps desde el navegador.', 'Mark avisa cuando hay versión nueva y te lleva a la descarga.']],
];
const size = (bytes) => `${(bytes / 1e6).toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} MB`;

const card = (id, os, osName) => {
  const { version, files } = releases[id];
  const mine = files.filter((f) => f.os === os);
  return `<section class="descarga"><header>${icon(id, 72, false)}<div><h3>${byId(id).name}</h3><p>Versión ${version}</p></div></header>
${mine.length ? `<ul>${mine.map((f) => `<li><div><strong>${f.kind}</strong><span>${f.note}, ${size(f.size)}</span></div><a class="boton" href="${f.url}" aria-label="Descargar ${byId(id).name} para ${osName}, ${f.kind}">Descargar</a></li>`).join('')}</ul>` : `<p class="falta">Todavía no está en ${osName}.</p>`}</section>`;
};

export default {
  path: '/descargas/',
  title: 'Descargas | Nebula Office',
  description: 'Descarga las apps de Nebula Office para Windows, macOS, Linux y Android.',
  className: 'descargas',
  script: 'descargas',
  body: `<div class="ancho">
<h1>¿Qué sistema usas?</h1>
<div class="sistemas" id="sistemas" role="group" aria-label="Sistema operativo" hidden>${SYSTEMS.map(([os, name]) => `<button type="button" data-os="${os}" aria-pressed="false">${name}</button>`).join('')}</div>
${SYSTEMS.map(([os, name, tips]) => `<section class="sistema" id="${os}"><h2>${name}</h2><div class="tarjetas">${ready.map((a) => card(a.id, os, name)).join('')}</div>
<div class="primera"><h3>La primera vez en ${name}</h3><div>${tips.map((t) => `<p>${t}</p>`).join('')}</div></div></section>`).join('\n')}
<p class="nota">Mark también tiene versión web para alojarla tú: está en <a href="https://github.com/Nebula-Syst/nebula-office-mark/releases/latest">su página de versiones</a>.</p>
<section class="seccion"><h2>En camino</h2><p class="entrada">Otras ${pending.length} apps de la suite que todavía no se pueden descargar.</p>
<ul class="pendientes">${pending.map((a) => `<li>${icon(a.id, 36)}${a.name}</li>`).join('')}</ul></section>
</div>`,
};
