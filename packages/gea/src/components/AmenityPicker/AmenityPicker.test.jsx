import React, { useState } from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent, within } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAAmenityPicker } from "./AmenityPicker";

afterEach(cleanup);
const featured = [{ value: "a", label: "Uno" }, { value: "b", label: "Dos" }];
const categories = [{ key: "x", title: "Lorem", options: [{ value: "a", label: "Uno" }, { value: "c", label: "Tres" }, { value: "d", label: "Cuatro" }] }];
const Demo = () => {
  const [value, setValue] = useState([]);
  return <AAProvider><AAAmenityPicker featured={featured} categories={categories} value={value} onChange={setValue} /></AAProvider>;
};

describe("AAAmenityPicker", () => {
  it("una destacada elegida queda marcada en su categoría y el badge la cuenta", () => {
    render(<Demo />);
    expect(screen.getByText("3 opciones")).toBeTruthy();
    const top = screen.getByRole("group", { name: "Las más elegidas" });
    fireEvent.click(within(top).getByRole("checkbox", { name: "Uno" }));
    expect(screen.getByText("1 elegida")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Lorem/ }));
    const cat = screen.getByRole("group", { name: "Lorem" });
    expect(within(cat).getByRole("checkbox", { name: "Uno" }).getAttribute("aria-checked")).toBe("true");
    fireEvent.click(within(cat).getByRole("checkbox", { name: "Tres" }));
    expect(screen.getByText("2 elegidas")).toBeTruthy();
    expect(within(top).getByRole("checkbox", { name: "Uno" }).getAttribute("aria-checked")).toBe("true");
  });
  it("Error con texto por defecto", () => {
    render(<AAProvider><AAAmenityPicker featured={featured} value={[]} error /></AAProvider>);
    expect(screen.getByText("Elige al menos 1 comodidad")).toBeTruthy();
  });
  it("lo elegido va Filled con tilde, como el resto del DS", () => {
    render(<AAProvider><AAAmenityPicker featured={featured} value={["a"]} onChange={() => {}} /></AAProvider>);
    const [on, off] = screen.getAllByRole("checkbox");
    expect(on.querySelector('[data-testid="CheckIcon"]')).not.toBeNull();
    expect(off.querySelector('[data-testid="CheckIcon"]')).toBeNull();
  });
});
