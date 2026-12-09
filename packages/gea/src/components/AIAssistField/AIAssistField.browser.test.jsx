// Medidas del AI Assist Field contra el master 1669:1104 (Chrome real).
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { page } from "vitest/browser";
import { render, cleanup, screen } from "@testing-library/react";
import { AAProvider, AAAIAssistField } from "../../index";

afterEach(cleanup);
const h = (el) => Math.round(el.getBoundingClientRect().height);
const never = () => new Promise(() => {});

describe("AI Assist Field en Chrome real", () => {
  it("Label: el bloque mide 80 (Large) y 68 (Medium) con y sin la acción", async () => {
    await page.viewport(1024, 800);
    const { container } = render(<AAProvider>
      <AAAIAssistField label="Lorem" onGenerate={never} width={482} />
      <AAAIAssistField label="Lorem" width={482} />
      <AAAIAssistField label="Lorem" onGenerate={never} breakpoint="mobile" width={343} />
      <AAAIAssistField label="Lorem" breakpoint="mobile" width={343} />
    </AAProvider>);
    const blocks = [...container.querySelectorAll("[data-ai-state]")];
    expect(blocks.map(h)).toEqual([80, 80, 68, 68]);
    expect(h(screen.getAllByRole("button", { name: "Escribir con IA" })[0])).toBe(18);
  });
  it("Field: el campo no cambia de alto (52 / 40) y Loading suma el panel de 52 + 8", async () => {
    const { container } = render(<AAProvider>
      <AAAIAssistField label="Lorem" labelPlacement="floating" onGenerate={never} width={482} />
      <AAAIAssistField label="Lorem" labelPlacement="floating" onGenerate={never} breakpoint="mobile" width={343} />
    </AAProvider>);
    const blocks = [...container.querySelectorAll("[data-ai-state]")];
    expect(blocks.map(h)).toEqual([52, 40]);
    const btn = screen.getAllByRole("button", { name: "Escribir con IA" })[0];
    btn.click();
    await screen.findByText("Escribiendo una sugerencia con IA…");
    expect(btn.getAttribute("aria-busy")).toBe("true");
    expect(h(blocks[0])).toBe(112);
  });
});
