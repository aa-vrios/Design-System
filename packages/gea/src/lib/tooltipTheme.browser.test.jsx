// Tooltip con las variables Tooltip/* (1.28.0): en oscuro es claro con texto
// oscuro; en claro, oscuro con texto blanco (Chrome real).
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup, screen } from "@testing-library/react";
import { AAProvider, AATooltip } from "../index";

afterEach(cleanup);

const mount = async (mode) => {
  render(<AAProvider mode={mode}><AATooltip title="Lorem ipsum" open arrow><button type="button">Lorem</button></AATooltip></AAProvider>);
  const tip = await screen.findByRole("tooltip");
  return getComputedStyle(tip.querySelector(".MuiTooltip-tooltip"));
};

describe("Tooltip por modo", () => {
  it("oscuro: fondo neutral-100, texto neutral-900, borde neutral-300", async () => {
    const s = await mount("dark");
    expect([s.backgroundColor, s.color, s.borderTopColor]).toEqual(["rgb(242, 242, 242)", "rgb(20, 20, 20)", "rgb(201, 201, 201)"]);
  });
  it("claro: #141414 al 90 %, texto blanco, borde border-focus", async () => {
    const s = await mount("light");
    expect([s.backgroundColor, s.color, s.borderTopColor]).toEqual(["rgba(20, 20, 20, 0.9)", "rgb(255, 255, 255)", "rgb(89, 89, 89)"]);
  });
});
