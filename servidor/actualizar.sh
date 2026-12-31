#!/usr/bin/env bash
# Pone en marcha la última versión de la rama «publicada», si hay una nueva.
# Uso: actualizar.sh            la última
#      actualizar.sh <commit>   vuelve a una de las tres últimas ya descargadas
set -euo pipefail
cd "$(dirname "$(readlink -f "$0")")"
REPO=${REPO:-https://github.com/Nebula-Syst/nebula-office-web.git}
mkdir -p web
exec 9>.cerrojo
flock -n 9 || exit 0

activar() { ln -sfn "$1" web/.nueva && mv -T web/.nueva web/actual; }

if [ $# -gt 0 ]; then
    [ -f "web/$1/index.html" ] || { echo "No está descargada: $1" >&2; exit 1; }
    activar "$1"; echo "$1" > .fijada
    echo "Fijada en $1. Para volver a seguir la última: rm .fijada"; exit 0
fi
[ ! -f .fijada ] || exit 0

commit=$(git ls-remote "$REPO" refs/heads/publicada | cut -f1)
[ -n "$commit" ] || { echo 'No existe la rama «publicada»' >&2; exit 1; }
[ "$(readlink web/actual 2>/dev/null || true)" != "$commit" ] || exit 0

tmp=$(mktemp -d web/.descarga.XXXXXX)
trap 'rm -rf "$tmp"' EXIT
git -C "$tmp" init -q
git -C "$tmp" fetch -q --depth 1 "$REPO" "$commit"
git -C "$tmp" checkout -q FETCH_HEAD
rm -rf "$tmp/.git"
[ -s "$tmp/index.html" ] && [ -s "$tmp/404.html" ] || { echo "Versión incompleta: $commit" >&2; exit 1; }
chmod 755 "$tmp"
rm -rf "web/$commit"; mv "$tmp" "web/$commit"
activar "$commit"
echo "En marcha: $commit"

# Se guardan tres versiones para poder volver atrás.
find web -mindepth 1 -maxdepth 1 -type d -regextype posix-extended -regex 'web/[0-9a-f]{40}' ! -name "$commit" -printf '%T@ %p\n' |
    sort -rn | tail -n +3 | cut -d' ' -f2- | xargs -r rm -rf
