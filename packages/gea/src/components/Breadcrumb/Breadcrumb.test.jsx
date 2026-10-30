import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AABreadcrumb } from "./Breadcrumb";

afterEach(cleanup);
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);
const LONG = ["Inicio", "Córdoba", "Punilla", "Villa Carlos Paz", "Centro", "Cabaña"].map((label, i, a) => (i < a.length - 1 ? { label, href: "#" + i } : { label }));

describe("AABreadcrumb", () => {
  it("es un nav con lista, links y la página actual marcada", () => {
    r(<AABreadcrumb items={LONG.slice(0, 3).concat({ label: "Cabaña" })} />);
    expect(screen.getByRole("navigation", { name: "Ruta de navegación" })).toBeTruthy();
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(screen.getByRole("link", { name: "Inicio" }).getAttribute("href")).toBe("#0");
    expect(screen.getByText("Cabaña").getAttribute("aria-current")).toBe("page");
  });
  it("colapsa rutas largas y el botón despliega la ruta completa", () => {
    r(<AABreadcrumb items={LONG} />);
    expect(screen.queryByText("Córdoba")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Mostrar la ruta completa" }));
    expect(screen.getByText("Córdoba")).toBeTruthy();
    expect(screen.getAllByRole("listitem")).toHaveLength(6);
  });
});
