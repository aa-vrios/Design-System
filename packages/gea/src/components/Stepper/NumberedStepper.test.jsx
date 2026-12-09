import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAStepper } from "./Stepper";

afterEach(cleanup);
const steps = [{ label: "Uno", description: "Lorem" }, { label: "Dos" }, { label: "Tres" }];

describe("AAStepper numbered", () => {
  it("lista con el paso actual marcado y el estado de los demás para lectores", () => {
    render(<AAProvider><AAStepper variant="numbered" steps={steps} current={1} /></AAProvider>);
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(3);
    expect(items[1].getAttribute("aria-current")).toBe("step");
    expect(items[0].textContent).toContain("Uno, completado");
    expect(items[2].textContent).toContain("Tres, pendiente");
    expect(screen.getByText("Lorem")).toBeTruthy();
  });
  it("vertical: sin línea después del último paso", () => {
    const { container } = render(<AAProvider><AAStepper variant="numbered" orientation="vertical" steps={steps} current={0} /></AAProvider>);
    expect(container.querySelectorAll('[data-line="after"]')).toHaveLength(2);
  });
  it("paso hecho: check en lugar del número; pendiente y actual con número", () => {
    const { container } = render(<AAProvider><AAStepper variant="numbered" steps={steps} current={1} /></AAProvider>);
    const circles = [...container.querySelectorAll("[data-step-circle]")];
    expect(circles.map((c) => c.getAttribute("data-step-circle"))).toEqual(["done", "current", "pending"]);
    expect(circles.map((c) => c.textContent)).toEqual(["", "2", "3"]);
  });
});
