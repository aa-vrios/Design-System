// Autocomplete en Chrome real: área de clic de la flecha (WCAG 2.5.8).
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup } from "@testing-library/react";
import { AAProvider, AAAutocomplete } from "../../index";

afterEach(cleanup);

describe("Autocomplete en Chrome real", () => {
  for (const size of ["small", "medium", "large"]) {
    it(`${size}: la flecha responde en 24 × 24 aunque el ícono sea más chico`, () => {
      const { container } = render(<AAProvider><div style={{ padding: 40 }}><AAAutocomplete size={size} label="Lorem" options={["Lorem", "Ipsum"]} /></div></AAProvider>);
      const btn = container.querySelector(".MuiAutocomplete-popupIndicator");
      const r = btn.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const hits = [[-11, 0], [11, 0], [0, -11], [0, 11]].map(([dx, dy]) => btn.contains(document.elementFromPoint(cx + dx, cy + dy)));
      expect(hits).toEqual([true, true, true, true]);
    });
  }
});
