// Focus Ring del master (1.27.1): los componentes con State=Focus en Figma
// (Button, Icon Button, Floating Button, Chip, Tab, Checkbox, Radio, Toggle,
// Menu Option) muestran con teclado un anillo de 2px action-primary. Se
// mide en Chrome real porque :focus-visible depende del teclado.
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup, screen, waitFor } from "@testing-library/react";
import { userEvent } from "vitest/browser";
import { AAProvider, AAButton, AAIconButton, AAFab, AAChip, AATab, AACheckbox, AARadio, AASwitch } from "./index";

afterEach(cleanup);
const ACTION_PRIMARY = "rgb(45, 130, 135)";

const ring = (el) => {
  const cs = getComputedStyle(el);
  return { style: cs.outlineStyle, width: cs.outlineWidth, color: cs.outlineColor, offset: cs.outlineOffset };
};

const cases = [
  ["Button", <AAButton key="b">Lorem</AAButton>, () => screen.getByRole("button", { name: "Lorem" }), "2px"],
  ["Icon Button", <AAIconButton key="i" aria-label="Lorem" />, () => screen.getByRole("button", { name: "Lorem" }), "2px"],
  ["Floating Button", <AAFab key="f" aria-label="Lorem" />, () => screen.getByRole("button", { name: "Lorem" }), "2px"],
  ["Chip", <AAChip key="c" label="Lorem" onClick={() => {}} />, () => screen.getByRole("button", { name: "Lorem" }), "2px"],
  ["Tab", <AATab key="t" label="Lorem" selected />, () => screen.getByRole("tab", { name: "Lorem" }), "-2px"],
  ["Checkbox", <AACheckbox key="x" slotProps={{ input: { "aria-label": "Lorem" } }} />, () => screen.getByRole("checkbox").parentElement, "-2px"],
  ["Radio", <AARadio key="r" slotProps={{ input: { "aria-label": "Lorem" } }} />, () => screen.getByRole("radio").parentElement, "-2px"],
  ["Toggle", <AASwitch key="s" slotProps={{ input: { "aria-label": "Lorem" } }} />, () => screen.getByRole("switch").parentElement, "0px"],
];

describe("Focus Ring en Chrome real", () => {
  it.each(cases)("%s: anillo de 2px action-primary con teclado", async (_, ui, get, offset) => {
    render(<AAProvider>{ui}</AAProvider>);
    await userEvent.tab();
    // MUI marca .Mui-focusVisible en el render siguiente al foco.
    await waitFor(() => expect(ring(get())).toEqual({ style: "solid", width: "2px", color: ACTION_PRIMARY, offset }));
  });
});
