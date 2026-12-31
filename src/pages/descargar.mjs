// Una vista de descarga por app, en /<app>/descargar/.
import { apps, byId, colors, esc, icon, pending, ready, releases } from '../data.mjs';

const SYSTEMS = { windows: 'Windows', macos: 'macOS', linux: 'Linux', android: 'Android' };
const FIRST = {
  windows: ['Windows puede decir que no conoce al editor, porque el instalador aún no está firmado.', 'Pulsa «Más información» y después «Ejecutar de todas formas».'],
  macos: ['La app aún no está firmada por Apple, así que macOS la bloqueará la primera vez.', 'Ábrela desde Ajustes del Sistema, en Privacidad y seguridad, con «Abrir igualmente».'],
  linux: ['Para usar el AppImage, dale permiso de ejecución y ábrelo.'],
  android: ['El teléfono te pedirá permiso para instalar apps desde el navegador.'],
};
const EXTRA = {
  notes: {
    linux: 'El paquete .deb no se actualiza solo: vuelve aquí para la siguiente versión.',
    after: [
      ['Se actualiza sola', 'Descarga la versión nueva y la instala al cerrarse, salvo con el paquete .deb. Puedes desactivarlo en la app.'],
      ['Sin cuenta', 'La abres y escribes. Tus notas se quedan en tu equipo.'],
      ['En inglés, por ahora', 'Los menús todavía no están en español. Tus notas, en el idioma que quieras.'],
    ],
  },
  mark: {
    linux: 'Los paquetes .deb y .rpm no se actualizan solos: Mark te avisa y te trae a la descarga.',
    android: 'Mark avisa cuando hay versión nueva y te lleva a la descarga.',
    after: [
      ['Archivos .md normales', 'En el ordenador se guardan en Documentos, o en la carpeta que elijas. En Android, dentro de la app.'],
      ['Al día en Windows y con AppImage', 'Descarga la versión nueva y la instala al cerrarse. Se desactiva desde Ctrl K.'],
      ['También en tu servidor', 'Hay una versión web para alojarla tú, en <a href="https://github.com/Nebula-Syst/nebula-office-mark/releases/latest">su página de versiones</a>.'],
    ],
  },
};
const size = (bytes) => `${(bytes / 1e6).toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} MB`;
const list = (items) => new Intl.ListFormat('es').format(items);
const theme = (a) => { const [from, to] = colors(a.id); return `--app:${from};--app-2:${to};--pliegue:${a.fold}`; };

function available(a) {
  const { version, files } = releases[a.id];
  const systems = Object.keys(SYSTEMS).filter((os) => files.some((f) => f.os === os));
  const missing = Object.keys(SYSTEMS).filter((os) => !systems.includes(os)).map((os) => SYSTEMS[os]);
  const system = (os) => {
    const tips = [...FIRST[os], EXTRA[a.id][os]].filter(Boolean);
    return `<section class="sistema" id="${os}"><h2>${SYSTEMS[os]}</h2>
<ul class="archivos">${files.filter((f) => f.os === os).map((f) => `<li><div><strong>${f.kind}</strong><span>${f.note}, ${size(f.size)}</span></div><a class="boton" href="${f.url}" aria-label="Descargar ${a.name} para ${SYSTEMS[os]}, ${f.kind}">Descargar</a></li>`).join('')}</ul>
<div class="primera"><h3>La primera vez</h3>${tips.map((t) => `<p>${t}</p>`).join('')}</div></section>`;
  };
  return {
    path: `/${a.id}/descargar/`,
    nav: '/ofimatica/',
    title: `Descargar ${a.name} | Nebula Office`,
    description: `Descarga ${a.name} ${version} para ${list(systems.map((os) => SYSTEMS[os]))}. Gratis y sin cuenta.`,
    className: `bajar-app bajar-${a.id}`,
    style: theme(a),
    script: 'descargar',
    body: `<div class="ancho"><div class="bandeja">
<div class="presenta">${icon(a.id, 112, false)}<h1>Descargar ${a.name}</h1><p>Versión ${version}. ${a.desc}</p><a class="volver" href="/${a.id}/">Qué es ${a.name}</a></div>
<div class="elige"><div class="sistemas" id="sistemas" role="group" aria-label="Sistema operativo" hidden>${systems.map((os) => `<button type="button" data-os="${os}" aria-pressed="false">${SYSTEMS[os]}</button>`).join('')}</div>
<p class="aviso" id="aviso" hidden>${a.name} todavía no está en tu sistema. Estas son las versiones que hay.</p>
${systems.map(system).join('\n')}
<p class="falta">Todavía no hay versión para ${list(missing)}.</p></div>
</div>
<ul class="despues">${EXTRA[a.id].after.map(([t, d]) => `<li><h2>${t}</h2><p>${d}</p></li>`).join('')}</ul></div>`,
  };
}

function upcoming(a) {
  const siblings = apps.filter((b) => b.area === a.area && b !== a);
  return {
    path: `/${a.id}/descargar/`,
    nav: { Ofimática: '/ofimatica/', Creatividad: '/creatividad/', Finanzas: '/negocios/', Negocios: '/negocios/' }[a.area] ?? '/apps/',
    title: `${a.name} | Nebula Office`,
    description: `${a.name} todavía no se puede descargar. ${a.desc}`,
    hidden: true,
    className: 'bajar-app en-camino',
    style: theme(a),
    body: `<div class="ancho"><div class="espera"><div class="emblema" aria-hidden="true">${icon(a.id, 240, false)}</div>
<div><p class="estado">En camino</p><h1>${a.name}</h1><p class="entrada">${a.desc}${a.instead ? ` Para lo que ahora haces con ${esc(a.instead)}.` : ''}</p><p class="entrada">Todavía no se puede descargar. Cuando salga, estará en esta página.</p>
<div class="botones"><a class="boton" href="/apps/?area=Disponibles">Ver las disponibles</a></div></div></div>
${siblings.length ? `<section class="seccion"><h2>Más de ${a.area}</h2><ul class="pendientes">${siblings.map((b) => `<li><a href="/${b.id}/descargar/">${icon(b.id, 36)}${b.name}</a></li>`).join('')}</ul></section>` : ''}</div>`,
  };
}

for (const a of ready) if (!releases[a.id] || !EXTRA[a.id]) throw new Error(`Faltan los datos de descarga de ${byId(a.id).name}`);
export default [...ready.map(available), ...pending.map(upcoming)];
