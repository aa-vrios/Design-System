#!/usr/bin/env bash
# Uso: capturas.sh <prototipo>/dist/index.html <carpeta-salida>
# Saca capturas mobile (390) y desktop (1440), en light y dark, con Chrome headless.
set -euo pipefail
HTML="$(realpath "${1:?Falta el index.html}")"
OUT="${2:?Falta la carpeta de salida}"
mkdir -p "$OUT"
CHROME="$(command -v google-chrome || command -v chromium || command -v chromium-browser || true)"
[ -n "$CHROME" ] || { echo "No hay Chrome/Chromium: abrí $HTML a mano." >&2; exit 1; }
PERFIL="$(mktemp -d)"
trap 'rm -rf "$PERFIL"' EXIT
for modo in light dark; do
  for vista in "mobile 390,1600" "desktop 1440,1800"; do
    set -- $vista
    timeout 60 "$CHROME" --headless=new --no-sandbox --hide-scrollbars --user-data-dir="$PERFIL" \
      --window-size="$2" --virtual-time-budget=5000 \
      --screenshot="$OUT/$1-$modo.png" "file://$HTML?modo=$modo" >/dev/null 2>&1
    echo "$OUT/$1-$modo.png"
  done
done
