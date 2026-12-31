import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { apps, releases } from '../src/data.mjs';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const pages = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => [f, readFileSync(join(dist, f), 'utf8')]);
const all = (html, re) => [...html.matchAll(re)].map((m) => m[1]);

test('hay una página por ruta: siete propias, una de descarga por app y la de error', () => assert.equal(pages.length, 7 + apps.length + 1));

for (const [file, html] of pages) {
  test(`${file}: título, descripción y un solo h1`, () => {
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /<meta name="description" content="[^"]{15,}"/);
    assert.equal(all(html, /<(h1)[ >]/g).length, 1);
    assert.doesNotMatch(html, /undefined|\[object|NaN/);
  });
  test(`${file}: los enlaces y archivos internos existen`, () => {
    for (const url of all(html, /(?:href|src)="(\/[^"#?]*)/g)) {
      assert.ok(existsSync(join(dist, url.endsWith('/') ? `${url}index.html` : url)), `${file} apunta a ${url}`);
    }
  });
  test(`${file}: no carga nada de otros sitios`, () => {
    const loaded = [...all(html, /src="(https?:[^"]+)/g), ...all(html, /<link rel="(?:stylesheet|preload|icon)" href="(https?:[^"]+)/g)];
    assert.deepEqual(loaded, []);
  });
  test(`${file}: las imágenes llevan alt y medidas`, () => {
    for (const img of all(html, /(<img [^>]+>)/g)) assert.match(img, /width="\d+" height="\d+" alt="/, img);
  });
}

test('cada app tiene icono y sale en el catálogo', () => {
  const catalog = readFileSync(join(dist, 'apps/index.html'), 'utf8');
  assert.equal(new Set(apps.map((a) => a.id)).size, apps.length);
  for (const a of apps) {
    assert.ok(existsSync(join(dist, `iconos/${a.id}.svg`)), a.id);
    assert.ok(catalog.includes(`/iconos/${a.id}.svg`), a.id);
  }
});

test('solo se ofrecen descargas de apps publicadas', () => {
  assert.deepEqual(apps.filter((a) => a.ready).map((a) => a.id).sort(), Object.keys(releases).sort());
  for (const [id, { version, files }] of Object.entries(releases)) {
    const html = readFileSync(join(dist, `${id}/descargar/index.html`), 'utf8');
    const offered = all(html, /href="(https:[^"]+\/releases\/download\/[^"]+)/g);
    assert.deepEqual(offered.sort(), files.map((f) => f.url).sort(), 'cada app ofrece solo sus archivos');
    for (const f of files) {
      assert.ok(f.url.startsWith('https://github.com/Nebula-Syst/') && f.url.includes(`/v${version}/`), f.url);
    }
  }
});

test('las apps en camino tienen su vista, sin nada que descargar', () => {
  for (const a of apps.filter((x) => !x.ready)) {
    const html = readFileSync(join(dist, `${a.id}/descargar/index.html`), 'utf8');
    assert.ok(html.includes('En camino') && html.includes(`<h1>${a.name}</h1>`), a.id);
    assert.doesNotMatch(html, /releases\/download/);
    assert.match(html, /name="robots" content="noindex"/);
  }
});
