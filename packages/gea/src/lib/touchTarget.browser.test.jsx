// Checkbox y Radio: área táctil 40 × 40 como el master 120:186 (Chrome real).
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup, screen } from "@testing-library/react";
import { AAProvider, AACheckbox, AARadio } from "../index";

afterEach(cleanup);

describe("área táctil de Checkbox y Radio", () => {
  it("miden 40 × 40", () => {
    render(<AAProvider><AACheckbox slotProps={{ input: { "aria-label": "Lorem" } }} /><AARadio slotProps={{ input: { "aria-label": "Ipsum" } }} /></AAProvider>);
    for (const name of ["Lorem", "Ipsum"]) {
      const root = screen.getByLabelText(name).parentElement.getBoundingClientRect();
      expect([Math.round(root.width), Math.round(root.height)]).toEqual([40, 40]);
    }
  });
});
