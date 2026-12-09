// Medidas del Photo Album contra el master 1667:408 (Chrome real).
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { page } from "vitest/browser";
import { render, cleanup, screen } from "@testing-library/react";
import { AAProvider, AAPhotoAlbum } from "../../index";

afterEach(cleanup);
const photos = [1, 2, 3, 4, 5, 6].map((id) => ({ id, alt: `Lorem ${id}` }));
const tabs = { items: [{ value: "a", label: "Tab" }, { value: "b", label: "Tab " }, { value: "c", label: "Tab  " }], value: "a", onChange: () => {} };
const rel = (box, el) => { const b = el.getBoundingClientRect(); return { x: Math.round(b.left - box.left), y: Math.round(b.top - box.top), w: Math.round(b.width), h: Math.round(b.height) }; };

describe("Photo Album en Chrome real", () => {
  // El viewport por defecto (414) es más angosto que la card Desktop (720).
  it("Desktop mide como 1667:99", async () => {
    await page.viewport(1024, 900);
    render(<AAProvider><AAPhotoAlbum title="Lorem ipsum" width={720} photos={photos} tabs={tabs} /></AAProvider>);
    const root = document.querySelector('[data-breakpoint="desktop"]');
    const box = root.getBoundingClientRect();
    expect(rel(box, screen.getByRole("tablist")).y).toBe(17);
    expect(rel(box, screen.getByRole("heading"))).toMatchObject({ x: 17, y: 57, h: 24 });
    expect(rel(box, screen.getByRole("list"))).toEqual({ x: 17, y: 93, w: 686, h: 332 });
    expect(screen.getAllByRole("group").slice(0, 5).map((g) => [rel(box, g).x - 17, rel(box, g).y - 93])).toEqual([[0, 0], [172, 0], [344, 0], [516, 0], [0, 172]]);
    expect(rel(box, screen.getByRole("button", { name: /Arrastra/ }))).toMatchObject({ x: 17, y: 437, w: 686 });
  });
  it("Mobile Error mide como 1667:364", () => {
    render(<AAProvider><AAPhotoAlbum title="Lorem ipsum" width={343} breakpoint="mobile" photos={[]} tabs={tabs} error /></AAProvider>);
    const box = document.querySelector('[data-breakpoint="mobile"]').getBoundingClientRect();
    expect(rel(box, screen.getByRole("tablist")).y).toBe(13);
    expect(rel(box, screen.getByRole("heading"))).toMatchObject({ x: 13, y: 53 });
    expect(rel(box, screen.getByRole("button", { name: /Arrastra/ }))).toMatchObject({ x: 13, y: 89, w: 317 });
  });
  it("Mobile: 3 thumbnails de 96 por fila con gap 8", () => {
    render(<AAProvider><AAPhotoAlbum title="Lorem ipsum" width={343} breakpoint="mobile" photos={photos} /></AAProvider>);
    const box = screen.getByRole("list").getBoundingClientRect();
    expect(screen.getAllByRole("group").slice(0, 4).map((g) => [rel(box, g).x, rel(box, g).y, rel(box, g).w])).toEqual([[0, 0, 96], [104, 0, 96], [208, 0, 96], [0, 104, 96]]);
  });
  it("con fotos, el File Uploader es compacto: 64 de alto en Desktop y Mobile", async () => {
    await page.viewport(1024, 900);
    render(<AAProvider><AAPhotoAlbum title="A" width={720} photos={photos} /><AAPhotoAlbum title="B" width={343} breakpoint="mobile" photos={photos} /><AAPhotoAlbum title="C" width={343} breakpoint="mobile" photos={[]} /></AAProvider>);
    const [a, b, c] = screen.getAllByRole("button", { name: /Arrastra/ }).map((el) => Math.round(el.getBoundingClientRect().height));
    expect(a).toBe(64);
    expect(b).toBeLessThanOrEqual(120); // la ayuda ocupa varias líneas en 343
    expect(c).toBeGreaterThan(180); // vacío sigue el grande
  });
  it("coverLayout featured: la portada va primera en 2 × 2 (332 / 200) con borde de marca", async () => {
    await page.viewport(1024, 900);
    const ph = [1, 2, 3, 4, 5].map((id) => ({ id, alt: `Foto ${id}`, cover: id === 3 }));
    render(<AAProvider><AAPhotoAlbum title="A" width={720} photos={ph} coverLayout="featured" /><AAPhotoAlbum title="B" width={343} breakpoint="mobile" photos={ph} coverLayout="featured" /></AAProvider>);
    const [desk, mob] = screen.getAllByRole("list");
    const cells = (list) => [...list.querySelectorAll('[role="group"]')];
    const d = cells(desk), b = desk.getBoundingClientRect();
    expect(d[0].getAttribute("aria-label")).toMatch(/Foto 3/);
    expect(rel(b, d[0])).toMatchObject({ x: 0, y: 0, w: 332, h: 332 });
    expect([rel(b, d[1]).x, rel(b, d[1]).y]).toEqual([344, 0]);
    expect([rel(b, d[3]).x, rel(b, d[3]).y]).toEqual([344, 172]);
    const m = cells(mob);
    expect(rel(mob.getBoundingClientRect(), m[0])).toMatchObject({ x: 0, y: 0, w: 200, h: 200 });
  });
});
