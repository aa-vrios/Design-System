import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AACountUp, AAWordReveal, AAReveal } from "./Motion";
import { AATextField } from "../TextField/TextField";
import { AABreadcrumb } from "../Breadcrumb/Breadcrumb";

afterEach(cleanup);
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);

describe("Motion", () => {
  it("AACountUp deja el valor final para lectores y el conteo aria-hidden", () => {
    const { container } = r(<AACountUp value="+90 mil" />);
    expect(screen.getByText("+90 mil")).toBeTruthy();
    expect(container.querySelector("[aria-hidden]")).toBeTruthy();
  });
  it("AAWordReveal deja el texto completo para lectores", () => {
    r(<h2><AAWordReveal>Lorem ipsum dolor</AAWordReveal></h2>);
    expect(screen.getByRole("heading", { name: /Lorem ipsum dolor/ })).toBeTruthy();
  });
  it("AAReveal muestra el contenido sin IntersectionObserver", () => {
    r(<AAReveal>Hola</AAReveal>);
    expect(screen.getByText("Hola")).toBeTruthy();
  });
});

describe("Label flotante y handlers", () => {
  it("AATextField: en reposo el placeholder es el label; con foco, el ejemplo; y onFocus propio no pisa el del componente", () => {
    let called = 0;
    r(<AATextField label="Tu nombre" placeholder="Ej: Juana" required onFocus={() => { called++; }} />);
    expect(screen.queryByText("Ej: Juana")).toBeNull();
    expect(screen.getAllByText("Tu nombre").length).toBe(2);
    fireEvent.focus(screen.getByRole("textbox"));
    expect(called).toBe(1);
    expect(screen.getByText("Ej: Juana")).toBeTruthy();
  });
  it("AABreadcrumb acepta `to` con linkComponent", () => {
    const Link = ({ to, children, ...p }) => <a data-to={to} href={to} {...p}>{children}</a>;
    r(<AABreadcrumb linkComponent={Link} items={[{ label: "Inicio", to: "/" }, { label: "Actual" }]} />);
    expect(screen.getByRole("link", { name: "Inicio" }).getAttribute("data-to")).toBe("/");
  });
});
