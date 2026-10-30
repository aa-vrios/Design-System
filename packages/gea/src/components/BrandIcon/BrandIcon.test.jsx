import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { AAGoogleLogo } from "./BrandIcon";

afterEach(cleanup);

describe("AAGoogleLogo", () => {
  it("tiene nombre accesible y escala por alto", () => {
    render(<AAGoogleLogo height={46} />);
    const svg = screen.getByRole("img", { name: "Google" });
    expect(svg.getAttribute("width")).toBe("136");
  });
  it("White pinta todo en blanco y decorative lo oculta", () => {
    const { container } = render(<AAGoogleLogo color="white" decorative />);
    expect([...container.querySelectorAll("path")].every((p) => p.getAttribute("fill") === "#FFFFFF")).toBe(true);
    expect(screen.queryByRole("img")).toBeNull();
  });
  it("type g usa el G 2025 y mantiene la proporción", () => {
    render(<AAGoogleLogo type="g" height={40} />);
    const img = screen.getByRole("img", { name: "Google" });
    expect(img.tagName).toBe("IMG");
    expect(Math.round(Number(img.getAttribute("width")))).toBe(39);
  });
  it("type g White es la silueta en blanco", () => {
    const { container } = render(<AAGoogleLogo type="g" color="white" />);
    expect(container.querySelector("path").getAttribute("fill")).toBe("#FFFFFF");
  });
});
