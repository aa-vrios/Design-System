import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { HomeOutlined } from "@mui/icons-material";
import { AAProvider } from "../../lib/AAProvider";
import { AAAutocomplete } from "./Autocomplete";

afterEach(cleanup);

const PLACES = [
  { id: 1, display_name: "Av. de los Lagos 1250, Villa La Angostura" },
  { id: 2, display_name: "Calle de los Arrayanes 34, Bariloche" },
];

const renderAC = (props) =>
  render(
    <AAProvider>
      <AAAutocomplete label="Dirección" open {...props} />
    </AAProvider>
  );

describe("AAAutocomplete", () => {
  it("usa getOptionLabel para el texto de opciones que son objetos sin label", () => {
    renderAC({
      options: PLACES,
      getOptionLabel: (o) => (typeof o === "string" ? o : o.display_name),
      getOptionIcon: () => HomeOutlined,
      wrapOptions: true,
      freeSolo: true,
    });
    for (const p of PLACES) {
      expect(screen.getByRole("option", { name: p.display_name })).toBeTruthy();
    }
  });

  it("sigue mostrando opciones con label", () => {
    renderAC({ options: [{ label: "Casa" }, { label: "Departamento" }] });
    expect(screen.getByRole("option", { name: "Casa" })).toBeTruthy();
    expect(screen.getByRole("option", { name: "Departamento" })).toBeTruthy();
  });

  it("sigue mostrando opciones que son strings", () => {
    renderAC({ options: ["Palermo", "Recoleta"] });
    expect(screen.getByRole("option", { name: "Palermo" })).toBeTruthy();
    expect(screen.getByRole("option", { name: "Recoleta" })).toBeTruthy();
  });
  it("required: el asterisco es rojo como en AATextField y el campo conserva su nombre (1.28.3)", () => {
    const { container } = render(<AAProvider><AAAutocomplete label="Provincia" required options={["Córdoba"]} /></AAProvider>);
    const input = screen.getByRole("combobox", { name: "Provincia" });
    expect(input.getAttribute("placeholder")).toBe("");
    const star = [...container.querySelectorAll("span")].find((s) => s.textContent === "*" && s.closest("[aria-hidden]"));
    expect(star).toBeTruthy();
  });
});
