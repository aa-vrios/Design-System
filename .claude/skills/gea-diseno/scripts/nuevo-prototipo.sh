#!/usr/bin/env bash
# Uso: nuevo-prototipo.sh <carpeta-destino> [ruta-a-demiurgo]
# Copia la plantilla e instala Gea: del registry de GitLab (con el .npmrc del
# repo actual) o, si se pasa la ruta a un clon de demiurgo, de packages/gea local.
set -euo pipefail
DEST="$(realpath -m "${1:?Falta la carpeta destino}")"
DEMIURGO="${2:+$(realpath "$2")}"
ORIGEN="$PWD"
SKILL_DIR="$(cd "$(dirname "$0")/.." && pwd)"

if [ -e "$DEST" ] && [ -n "$(ls -A "$DEST" 2>/dev/null)" ]; then
  echo "La carpeta $DEST ya existe y no está vacía: elegí otra o borrala a mano." >&2
  exit 1
fi
mkdir -p "$DEST"
cp -R "$SKILL_DIR/plantilla/." "$DEST/"
cd "$DEST"
npm install --no-audit --no-fund --loglevel=error

if [ -n "$DEMIURGO" ]; then
  GEA="$DEMIURGO/packages/gea"
  [ -d "$GEA/dist" ] || { echo "No hay $GEA/dist: corré 'npm run build:lib' en packages/gea." >&2; exit 1; }
  TGZ="$(cd "$GEA" && npm pack --ignore-scripts --pack-destination "$DEST" --silent | tail -1)"
  npm install --no-audit --no-fund --loglevel=error "./$TGZ"
  echo "Gea instalado desde $GEA ($TGZ)"
else
  REPO="$(git -C "$ORIGEN" rev-parse --show-toplevel 2>/dev/null || true)"
  NPMRC="${GEA_NPMRC:-$REPO/.npmrc}"
  [ -f "$NPMRC" ] || { echo "No encontré un .npmrc con el registry de @alquiler-argentina (probé $NPMRC). Pasá la ruta a demiurgo o GEA_NPMRC=<ruta>." >&2; exit 1; }
  # El .npmrc se usa en el lugar: no se copia al prototipo (puede tener el token).
  npm install --no-audit --no-fund --loglevel=error --userconfig "$NPMRC" @alquiler-argentina/gea@latest
  echo "Gea instalado del registry: $(node -p "require('@alquiler-argentina/gea/package.json').version")"
fi
echo "Prototipo en $DEST"
