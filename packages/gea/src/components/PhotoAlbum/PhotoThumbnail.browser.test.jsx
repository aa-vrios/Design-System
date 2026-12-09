// Medidas del Photo Thumbnail contra el master 1664:234 (Chrome real).
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup, screen } from "@testing-library/react";
import { AAProvider, AAPhotoThumbnail } from "../../index";

afterEach(cleanup);

const rel = (box, el) => { const b = el.getBoundingClientRect(); return { x: Math.round(b.left - box.left), y: Math.round(b.top - box.top), w: Math.round(b.width), h: Math.round(b.height) }; };
const btn = (name) => screen.getByRole("button", { name }).getBoundingClientRect ? screen.getByRole("button", { name }) : null;

describe("Photo Thumbnail en Chrome real", () => {
  it("Large Hover mide como 1664:44", () => {
    render(<AAProvider><AAPhotoThumbnail alt="Lorem" forceState="hover" /></AAProvider>);
    const box = screen.getByRole("group").getBoundingClientRect();
    expect([Math.round(box.width), Math.round(box.height)]).toEqual([160, 160]);
    expect(rel(box, btn("Quitar foto"))).toEqual({ x: 126, y: 6, w: 28, h: 28 });
    expect(["Mover antes", "Usar como portada", "Cambiar foto", "Mover después"].map((n) => rel(box, btn(n)))).toEqual(
      [18, 50, 82, 114].map((x) => ({ x, y: 124, w: 28, h: 28 })),
    );
    expect(rel(box, screen.getByRole("checkbox").closest(".MuiCheckbox-root"))).toEqual({ x: 0, y: 0, w: 40, h: 40 });
    expect(getComputedStyle(btn("Quitar foto").parentElement.parentElement).opacity).toBe("1");
  });
  it("Medium Hover mide como 1664:156 (96, fondo de 22 detrás del checkbox)", () => {
    render(<AAProvider><AAPhotoThumbnail alt="Lorem" size="medium" forceState="hover" /></AAProvider>);
    const box = screen.getByRole("group").getBoundingClientRect();
    expect(Math.round(box.width)).toBe(96);
    expect(rel(box, btn("Quitar foto"))).toEqual({ x: 62, y: 6, w: 28, h: 28 });
    expect(rel(box, btn("Más acciones"))).toEqual({ x: 62, y: 62, w: 28, h: 28 });
    const backdrop = screen.getByRole("checkbox").closest(".MuiCheckbox-root").previousElementSibling;
    expect(rel(box, backdrop)).toEqual({ x: 9, y: 9, w: 22, h: 22 });
  });
  it("Warning: círculo de 20 arriba a la derecha; con las acciones, a la izquierda de Quitar", () => {
    render(<AAProvider><AAPhotoThumbnail alt="Lorem" warning /></AAProvider>);
    let box = screen.getByRole("group").getBoundingClientRect();
    expect(rel(box, screen.getByRole("img", { name: "Revisa esta foto" }))).toEqual({ x: 132, y: 8, w: 20, h: 20 });
    cleanup();
    render(<AAProvider><AAPhotoThumbnail alt="Lorem" size="medium" warning forceState="hover" /></AAProvider>);
    box = screen.getByRole("group").getBoundingClientRect();
    const icon = rel(box, screen.getByRole("img", { name: "Revisa esta foto" }));
    expect(icon).toEqual({ x: 38, y: 10, w: 20, h: 20 });
    expect(icon.x + icon.w).toBeLessThan(rel(box, btn("Quitar foto")).x);
  });
  it("Medium Error: texto en 2 líneas de 76 (1664:210)", () => {
    render(<AAProvider><AAPhotoThumbnail alt="Lorem" size="medium" error errorText="Lorem ipsum dolor sit amet" /></AAProvider>);
    const box = screen.getByRole("group").getBoundingClientRect();
    const text = rel(box, screen.getByText("Lorem ipsum dolor sit amet"));
    expect([text.x, text.w, text.h]).toEqual([10, 76, 32]);
    expect(Math.abs(text.y - 52)).toBeLessThanOrEqual(1);
  });
  it("Badge Portada a 8 del borde y sin moverse al seleccionar (1664:81)", () => {
    render(<AAProvider><AAPhotoThumbnail alt="Lorem" cover selected /></AAProvider>);
    const box = screen.getByRole("group").getBoundingClientRect();
    // El ancho depende del texto (57 con texto 12 desde 2.0.0; ±1 según el render de la fuente).
    const b = rel(box, screen.getByText("Portada").parentElement.closest("[data-cover-badge]"));
    expect([b.x, b.y, b.h]).toEqual([8, 132, 20]); // 2.0.0: Badge S de 20 (piso de 12px), sigue a 8 del borde
    expect(Math.abs(b.w - 57)).toBeLessThanOrEqual(1);
  });
  it("Error: bloque de 96 a 64,5 y Quitar a 6 (1664:120)", () => {
    render(<AAProvider><AAPhotoThumbnail alt="Lorem" error /></AAProvider>);
    const box = screen.getByRole("group").getBoundingClientRect();
    const text = rel(box, screen.getByText("Archivo inválido"));
    expect([text.x, text.w]).toEqual([32, 96]);
    expect(Math.abs(text.y - 92.5)).toBeLessThanOrEqual(1);
    expect(rel(box, btn("Quitar foto"))).toEqual({ x: 126, y: 6, w: 28, h: 28 });
  });
});
