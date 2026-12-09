// Illustration en Chrome real: tamaño proporcional y colores que siguen al
// modo (variables illustration-*), con dos instancias en la misma página.
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup, waitFor } from "@testing-library/react";
import { AAProvider, AAIllustration } from "../../index";

afterEach(cleanup);

const fillsOf = (el) => new Set([...el.querySelectorAll("[style*='fill:var(--sb-v-illustration-primary,']")].map((n) => getComputedStyle(n).fill));

describe("Illustration en Chrome real", () => {
  it("mide size de ancho y 680/740 de alto", () => {
    const { container } = render(<AAProvider><AAIllustration name="success" size={370} /></AAProvider>);
    const b = container.firstChild.getBoundingClientRect();
    expect([Math.round(b.width), Math.round(b.height)]).toEqual([370, 340]);
  });

  it("illustration-primary es Primary 500 en claro y Primary 400 en oscuro", async () => {
    const light = render(<AAProvider mode="light"><AAIllustration name="success" /></AAProvider>);
    await waitFor(() => expect(fillsOf(light.container)).toEqual(new Set(["rgb(91, 166, 172)"])));
    cleanup();
    const dark = render(<AAProvider mode="dark"><AAIllustration name="success" /></AAProvider>);
    await waitFor(() => expect(fillsOf(dark.container)).toEqual(new Set(["rgb(105, 186, 191)"])));
  });

  it("dos escenas en la misma página no comparten ids", async () => {
    const { container } = render(<AAProvider><AAIllustration name="error" /><AAIllustration name="error" /></AAProvider>);
    await waitFor(() => expect(container.querySelectorAll("[data-loaded]").length).toBe(2));
    const ids = [...container.querySelectorAll("[id]")].map((n) => n.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
