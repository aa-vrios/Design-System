// Medidas del Amenity Picker contra el master 1669:2046 (Chrome real).
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { page } from "vitest/browser";
import { render, cleanup, screen } from "@testing-library/react";
import { AAProvider, AAAmenityPicker } from "../../index";

afterEach(cleanup);
const featured = ["Lorem", "Ipsum dolor", "Sit amet", "Consectetur", "Adipiscing", "Elit sed"].map((label) => ({ value: label, label }));
const categories = ["Lorem ipsum", "Dolor sit amet", "Consectetur"].map((title, i) => ({ key: String(i), title, options: [{ value: `${i}a`, label: "Lorem" }] }));
const rel = (box, el) => { const b = el.getBoundingClientRect(); return { x: Math.round(b.left - box.left), y: Math.round(b.top - box.top), w: Math.round(b.width), h: Math.round(b.height) }; };

describe("Amenity Picker en Chrome real", () => {
  it("Desktop Error: chips de 36, acordeones de 56 a 136, error a 344 (1669:1386)", async () => {
    await page.viewport(1024, 800);
    render(<AAProvider><div style={{ width: 482 }}><AAAmenityPicker aria-label="Lorem" featured={featured} categories={categories} value={["Lorem"]} error /></div></AAProvider>);
    const box = screen.getByRole("group", { name: "Lorem" }).getBoundingClientRect();
    const chips = screen.getAllByRole("checkbox");
    expect(rel(box, chips[0])).toMatchObject({ x: 0, y: 32, h: 36 });
    const acc = screen.getAllByRole("button", { name: /opciones|elegida/ }).map((b) => b.closest(".MuiAccordion-root"));
    expect(acc.map((a) => [rel(box, a).y, rel(box, a).h])).toEqual([[136, 56], [200, 56], [264, 56]]);
    expect(rel(box, screen.getByText("Elige al menos 1 comodidad")).y).toBe(344);
  });
  it("Mobile: chips XL de 44 y acordeones de 52 (1669:1586)", () => {
    render(<AAProvider><div style={{ width: 343 }}><AAAmenityPicker aria-label="Lorem" breakpoint="mobile" featured={featured} categories={categories} value={[]} /></div></AAProvider>);
    const box = screen.getByRole("group", { name: "Lorem" }).getBoundingClientRect();
    expect(rel(box, screen.getAllByRole("checkbox")[0]).h).toBe(44);
    const acc = screen.getAllByRole("button", { name: /opciones/ }).map((b) => b.closest(".MuiAccordion-root"));
    expect(acc.map((a) => rel(box, a).h)).toEqual([52, 52, 52]);
  });
});
