import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAAutosaveStatus } from "./AutosaveStatus";

afterEach(cleanup);
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);

describe("AAAutosaveStatus", () => {
  it("anuncia cada estado con su texto", () => {
    for (const [status, text] of [["saved", "Guardado"], ["saving", "Guardando…"], ["error", "No se pudo guardar"], ["offline", "Sin conexión"]]) {
      const { unmount } = r(<AAAutosaveStatus status={status} />);
      expect(screen.getByRole("status").textContent).toBe(text);
      unmount();
    }
  });
  it("Error con onRetry muestra Reintentar; compact no", () => {
    const onRetry = vi.fn();
    const { unmount } = r(<AAAutosaveStatus status="error" onRetry={onRetry} />);
    fireEvent.click(screen.getByRole("button", { name: "Reintentar" }));
    expect(onRetry).toHaveBeenCalled();
    unmount();
    r(<AAAutosaveStatus status="error" compact onRetry={onRetry} />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByRole("status").textContent).toBe("No se pudo guardar");
  });
  it("el tooltip dice hace cuánto se guardó", () => {
    r(<AAAutosaveStatus savedAt={new Date(Date.now() - 5 * 60000)} />);
    expect(screen.getByRole("status").getAttribute("aria-describedby") ?? screen.getByRole("status").getAttribute("title")).toBeTruthy();
  });
});
