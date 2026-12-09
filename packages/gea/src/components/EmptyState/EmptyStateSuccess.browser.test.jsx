// Empty State Tone=Success contra el master (Chrome real).
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { page } from "vitest/browser";
import { render, cleanup, screen } from "@testing-library/react";
import { AAProvider, AAEmptyState } from "../../index";

afterEach(cleanup);
const steps = [1, 2, 3].map(() => ({ label: "Lorem ipsum", description: "Lorem ipsum dolor sit amet" }));
const desc = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.";

describe("Empty State éxito en Chrome real", () => {
  it("Inline 358 × 498 (1679:683) y Page 560 × 586 (1679:746)", async () => {
    await page.viewport(1024, 900);
    render(<AAProvider>
      <AAEmptyState variant="success" title="Lorem ipsum dolor sit" description={desc} steps={steps} current={1} primaryAction={{ label: "Lorem" }} sx={{ width: 358 }} />
      <AAEmptyState variant="page" tone="success" title="Lorem ipsum dolor sit" description={desc} steps={steps} current={1} primaryAction={{ label: "Lorem" }} />
    </AAProvider>);
    const boxes = screen.getAllByRole("heading").map((h) => h.parentElement.parentElement.getBoundingClientRect());
    expect(boxes.map((b) => [Math.round(b.width), Math.round(b.height)])).toEqual([[358, 498], [560, 586]]);
  });
  it("con ilustración: 240 de ancho en Page y 160 en Inline, centrada", async () => {
    await page.viewport(1024, 900);
    const { container } = render(<AAProvider>
      <AAEmptyState variant="page" tone="success" illustration="success" title="Lorem" />
      <AAEmptyState illustration="empty" title="Ipsum" sx={{ width: 358 }} />
    </AAProvider>);
    const ills = [...container.querySelectorAll("span[aria-hidden='true']")];
    const r = ills.map((el) => el.getBoundingClientRect());
    expect(r.map((b) => [Math.round(b.width), Math.round(b.height)])).toEqual([[240, 221], [160, 147]]);
    const pageBox = ills[0].parentElement.getBoundingClientRect();
    expect(Math.round(r[0].left - pageBox.left)).toBe(Math.round(pageBox.right - r[0].right));
  });
});

