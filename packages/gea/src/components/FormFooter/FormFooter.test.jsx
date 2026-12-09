import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { HelpOutlineOutlined, Help } from "@mui/icons-material";
import { AAProvider } from "../../lib/AAProvider";
import { AAFormFooter } from "./FormFooter";

afterEach(cleanup);
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);

describe("AAFormFooter startActions (1.28.4)", () => {
  const help = vi.fn(), save = vi.fn();
  const actions = [{ label: "¿Dudas?", icon: HelpOutlineOutlined, activeIcon: Help, onClick: help }, { label: "Guardar y salir", onClick: save }];
  it("desktop: botones con texto después de Cancelar", () => {
    r(<AAFormFooter position="static" onCancel={() => {}} onNext={() => {}} startActions={actions} />);
    const btns = screen.getAllByRole("button").map((b) => b.textContent);
    expect(btns.slice(0, 3)).toEqual(["Cancelar", "¿Dudas?", "Guardar y salir"]);
    fireEvent.click(screen.getByRole("button", { name: "Guardar y salir" }));
    expect(save).toHaveBeenCalled();
  });
  it("mobile: la acción con ícono pasa a Icon Button con nombre; la de texto sigue como botón", () => {
    r(<AAFormFooter position="static" breakpoint="mobile" onCancel={() => {}} onNext={() => {}} startActions={actions} />);
    const icon = screen.getByRole("button", { name: "¿Dudas?" });
    expect(icon.className).not.toMatch(/MuiButton-text/);
    expect(icon.querySelector("svg")).not.toBeNull();
    fireEvent.click(icon);
    expect(help).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Guardar y salir" }).textContent).toBe("Guardar y salir");
  });
  it("inline: sin landmark ni barra, mismos botones", () => {
    render(<AAProvider><AAFormFooter position="inline" onBack={() => {}} onNext={() => {}} /></AAProvider>);
    expect(screen.queryByRole("contentinfo")).toBeNull();
    expect(screen.getByRole("button", { name: "Anterior" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Siguiente" }).closest("[data-position]").dataset.position).toBe("inline");
  });
});
