import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup, within } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAListingPreviewCard } from "./ListingPreviewCard";

afterEach(cleanup);

describe("AAListingPreviewCard", () => {
  it("datos, chips y beneficios", () => {
    render(<AAProvider><AAListingPreviewCard name="Lorem" type="Casa" location="Ipsum" price={{ amount: "$ 1" }} amenities={["A", "B"]} benefits={["C"]} /></AAProvider>);
    expect(screen.getByRole("article", { name: "Lorem" })).toBeTruthy();
    expect(screen.getByText("Casa · Ipsum")).toBeTruthy();
    expect(screen.getByText("por noche")).toBeTruthy();
    expect(within(screen.getAllByRole("list")[0]).getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("C")).toBeTruthy();
  });
  it("placeholder con textos guía", () => {
    render(<AAProvider><AAListingPreviewCard /></AAProvider>);
    for (const s of ["Nombre del alojamiento", "Tipo · Ubicación", "$ —"]) expect(screen.getByText(s)).toBeTruthy();
    expect(screen.queryByText("por noche")).toBeNull();
  });
  it("benefitsTitle nombra la lista y benefitsEmpty aparece sin beneficios", () => {
    const { unmount } = render(<AAProvider><AAListingPreviewCard name="Lorem" benefits={["C", "D"]} benefitsTitle="Tu publicación incluye" /></AAProvider>);
    const list = screen.getByRole("list", { name: "Tu publicación incluye" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(2);
    unmount();
    render(<AAProvider><AAListingPreviewCard name="Lorem" benefitsTitle="Tu publicación incluye" benefitsEmpty="Elige comodidades" /></AAProvider>);
    expect(screen.getByText("Tu publicación incluye")).toBeTruthy();
    expect(screen.getByText("Elige comodidades")).toBeTruthy();
    cleanup();
    render(<AAProvider><AAListingPreviewCard name="Lorem" benefitsTitle="Tu publicación incluye" /></AAProvider>);
    expect(screen.queryByText("Tu publicación incluye")).toBeNull();
  });
});
