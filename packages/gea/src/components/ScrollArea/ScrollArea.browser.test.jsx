// Degradé y "Ver N más" del Scroll Area (Chrome real: scroll y medidas).
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup, screen, act } from "@testing-library/react";
import { AAProvider, AAScrollArea } from "../../index";

afterEach(cleanup);
// Espera la transición de opacidad (150 ms).
const frame = () => new Promise((r) => setTimeout(r, 250));

describe("AAScrollArea en Chrome real", () => {
  it("degradé abajo y Ver N más al principio; arriba al bajar; nada al final", async () => {
    const { container } = render(
      <AAProvider>
        <AAScrollArea maxHeight={100} itemSelector="[data-item]" moreLabel>
          {Array.from({ length: 10 }, (_, i) => <div key={i} data-item style={{ height: 40 }}>Item {i}</div>)}
        </AAScrollArea>
      </AAProvider>,
    );
    await frame();
    // data-visible y no la opacidad: con la pestaña en segundo plano Chrome
    // no avanza las transiciones CSS.
    const op = (dir) => (container.querySelector(`[data-fade="${dir}"]`).dataset.visible === "true" ? "1" : "0");
    expect(op("top")).toBe("0");
    expect(op("bottom")).toBe("1");
    // 100 de alto con filas de 40: se ven enteras 2, ocultas 8 (la 3.ª va cortada).
    expect(screen.getByRole("button", { name: "Ver 8 más" })).toBeTruthy();
    const scroller = container.querySelector('[data-fade="top"]').nextElementSibling;
    await act(async () => { scroller.scrollTop = 120; scroller.dispatchEvent(new Event("scroll")); await frame(); });
    expect(op("top")).toBe("1");
    await act(async () => { scroller.scrollTop = 1000; scroller.dispatchEvent(new Event("scroll")); await frame(); });
    expect(op("bottom")).toBe("0");
    expect(screen.queryByRole("button", { name: /más/ })).toBeNull();
  });
});
