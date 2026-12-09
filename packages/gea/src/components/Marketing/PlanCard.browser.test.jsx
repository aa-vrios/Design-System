// Plan Card compacta (1.28.2) en Chrome real: padding, gaps y alto.
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup, screen } from "@testing-library/react";
import { AAProvider, AAPlanCard, AAButton } from "../../index";

afterEach(cleanup);
const items = ["Lorem ipsum", "Dolor sit amet", "Consectetur", "Adipiscing elit"];
const box = (el) => el.getBoundingClientRect();
const card = (name) => screen.getByRole("heading", { name }).closest("label");

describe("Plan Card density en Chrome real", () => {
  it("compact: contenido a 20 del borde, Check Items cada 8 y radio a 12; más baja que la default", () => {
    render(
      <AAProvider>
        <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
          {["default", "compact"].map((density) => (
            <div key={density} style={{ width: 320 }}>
              <AAPlanCard density={density} selectable inputName="p" value={density} name={density} subtitle="Lorem ipsum dolor" price={{ amount: "$ 9.900", period: "/ mes" }} items={items} action={<AAButton fullWidth>Elegir</AAButton>} />
            </div>
          ))}
        </div>
      </AAProvider>,
    );
    const d = card("default"), c = card("compact");
    expect(Math.round(box(screen.getByRole("heading", { name: "compact" })).left - box(c).left)).toBe(20);
    expect(Math.round(box(screen.getByRole("heading", { name: "default" })).left - box(d).left)).toBe(28);
    const li = c.querySelectorAll("li");
    expect(Math.round(box(li[1]).top - box(li[0]).bottom)).toBe(8);
    const radio = c.querySelector("input[type=radio]").closest(".MuiRadio-root");
    expect(Math.round(box(c).right - box(radio).right)).toBe(12);
    // padding 16 + gap 8 + 5 gaps internos × 4 + 3 gaps de ítems × 4 = 56
    expect(Math.round(box(d).height - box(c).height)).toBe(56);
  });
});
