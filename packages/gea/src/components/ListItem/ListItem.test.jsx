import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAListItem } from "./ListItem";

afterEach(cleanup);
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);

describe("AAListItem", () => {
  it("cada estado con su badge y su acción", () => {
    for (const [status, badge, action] of [["complete", "Completo", "Editar"], ["incomplete", "Incompleto", "Completar"], ["error", "Con error", "Corregir"]]) {
      const onAction = vi.fn();
      const { unmount } = r(<AAListItem title="Lorem" status={status} onAction={onAction} />);
      expect(screen.getByText(badge)).toBeTruthy();
      fireEvent.click(screen.getByRole("button", { name: action }));
      expect(onAction).toHaveBeenCalled();
      unmount();
    }
  });
  it("Quitar con el título y error con la causa", () => {
    const onRemove = vi.fn();
    r(<AAListItem title="Lorem" status="error" errorText="Ipsum" onRemove={onRemove} />);
    fireEvent.click(screen.getByRole("button", { name: "Quitar Lorem" }));
    expect(onRemove).toHaveBeenCalled();
    expect(screen.getByText("Ipsum")).toBeTruthy();
  });
  it("acciones extra: con ícono (aria-label con el título) y con texto", () => {
    const dup = vi.fn(), prev = vi.fn();
    r(<AAListItem title="Lorem" actions={[{ label: "Duplicar", icon: () => null, onClick: dup }, { label: "Vista previa", onClick: prev }]} onAction={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: "Duplicar Lorem" }));
    fireEvent.click(screen.getByRole("button", { name: "Vista previa" }));
    expect(dup).toHaveBeenCalled();
    expect(prev).toHaveBeenCalled();
  });
});
