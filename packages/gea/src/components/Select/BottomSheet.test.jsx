import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { BottomSheetModal } from "./Select";

afterEach(cleanup);
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);

describe("AABottomSheet", () => {
  it("contenido libre: diálogo con el título como nombre; Escape y el fondo cierran", () => {
    const onClose = vi.fn();
    const { container } = r(<BottomSheetModal open onClose={onClose} title="Lorem">Ipsum</BottomSheetModal>);
    const dialog = screen.getByRole("dialog", { name: "Lorem" });
    fireEvent.keyDown(dialog, { key: "Escape" });
    fireEvent.click(container.querySelector("[role='dialog']").parentElement);
    expect(onClose).toHaveBeenCalledTimes(2);
  });
  it("por defecto: absoluta y sin padding en el contenido", () => {
    r(<BottomSheetModal open title="Lorem">Ipsum</BottomSheetModal>);
    const dialog = screen.getByRole("dialog");
    expect(getComputedStyle(dialog.parentElement).position).toBe("absolute");
    // jsdom 25 (el de Gea, Node 18) deja vacío lo que no se declaró; jsdom 31 devuelve el inicial "0px".
    expect(getComputedStyle(dialog.querySelector("[data-aa-sheet-content]")).paddingLeft || "0px").toBe("0px");
  });
  it("`fixed` cubre la ventana y `padded` da el padding del slot (8/24/12)", () => {
    r(<BottomSheetModal open fixed padded title="Lorem">Ipsum</BottomSheetModal>);
    const dialog = screen.getByRole("dialog");
    expect(getComputedStyle(dialog.parentElement).position).toBe("fixed");
    const content = getComputedStyle(dialog.querySelector("[data-aa-sheet-content]"));
    expect([content.paddingTop, content.paddingLeft, content.paddingBottom]).toEqual(["8px", "24px", "12px"]);
  });
  it("con `menu` el contenido es un menú ARIA", () => {
    r(<BottomSheetModal open menu title="Lorem"><div role="menuitem" tabIndex={-1}>Ipsum</div></BottomSheetModal>);
    expect(screen.getByRole("menu", { name: "Lorem" })).toBeTruthy();
  });
});
