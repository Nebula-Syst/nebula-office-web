import { esc } from './data.mjs';

const NAV = [['Apps', '/apps/'], ['Ofimática', '/ofimatica/'], ['Creatividad', '/creatividad/'], ['Negocios', '/negocios/']];

/** page: { path, title, description, nav?, className, style?, body, script?, hidden? } */
export const layout = (page, site) => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<meta name="theme-color" content="#060618">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:image" content="${site}/compartir.png">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_ES">
${page.path === '/404' || page.hidden ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${site}${page.path}">`}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fuentes/figtree-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
${page.script ? `<script type="module" src="/js/${page.script}.js"></script>\n` : ''}</head>
<body class="${page.className}"${page.style ? ` style="${page.style}"` : ''}>
<a class="saltar" href="#contenido">Ir al contenido</a>
<header class="cabecera ancho">
<a class="marca" href="/" aria-label="Nebula Office, inicio"><img src="/favicon.svg" width="34" height="34" alt=""><span><b>Nebula</b> Office</span></a>
<nav aria-label="Principal">${NAV.map(([name, href]) => `<a href="${href}"${page.path === href ? ' aria-current="page"' : page.nav === href ? ' class="dentro"' : ''}>${name}</a>`).join('')}</nav>
</header>
<main id="contenido">
${page.body}
</main>
<footer class="pie"><div class="ancho">
<p>Nebula Office, de Nebula Systems. Software libre con licencia AGPL v3.</p>
<p class="enlaces"><a href="https://github.com/Nebula-Syst/nebula-office-notes">Código de Notes</a> <a href="https://github.com/Nebula-Syst/nebula-office-mark">Código de Mark</a> <a href="https://github.com/Nebula-Syst/nebula-office-notes/blob/main/PRIVACY.md">Privacidad de Notes</a></p>
</div></footer>
</body>
</html>
`;
