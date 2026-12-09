// List Item en Chrome real: acciones con clic real y medidas del master 1678:184.
import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render, cleanup, screen } from "@testing-library/react";
import { AAProvider, AAListItem } from "../../index";

afterEach(cleanup);
const rel = (box, el) => { const b = el.getBoundingClientRect(); return { x: Math.round(b.left - box.left), y: Math.round(b.top - box.top), w: Math.round(b.width), h: Math.round(b.height) }; };

describe("List Item en Chrome real", () => {
  it("Desktop Error mide como 1678:64 y las acciones responden al clic", async () => {
    await page.viewport(1024, 600);
    const onAction = vi.fn(); const onRemove = vi.fn();
    render(<AAProvider><div style={{ width: 720 }}><AAListItem title="Lorem ipsum" summary="Lorem · ipsum · dolor sit" status="error" errorText="Lorem ipsum dolor sit amet" onAction={onAction} onRemove={onRemove} /></div></AAProvider>);
    const box = document.querySelector('[data-status="error"]').getBoundingClientRect();
    expect([Math.round(box.width), Math.round(box.height)]).toEqual([720, 98]);
    expect(rel(box, screen.getByRole("button", { name: "Quitar Lorem ipsum" }))).toEqual({ x: 675, y: 23, w: 28, h: 28 });
    expect(rel(box, screen.getByText("Lorem ipsum dolor sit amet")).y).toBe(65);
    await userEvent.click(screen.getByRole("button", { name: "Corregir" }));
    await userEvent.click(screen.getByRole("button", { name: "Quitar Lorem ipsum" }));
    expect([onAction.mock.calls.length, onRemove.mock.calls.length]).toEqual([1, 1]);
  });
  it("Mobile Complete: 343 × 114, acciones debajo", () => {
    render(<AAProvider><div style={{ width: 343 }}><AAListItem breakpoint="mobile" title="Lorem ipsum" summary="Lorem · ipsum · dolor sit" onAction={() => {}} onRemove={() => {}} /></div></AAProvider>);
    const box = document.querySelector('[data-status="complete"]').getBoundingClientRect();
    expect([Math.round(box.width), Math.round(box.height)]).toEqual([343, 114]);
    expect(rel(box, screen.getByRole("button", { name: "Editar" }))).toMatchObject({ x: 17, y: 69, h: 28 });
  });
});
