import React from "react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAHeader, AccountButton } from "./Header";

afterEach(cleanup);
const wrap = (ui) => render(<AAProvider>{ui}</AAProvider>);

describe("AAAccountButton", () => {
  it("invitado: botón de cuenta con ícono", () => {
    const onClick = vi.fn();
    wrap(<AccountButton onClick={onClick} />);
    fireEvent.click(screen.getByRole("button", { name: "Mi cuenta" }));
    expect(onClick).toHaveBeenCalled();
  });
  it("logueado: avatar con nombre accesible y menú", () => {
    wrap(<AccountButton name="Marco" initials="MM" aria-haspopup="menu" aria-expanded="false" />);
    const b = screen.getByRole("button", { name: "Cuenta de Marco" });
    expect(b.getAttribute("aria-haspopup")).toBe("menu");
    expect(b.textContent).toBe("MM");
  });
  it("con href es un link", () => {
    wrap(<AccountButton initials="MM" href="/cuenta" />);
    expect(screen.getByRole("link", { name: "Mi cuenta" }).getAttribute("href")).toBe("/cuenta");
  });
});

describe("AAHeader mobile Commercial", () => {
  it("muestra actions junto al menú", () => {
    wrap(<AAHeader design="commercial" breakpoint="mobile" actions={<AccountButton initials="MM" />} />);
    expect(screen.getByRole("button", { name: "Mi cuenta" })).toBeTruthy();
    expect(screen.getByRole("button", { name: /menú/i })).toBeTruthy();
  });
});

describe("AAHeader Commercial desktop", () => {
  it("muestra destinationSearch y ya no el link 'Destinos populares'", () => {
    wrap(<AAHeader design="commercial" breakpoint="desktop" destinationSearch={<input aria-label="Destinos populares" />} />);
    expect(screen.getByRole("textbox", { name: "Destinos populares" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: /Destinos populares/ })).toBeNull();
  });
});

describe("AAHeader Commercial desktop (compatibilidad)", () => {
  it("sin destinationSearch conserva el link 'Destinos populares'", () => {
    wrap(<AAHeader design="commercial" breakpoint="desktop" />);
    expect(screen.getByRole("button", { name: /Destinos populares/ })).toBeTruthy();
  });
});
