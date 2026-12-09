// density="comfortable" (1.28.7, pedido de Gandalf): ningún texto visible del
// DS por debajo de 14 px. Recorre todas las historias del Storybook dentro de
// <AAProvider density="comfortable"> y mide cada nodo de texto en Chrome real.
import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, cleanup } from "@testing-library/react";
import { composeStories } from "@storybook/react-vite";
import { AAProvider } from "./index";

afterEach(cleanup);

const modules = import.meta.glob("./components/**/*.stories.jsx", { eager: true });

// Archivo que escribió el JSX de un elemento: se sube por los dueños (los
// componentes que lo renderizaron) hasta el primero fuera de node_modules.
// Lo que arma la historia (etiquetas de las grillas de variantes, títulos
// de ejemplo) no es del DS y no se mide.
const sourceOf = (el) => {
  const key = Object.keys(el).find((k) => k.startsWith("__reactFiber"));
  for (let f = key && el[key]; f; f = f._debugOwner) {
    const file = f._debugSource?.fileName;
    if (file && !file.includes("node_modules")) return file;
  }
  return "";
};

// Textos visibles del DS con font-size < 14 dentro de root.
export const smallTexts = (root) => {
  const out = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const text = n.textContent.trim();
    const el = n.parentElement;
    if (!text || !el) continue;
    const cs = getComputedStyle(el);
    const size = parseFloat(cs.fontSize);
    if (size >= 14) continue;
    const r = el.getBoundingClientRect();
    // Invisibles: ocultos, de 1px (solo lectores de pantalla) o transparentes.
    if (r.width <= 1 || r.height <= 1 || cs.visibility === "hidden" || cs.display === "none" || Number(cs.opacity) === 0) continue;
    // svg, y la columna "default" de la historia de Density (a propósito).
    if (el.closest("svg, [data-density='default']")) continue;
    // Negritas y énfasis dentro de un texto: cuenta quién armó el párrafo.
    const src = /^(B|STRONG|EM|I)$/.test(el.tagName) && el.parentElement ? sourceOf(el.parentElement) : sourceOf(el);
    if (src.includes(".stories.")) continue;
    out.push(`${size}px «${text.slice(0, 40)}» (${src.split("/src/")[1] ?? "?"})`);
  }
  return out;
};

describe("comfortable: texto mínimo 14", () => {
  for (const [path, mod] of Object.entries(modules)) {
    const stories = composeStories(mod);
    for (const [name, Story] of Object.entries(stories)) {
      it(`${path.replace("./components/", "")} › ${name}`, async () => {
        const err = vi.spyOn(console, "error").mockImplementation(() => {});
        try {
          render(<AAProvider density="comfortable"><Story /></AAProvider>);
          await new Promise((r) => setTimeout(r, 50));
          const small = smallTexts(document.body);
          expect(small, small.join("\n")).toEqual([]);
        } finally {
          err.mockRestore();
        }
      });
    }
  }
});
