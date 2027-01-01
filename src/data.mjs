import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const json = (name) => JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url), 'utf8'));
export const apps = json('apps');
export const releases = json('releases');
export const areas = [...new Set(apps.map((a) => a.area))];
export const ready = apps.filter((a) => a.ready);
export const pending = apps.filter((a) => !a.ready);
export const byId = (id) => {
  const app = apps.find((a) => a.id === id);
  if (!app) throw new Error(`No existe la app «${id}»`);
  return app;
};
export const art = (name) => readFileSync(new URL(`art/${name}.svg`, import.meta.url), 'utf8').trim();
/** Los dos colores del icono, para teñir la página de cada app. */
export const colors = (id) => [...readFileSync(new URL(`../public/iconos/${id}.svg`, import.meta.url), 'utf8').matchAll(/stop-color="(#\w+)"/g)].map((m) => m[1]);
export const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** El icono acompaña siempre al nombre escrito, por eso no lleva texto alternativo. */
export const icon = (id, size, lazy = true) => `<img src="/iconos/${id}.svg" width="${size}" height="${size}" alt=""${lazy ? ' loading="lazy"' : ''}>`;
/** La dirección cambia con la imagen: así nadie ve una captura antigua guardada en caché. */
const mark = (path) => createHash('sha256').update(readFileSync(new URL(`../public${path}`, import.meta.url))).digest('hex').slice(0, 8);
export const shot = (name, alt, lazy = true) => `<img class="captura" src="/capturas/${name}.webp?v=${mark(`/capturas/${name}.webp`)}" width="1920" height="1200" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ''}>`;
