import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, act } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAToast } from "./Toast";

afterEach(() => { cleanup(); vi.useRealTimers(); });
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);
// El timer de cierre arranca cuando terminó la entrada: se avanza por etapas.
const advance = (ms) => { act(() => { vi.advanceTimersByTime(100); }); act(() => { vi.advanceTimersByTime(ms); }); act(() => { vi.advanceTimersByTime(400); }); };

describe("AAToast · reglas de cierre y placement", () => {
  it("sin acción se cierra a los 5 s", () => {
    vi.useFakeTimers(); const onClose = vi.fn();
    r(<AAToast placement="top" title="Guardado" onClose={onClose} />);
    advance(5500);
    expect(onClose).toHaveBeenCalledOnce();
  });
  it("con actionLabel respeta autoDismissMs: null queda hasta cerrarlo y 15000 cierra a los 15 s", () => {
    vi.useFakeTimers(); const onClose = vi.fn();
    r(<AAToast placement="bottom" title="Foto quitada" actionLabel="Deshacer" onAction={() => {}} autoDismissMs={null} onClose={onClose} />);
    expect(screen.getByRole("button", { name: "Cerrar notificación" })).toBeTruthy();
    advance(60000);
    expect(onClose).not.toHaveBeenCalled();
    cleanup();
    r(<AAToast placement="bottom" title="Foto quitada" actionLabel="Deshacer" onAction={() => {}} autoDismissMs={15000} onClose={onClose} />);
    advance(10000);
    expect(onClose).not.toHaveBeenCalled();
    advance(5500);
    expect(onClose).toHaveBeenCalledOnce();
  });
  it("tone error nunca se cierra solo", () => {
    vi.useFakeTimers(); const onClose = vi.fn();
    r(<AAToast placement="top" tone="error" title="Error" onClose={onClose} />);
    advance(60000);
    expect(onClose).not.toHaveBeenCalled();
  });
  it("con CTA no se cierra solo salvo autoDismissMs de 30 s o más, y siempre tiene X", () => {
    vi.useFakeTimers(); const onClose = vi.fn();
    r(<AAToast placement="top" tone="info" title="Aviso" primaryCtaLabel="Ver" hasCloseButton={false} autoDismissMs={5000} onClose={onClose} />);
    expect(screen.getByRole("button", { name: "Cerrar notificación" })).toBeTruthy();
    advance(20000);
    expect(onClose).not.toHaveBeenCalled();
    cleanup();
    r(<AAToast placement="top" tone="info" title="Aviso" primaryCtaLabel="Ver" autoDismissMs={30000} onClose={onClose} />);
    advance(30500);
    expect(onClose).toHaveBeenCalledOnce();
  });
  it("placement top es fijo con zIndex por debajo de los modales y respeta topOffset", () => {
    r(<AAToast placement="top" topOffset={100} title="Hola" />);
    const el = screen.getByRole("status");
    const cs = getComputedStyle(el);
    expect(cs.position).toBe("fixed");
    expect(cs.top).toBe("100px");
    expect(cs.zIndex).toBe("1200");
  });
});

describe("AAToast · open controlado", () => {
  it("al pasar open a false corre la salida y llama a onClose", () => {
    vi.useFakeTimers(); const onClose = vi.fn();
    const { rerender } = r(<AAToast placement="top" tone="info" title="Aviso" primaryCtaLabel="Ver" open onClose={onClose} />);
    act(() => { vi.advanceTimersByTime(100); });
    rerender(<AAProvider><AAToast placement="top" tone="info" title="Aviso" primaryCtaLabel="Ver" open={false} onClose={onClose} /></AAProvider>);
    expect(screen.getByRole("status")).toBeTruthy();
    act(() => { vi.advanceTimersByTime(400); });
    expect(onClose).toHaveBeenCalledOnce();
    expect(screen.queryByRole("status")).toBeNull();
  });
});
