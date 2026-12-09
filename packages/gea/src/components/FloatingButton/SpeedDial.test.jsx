import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent, within } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AASpeedDial } from "./SpeedDial";

afterEach(cleanup);
const A = [{ key: "a", label: "Copiar" }, { key: "b", label: "Imprimir" }, { key: "c", label: "Compartir", disabled: true }];
const wrap = (p) => render(<AAProvider><AASpeedDial actions={A} ariaLabel="Acciones" {...p} /></AAProvider>);

describe("AASpeedDial", () => {
  it("abre y cierra con el botón principal", () => {
    wrap();
    const main = screen.getByRole("button", { name: "Acciones" });
    expect(main.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(main);
    expect(main.getAttribute("aria-expanded")).toBe("true");
    const menu = screen.getByRole("menu");
    expect(within(menu).getAllByRole("menuitem")).toHaveLength(3);
    expect(main.getAttribute("aria-controls")).toBe(menu.id);
  });
  it("una acción dispara su onClick y cierra", () => {
    const fn = vi.fn();
    render(<AAProvider><AASpeedDial actions={[{ key: "a", label: "Copiar", onClick: fn }]} ariaLabel="Acciones" open={undefined} /></AAProvider>);
    fireEvent.click(screen.getByRole("button", { name: "Acciones" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Copiar" }));
    expect(fn).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Acciones" }).getAttribute("aria-expanded")).toBe("false");
  });
  it("Escape cierra y devuelve el foco", () => {
    wrap();
    const main = screen.getByRole("button", { name: "Acciones" });
    fireEvent.click(main);
    screen.getByRole("menuitem", { name: "Copiar" }).focus();
    fireEvent.keyDown(screen.getByRole("menuitem", { name: "Copiar" }), { key: "Escape" });
    expect(main.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(main);
  });
  it("flechas recorren las acciones y saltean las deshabilitadas", () => {
    wrap({ open: true });
    const copy = screen.getByRole("menuitem", { name: "Copiar" });
    copy.focus();
    fireEvent.keyDown(copy, { key: "ArrowUp" });
    expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "Imprimir" }));
    fireEvent.keyDown(document.activeElement, { key: "ArrowUp" });
    expect(document.activeElement).toBe(copy);
  });
  it("etiquetas visibles", () => {
    wrap({ labels: "visible", open: true });
    expect(screen.getByText("Imprimir")).toBeTruthy();
  });
});
