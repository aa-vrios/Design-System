// Text Field multiline (Chrome real): el alto inicial sale del master 171:76
// (Multiline=Yes, State=Default: 60 / 64 / 72 / 72) y crece al escribir.
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { userEvent } from "vitest/browser";
import { render, cleanup, screen } from "@testing-library/react";
import { AAProvider, AATextField } from "../../index";

afterEach(cleanup);
const boxOf = (name) => screen.getByLabelText(name).parentElement.parentElement;

describe("Text Field multiline", () => {
  it("alto inicial por tamaño como el master", () => {
    render(<AAProvider>{["small", "medium", "large", "extraLarge"].map((s) => <AATextField key={s} size={s} multiline label={s} labelPlacement="top" width={284} />)}</AAProvider>);
    expect(["small", "medium", "large", "extraLarge"].map((s) => Math.round(boxOf(s).getBoundingClientRect().height))).toEqual([60, 64, 72, 72]);
  });
  it("crece al escribir y `rows` explícito sigue mandando", async () => {
    render(<AAProvider><AATextField size="medium" multiline label="Lorem" labelPlacement="top" width={284} /><AATextField size="medium" multiline rows={3} label="Ipsum" labelPlacement="top" width={284} /></AAProvider>);
    expect(Math.round(boxOf("Ipsum").getBoundingClientRect().height)).toBe(86);
    await userEvent.type(screen.getByLabelText("Lorem"), "a{Enter}b{Enter}c{Enter}d");
    expect(Math.round(boxOf("Lorem").getBoundingClientRect().height)).toBeGreaterThan(64);
  });
});
