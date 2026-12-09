// Medidas del File Uploader Item contra el master 1662:159 (Chrome real).
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup } from "@testing-library/react";
import { AAProvider, AAFileUploaderItem } from "../../index";

afterEach(cleanup);

const measure = (status) => {
  const { container } = render(
    <AAProvider><AAFileUploaderItem name="lorem-ipsum-dolor.pdf" status={status} progress={40} size={2516582} width={360} /></AAProvider>,
  );
  const root = container.querySelector(`[data-status="${status}"]`);
  const box = root.getBoundingClientRect();
  const rel = (el) => { const b = el.getBoundingClientRect(); return { x: Math.round(b.left - box.left), y: Math.round(b.top - box.top), w: Math.round(b.width), h: Math.round(b.height) }; };
  const [preview, info, actions] = root.children;
  return { root: { w: Math.round(box.width), h: Math.round(box.height) }, preview: rel(preview), info: rel(info), actions: rel(actions), buttons: [...actions.children].map(rel) };
};

describe("File Uploader Item en Chrome real", () => {
  it("Uploading mide como 1662:51", () => {
    const m = measure("uploading");
    expect(m.root).toEqual({ w: 360, h: 72 });
    expect(m.preview).toEqual({ x: 13, y: 12, w: 48, h: 48 });
    expect(m.info).toEqual({ x: 73, y: 10, w: 234, h: 52 });
    expect(m.actions).toEqual({ x: 319, y: 22, w: 28, h: 28 });
  });
  it("Error mide como 1662:87", () => {
    const m = measure("error");
    expect(m.root).toEqual({ w: 360, h: 72 });
    expect(m.info).toEqual({ x: 73, y: 16, w: 202, h: 40 });
    expect(m.actions).toEqual({ x: 287, y: 22, w: 60, h: 28 });
    expect(m.buttons.map((b) => b.x)).toEqual([287, 319]);
  });
});
