import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AADrawer } from "./Drawer";

afterEach(cleanup);
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);

describe("AADrawer", () => {
  it("es un diálogo con el título como nombre; Cerrar y Escape llaman a onClose", () => {
    const onClose = vi.fn();
    r(<AADrawer open onClose={onClose} title="Lorem" primaryAction={{ label: "Ipsum", onClick: () => {} }}>Dolor</AADrawer>);
    const dialog = screen.getByRole("dialog", { name: "Lorem" });
    expect(dialog.getAttribute("aria-modal")).toBe("true");
    expect(screen.getByRole("button", { name: "Ipsum" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Cerrar" }));
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(2);
  });
  it("cerrado no monta nada", () => {
    r(<AADrawer title="Lorem">Dolor</AADrawer>);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
