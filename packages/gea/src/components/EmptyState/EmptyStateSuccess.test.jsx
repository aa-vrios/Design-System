import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAEmptyState } from "./EmptyState";

afterEach(cleanup);

describe("AAEmptyState success", () => {
  it("pasos siguientes y dos acciones", () => {
    const a = vi.fn(); const b = vi.fn();
    render(<AAProvider><AAEmptyState variant="success" title="Lorem" steps={[{ label: "Uno" }, { label: "Dos" }]} current={1} primaryAction={{ label: "Ir", onClick: a }} secondaryAction={{ label: "Volver", onClick: b }} /></AAProvider>);
    expect(screen.getByRole("heading", { name: "Lorem" })).toBeTruthy();
    expect(screen.getAllByRole("listitem")[1].getAttribute("aria-current")).toBe("step");
    fireEvent.click(screen.getByRole("button", { name: "Ir" }));
    fireEvent.click(screen.getByRole("button", { name: "Volver" }));
    expect([a.mock.calls.length, b.mock.calls.length]).toEqual([1, 1]);
  });
  it("con `illustration` muestra la escena en lugar del círculo con ícono", () => {
    const { container } = render(<AAProvider><AAEmptyState variant="page" tone="success" illustration="success" title="Lorem" /></AAProvider>);
    expect(container.querySelector("[data-testid='CheckCircleIcon']")).toBeNull();
    expect(container.querySelector("span[aria-hidden='true']")).toBeTruthy();
  });
  it("sin `illustration` sigue el círculo con ícono", () => {
    const { container } = render(<AAProvider><AAEmptyState variant="success" title="Lorem" /></AAProvider>);
    expect(container.querySelector("[data-testid='CheckCircleIcon']")).toBeTruthy();
  });
});
