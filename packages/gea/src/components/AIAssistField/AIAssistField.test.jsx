import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent, waitFor } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAAIAssistField } from "./AIAssistField";

afterEach(cleanup);
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);

describe("AAAIAssistField", () => {
  it("sugerencia: no toca el campo hasta Usar este texto", async () => {
    const onGenerate = vi.fn(async () => "Lorem sugerido");
    r(<AAAIAssistField label="Lorem" defaultValue="Mío" onGenerate={onGenerate} />);
    const input = screen.getByLabelText("Lorem");
    fireEvent.click(screen.getByRole("button", { name: "Escribir con IA" }));
    await screen.findByText("Lorem sugerido");
    expect(onGenerate).toHaveBeenCalledWith(1, "Mío");
    expect(input.value).toBe("Mío");
    fireEvent.click(screen.getByRole("button", { name: "Usar este texto" }));
    expect(input.value).toBe("Lorem sugerido");
    expect(screen.queryByText("Sugerencia con IA")).toBeNull();
  });
  it("opciones: elegir un chip pone el texto", async () => {
    r(<AAAIAssistField label="Lorem" mode="options" onGenerate={async () => ["Uno", "Dos"]} />);
    fireEvent.click(screen.getByRole("button", { name: "Escribir con IA" }));
    fireEvent.click(await screen.findByRole("radio", { name: "Dos" }));
    expect(screen.getByLabelText("Lorem").value).toBe("Dos");
  });
  it("error: helper de error y se puede reintentar", async () => {
    r(<AAAIAssistField label="Lorem" onGenerate={async () => { throw new Error("x"); }} />);
    fireEvent.click(screen.getByRole("button", { name: "Escribir con IA" }));
    await screen.findByText("No se pudo escribir con IA. Intenta de nuevo.");
    expect(screen.getByRole("button", { name: "Escribir con IA" }).disabled).toBe(false);
  });
  it("acción en el campo con label flotante", async () => {
    r(<AAAIAssistField label="Lorem" labelPlacement="floating" onGenerate={async () => "Ipsum"} />);
    const btn = screen.getByRole("button", { name: "Escribir con IA" });
    fireEvent.click(btn);
    await waitFor(() => expect(screen.getByText("Ipsum")).toBeTruthy());
  });
  it("texts.note: aclaración entre el contenido y los botones, en text y options; sin note no hay nada", async () => {
    const note = "Revisa el texto y ajústalo: tú decides qué se publica.";
    const { unmount } = r(<AAAIAssistField label="Lorem" texts={{ note }} onGenerate={async () => "Sug"} />);
    fireEvent.click(screen.getByRole("button", { name: "Escribir con IA" }));
    const n = await screen.findByText(note);
    expect(n.compareDocumentPosition(screen.getByText("Sug")) & Node.DOCUMENT_POSITION_PRECEDING).toBeTruthy();
    expect(n.compareDocumentPosition(screen.getByRole("button", { name: "Usar este texto" })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    unmount();
    r(<AAAIAssistField label="Lorem" mode="options" texts={{ note }} onGenerate={async () => ["Uno"]} />);
    fireEvent.click(screen.getByRole("button", { name: "Escribir con IA" }));
    expect(await screen.findByText(note)).toBeTruthy();
    cleanup();
    r(<AAAIAssistField label="Lorem" onGenerate={async () => "Sug"} />);
    fireEvent.click(screen.getByRole("button", { name: "Escribir con IA" }));
    await screen.findByText("Sug");
    expect(screen.queryByText(note)).toBeNull();
  });
});
