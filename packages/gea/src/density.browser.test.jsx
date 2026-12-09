// density="comfortable" (1.28.5) medido en Chrome real; default no cambia.
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup, screen } from "@testing-library/react";
import { Button } from "@mui/material";
import { EditOutlined } from "@mui/icons-material";
import { AAProvider, AATextField, AAIconButton, AABadge, AAHelperText, AAChipGroup, AATabs } from "./index";

afterEach(cleanup);
const h = (el) => Math.round(el.getBoundingClientRect().height);
// La caja del campo: el primer ancestro del input con borde.
const fieldBox = () => { let el = screen.getByRole("textbox").parentElement; while (el && getComputedStyle(el).borderTopStyle === "none") el = el.parentElement; return el; };
const ui = (
  <>
    <AATextField label="Nombre" placeholder="Lorem" />
    <Button variant="contained" size="small">Guardar</Button>
    <Button variant="link" size="small">Editar</Button>
    <AAIconButton size="small" icon={EditOutlined} aria-label="Lápiz" />
    <AABadge size="small">Nuevo</AABadge>
    <AAHelperText tone="info">Ayuda</AAHelperText>
    <AAChipGroup aria-label="Tipo" value="a" onChange={() => {}} options={[{ value: "a", label: "Casa" }]} />
    <AATabs value="a" onChange={() => {}} items={[{ value: "a", label: "Fotos" }]} />
  </>
);

describe("density", () => {
  it("comfortable: campos 56, botones 48, área táctil 48 y texto mínimo 14", () => {
    render(<AAProvider density="comfortable">{ui}</AAProvider>);
    // 56 en desktop (≥ 900 px) y 48 en mobile: el visor del test decide.
    expect(h(fieldBox())).toBe(window.innerWidth >= 900 ? 56 : 48);
    expect(h(screen.getByRole("button", { name: "Guardar" }))).toBe(48);
    const link = screen.getByRole("button", { name: "Editar" });
    expect(getComputedStyle(link, "::before").height).toBe("48px");
    const icon = screen.getByRole("button", { name: "Lápiz" });
    expect(h(icon)).toBe(28);
    expect(getComputedStyle(icon, "::before").width).toBe("48px");
    expect(getComputedStyle(screen.getByText("Nuevo")).fontSize).toBe("14px");
    expect(getComputedStyle(screen.getByText("Ayuda")).fontSize).toBe("14px");
    expect(getComputedStyle(screen.getByRole("radio", { name: "Casa" })).fontSize).toBe("16px");
    expect(h(screen.getByRole("radio", { name: "Casa" }))).toBe(48);
    expect(h(screen.getByRole("tab", { name: "Fotos" }))).toBe(48);
  });
  it("default: sin cambios", () => {
    render(<AAProvider>{ui}</AAProvider>);
    expect(h(fieldBox())).toBe(40);
    expect(h(screen.getByRole("button", { name: "Guardar" }))).toBe(28);
    expect(getComputedStyle(screen.getByRole("button", { name: "Lápiz" }), "::before").content).toBe("none");
    expect(getComputedStyle(screen.getByText("Ayuda")).fontSize).toBe("12px");
  });
});
