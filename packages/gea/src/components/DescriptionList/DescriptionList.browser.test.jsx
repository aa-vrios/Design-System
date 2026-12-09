// Medidas de la Description List contra el master 1678:890 (Chrome real).
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { page } from "vitest/browser";
import { render, cleanup } from "@testing-library/react";
import { AAProvider, AADescriptionList } from "../../index";

afterEach(cleanup);
const items = [1, 2, 3, 4, 5, 6].map((n) => ({ key: String(n), title: "Lorem ipsum", value: "Lorem ipsum dolor sit amet, consectetur adipiscing", onClick: () => {} }));

describe("Description List en Chrome real", () => {
  it("Desktop: 720 × 182, filas de 359 × 60 en 2 columnas", async () => {
    await page.viewport(1024, 600);
    const { container } = render(<AAProvider><div style={{ width: 720 }}><AADescriptionList items={items} /></div></AAProvider>);
    const box = container.querySelector("dl").getBoundingClientRect();
    expect([Math.round(box.width), Math.round(box.height)]).toEqual([720, 182]);
    const rows = [...container.querySelectorAll("[data-row]")].map((r) => { const b = r.getBoundingClientRect(); return [Math.round(b.left - box.left), Math.round(b.top - box.top), Math.round(b.width), Math.round(b.height)]; });
    expect(rows.slice(0, 3)).toEqual([[1, 1, 359, 60], [360, 1, 359, 60], [1, 61, 359, 60]]);
  });
  it("Mobile: 1 columna de 341", () => {
    const { container } = render(<AAProvider><div style={{ width: 343 }}><AADescriptionList items={items} /></div></AAProvider>);
    expect(Math.round(container.querySelector("[data-row]").getBoundingClientRect().width)).toBe(341);
    expect(Math.round(container.querySelector("dl").getBoundingClientRect().height)).toBe(362);
  });
  it("2 columnas con filas impares: la última línea cruza toda la card (1.28.3)", async () => {
    await page.viewport(1024, 600);
    const odd = items.slice(0, 5);
    const { container } = render(<AAProvider><div style={{ width: 720 }}><AADescriptionList items={odd} columns={2} /></div></AAProvider>);
    const dl = container.querySelector("dl");
    const box = dl.getBoundingClientRect();
    const last = [...container.querySelectorAll("[data-row]")].pop().getBoundingClientRect();
    const lastRow = [...container.querySelectorAll("[data-row]")].pop();
    const after = getComputedStyle(lastRow, "::after");
    // La línea arranca en la celda y llega al menos hasta el borde derecho de la card.
    expect(last.left + parseFloat(after.width)).toBeGreaterThanOrEqual(box.right);
    expect(after.height).toBe("1px");
    // La card recorta la línea: sin scroll horizontal.
    expect(getComputedStyle(dl).overflowX).toBe("hidden");
  });
});
