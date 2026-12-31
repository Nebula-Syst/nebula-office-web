// Lee la última versión publicada de cada app y la guarda en data/releases.json.
import { writeFile } from 'node:fs/promises';

const APPS = {
  notes: {
    repo: 'Nebula-Syst/nebula-office-notes',
    files: [
      ['windows', 'Instalador', 'Windows de 64 bits', /windows-x64-setup\.exe$/],
      ['macos', 'Imagen .dmg', 'Intel y Apple Silicon', /\.dmg$/],
      ['linux', 'AppImage', 'Se actualiza sola', /\.AppImage$/],
      ['linux', 'Paquete .deb', 'Debian y Ubuntu', /\.deb$/],
    ],
  },
  mark: {
    repo: 'Nebula-Syst/nebula-office-mark',
    files: [
      ['windows', 'Instalador', 'Windows de 64 bits', /x64-setup\.exe$/],
      ['linux', 'AppImage', 'Se actualiza sola', /\.AppImage$/],
      ['linux', 'Paquete .deb', 'Debian y Ubuntu', /\.deb$/],
      ['linux', 'Paquete .rpm', 'Fedora y openSUSE', /\.rpm$/],
      ['android', 'APK', 'Android de 64 bits', /android\.apk$/],
    ],
  },
};

const out = {};
for (const [id, { repo, files }] of Object.entries(APPS)) {
  const headers = { accept: 'application/vnd.github+json', 'user-agent': 'nebula-office-web' };
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers });
  if (!res.ok) throw new Error(`${repo}: GitHub responde ${res.status}`);
  const release = await res.json();
  out[id] = {
    version: release.tag_name.replace(/^v/, ''),
    files: files.map(([os, kind, note, pattern]) => {
      const asset = release.assets.find((a) => pattern.test(a.name));
      if (!asset) throw new Error(`${repo} ${release.tag_name}: falta el archivo de ${os} (${kind})`);
      return { os, kind, note, size: asset.size, url: asset.browser_download_url };
    }),
  };
  console.log(id, out[id].version);
}
await writeFile(new URL('../data/releases.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
