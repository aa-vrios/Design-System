import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup, waitFor } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAIllustration, ILLUSTRATION_NAMES, preloadIllustration } from "./Illustration";
import { illustrationSvg } from "./illustrationSvg";

afterEach(cleanup);

describe("AAIllustration", () => {
  it("trae las 8 escenas", () => {
    expect(ILLUSTRATION_NAMES).toEqual(["success", "empty", "error", "welcome", "booking", "advisor", "upload", "offline"]);
  });

  it.each(ILLUSTRATION_NAMES)("%s se arma con colores de las variables illustration-*", (n) => {
    const svg = illustrationSvg(n);
    expect(svg).toMatch(/^<svg /);
    expect(svg).toContain("var(--sb-v-illustration-primary,");
    expect(svg).not.toContain("__UID__");
  });

  it.each(ILLUSTRATION_NAMES)("el módulo de %s es la misma escena que arma illustrationSvg", async (n) => {
    const svg = await preloadIllustration(n);
    expect(svg.replaceAll("__UID__", "x")).toBe(illustrationSvg(n, "x"));
  });

  it("es decorativa por defecto y reserva el lugar mientras carga", async () => {
    const { container } = render(<AAProvider><AAIllustration name="booking" /></AAProvider>);
    const el = container.firstChild;
    expect(el.getAttribute("aria-hidden")).toBe("true");
    await waitFor(() => expect(el.querySelector("svg")).toBeTruthy());
    expect(el.hasAttribute("data-loaded")).toBe(true);
  });

  it("con title se anuncia como imagen", () => {
    const { getByRole } = render(<AAProvider><AAIllustration name="error" title="Algo salió mal" /></AAProvider>);
    expect(getByRole("img", { name: "Algo salió mal" })).toBeTruthy();
  });

  it("una escena ya cargada se muestra en el primer render", async () => {
    await preloadIllustration("welcome");
    const { container } = render(<AAProvider><AAIllustration name="welcome" /></AAProvider>);
    expect(container.querySelector("svg")).toBeTruthy();
  });

  it("un nombre desconocido no renderiza nada", () => {
    const { container } = render(<AAProvider><AAIllustration name="nada" /></AAProvider>);
    expect(container.innerHTML).toBe("");
  });
});
