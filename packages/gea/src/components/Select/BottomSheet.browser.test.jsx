// Bottom Sheet con contenido libre contra el master 1958:772 (Chrome real).
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { page } from "vitest/browser";
import { render, cleanup, screen } from "@testing-library/react";
import { AAProvider } from "../../index";
import { BottomSheetModal } from "./Select";

afterEach(cleanup);

describe("Bottom Sheet en Chrome real", () => {
  it("contenido alto: deja 24 libres arriba y el contenido hace scroll", async () => {
    await page.viewport(360, 640);
    render(
      <AAProvider>
        <BottomSheetModal open fixed padded title="Lorem">
          {Array.from({ length: 20 }, (_, i) => <div key={i} style={{ height: 60 }}>Ipsum {i}</div>)}
        </BottomSheetModal>
      </AAProvider>
    );
    const dialog = await screen.findByRole("dialog");
    await new Promise((res) => setTimeout(res, 300));
    const b = dialog.getBoundingClientRect();
    expect([Math.round(b.top), Math.round(b.bottom), Math.round(b.width)]).toEqual([24, 640, 360]);
    const content = dialog.querySelector("[data-aa-sheet-content]");
    expect(content.scrollHeight).toBeGreaterThan(content.clientHeight);
    expect(getComputedStyle(content).overflowY).toBe("auto");
  });
});
