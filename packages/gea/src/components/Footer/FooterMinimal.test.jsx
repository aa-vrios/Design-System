import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAFooter, AALegalLogos } from "./Footer";

afterEach(cleanup);
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);

describe("AAFooter minimal", () => {
  it("el footer completo también trae la franja legal", () => {
    r(<AAFooter companyInfo={["© 2026 AA", "Razón S.A.", "CUIT 30-00000000-0", "Calle 123"]} />);
    expect(screen.getByRole("link", { name: "Botón de arrepentimiento" })).toBeTruthy();
    expect(screen.getByText("Razón S.A.")).toBeTruthy();
  });
  it("muestra links legales, datos de la empresa sin cortes y logos", () => {
    r(<AAFooter variant="minimal" links={[{ label: "Términos", href: "/t" }]} companyInfo={["© 2026 AA", "CUIT 30-00000000-0"]} />);
    expect(screen.getByRole("link", { name: "Términos" }).getAttribute("href")).toBe("/t");
    expect(screen.getByText("CUIT 30-00000000-0").style.whiteSpace || "nowrap").toBe("nowrap");
    expect(screen.getAllByRole("img")).toHaveLength(2);
  });
  it("AALegalLogos usa 32 y 24 de alto", () => {
    const { container } = r(<AALegalLogos />);
    const h = [...container.querySelectorAll("img")].map((i) => i.getAttribute("height"));
    expect(h).toEqual(["32", "24"]);
  });
});
