// Prueba de humo: todo componente que exporta la librería se monta sin
// romper con sus props por defecto (o las mínimas que necesita) dentro de
// AAProvider, en claro y en oscuro. Atrapa errores de render que ningún test
// puntual cubre. Si se exporta un componente nuevo, este test lo encuentra
// solo; si necesita props obligatorias, se agregan en REQUIRED.
import React from "react";
import { describe, it, expect, afterEach, beforeAll, vi } from "vitest";
import { render, cleanup } from "@testing-library/react";
import * as AA from "./index";

afterEach(cleanup);

// Las escenas de AAIllustration se cargan con import() dinámico. Precargadas,
// el import() del componente sale de la caché de módulos: si no, el archivo
// termina con la carga pendiente y Vitest 2 corta el worker con un
// "Timeout calling fetch" que hace fallar la corrida.
beforeAll(async () => {
  const { ILLUSTRATION_LOADERS } = await import("./components/Illustration/art/index.js");
  await Promise.all(Object.values(ILLUSTRATION_LOADERS).map((load) => load()));
});

// jsdom no trae IntersectionObserver ni matchMedia (Motion, Carousel).
globalThis.IntersectionObserver ??= class { observe() {} unobserve() {} disconnect() {} };
window.matchMedia ??= () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });

const noop = () => {};
// Props mínimas para los que no se muestran sin ellas.
const REQUIRED = {
  AAModal: { open: true, onClose: noop },
  AAModalCard: {},
  AAAuthModal: { open: true, onClose: noop },
  AAMobileMenu: { open: true, onClose: noop },
  AABottomSheet: { open: true, onClose: noop },
  AACarousel: { "aria-label": "Lorem", children: [<div key="a">A</div>, <div key="b">B</div>] },
  AAChipGroup: { "aria-label": "Lorem", options: [{ value: "a", label: "A" }], value: "a", onChange: noop },
  AATabs: { value: 0, children: <AA.AATab label="A" value={0} /> },
  AABarChart: { ariaLabel: "Lorem", data: [{ label: "A", value: 2, target: 3 }, { label: "B", value: 1 }] },
  AALineChart: { ariaLabel: "Lorem", data: [{ label: "A", value: 2 }, { label: "B", value: null }, { label: "C", value: 3 }], reference: { value: 2 } },
  AASparkline: { values: [1, 3, 2] },
  AATrendCard: { label: "Lorem", value: "1 %", delta: { value: 0.2, unit: "pp" }, sparkline: { values: [1, 2] } },
  AAComboChart: { ariaLabel: "Lorem", data: [{ label: "A", values: { b: 2, l: 1 } }], bars: [{ key: "b", label: "B" }], lines: [{ key: "l", label: "L" }] },
  AAHeatmap: { caption: "Lorem", rows: [{ key: "r", label: "R" }], columns: [{ key: "c", label: "C" }], values: { r: { c: 2 } } },
  AADataTable: { title: "Lorem", columns: [{ key: "a", label: "A" }, { key: "n", label: "N", type: "number", total: "sum" }], rows: [{ id: 1, a: "x", n: 2 }], totals: true },
  AASegmentedControl: { ariaLabel: "Lorem", options: [{ value: "a", label: "A" }, { value: "b", label: "B" }], value: "a" },
  AADelta: { value: 0.5, unit: "pp" },
  AAKpiCard: { label: "Lorem", value: "10", target: "20", progress: 50, expected: 60 },
  AATable: { columns: [{ key: "a", label: "A" }], rows: [{ id: 1, a: "x" }] },
  AACountUp: { value: 10 },
  AAWordReveal: { text: "Lorem ipsum" },
  AAReveal: { children: <div>Lorem</div> },
  AAStepper: { steps: ["A", "B"], activeStep: 0 },
  AABreadcrumb: { items: [{ label: "A", href: "#" }, { label: "B" }] },
  AACalendarDay: { day: 1 },
};
// No son componentes de React, o son re-exports de MUI que se prueban en MUI.
const SKIP = new Set(["AAProvider", "AALocaleProvider", "useAALocale", "useAAInView", "useAAReducedMotion", "aaZoomSx",
  "AAButton", "AACheckbox", "AALink", "AASwitch", "AATooltip"]);

const components = Object.entries(AA).filter(([name, v]) => /^AA[A-Z]/.test(name) && typeof v === "function" && !SKIP.has(name));

describe("prueba de humo de los exports", () => {
  it("hay componentes para probar", () => expect(components.length).toBeGreaterThan(50));
  for (const mode of ["light", "dark"]) {
    for (const [name, Component] of components) {
      it(`${name} se monta (${mode})`, () => {
        const err = vi.spyOn(console, "error").mockImplementation(() => {});
        try {
          const { container } = render(<AA.AAProvider mode={mode}><Component {...(REQUIRED[name] ?? {})} /></AA.AAProvider>);
          expect(container).toBeTruthy();
          // Ni errores ni avisos de React (keys, props inválidas en el DOM…).
          const reactErrors = err.mock.calls.map((c) => String(c[0])).filter((m) => !/not implemented: HTMLCanvasElement|Could not parse CSS stylesheet/.test(m));
          expect(reactErrors, `${name}: ${reactErrors[0]}`).toEqual([]);
        } finally {
          err.mockRestore();
        }
      });
    }
  }
});
