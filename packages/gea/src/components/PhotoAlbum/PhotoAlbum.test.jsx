import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAPhotoAlbum } from "./PhotoAlbum";

afterEach(cleanup);
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);
const photos = [{ id: 1, alt: "A" }, { id: 2, alt: "B" }, { id: 3, alt: "C" }];

describe("AAPhotoAlbum", () => {
  it("título, cantidad y una foto por ítem", () => {
    r(<AAPhotoAlbum title="Lorem" photos={photos} />);
    expect(screen.getByRole("heading", { name: "Lorem" })).toBeTruthy();
    expect(screen.getByText("3 fotos")).toBeTruthy();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });
  it("photos[] pasa warning y warningText a la miniatura", () => {
    r(<AAPhotoAlbum title="Lorem" photos={[{ id: 1, alt: "A" }, { id: 2, alt: "B", warning: true, warningText: "Foto oscura" }]} />);
    expect(screen.getByRole("group", { name: "B" }).getAttribute("aria-describedby")).toBe(screen.getByRole("img", { name: "Foto oscura" }).id);
  });
  it("Mover después reordena y lo anuncia; la primera no se mueve antes", () => {
    const onReorder = vi.fn();
    r(<AAPhotoAlbum title="Lorem" photos={photos} onReorder={onReorder} />);
    const first = screen.getByRole("group", { name: "A" });
    expect(first.querySelector('[aria-label="Mover antes"]').disabled).toBe(true);
    fireEvent.click(first.querySelector('[aria-label="Mover después"]'));
    expect(onReorder).toHaveBeenCalledWith(0, 1);
    expect(screen.getByText("Foto movida a la posición 2 de 3")).toBeTruthy();
  });
  it("Error: sin fotos, texto por defecto y borde de error", () => {
    r(<AAPhotoAlbum title="Lorem" photos={[]} error />);
    expect(screen.getByText("0 fotos")).toBeTruthy();
    expect(screen.getByText("Sube al menos 1 foto")).toBeTruthy();
    expect(screen.queryByRole("list")).toBeNull();
  });
  it("con tabs, el contenido es el tabpanel de la pestaña activa", () => {
    r(<AAPhotoAlbum title="Lorem" photos={photos} tabs={{ items: [{ value: "a", label: "Uno" }, { value: "b", label: "Dos" }], value: "a", onChange: () => {} }} />);
    const panel = screen.getByRole("tabpanel");
    expect(panel.getAttribute("aria-labelledby")).toBe(screen.getByRole("tab", { name: "Uno" }).id);
  });
});
