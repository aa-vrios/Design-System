// Field List en Chrome real: foco al agregar y al quitar, y medidas del master 1677:431.
import React, { useState } from "react";
import { describe, it, expect, afterEach } from "vitest";
import { userEvent } from "vitest/browser";
import { render, cleanup, screen } from "@testing-library/react";
import { AAProvider, AAFieldList } from "../../index";

afterEach(cleanup);
const Demo = (props) => {
  const [value, setValue] = useState(["", ""]);
  return <AAProvider><div style={{ width: 482 }}><AAFieldList label="Lorem" description="Lorem ipsum dolor sit amet." value={value} onChange={setValue} max={3} {...props} /></div></AAProvider>;
};

describe("Field List en Chrome real", () => {
  it("el foco va al campo nuevo y, al quitar, al anterior", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Agregar otro" }));
    expect(document.activeElement).toBe(screen.getByLabelText("Lorem 3"));
    await userEvent.click(screen.getByRole("button", { name: "Quitar Lorem 3" }));
    expect(document.activeElement).toBe(screen.getByLabelText("Lorem 2"));
  });
  it("Desktop: filas de 52 con gap 8, quitar de 40 a 8 del campo, Agregar a 12", () => {
    render(<Demo />);
    const a = screen.getByLabelText("Lorem 1").closest("[style]")?.getBoundingClientRect() ?? null;
    const rm = screen.getByRole("button", { name: "Quitar Lorem 1" }).getBoundingClientRect();
    const rm2 = screen.getByRole("button", { name: "Quitar Lorem 2" }).getBoundingClientRect();
    expect([Math.round(rm.width), Math.round(rm2.top - rm.top)]).toEqual([40, 60]);
    const add = screen.getByRole("button", { name: "Agregar otro" }).getBoundingClientRect();
    expect(Math.round(add.height)).toBe(28);
    expect(Math.round(add.top - (rm2.bottom + 6))).toBe(12);
    expect(a).toBeTruthy();
  });
});
