import React, { useState } from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent, act } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAStepper } from "./Stepper";
import { AAFormFooter } from "../FormFooter/FormFooter";
import { AAEmptyState } from "../EmptyState/EmptyState";
import { AAChipGroup } from "../Chip/ChipGroup";
import { AADivider } from "../Divider/Divider";
import { AAToast } from "../Toast/Toast";
import { AAPlanCard } from "../Marketing/Marketing";
import { AATextField } from "../TextField/TextField";

afterEach(() => { cleanup(); vi.useRealTimers(); });
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);
const STEPS = [{ label: "Uno" }, { label: "Dos" }, { label: "Tres" }];

describe("Componentes 1.19", () => {
  it("AAStepper marca el paso actual y una barra por paso", () => {
    r(<AAStepper steps={STEPS} current={1} progress={40} summary />);
    const bars = screen.getAllByRole("progressbar");
    expect(bars.map((b) => b.getAttribute("aria-valuenow"))).toEqual(["100", "40", "0"]);
    expect(screen.getByText("Dos").closest("li").getAttribute("aria-current")).toBe("step");
    expect(screen.getByText(/Paso 2 de 3/)).toBeTruthy();
  });
  it("AAStepper mobile muestra solo el nombre del paso actual", () => {
    r(<AAStepper steps={STEPS} current={2} breakpoint="mobile" />);
    expect(screen.queryByText("Uno")).toBeNull();
    expect(screen.getByText("Tres")).toBeTruthy();
  });
  it("AAFormFooter llama a cada acción y bloquea Siguiente al cargar", () => {
    const onNext = vi.fn(), onCancel = vi.fn();
    const { rerender } = r(<AAFormFooter position="static" onCancel={onCancel} onBack={() => {}} onNext={onNext} />);
    fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));
    expect(onNext).toHaveBeenCalledOnce();
    expect(onCancel).toHaveBeenCalledOnce();
    rerender(<AAProvider><AAFormFooter position="static" onNext={onNext} nextLoading notice={{ tone: "error", title: "Ups", text: "Completa los campos marcados" }} /></AAProvider>);
    expect(screen.getByRole("button", { name: /Siguiente/ }).disabled).toBe(true);
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Anterior" })).toBeNull();
  });
  it("AAEmptyState muestra título, texto y acción", () => {
    r(<AAEmptyState title="Sin reservas" description="Texto" action={<button>Crear</button>} />);
    expect(screen.getByRole("heading", { name: "Sin reservas" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Crear" })).toBeTruthy();
  });
  it("AAChipGroup único: radios con aria-checked y flechas", () => {
    const Demo = () => { const [v, setV] = useState("a"); return <AAChipGroup aria-label="Grupo" options={[{ value: "a", label: "A" }, { value: "b", label: "B" }]} value={v} onChange={setV} />; };
    r(<Demo />);
    const radios = screen.getAllByRole("radio");
    expect(screen.getByRole("radiogroup", { name: "Grupo" })).toBeTruthy();
    expect(radios[0].getAttribute("aria-checked")).toBe("true");
    expect(radios[1].getAttribute("tabindex")).toBe("-1");
    fireEvent.keyDown(radios[0], { key: "ArrowRight" });
    expect(screen.getAllByRole("radio")[1].getAttribute("aria-checked")).toBe("true");
  });
  it("AAChipGroup múltiple alterna valores y muestra el error", () => {
    const onChange = vi.fn();
    r(<AAChipGroup multiple aria-label="G" options={[{ value: "a", label: "A" }, { value: "b", label: "B" }]} value={["a"]} onChange={onChange} error errorText="Elige una" />);
    fireEvent.click(screen.getAllByRole("checkbox")[1]);
    expect(onChange).toHaveBeenCalledWith(["a", "b"]);
    expect(screen.getByText("Elige una")).toBeTruthy();
  });
  it("AADivider con y sin texto", () => {
    r(<><AADivider /><AADivider label="o" /></>);
    expect(screen.getAllByRole("separator")).toHaveLength(2);
    expect(screen.getByRole("separator", { name: "o" })).toBeTruthy();
  });
  it("AAToast con Deshacer se cierra a los 5s y se pausa con el foco", () => {
    vi.useFakeTimers();
    const onClose = vi.fn(), onAction = vi.fn();
    r(<AAToast placement="bottom" tone="neutral" title="Eliminado" actionLabel="Deshacer" onAction={onAction} onClose={onClose} />);
    const undo = screen.getByRole("button", { name: "Deshacer" });
    act(() => { undo.focus(); });
    act(() => { vi.advanceTimersByTime(6000); });
    expect(onClose).not.toHaveBeenCalled();
    act(() => { undo.blur(); });
    act(() => { vi.advanceTimersByTime(5000 + 200); });
    expect(onClose).toHaveBeenCalledOnce();
  });
  it("AAPlanCard seleccionable es un radio con el nombre del plan", () => {
    const onChange = vi.fn();
    r(<div role="radiogroup" aria-label="Planes"><AAPlanCard selectable inputName="plan" value="a" name="Básico" items={["x"]} onChange={onChange} /></div>);
    const radio = screen.getByRole("radio", { name: "Básico" });
    fireEvent.click(radio);
    expect(onChange).toHaveBeenCalled();
  });
  it("AATextField helperTone neutral muestra el texto con ícono y disabled usa el tono deshabilitado", () => {
    r(<><AATextField label="L" helperTone="neutral" helperText="Ayuda" /><AATextField label="D" disabled helperText="Bloqueado" /></>);
    expect(screen.getByText("Ayuda").parentElement.querySelector("svg")).toBeTruthy();
    expect(screen.getByText("Bloqueado")).toBeTruthy();
  });
});
