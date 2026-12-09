import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAPhotoThumbnail } from "./PhotoThumbnail";

afterEach(cleanup);
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);

describe("AAPhotoThumbnail", () => {
  it("es un grupo con el alt y Portada, y las acciones de Large llaman a su callback", () => {
    const fns = { onRemove: vi.fn(), onMoveBefore: vi.fn(), onMoveAfter: vi.fn(), onSetCover: vi.fn(), onReplace: vi.fn(), onSelectChange: vi.fn() };
    r(<AAPhotoThumbnail alt="Lorem" cover={false} {...fns} />);
    expect(screen.getByRole("group", { name: "Lorem" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Quitar foto" }));
    fireEvent.click(screen.getByRole("button", { name: "Mover antes" }));
    fireEvent.click(screen.getByRole("button", { name: "Mover después" }));
    fireEvent.click(screen.getByRole("button", { name: "Usar como portada" }));
    fireEvent.click(screen.getByRole("button", { name: "Cambiar foto" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Seleccionar foto" }));
    for (const fn of Object.values(fns)) expect(fn).toHaveBeenCalled();
    expect(fns.onSelectChange).toHaveBeenCalledWith(true);
  });
  it("warning: describe el grupo con el texto, no bloquea las acciones y error manda", () => {
    const onRemove = vi.fn();
    const { rerender } = r(<AAPhotoThumbnail alt="Lorem" warning warningText="Foto vertical" onRemove={onRemove} />);
    const group = screen.getByRole("group", { name: "Lorem" });
    expect(group).toHaveProperty("dataset.warning", "true");
    const icon = screen.getByRole("img", { name: "Foto vertical" });
    expect(group.getAttribute("aria-describedby")).toBe(icon.id);
    expect(icon.tabIndex).toBe(0);
    fireEvent.click(screen.getByRole("button", { name: "Quitar foto" }));
    expect(onRemove).toHaveBeenCalled();
    rerender(<AAProvider><AAPhotoThumbnail alt="Lorem" warning /></AAProvider>);
    expect(screen.getByRole("img", { name: "Revisa esta foto" })).toBeTruthy();
    rerender(<AAProvider><AAPhotoThumbnail alt="Lorem" warning error /></AAProvider>);
    expect(screen.queryByRole("img", { name: "Revisa esta foto" })).toBeNull();
    expect(screen.getByRole("group").dataset.warning).toBeUndefined();
  });
  it("Portada en el nombre y en el badge", () => {
    r(<AAPhotoThumbnail alt="Lorem" cover />);
    expect(screen.getByRole("group", { name: "Lorem, Portada" })).toBeTruthy();
    expect(screen.getByText("Portada")).toBeTruthy();
  });
  it("Medium: el resto va en Más acciones", () => {
    const onMoveAfter = vi.fn();
    r(<AAPhotoThumbnail alt="Lorem" size="medium" onMoveAfter={onMoveAfter} />);
    expect(screen.queryByRole("button", { name: "Mover después" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Más acciones" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Mover después" }));
    expect(onMoveAfter).toHaveBeenCalled();
  });
  it("Error: texto y solo Quitar; Uploading y Disabled sin acciones", () => {
    const { unmount } = r(<AAPhotoThumbnail alt="Lorem" error errorText="Lorem ipsum" />);
    expect(screen.getByText("Lorem ipsum")).toBeTruthy();
    expect(screen.getAllByRole("button").map((b) => b.getAttribute("aria-label"))).toEqual(["Quitar foto"]);
    unmount();
    r(<><AAPhotoThumbnail alt="A" loading /><AAPhotoThumbnail alt="B" disabled /></>);
    expect(screen.queryAllByRole("button")).toHaveLength(0);
    expect(screen.getByRole("status", { name: "Subiendo foto" })).toBeTruthy();
  });
  it("actions elige qué se muestra", () => {
    r(<AAPhotoThumbnail alt="Lorem" actions={["remove"]} />);
    expect(screen.getAllByRole("button").map((b) => b.getAttribute("aria-label"))).toEqual(["Quitar foto"]);
    expect(screen.queryByRole("checkbox")).toBeNull();
  });
});
