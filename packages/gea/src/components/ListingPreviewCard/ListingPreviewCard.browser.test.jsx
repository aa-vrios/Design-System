// Listing Preview Card contra el master 1679:563 (Chrome real): medidas y destello.
import React, { StrictMode } from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup, screen } from "@testing-library/react";
import { AAProvider, AAListingPreviewCard } from "../../index";

afterEach(cleanup);
const DATA = { name: "Lorem ipsum dolor", type: "Lorem", location: "Ipsum, dolor", price: { amount: "$ 45.000" }, amenities: ["Lorem", "Ipsum dolor", "Sit amet"], benefits: ["Lorem ipsum dolor sit amet", "Lorem ipsum dolor sit amet"] };
const size = (el) => { const b = el.getBoundingClientRect(); return [Math.round(b.width), Math.round(b.height)]; };

describe("Listing Preview Card en Chrome real", () => {
  it("Vertical 343 × 392 y Placeholder 343 × 294", () => {
    render(<AAProvider><AAListingPreviewCard {...DATA} aria-label="A" /><AAListingPreviewCard aria-label="B" /></AAProvider>);
    expect(size(screen.getByRole("article", { name: "A" }))).toEqual([343, 392]);
    expect(size(screen.getByRole("article", { name: "B" }))).toEqual([343, 294]);
  });
  it("Compact 360 × 170 y Placeholder 360 × 130", () => {
    render(<AAProvider><AAListingPreviewCard {...DATA} showBenefits={false} layout="compact" aria-label="A" /><AAListingPreviewCard layout="compact" aria-label="B" /></AAProvider>);
    expect(size(screen.getByRole("article", { name: "A" }))).toEqual([360, 170]);
    expect(size(screen.getByRole("article", { name: "B" }))).toEqual([360, 130]);
  });
  it("destella 400 ms después del último cambio", async () => {
    const { rerender, container } = render(<AAProvider><AAListingPreviewCard {...DATA} /></AAProvider>);
    rerender(<AAProvider><AAListingPreviewCard {...DATA} name="Otro" /></AAProvider>);
    expect(container.querySelector("[data-flash]")).toBeNull();
    await new Promise((r) => setTimeout(r, 500));
    expect(container.querySelector("[data-flash]")).not.toBeNull();
  });
  it("no destella al montar en modo estricto", async () => {
    const { container } = render(<StrictMode><AAProvider><AAListingPreviewCard {...DATA} /></AAProvider></StrictMode>);
    await new Promise((r) => setTimeout(r, 500));
    expect(container.querySelector("[data-flash]")).toBeNull();
  });
});
