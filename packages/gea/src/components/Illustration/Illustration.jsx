import React, { useEffect, useId, useState } from "react";
import { Box } from "@mui/material";
import { ILLUSTRATION_NAMES, ILLUSTRATION_LOADERS } from "./art/index.js";

const W = 740;
const H = 680;

// Illustration — página "Illustration" del Figma (nodo 1943:1642,
// COMPONENT_SET, eje Scene con 8 variantes armadas con instancias de las
// piezas internas _Illustration/*, que viven en Internal Parts). Escenas para estados vacíos, confirmaciones, errores y
// bienvenidas. Arte: Humaaans de Pablo Stanley (CC0 1.0, dominio público,
// https://www.humaaans.com), recoloreado con las variables
// Illustration/illustration-* de la colección "Tokens - Semantic Colors"
// (modos Light y Dark, alias de las primitivas Primary, Secondary y
// Neutral). illustration-primary sigue a brand-primary: Primary 500 en
// light y 400 en dark.
//
// El SVG se genera con scripts/build-illustrations.mjs (no editar art/ ni
// illustrationArt.js a mano). Cada color va como
// var(--sb-v-illustration-…, valor light): con AAProvider o en el
// Storybook cambia con el modo; sin provider queda en light.
//
// Carga por escena: cada una es un módulo aparte (art/<escena>.js) que se
// descarga la primera vez que se muestra; una app que usa solo "success" no
// paga las otras siete. Mientras carga, el lugar ya tiene el tamaño final
// (no hay salto de layout). Para tenerla lista antes (ej. la pantalla de
// éxito al final de un flujo), `aaPreloadIllustration("success")`.
//
// Accesibilidad: por defecto es decorativa (aria-hidden), porque casi
// siempre acompaña un título que ya dice lo mismo. Si la imagen aporta
// información, pasa `title` y se anuncia como imagen con ese nombre.
export { ILLUSTRATION_NAMES };

const cache = new Map();
const pending = new Map();

/**
 * Descarga una escena antes de mostrarla.
 * @param {"success" | "empty" | "error" | "welcome" | "booking" | "advisor" | "upload" | "offline"} name
 * @returns {Promise<string | null>}
 */
export const preloadIllustration = (name) => {
  if (cache.has(name)) return Promise.resolve(cache.get(name));
  const load = ILLUSTRATION_LOADERS[name];
  if (!load) return Promise.resolve(null);
  if (!pending.has(name)) {
    pending.set(name, load().then((m) => { cache.set(name, m.default); pending.delete(name); return m.default; }));
  }
  return pending.get(name);
};

/**
 * @param {{
 *   name?: "success" | "empty" | "error" | "welcome" | "booking" | "advisor" | "upload" | "offline",
 *   size?: number | string,
 *   title?: string,
 *   sx?: object,
 *   [key: string]: any,
 * }} props
 */
export const AAIllustration = ({ name = "empty", size = 240, title, sx, ...rest }) => {
  const uid = `aa-illu-${useId().replace(/[^A-Za-z0-9_-]/g, "")}`;
  const known = name in ILLUSTRATION_LOADERS;
  const [svg, setSvg] = useState(() => cache.get(name) ?? null);
  useEffect(() => {
    if (!known) return undefined;
    let alive = true;
    if (cache.has(name)) setSvg(cache.get(name));
    else { setSvg(null); preloadIllustration(name).then((s) => { if (alive) setSvg(s); }); }
    return () => { alive = false; };
  }, [name, known]);
  if (!known) return null;
  const a11y = title ? { role: "img", "aria-label": title } : { "aria-hidden": true };
  const html = svg ? svg.replaceAll("__UID__", uid) : "";
  return (
    <Box
      component="span"
      {...a11y}
      {...rest}
      data-loaded={svg ? "" : undefined}
      sx={{ display: "inline-block", width: size, maxWidth: "100%", aspectRatio: `${W} / ${H}`, lineHeight: 0, ...sx }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
