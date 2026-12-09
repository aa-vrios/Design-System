import React from "react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAListingGallery, AAGalleryModal } from "./ListingGallery";
import { AAHighlightsBar, AAHostCard, AARatingBreakdown, AAAISummaryCard, AALocationMap, AABookingSummaryCard } from "./ListingParts";
import { AAAmenityGrid } from "./Amenities";

afterEach(cleanup);
const wrap = (ui) => render(<AAProvider>{ui}</AAProvider>);
const PH = [{ src: "a.jpg", alt: "Living" }, { src: "b.jpg", alt: "Cocina" }];

describe("AAListingGallery / AAGalleryModal", () => {
  it("abre la galería desde la foto y el botón", () => {
    const onOpen = vi.fn();
    wrap(<AAListingGallery photos={PH} onOpen={onOpen} />);
    fireEvent.click(screen.getByRole("button", { name: "Ver galería (2)" }));
    fireEvent.click(screen.getByRole("button", { name: "Ver galería" }));
    expect(onOpen).toHaveBeenCalledTimes(2);
  });
  it("mobile: favorito es un toggle", () => {
    const onFav = vi.fn();
    wrap(<AAListingGallery breakpoint="mobile" photos={PH} onShare={() => {}} favorite={false} onFavoriteChange={onFav} />);
    const fav = screen.getByRole("button", { name: "Guardar en favoritos" });
    expect(fav.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(fav);
    expect(onFav).toHaveBeenCalledWith(true);
  });
  it("el modal agrupa las fotos", () => {
    wrap(<AAGalleryModal open breakpoint="desktop" onClose={() => {}} groups={[{ title: "Tipología 1", photos: PH }]} />);
    expect(screen.getByRole("dialog", { name: "Galería" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Tipología 1" })).toBeTruthy();
    expect(screen.getAllByRole("img")).toHaveLength(2);
  });
});

describe("Piezas de la ficha", () => {
  it("distintivos como lista", () => {
    wrap(<AAHighlightsBar items={[{ label: "Destacado" }, { label: "Gold" }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });
  it("anfitrión con verificado, distintivo y datos", () => {
    wrap(<AAHostCard name="Andrea" since="4 años" verified badge={{ title: "Anfitrión estrella" }} stats={[{ label: "Reservas efectivas", value: "80%" }]} />);
    expect(screen.getByRole("heading", { name: "Te recibirá Andrea" })).toBeTruthy();
    expect(screen.getByText("Verificado")).toBeTruthy();
    expect(screen.getByText("80%")).toBeTruthy();
  });
  it("valoraciones: promedio y barras con nombre", () => {
    wrap(<AARatingBreakdown value={4.9} total={28} distribution={{ 5: 24, 4: 4 }} />);
    expect(screen.getByText("4,9")).toBeTruthy();
    expect(screen.getByText("28 valoraciones")).toBeTruthy();
    expect(screen.getByRole("listitem", { name: "5 estrellas: 24" })).toBeTruthy();
  });
  it("resumen con IA y feedback", () => {
    const onFb = vi.fn();
    wrap(<AAAISummaryCard title="Qué dicen" items={[{ topic: "Ubicación", text: "Muy buena" }]} onFeedback={onFb} />);
    fireEvent.click(screen.getByRole("button", { name: "Sí, me resultó útil" }));
    expect(onFb).toHaveBeenCalledWith("up");
    expect(screen.getByText("Resumen creado con Inteligencia Artificial")).toBeTruthy();
  });
  it("ubicación con link a Maps", () => {
    wrap(<AALocationMap title="Ubicación" address="Bariloche" mapsUrl="https://maps.google.com" map={<div>mapa</div>} />);
    expect(screen.getByRole("link", { name: /Abrir en Google Maps/ }).getAttribute("href")).toBe("https://maps.google.com");
  });
  it("resumen del checkout", () => {
    wrap(<AABookingSummaryCard name="Huala" location="Bariloche" unit="Tipología 1" />);
    expect(screen.getByRole("heading", { name: "Huala" })).toBeTruthy();
  });
});

describe("AAAmenityGrid", () => {
  it("muestra hasta max y el modal con todas las categorías", () => {
    const items = Array.from({ length: 8 }, (_, i) => ({ label: `S${i}` }));
    wrap(<AAAmenityGrid items={items} categories={[{ title: "Instalaciones", items: [{ label: "Pileta", available: false }, { label: "Parque" }] }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(6);
    fireEvent.click(screen.getByRole("button", { name: "Mostrar todos" }));
    expect(screen.getByRole("dialog", { name: "¿Qué ofrece este alojamiento?" })).toBeTruthy();
    expect(screen.getByText(/No disponible/)).toBeTruthy();
  });
});

describe("AALocationMap variant field", () => {
  it("vacío, cargando y con mapa", () => {
    const { rerender } = wrap(<AALocationMap variant="field" />);
    expect(screen.getByRole("status").textContent).toMatch(/Ingresá una dirección/);
    rerender(<AAProvider><AALocationMap variant="field" loading /></AAProvider>);
    expect(screen.getByRole("status").getAttribute("aria-busy")).toBe("true");
    rerender(<AAProvider><AALocationMap variant="field" map={<img alt="Mapa" src="m.png" />} /></AAProvider>);
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.getByRole("img", { name: "Mapa" })).toBeTruthy();
  });
  it("error: dirección no encontrada y sigue al campo de arriba", () => {
    wrap(<div><div data-aa-attached="error" /><AALocationMap variant="field" attached error /></div>);
    const st = screen.getByRole("status");
    expect(st.getAttribute("data-state")).toBe("error");
    expect(st.textContent).toMatch(/No encontramos esa dirección/);
  });
});
