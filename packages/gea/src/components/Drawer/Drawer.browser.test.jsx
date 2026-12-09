// Medidas del Drawer contra el master 1670:62 (Chrome real).
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { page } from "vitest/browser";
import { render, cleanup, screen } from "@testing-library/react";
import { AAProvider, AADrawer } from "../../index";

afterEach(cleanup);

describe("Drawer en Chrome real", () => {
  it("Desktop: 400 a la derecha, header 64 + 1, footer 84 + 1", async () => {
    await page.viewport(1024, 640);
    render(<AAProvider><AADrawer open title="Lorem ipsum" primaryAction={{ label: "Lorem ipsum" }}>Lorem</AADrawer></AAProvider>);
    const dialog = await screen.findByRole("dialog");
    await new Promise((res) => setTimeout(res, 400));
    const b = dialog.getBoundingClientRect();
    expect([Math.round(b.width), Math.round(b.height), Math.round(b.right)]).toEqual([400, 640, 1024]);
    const header = screen.getByRole("heading").parentElement.getBoundingClientRect();
    expect(Math.round(header.height)).toBe(65);
    const close = screen.getByRole("button", { name: "Cerrar" }).getBoundingClientRect();
    expect([Math.round(close.width), Math.round(b.right - close.right), Math.round(close.top - b.top)]).toEqual([40, 12, 12]);
    const cta = screen.getByRole("button", { name: "Lorem ipsum" }).getBoundingClientRect();
    expect([Math.round(cta.width), Math.round(cta.height), Math.round(b.bottom - cta.bottom)]).toEqual([352, 52, 16]);
  });
});
