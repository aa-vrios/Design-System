// Contraste WCAG (1.28.11): recorre todas las historias en claro y en oscuro y
// mide cada texto visible del DS contra su fondo real (el primer ancestro con
// fondo opaco). Mínimo 4.5:1, o 3:1 en texto grande (≥ 24 px, o ≥ 18.66 px en
// negrita). No mide: lo que escribe la propia historia, texto deshabilitado
// (WCAG 1.4.3 lo exime), placeholders, texto sobre fotos y logos.
import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, cleanup } from "@testing-library/react";
import { composeStories } from "@storybook/react-vite";
import { AAProvider } from "./index";
import { figmaVarsLight, figmaVarsDark } from "./figmaVars";

afterEach(cleanup);
const modules = import.meta.glob("./components/**/*.stories.jsx", { eager: true });

const sourceOf = (el) => {
  const key = Object.keys(el).find((k) => k.startsWith("__reactFiber"));
  for (let f = key && el[key]; f; f = f._debugOwner) {
    const file = f._debugSource?.fileName;
    if (file && !file.includes("node_modules")) return file;
  }
  return "";
};
const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return { r, g, b, a }; };
const lum = ({ r, g, b }) => { const f = (x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const blend = (top, bottom) => ({ r: top.r * top.a + bottom.r * (1 - top.a), g: top.g * top.a + bottom.g * (1 - top.a), b: top.b * top.a + bottom.b * (1 - top.a), a: 1 });
const ratio = (a, b) => { const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x); return (l1 + 0.05) / (l2 + 0.05); };

// Fondo efectivo: compone los fondos semitransparentes hasta uno opaco. Si
// en el camino hay una imagen (foto, degradé), devuelve null (no se mide).
const bgOf = (el, pageBg) => {
  const layers = [];
  for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
    const cs = getComputedStyle(n);
    if (cs.backgroundImage && cs.backgroundImage !== "none") return null;
    if (n.tagName === "IMG" || n.querySelector?.(":scope > img")) { /* hermanos con foto */ }
    const c = parse(cs.backgroundColor);
    if (c && c.a > 0) { layers.push(c); if (c.a >= 1) break; }
  }
  let out = pageBg;
  for (const l of layers.reverse()) out = blend(l, out);
  return out;
};
// Texto sobre una foto: alguna <img> de un ancestro cercano tapa su caja.
const overImage = (el) => {
  const r = el.getBoundingClientRect();
  let n = el;
  for (let i = 0; i < 8 && n; i++, n = n.parentElement) {
    for (const img of n.querySelectorAll?.("img") ?? []) {
      const b = img.getBoundingClientRect();
      if (b.left < r.right && b.right > r.left && b.top < r.bottom && b.bottom > r.top && !img.contains(el)) return true;
    }
  }
  return false;
};
const hexRgb = (h) => { h = h.replace("#", ""); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).join(","); };
// Color de texto deshabilitado del DS (WCAG 1.4.3 exime los controles inactivos).
const DISABLED = new Set([figmaVarsLight["text-disabled"], figmaVarsDark["text-disabled"], figmaVarsLight["action-disabled-text"], figmaVarsDark["action-disabled-text"]].filter(Boolean).map((h) => hexRgb(h.slice(0, 7))));

export const lowContrast = (root, pageBg) => {
  const out = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let t = walker.nextNode(); t; t = walker.nextNode()) {
    const text = t.textContent.trim(); const el = t.parentElement;
    if (!text || !el || el.closest("svg, [aria-hidden='true'], [data-density='default']")) continue;
    if (el.closest("[disabled], [aria-disabled='true'], .Mui-disabled, input, textarea")) continue;
    const src = sourceOf(el); if (src.includes(".stories.")) continue;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (r.width <= 1 || r.height <= 1 || cs.visibility === "hidden" || Number(cs.opacity) === 0) continue;
    if (overImage(el)) continue;
    const fg = parse(cs.color); const bg = bgOf(el, pageBg); if (!fg || !bg) continue;
    if (DISABLED.has(`${fg.r},${fg.g},${fg.b}`)) continue;
    const size = parseFloat(cs.fontSize); const bold = Number(cs.fontWeight) >= 700;
    const need = size >= 24 || (bold && size >= 18.66) ? 3 : 4.5;
    const c = ratio(blend(fg, bg), bg);
    if (c + 0.01 < need) out.push(`${c.toFixed(2)}:1 «${text.slice(0, 30)}» (${src.split("/src/")[1] ?? "?"})`);
  }
  return [...new Set(out)];
};

for (const mode of ["light", "dark"]) {
  describe(`contraste (${mode})`, () => {
    // Density anida un provider claro a propósito (comparación lado a lado).
    for (const [path, mod] of Object.entries(modules).filter(([p]) => !p.includes("Foundations/Density"))) {
      const stories = composeStories(mod);
      for (const [name, Story] of Object.entries(stories)) {
        it(`${path.replace("./components/", "")} › ${name}`, async () => {
          const err = vi.spyOn(console, "error").mockImplementation(() => {});
          try {
            render(<AAProvider mode={mode}><Story /></AAProvider>);
            await new Promise((r) => setTimeout(r, 50));
            const pageBg = parse(getComputedStyle(document.body).backgroundColor) ?? { r: 255, g: 255, b: 255, a: 1 };
            const bad = lowContrast(document.body, pageBg.a ? pageBg : { r: mode === "dark" ? 20 : 255, g: mode === "dark" ? 20 : 255, b: mode === "dark" ? 20 : 255, a: 1 });
            expect(bad, bad.join("\n")).toEqual([]);
          } finally { err.mockRestore(); }
        });
      }
    }
  });
}
