import React, { useState } from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent, within } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AADataTable } from "./DataTable";
import { AASegmentedControl } from "./SegmentedControl";
import { AADelta } from "./Delta";
import { aaFormat } from "../../lib/format";
import { useAAFormat } from "../../lib/useAAFormat";

afterEach(cleanup);
const wrap = (ui, p) => render(<AAProvider {...p}>{ui}</AAProvider>);
const nb = (s) => s.replace(/\u00A0/g, " ").replace(/\u2212/g, "-");

describe("aaFormat", () => {
  it("es-AR por defecto", () => {
    expect(aaFormat.number(1043)).toBe("1.043");
    expect(aaFormat.number(48.14, { decimals: 1 })).toBe("48,1");
    expect(nb(aaFormat.compact(8320000))).toBe("8,32 M");
    expect(nb(aaFormat.compact(123100000))).toBe("123,1 M");
    expect(aaFormat.compact(341100)).toBe("341.100");
    expect(nb(aaFormat.currency(341100))).toBe("$ 341.100");
    expect(nb(aaFormat.currency(8320000, { compact: true }))).toBe("$ 8,32 M");
    expect(nb(aaFormat.percent(48.1))).toBe("48,1 %");
    expect(nb(aaFormat.percent(0.481, { ratio: true }))).toBe("48,1 %");
    expect(nb(aaFormat.delta(0.53, { unit: "pp", decimals: 2 }))).toBe("+0,53 pp");
    expect(nb(aaFormat.delta(-1.25, { unit: "pp", decimals: 2 }))).toBe("-1,25 pp");
    expect(aaFormat.delta(0)).toBe("0");
    expect(aaFormat.multiplier(3.2)).toBe("×3,2");
    expect(aaFormat.number(null)).toBe("—");
  });
  it("inglés", () => {
    expect(aaFormat.number(1043, { locale: "en" })).toBe("1,043");
    expect(nb(aaFormat.percent(48.1, { locale: "en" }))).toBe("48.1 %");
  });
  it("useAAFormat toma el idioma del provider", () => {
    const Probe = () => <span>{useAAFormat().number(1043)}</span>;
    wrap(<Probe />, { locale: "en" });
    expect(screen.getByText("1,043")).toBeTruthy();
  });
});

describe("AADelta", () => {
  it("sube: verde, con flecha y texto para el lector", () => {
    wrap(<AADelta value={0.53} unit="pp" decimals={2} />);
    expect(screen.getByText("sube 0,53 puntos porcentuales")).toBeTruthy();
  });
  it("baja con good=down es bueno; cero es sin cambios", () => {
    const { container } = wrap(<><AADelta value={-8} unit="%" good="down" /><AADelta value={0} /></>);
    expect(screen.getByText("baja 8 por ciento")).toBeTruthy();
    expect(screen.getByText("sin cambios")).toBeTruthy();
    expect(container.textContent).toContain("=");
  });
  it("si al redondear da 0 es sin cambios", () => {
    wrap(<AADelta value={0.02} unit="pp" />);
    expect(screen.getByText("sin cambios")).toBeTruthy();
  });
});

describe("AASegmentedControl", () => {
  const Ctl = ({ onChange = () => {} }) => {
    const [v, setV] = useState("dia");
    return <AASegmentedControl ariaLabel="Ver por" value={v} onChange={(x) => { setV(x); onChange(x); }}
      options={[{ value: "dia", label: "Día" }, { value: "semana", label: "Semana" }, { value: "x", label: "X", disabled: true }, { value: "mes", label: "Mes" }]} />;
  };
  it("radiogroup con un solo tabulador", () => {
    wrap(<Ctl />);
    const g = screen.getByRole("radiogroup", { name: "Ver por" });
    const radios = within(g).getAllByRole("radio");
    expect(radios.map((r) => r.getAttribute("tabindex"))).toEqual(["0", "-1", "-1", "-1"]);
    expect(radios[0].getAttribute("aria-checked")).toBe("true");
  });
  it("flechas eligen y saltean deshabilitados; clic también", () => {
    const onChange = vi.fn();
    wrap(<Ctl onChange={onChange} />);
    const g = screen.getByRole("radiogroup");
    fireEvent.keyDown(g, { key: "ArrowRight" });
    expect(onChange).toHaveBeenLastCalledWith("semana");
    fireEvent.keyDown(g, { key: "ArrowRight" });
    expect(onChange).toHaveBeenLastCalledWith("mes");
    fireEvent.keyDown(g, { key: "Home" });
    expect(onChange).toHaveBeenLastCalledWith("dia");
    fireEvent.click(screen.getByRole("radio", { name: "Mes" }));
    expect(screen.getByRole("radio", { name: "Mes" }).getAttribute("aria-checked")).toBe("true");
  });
});

describe("AADataTable", () => {
  const cols = [
    { key: "name", label: "Comercial" },
    { key: "n", label: "Órdenes", type: "number", total: "sum" },
    { key: "d", label: "Delta", type: "delta", unit: "pp" },
  ];
  const rows = [{ id: 1, name: "B", n: 6, d: 0.5 }, { id: 2, name: "A", n: 1234, d: -1 }, { id: 3, name: "C", n: 3, d: 0 }];
  it("tabla nombrada por el título, totales y formato", () => {
    wrap(<AADataTable title="Ventas" columns={cols} rows={rows} totals />);
    const table = screen.getByRole("table", { name: "Ventas" });
    expect(within(table).getByRole("rowheader", { name: "Total" })).toBeTruthy();
    expect(within(table).getByText("1.243")).toBeTruthy();
    expect(within(table).getByText("1.234")).toBeTruthy();
  });
  it("ordena con el botón del encabezado y anuncia aria-sort", () => {
    wrap(<AADataTable caption="Ventas" columns={cols} rows={rows} />);
    const th = screen.getByRole("columnheader", { name: /Órdenes/ });
    expect(th.getAttribute("aria-sort")).toBe("none");
    fireEvent.click(within(th).getByRole("button"));
    expect(th.getAttribute("aria-sort")).toBe("descending");
    const first = screen.getAllByRole("rowheader")[0];
    expect(first.textContent).toBe("A");
    fireEvent.click(within(th).getByRole("button"));
    expect(th.getAttribute("aria-sort")).toBe("ascending");
    expect(screen.getAllByRole("rowheader")[0].textContent).toBe("C");
  });
  it("maxRows muestra 'Ver todas (N)'", () => {
    wrap(<AADataTable caption="x" columns={cols} rows={rows} maxRows={2} />);
    expect(screen.getAllByRole("rowheader")).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Ver todas (3)" }));
    expect(screen.getAllByRole("rowheader")).toHaveLength(3);
  });
  it("CSV con los valores sin formato", () => {
    const created = [];
    globalThis.URL.createObjectURL = vi.fn((b) => { created.push(b); return "blob:x"; });
    globalThis.URL.revokeObjectURL = vi.fn();
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    wrap(<AADataTable title="Ventas" columns={cols} rows={rows} exportCsv totals />);
    fireEvent.click(screen.getByRole("button", { name: "Descargar Ventas en CSV" }));
    expect(click).toHaveBeenCalled();
    expect(created[0].type).toBe("text/csv;charset=utf-8");
    click.mockRestore();
  });
  it("vacía", () => {
    wrap(<AADataTable caption="x" columns={cols} rows={[]} />);
    expect(screen.getByText("No hay datos para mostrar.")).toBeTruthy();
  });
});
