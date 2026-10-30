import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AACheckList, AAStatGroup, AAFeatureCard, AAPlanCard, AAInfoBanner } from "./Marketing";

afterEach(cleanup);
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);

describe("Marketing", () => {
  it("AACheckList arma una lista con un ítem por texto", () => {
    r(<AACheckList items={["Uno", "Dos", "Tres"]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });
  it("AAStatGroup muestra encabezado y datos", () => {
    r(<AAStatGroup header="En Carlos Paz" stats={[{ value: "488", label: "alojamientos" }]} />);
    expect(screen.getByText("En Carlos Paz")).toBeTruthy();
    expect(screen.getByText("488")).toBeTruthy();
  });
  it("AAFeatureCard de paso muestra el número y el título como h3", () => {
    r(<AAFeatureCard type="step" number={2} title="Carga tu alojamiento" description="..." />);
    expect(screen.getByText("2")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Carga tu alojamiento" })).toBeTruthy();
  });
  it("AAPlanCard destacado muestra el Badge y el botón", () => {
    r(<AAPlanCard featured name="Destacado" items={["a"]} action={<button>Empezar</button>} />);
    expect(screen.getByText("Recomendado")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Empezar" })).toBeTruthy();
  });
  it("AAInfoBanner muestra badge, título y texto", () => {
    r(<AAInfoBanner badge="Incluido" title="Aparece en Google" description="Texto" />);
    expect(screen.getByText("Incluido")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Aparece en Google" })).toBeTruthy();
  });
});
