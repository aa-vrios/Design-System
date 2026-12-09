import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAIconButton } from "./IconButton";

afterEach(cleanup);

describe("AAIconButton", () => {
  it("pasa aria-haspopup, aria-expanded y aria-controls al botón", () => {
    const { rerender } = render(<AAProvider><AAIconButton aria-label="Mi cuenta" aria-haspopup="menu" aria-expanded={false} /></AAProvider>);
    const btn = screen.getByRole("button", { name: "Mi cuenta" });
    expect(btn.getAttribute("aria-haspopup")).toBe("menu");
    expect(btn.getAttribute("aria-expanded")).toBe("false");
    expect(btn.hasAttribute("aria-controls")).toBe(false);
    rerender(<AAProvider><AAIconButton aria-label="Mi cuenta" aria-haspopup="menu" aria-expanded aria-controls="menu-cuenta" /></AAProvider>);
    expect(btn.getAttribute("aria-expanded")).toBe("true");
    expect(btn.getAttribute("aria-controls")).toBe("menu-cuenta");
    expect(btn.hasAttribute("aria-pressed")).toBe(false);
  });
});
