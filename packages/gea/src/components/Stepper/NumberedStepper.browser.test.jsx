// Medidas del Numbered Stepper contra el master 1666:141 (Chrome real).
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { page } from "vitest/browser";
import { render, cleanup, screen } from "@testing-library/react";
import { AAProvider, AAStepper } from "../../index";

afterEach(cleanup);
const steps = [1, 2, 3].map(() => ({ label: "Lorem ipsum", description: "Lorem ipsum dolor sit amet" }));
const rel = (box, el) => { const b = el.getBoundingClientRect(); return { x: Math.round(b.left - box.left), y: Math.round(b.top - box.top), w: Math.round(b.width), h: Math.round(b.height) }; };

describe("Numbered Stepper en Chrome real", () => {
  it("Horizontal: 600 × 94, pasos de 200 con el círculo centrado", async () => {
    await page.viewport(1024, 800);
    render(<AAProvider><AAStepper variant="numbered" steps={steps} current={1} sx={{ width: 600 }} /></AAProvider>);
    const list = screen.getByRole("list");
    const box = list.getBoundingClientRect();
    expect([Math.round(box.width), Math.round(box.height)]).toEqual([600, 94]);
    expect(screen.getAllByRole("listitem").map((li) => rel(box, li).x)).toEqual([0, 200, 400]);
    const circles = [...list.querySelectorAll("[data-step-circle]")];
    expect(circles.map((c) => rel(box, c))).toEqual([76, 276, 476].map((x) => ({ x, y: 0, w: 48, h: 48 })));
  });
  it("Vertical: pasos de 74 (222 en total), texto a 64", () => {
    render(<AAProvider><AAStepper variant="numbered" orientation="vertical" steps={steps} current={1} sx={{ width: 320 }} /></AAProvider>);
    const box = screen.getByRole("list").getBoundingClientRect();
    expect(Math.round(box.height)).toBe(222);
    expect(screen.getAllByRole("listitem").map((li) => rel(box, li).y)).toEqual([0, 74, 148]);
    const label = screen.getAllByText("Lorem ipsum dolor sit amet")[0];
    expect(rel(box, label)).toMatchObject({ x: 64, y: 34 });
  });
});
