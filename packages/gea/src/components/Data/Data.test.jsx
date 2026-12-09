import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup, within } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAKpiCard } from "./KpiCard";
import { AABarChart, niceScale } from "./BarChart";
import { AAProgressBar } from "../Progress/Progress";

afterEach(cleanup);
const wrap = (ui, p) => render(<AAProvider {...p}>{ui}</AAProvider>);

describe("AAProgressBar con marcador", () => {
  it("sin marcador conserva la estructura de siempre", () => {
    wrap(<AAProgressBar value={40} label="x" />);
    const pb = screen.getByRole("progressbar", { name: "x" });
    expect(pb.getAttribute("aria-valuetext")).toBeNull();
    expect(pb.querySelector("[data-marker]")).toBeNull();
  });
  it("con marcador lo anuncia y lo dibuja", () => {
    wrap(<AAProgressBar value={46} marker={62} markerLabel="esperado a hoy 62 %" label="Facturación" />);
    const pb = screen.getByRole("progressbar", { name: "Facturación" });
    expect(pb.getAttribute("aria-valuetext")).toBe("46 % · esperado a hoy 62 %");
    expect(pb.querySelector("[data-marker]")).not.toBeNull();
  });
  it("pending: sin valor y con texto", () => {
    wrap(<AAProgressBar pending markerLabel="Carga manual" label="Satisfacción" />);
    const pb = screen.getByRole("progressbar", { name: "Satisfacción" });
    expect(pb.getAttribute("aria-valuenow")).toBeNull();
    expect(pb.getAttribute("aria-valuetext")).toBe("Carga manual");
  });
});

describe("AAKpiCard", () => {
  it("muestra valor, objetivo, % y estado en texto", () => {
    wrap(<AAKpiCard label="Renovación" period="noviembre" value="48,1 %" target="65 %" percent="74 %" progress={74} expected={83} status="tight" note="oct cerró 59 %" />);
    const g = screen.getByRole("group", { name: "Renovación" });
    expect(within(g).getByText("48,1 %")).toBeTruthy();
    expect(within(g).getByText("/ 65 %")).toBeTruthy();
    expect(within(g).getByText("Justo")).toBeTruthy();
    expect(within(g).getByText(/del objetivo/)).toBeTruthy();
    expect(within(g).getByRole("progressbar").getAttribute("aria-valuetext")).toBe("74 % · esperado a hoy 83 %");
  });
  it("carga manual: guion que se lee 'Sin dato' y barra punteada", () => {
    wrap(<AAKpiCard label="Satisfacción" value={null} target="93 %" status="manual" />);
    expect(screen.getByLabelText("Sin dato")).toBeTruthy();
    expect(screen.getByText("Carga manual")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuetext")).toBe("Carga manual");
  });
  it("definición accesible con botón", () => {
    wrap(<AAKpiCard label="GMV" value="1" definition="Volumen transaccionado" />);
    expect(screen.getByRole("button", { name: "Qué mide: GMV" })).toBeTruthy();
  });
  it("inglés", () => {
    wrap(<AAKpiCard label="Renewal" value="1" status="at-risk" progress={10} />, { locale: "en" });
    expect(screen.getByText("At risk")).toBeTruthy();
  });
});

describe("AABarChart", () => {
  it("escala linda", () => {
    expect(niceScale(27).max).toBe(30);
    expect(niceScale(231).ticks.at(-1)).toBeGreaterThanOrEqual(231);
    expect(niceScale(0).max).toBe(1);
  });
  it("cada barra es un ítem con foco y descripción completa", () => {
    wrap(<AABarChart ariaLabel="Facturación" data={[{ label: "Lun", value: 5, target: 9 }, { label: "Mar", value: 0, muted: true }]} />);
    const list = screen.getByRole("list", { name: "Facturación" });
    const items = within(list).getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(items[0].getAttribute("tabindex")).toBe("0");
    expect(items[0].getAttribute("aria-label")).toBe("Lun: 5, objetivo 9");
    expect(items[1].getAttribute("aria-label")).toBe("Mar: 0, todavía no pasó");
  });
  it("apiladas: series, total y leyenda", () => {
    const { container } = wrap(<AABarChart ariaLabel="Llamadas" series={[{ key: "a", label: "Salientes" }, { key: "b", label: "Entrantes" }]} data={[{ label: "Jue", values: { a: 76, b: 3 } }]} />);
    expect(screen.getByRole("listitem").getAttribute("aria-label")).toBe("Jue: Salientes 76, Entrantes 3, Total 79");
    expect(container.querySelectorAll("[data-seg]")).toHaveLength(2);
    expect(screen.getByText("Salientes")).toBeTruthy();
  });
  it("horizontal con objetivo y formato", () => {
    const { container } = wrap(<AABarChart orientation="horizontal" ariaLabel="Ranking" format={(n) => `${n} u`} showValues data={[{ label: "A", value: 76, target: 60 }]} />);
    expect(screen.getByRole("listitem").getAttribute("aria-label")).toBe("A: 76 u, objetivo 60 u");
    expect(container.querySelector("[data-target]")).not.toBeNull();
    expect(screen.getByText("Objetivo")).toBeTruthy();
  });
});
