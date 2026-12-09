import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup, within } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AALineChart } from "./LineChart";
import { AASparkline, AATrendCard } from "./Sparkline";
import { AAComboChart } from "./ComboChart";
import { AAHeatmap, heatLevel } from "./Heatmap";
import { linePaths } from "./chartParts";

afterEach(cleanup);
const wrap = (ui, p) => render(<AAProvider {...p}>{ui}</AAProvider>);

describe("linePaths", () => {
  it("corta la línea en los null", () => {
    expect(linePaths([[0, 0], [50, 50], null, [100, 100]])).toEqual(["M0.000,100.000 L50.000,50.000", "M100.000,0.000"]);
  });
});

describe("AALineChart", () => {
  it("cada punto del eje es un ítem con foco y todas las series", () => {
    wrap(<AALineChart ariaLabel="Conversión" series={[{ key: "a", label: "Este año" }, { key: "b", label: "Anterior", muted: true }]}
      data={[{ label: "ago", values: { a: 2.8, b: 2.1 } }, { label: "sep", values: { a: null, b: 2 } }]} reference={{ value: 2.5, label: "Objetivo" }} />);
    const items = within(screen.getByRole("list", { name: "Conversión" })).getAllByRole("listitem");
    expect(items[0].getAttribute("aria-label")).toBe("ago: Este año 2,8, Anterior 2,1");
    expect(items[1].getAttribute("aria-label")).toBe("sep: Este año sin dato, Anterior 2");
    expect(items[0].getAttribute("tabindex")).toBe("0");
    expect(screen.getByText("Objetivo")).toBeTruthy();
  });
});

describe("AASparkline y AATrendCard", () => {
  it("sparkline es una imagen con texto alternativo", () => {
    wrap(<AASparkline values={[1.2, 1.4, 1.5]} />);
    expect(screen.getByRole("img", { name: "Tendencia de 3 valores: de 1,2 a 1,5" })).toBeTruthy();
  });
  it("trend card con delta, muestra chica y botón", () => {
    wrap(<AATrendCard label="Tandil" meta="73 res." value="1,27 %" delta={{ value: -0.34, unit: "pp", decimals: 2 }} sparkline={{ values: [1, 2] }} context="ago 26 vs ago 25" warning onClick={() => {}} />);
    const b = screen.getByRole("button");
    expect(within(b).getByText("Tandil")).toBeTruthy();
    expect(within(b).getByText("baja 0,34 puntos porcentuales")).toBeTruthy();
    expect(within(b).getByText("muestra chica")).toBeTruthy();
  });
});

describe("AAComboChart", () => {
  it("lee barras y líneas con su formato", () => {
    wrap(<AAComboChart ariaLabel="Reservas" data={[{ label: "ago", values: { r: 260, t: 2.8 } }]} bars={[{ key: "r", label: "Reservas" }]} lines={[{ key: "t", label: "Conversión" }]} lineFormat={(n) => `${n} %`} />);
    expect(screen.getByRole("listitem").getAttribute("aria-label")).toBe("ago: Reservas 260, Conversión 2.8 %");
  });
});

describe("AAHeatmap", () => {
  it("niveles", () => {
    expect(heatLevel(0, 10)).toBe(0);
    expect(heatLevel(1, 10)).toBe(1);
    expect(heatLevel(10, 10)).toBe(5);
    expect(heatLevel(null, 10)).toBe(0);
  });
  it("es una tabla con encabezados de fila y columna", () => {
    wrap(<AAHeatmap caption="Llamadas" rows={[{ key: "m", label: "9 a 12" }]} columns={[{ key: "lun", label: "lun" }, { key: "mar", label: "mar" }]} values={{ m: { lun: { value: 49, sub: "10 % entr." }, mar: 0 } }} />);
    const table = screen.getByRole("table", { name: "Llamadas" });
    expect(within(table).getByRole("rowheader", { name: "9 a 12" })).toBeTruthy();
    expect(within(table).getByRole("columnheader", { name: "lun" })).toBeTruthy();
    expect(within(table).getByText("49")).toBeTruthy();
    expect(within(table).getByText("sin datos")).toBeTruthy();
  });
});
