// Quantity Stepper en Chrome real: ancho con label flotante y fullWidth (1.28.1).
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup, screen } from "@testing-library/react";
import { AAProvider, AAQuantityStepper } from "../../index";

afterEach(cleanup);
const box = (el) => el.getBoundingClientRect();

describe("Quantity Stepper en Chrome real", () => {
  it("con label flotante largo, el título queda en una línea y el stepper lo contiene", () => {
    render(<AAProvider><AAQuantityStepper id="q" size="small" showLabel labelPosition="floating" label="Cantidad de huéspedes adultos" /></AAProvider>);
    const label = document.querySelector(".aa-qs-label");
    const field = screen.getByRole("spinbutton").parentElement;
    expect(box(label).height).toBeLessThan(20); // una sola línea (dos medirían ~26)
    expect(box(field).right).toBeGreaterThanOrEqual(box(label).right + 8);
  });
  it("con label corto mide lo mismo que antes (Large: 40 + 56 + 40 + padding = 148)", () => {
    render(<AAProvider><AAQuantityStepper id="q" showLabel labelPosition="floating" label="Lorem" /></AAProvider>);
    expect(Math.round(box(screen.getByRole("spinbutton").parentElement).width)).toBe(148);
  });
  it("fullWidth: ocupa el ancho y los botones quedan en los extremos", () => {
    for (const props of [{}, { showLabel: true }, { showLabel: true, labelPosition: "floating" }]) {
      const { unmount } = render(<AAProvider><div style={{ width: 320 }}><AAQuantityStepper id="q" fullWidth label="Lorem" {...props} /></div></AAProvider>);
      const field = screen.getByRole("spinbutton").parentElement;
      const [minus, plus] = screen.getAllByRole("button");
      expect(Math.round(box(field).width)).toBe(320);
      expect(Math.round(box(field).right - box(plus).right)).toBe(6);
      expect(Math.round(box(minus).left - box(field).left)).toBe(6);
      unmount();
    }
  });
});
