// Search Result Card en Chrome real: medidas de desktop y mobile como la web.
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { page } from "vitest/browser";
import { render, cleanup, screen } from "@testing-library/react";
import { AAProvider, AASearchResultCard } from "../../index";

afterEach(cleanup);
const DATA = { name: "Deptos Miralejos 7", location: "Villa Carlos Paz", badge: "featured", rating: { value: "4,9", count: 107 }, type: "Departamento", guests: 5, booking: "instant", cancellation: "flexible", photos: [{ src: "data:image/gif;base64,R0lGODlhAQABAAAAACw=", alt: "A" }, { src: "data:image/gif;base64,R0lGODlhAQABAAAAACw=", alt: "B" }] };
const box = (el) => el.getBoundingClientRect();

describe("Search Result Card en Chrome real", () => {
  it("desktop: fila de 192 con foto de 256 y acción de 236 al pie", async () => {
    await page.viewport(1024, 800);
    render(<AAProvider><div style={{ width: 848 }}><AASearchResultCard {...DATA} /></div></AAProvider>);
    const card = screen.getByRole("article");
    expect(Math.round(box(card).height)).toBe(192);
    const img = card.querySelector("img");
    expect(Math.round(box(img).width)).toBe(256);
    const btn = screen.getByRole("button", { name: "Mostrar precios" });
    expect(Math.round(box(card).bottom - box(btn).bottom)).toBe(17);
    expect(Math.round(box(card).right - box(btn).right)).toBe(17);
  });
  it("mobile: columna de 358 con foto de 200 y el botón a todo el ancho", () => {
    render(<AAProvider><AASearchResultCard {...DATA} breakpoint="mobile" /></AAProvider>);
    const card = screen.getByRole("article");
    expect(Math.round(box(card).width)).toBe(358);
    expect(Math.round(box(card.querySelector("img")).height)).toBe(200);
    expect(Math.round(box(screen.getByRole("button", { name: "Mostrar precios" })).width)).toBe(358 - 2 - 32);
  });
  it("desktop con precio: precio arriba de la acción y la card sigue en 192", async () => {
    await page.viewport(1024, 800);
    render(<AAProvider><div style={{ width: 848 }}><AASearchResultCard {...DATA} price={{ amount: "$120.000", label: "por noche, 6 personas" }} action="contact" /></div></AAProvider>);
    const card = screen.getByRole("article");
    expect(Math.round(box(card).height)).toBe(192);
    const amount = screen.getByText("$120.000");
    expect(Math.round(box(amount).top - box(card).top)).toBe(17);
    expect(Math.round(box(amount).height)).toBe(28);
  });
  it("desktop angosto (560): sigue horizontal, foto de 200 y la acción abajo de la info", async () => {
    await page.viewport(1024, 800);
    render(<AAProvider><div style={{ width: 560 }}><AASearchResultCard {...DATA} name="Cabañas del Lago con nombre largo" /></div></AAProvider>);
    const card = screen.getByRole("article");
    const img = box(card.querySelector("img"));
    const name = screen.getByRole("heading", { name: /Cabañas del Lago/ });
    expect(Math.round(img.width)).toBe(200);
    expect(box(name).left).toBeGreaterThan(img.right);
    expect(box(name).width).toBeGreaterThan(300);
    const btn = screen.getByRole("button", { name: "Mostrar precios" });
    expect(box(btn).left).toBeGreaterThan(img.right);
    expect(box(btn).top).toBeGreaterThan(box(screen.getByText("Departamento hasta 5 personas")).bottom);
    expect(Math.round(box(card).right - box(btn).right)).toBe(17);
    expect(card.scrollWidth).toBeLessThanOrEqual(card.clientWidth);
  });
  it("mobile con precio: monto y detalle en una fila, arriba del botón", () => {
    render(<AAProvider><AASearchResultCard {...DATA} breakpoint="mobile" price={{ amount: "$120.000", label: "por noche, 6 personas" }} action="contact" /></AAProvider>);
    const a = box(screen.getByText("$120.000")), l = box(screen.getByText("por noche, 6 personas"));
    expect(l.left).toBeGreaterThan(a.right);
    expect(box(screen.getByRole("button", { name: "Contactar al alojamiento" })).top).toBeGreaterThan(a.bottom);
  });
});
