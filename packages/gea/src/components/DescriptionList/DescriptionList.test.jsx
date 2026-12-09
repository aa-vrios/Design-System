import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AADescriptionList } from "./DescriptionList";

afterEach(cleanup);

describe("AADescriptionList", () => {
  it("status: Completar en vez de Editar, estado anunciado y summary arriba", () => {
    const onClick = vi.fn();
    render(<AAProvider><AADescriptionList summary="Te faltan 2 datos" items={[
      { key: "a", title: "Ciudad", value: "", status: "incomplete", onClick },
      { key: "b", title: "CUIT", value: "123", status: "error", onClick },
      { key: "c", title: "Nombre", value: "Lorem", onClick },
    ]} /></AAProvider>);
    expect(screen.getByText("Te faltan 2 datos")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Completar Ciudad" }));
    expect(onClick).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Completar CUIT" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Editar Nombre" }).textContent).toBe("Editar");
    expect(screen.getByText(/Falta completar/).closest("dd").textContent).toBe("Falta completar: Sin completar");
    expect(screen.getByText(/Con error/).closest("dd").textContent).toBe("Con error: 123");
  });
  it("dl con dt/dd, Sin completar y Editar con el título", () => {
    const onClick = vi.fn();
    const { container } = render(<AAProvider><AADescriptionList items={[{ key: "a", title: "Lorem", value: "", onClick }, { key: "b", title: "Ipsum", value: "Dolor", href: "#x" }]} /></AAProvider>);
    expect(container.querySelectorAll("dl > div > dt")).toHaveLength(2);
    expect(screen.getByText("Sin completar")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Editar Lorem" }));
    expect(onClick).toHaveBeenCalled();
    expect(screen.getByRole("link", { name: "Editar Ipsum" }).getAttribute("href")).toBe("#x");
  });
});
