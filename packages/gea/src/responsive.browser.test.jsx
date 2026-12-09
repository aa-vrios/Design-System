// Mobile (390): ningún componente estira la página a lo ancho (1.28.4).
// Antes, los textos ocultos para lectores usaban `width: 1, height: 1` en
// sx, que MUI interpreta como 100 %, y el "Acciones" de la Table quedaba
// fuera de su caja de scroll.
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { page } from "vitest/browser";
import { render, cleanup } from "@testing-library/react";
import { AAProvider, AAStepper, AATable, AAEmptyState, AADataTable, AAHeatmap, AASkeleton, AASkeletonGroup, AACountBadge, AABottomNavigation, AAFilterBar, AATextField } from "./index";

afterEach(cleanup);
const noOverflow = () => expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
const STEPS = ["Lorem", "Ipsum", "Dolor", "Sit"].map((label) => ({ label, description: "Lorem ipsum" }));
const COLUMNS = ["Propiedad", "Ciudad", "Estado", "Noches", "Precio"].map((label, i) => ({ key: "k" + i, label }));
const ROWS = [1, 2, 3].map((id) => ({ id, k0: "Cabaña del Bosque " + id, k1: "Villa La Angostura", k2: "Publicada", k3: 18, k4: "AR$ 120.000" }));

describe("Mobile sin scroll horizontal", () => {
  it("Stepper numerado, Table con acciones y Empty State de éxito", async () => {
    await page.viewport(390, 844);
    for (const ui of [
      <AAStepper key="s" variant="numbered" steps={STEPS} current={1} />,
      <AAStepper key="v" variant="numbered" orientation="vertical" steps={STEPS} current={1} />,
      <AATable key="t" columns={COLUMNS} rows={ROWS} />,
      <AAEmptyState key="e" variant="success" title="Lorem" description="Ipsum" steps={STEPS} current={1} />,
    ]) {
      const { unmount } = render(<AAProvider><div style={{ width: "100%" }}>{ui}</div></AAProvider>);
      noOverflow();
      unmount();
    }
  });
});

// Cajas angostas (1.29.0): tablas y heatmap scrollean adentro, los
// textos ocultos no ensanchan la página y la Search Result Card desktop no
// aplasta la info.
describe("Cajas angostas", () => {
  it("tablas, heatmap y textos ocultos no ensanchan la página", async () => {
    await page.viewport(360, 800);
    const cols = ["a", "b", "c", "d", "e", "f"].map((k) => ({ key: k, label: "Columna " + k, type: k === "a" ? "text" : "number" }));
    const rows = [1, 2, 3].map((i) => ({ id: i, a: "Fila " + i, b: 1, c: 2, d: 3, e: 4, f: 5 }));
    const dias = ["lun", "mar", "mié", "jue", "vie", "sáb", "dom"];
    for (const ui of [
      <AADataTable key="d" columns={cols} rows={rows} title="Tabla" />,
      <AADataTable key="ds" columns={cols} rows={rows} title="Tabla" stickyHeader stickyFirstColumn />,
      <AAHeatmap key="h" caption="Heatmap" rows={[{ key: "r", label: "9 a 12" }]} columns={dias.map((d) => ({ key: d, label: d }))} values={{ r: { lun: 0, dom: 0 } }} />,
      <AASkeletonGroup key="s"><AASkeleton lines={2} /></AASkeletonGroup>,
      <AACountBadge key="c" count={3} label="3 notificaciones"><span>x</span></AACountBadge>,
      <AABottomNavigation key="b" showLabels="selected" value="a" items={[{ key: "a", label: "Buscar" }, { key: "b", label: "Favoritos" }]} />,
    ]) {
      const { unmount } = render(<AAProvider><div style={{ width: "100%" }}>{ui}</div></AAProvider>);
      noOverflow();
      unmount();
    }
  });
  it("Filter Bar desktop pasa los campos a otra línea", async () => {
    await page.viewport(600, 800);
    const { container } = render(<AAProvider><AAFilterBar breakpoint="desktop" onApply={() => {}}>{["Uno", "Dos", "Tres", "Cuatro"].map((l) => <AATextField key={l} label={l} />)}</AAFilterBar></AAProvider>);
    for (const f of container.querySelectorAll("form > div:not(:last-child)")) expect(f.getBoundingClientRect().width).toBeGreaterThanOrEqual(159);
    noOverflow();
  });
});
