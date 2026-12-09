import React, { useState } from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAFieldList } from "./FieldList";

afterEach(cleanup);
const Demo = (props) => {
  const [value, setValue] = useState(["a"]);
  return <AAProvider><AAFieldList label="Teléfono" value={value} onChange={setValue} max={3} {...props} /><output>{value.join("|")}</output></AAProvider>;
};

describe("AAFieldList", () => {
  it("agrega hasta el máximo, escribe y quita", () => {
    render(<Demo />);
    fireEvent.click(screen.getByRole("button", { name: "Agregar otro" }));
    fireEvent.click(screen.getByRole("button", { name: "Agregar otro" }));
    expect(screen.queryByRole("button", { name: "Agregar otro" })).toBeNull();
    fireEvent.change(screen.getByLabelText("Teléfono 2"), { target: { value: "b" } });
    fireEvent.click(screen.getByRole("button", { name: "Quitar Teléfono 1" }));
    expect(document.querySelector("output").textContent).toBe("b|");
  });
  it("muestra el error debajo de su campo", () => {
    render(<Demo errors={["Lorem"]} />);
    expect(screen.getByText("Lorem")).toBeTruthy();
    expect(screen.getByLabelText("Teléfono 1").getAttribute("aria-invalid")).toBe("true");
  });
  it("min 0: sin campos arranca solo con el botón y al quitar el último el foco va al botón", () => {
    const Zero = () => {
      const [value, setValue] = useState([]);
      return <AAProvider><AAFieldList label="Teléfono" value={value} onChange={setValue} min={0} addFirstLabel="Agregar teléfono" /><output>{value.length}</output></AAProvider>;
    };
    render(<Zero />);
    expect(screen.queryByRole("textbox")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Agregar teléfono" }));
    expect(screen.getAllByRole("textbox")).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: /Quitar/ }));
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Agregar teléfono" }));
  });
  it("min 1 (default): con value vacío sigue mostrando un campo", () => {
    render(<AAProvider><AAFieldList label="Teléfono" value={[]} onChange={() => {}} /></AAProvider>);
    expect(screen.getAllByRole("textbox")).toHaveLength(1);
  });
});
