// Genera la web en dist/. Sin dependencias.
import { cp, mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
export const SITE = 'https://office.nebulasyst.com';

export async function build() {
  const dist = new URL('dist/', root);
  await rm(dist, { recursive: true, force: true });
  await cp(new URL('public/', root), dist, { recursive: true });
  await cp(new URL('src/styles.css', root), new URL('styles.css', dist));
  await cp(new URL('src/js/', root), new URL('js/', dist), { recursive: true });
  const { layout } = await import('../src/layout.mjs');
  const paths = [];
  for (const file of (await readdir(new URL('src/pages/', root))).sort()) {
    const page = (await import(`../src/pages/${file}`)).default;
    const target = new URL(page.path === '/404' ? '404.html' : `.${page.path}index.html`, dist);
    await mkdir(new URL('./', target), { recursive: true });
    await writeFile(target, layout(page, SITE));
    if (page.path !== '/404') paths.push(page.path);
  }
  await writeFile(new URL('robots.txt', dist), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
  await writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
  return paths;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(`${(await build()).length} páginas en dist/`);
