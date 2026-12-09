import { ILLUSTRATION_BACKGROUNDS, ILLUSTRATION_FIGURES, ILLUSTRATION_SCENES } from "./illustrationArt.js";

// Arma el SVG de una escena como texto (sin React): fondo al 90 % +
// figuras. `uid` hace únicos los ids internos de cada instancia.
export const ILLUSTRATION_NAMES = Object.keys(ILLUSTRATION_SCENES);

export const W = 740;
export const H = 680;

export function illustrationSvg(name, uid = "aa") {
  const scene = ILLUSTRATION_SCENES[name];
  if (!scene) return null;
  const bg = ILLUSTRATION_BACKGROUNDS[scene.bg];
  const parts = [`<g opacity="0.9"><svg width="${W}" height="${H}" viewBox="${bg.viewBox}">${bg.body}</svg></g>`];
  if (scene.decor) parts.push(scene.decor);
  for (const [file, x, y, s, flip] of scene.figs) {
    const fig = ILLUSTRATION_FIGURES[file];
    const [, , fw, fh] = fig.viewBox.split(/\s+/).map(Number);
    const w = +(fw * s).toFixed(1);
    const h = +(fh * s).toFixed(1);
    const tr = flip ? `translate(${x + w},${y}) scale(-1,1)` : `translate(${x},${y})`;
    parts.push(`<g transform="${tr}"><svg width="${w}" height="${h}" viewBox="${fig.viewBox}">${fig.body}</svg></g>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" height="100%" focusable="false" aria-hidden="true">${parts.join("").replaceAll("__UID__", uid)}</svg>`;
}
