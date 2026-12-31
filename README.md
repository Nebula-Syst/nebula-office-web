# Nebula Office Web

La web de Nebula Office: presenta la suite completa y enlaza las descargas de las apps publicadas. Va en `office.nebulasyst.com`.

HTML estático, sin dependencias ni servicios externos: las tipografías, los iconos y las capturas van en la propia web.

```sh
npm run dev        # http://localhost:5240, se reconstruye al guardar
npm run build      # genera dist/
npm test           # construye y comprueba enlaces, imágenes y descargas
npm run releases   # lee de GitHub las últimas versiones de las apps
```

Hace falta Node.js 22 o posterior. No hay que instalar nada más.

## Despliegue

Es automático. Al llegar un cambio a `main`, GitHub prueba la web, la genera y la deja en la rama `publicada`; server2 mira esa rama cada dos minutos y cambia de versión sin cortes. Si fallan las pruebas, se queda la anterior. `office.nebulasyst.com/version.txt` dice qué commit está en marcha.

Cada hora se leen también las últimas versiones de las apps, así que las descargas se ponen al día solas. Para no esperar: Actions → Publicar → Run workflow.

El servidor recoge la web, nadie entra en él: el repo es público y no guarda ninguna clave. En server2 vive en `~/services/nebula-office-web`, con los archivos de `servidor/`; si cambias esa carpeta, hay que copiarla a mano. Se llega por el túnel de Cloudflare de esa máquina (`~/cloudflared/config.yml`), y la tarea está en el `crontab`:

```
*/2 * * * * $HOME/services/nebula-office-web/actualizar.sh >> $HOME/services/nebula-office-web/registro.log 2>&1
```

```sh
./actualizar.sh            # busca la última ahora
./actualizar.sh <commit>   # vuelve a una de las tres últimas y se queda en ella
cat registro.log           # qué versión entró
```

## Cuando se termina una app nueva

1. En `data/apps.json`, pon `"ready": true` en la app.
2. En `scripts/releases.mjs`, añade su repositorio y sus archivos, y ejecuta `npm run releases`.
3. Crea su ficha en `src/pages/`, con la ruta `/<id>/`, y añade sus textos de descarga en `EXTRA`, en `src/pages/descargar.mjs`.
4. Añade su captura para el inicio en `public/capturas/<id>-dark.webp` y su tarjeta en `src/pages/inicio.mjs`.
5. Revisa los textos que nombran Notes y Mark como las únicas disponibles.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `data/apps.json` | Las apps: nombre, área, descripción, palabras de búsqueda y si ya se puede descargar |
| `src/pages/` | Una página por archivo; `descargar.mjs` genera la vista de descarga de cada app |
| `src/art/` | Dibujos de Ofimática y Creatividad |
| `src/styles.css`, `src/js/` | Estilos, buscador y selector de sistema |
| `public/` | Iconos, capturas y tipografías |

Sin JavaScript la web también funciona: el catálogo sale entero y cada descarga, con todos sus sistemas.

## Licencias

El código tiene licencia [AGPL-3.0](LICENSE). Figtree y JetBrains Mono tienen licencia SIL Open Font (`public/fuentes/`). La mayoría de los iconos parten de [Lucide](https://lucide.dev), con licencia ISC ([aviso](public/iconos/LICENCIA-lucide.txt)).
