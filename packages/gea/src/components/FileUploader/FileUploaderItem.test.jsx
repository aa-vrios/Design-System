import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAFileUploaderItem, formatFileSize } from "./FileUploaderItem";

afterEach(cleanup);
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);

describe("AAFileUploaderItem", () => {
  it("formatea el tamaño en español", () => {
    expect(formatFileSize(2516582)).toBe("2,4 MB");
    expect(formatFileSize(512)).toBe("512 B");
    expect(formatFileSize(2516582, "en")).toBe("2.4 MB");
  });
  it("Uploading: progreso, barra y Cancelar", () => {
    const onCancel = vi.fn();
    r(<AAFileUploaderItem name="lorem.pdf" status="uploading" progress={40} onCancel={onCancel} />);
    expect(screen.getByText("Subiendo… 40 %")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("40");
    fireEvent.click(screen.getByRole("button", { name: "Cancelar subida de lorem.pdf" }));
    expect(onCancel).toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: "Borrar lorem.pdf" })).toBeNull();
  });
  it("Uploaded: tamaño, Subir de nuevo y Borrar", () => {
    const onReplace = vi.fn();
    const onRemove = vi.fn();
    r(<AAFileUploaderItem name="lorem.pdf" type="document" size={2516582} onReplace={onReplace} onRemove={onRemove} />);
    expect(screen.getByText("2,4 MB")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Subir de nuevo lorem.pdf" }));
    fireEvent.click(screen.getByRole("button", { name: "Borrar lorem.pdf" }));
    expect(onReplace).toHaveBeenCalled();
    expect(onRemove).toHaveBeenCalled();
  });
  it("Error: texto por defecto, Reintentar y labels propios", () => {
    const onRetry = vi.fn();
    r(<AAFileUploaderItem name="lorem.pdf" status="error" onRetry={onRetry} labels={{ remove: (n) => `Quitar ${n}` }} />);
    expect(screen.getByText("No se pudo subir el archivo")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Reintentar lorem.pdf" }));
    expect(onRetry).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Quitar lorem.pdf" })).toBeTruthy();
  });
  it("toma nombre, tipo y tamaño del File", () => {
    const file = new File(["x".repeat(2048)], "lorem.pdf", { type: "application/pdf" });
    r(<AAFileUploaderItem file={file} />);
    expect(screen.getByText("lorem.pdf")).toBeTruthy();
    expect(screen.getByText("2 KB")).toBeTruthy();
  });
});
