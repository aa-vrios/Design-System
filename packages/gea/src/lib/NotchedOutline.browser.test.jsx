// Label flotante sobre fondos que no son blancos (Chrome real): el hueco del
// borde debe dejar ver el fondo, sin el parche background-surface de antes.
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { page } from "vitest/browser";
import { render, cleanup, screen } from "@testing-library/react";
import { AAProvider, AATextField, AAQuantityStepper, tokens } from "../index";
import { figmaVarsLight } from "../figmaVars";

afterEach(cleanup);

// Color del píxel (x, y) de la página, leído de una captura real.
const pixel = async (x, y) => {
  const base64 = await page.screenshot({ save: false });
  const img = new Image();
  img.src = `data:image/png;base64,${base64}`;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = img.width; c.height = img.height;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0);
  const k = img.width / window.innerWidth;
  const [r, g, b] = ctx.getImageData(Math.round(x * k), Math.round(y * k), 1, 1).data;
  return `#${[r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("")}`;
};
const BG = figmaVarsLight["background-default"];
// Espera hasta que el píxel tenga el color esperado (la animación del hueco
// puede tardar más con la máquina cargada); falla a los 3 s con el último color.
// Punto dentro del hueco que no cae sobre letras: 2 px adentro del aire de
// 4 px que el <legend> deja a la izquierda del label (no depende de la fuente).
const gapX = (root) => root.querySelector("legend span").getBoundingClientRect().left + 2;
const pixelBecomes = async (x, y, want) => {
  let got;
  for (let i = 0; i < 30; i++) { got = await pixel(x, y); if (got === want) return got; await new Promise((r) => setTimeout(r, 100)); }
  return got;
};

describe("label flotante con corte real del borde", () => {
  it("Text Field: el hueco deja ver background-default y el borde sigue a los lados", async () => {
    await page.viewport(600, 300);
    const { container } = render(<AAProvider mode="light"><div style={{ background: BG, padding: 40 }}><AATextField label="Lorem ipsum" value="Dolor" width={300} size="large" /></div></AAProvider>);
    const input = screen.getByRole("textbox");
    const box = input.closest("div").parentElement.getBoundingClientRect();
    expect(await pixelBecomes(gapX(container), box.top, BG)).toBe(BG);
    expect(await pixel(box.left + 4, box.top)).not.toBe(BG);
    expect(await pixel(box.right - 6, box.top)).not.toBe(BG);
    expect(tokens).toBeTruthy();
  });
  it("Quantity Stepper floating: igual", async () => {
    await page.viewport(600, 300);
    const { container } = render(<AAProvider mode="light"><div style={{ background: BG, padding: 40 }}><AAQuantityStepper id="qs" label="Lorem" showLabel labelPosition="floating" /></div></AAProvider>);
    const box = screen.getByRole("spinbutton").parentElement.getBoundingClientRect();
    expect(await pixelBecomes(gapX(container), box.top, BG)).toBe(BG);
    expect(await pixel(box.left + box.width * 0.75, box.top)).not.toBe(BG);
  });
});
