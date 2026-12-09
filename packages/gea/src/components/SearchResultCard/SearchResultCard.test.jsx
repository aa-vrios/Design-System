import React, { useState } from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent, within } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AASearchResultCard } from "./SearchResultCard";

afterEach(cleanup);
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);

describe("AASearchResultCard", () => {
  it("muestra la información de la web: badge, puntaje, capacidad, reserva y cancelación", () => {
    r(<AASearchResultCard name="Deptos Miralejos 7" location="Villa Carlos Paz" badge="featured" rating={{ value: "4,9", count: 107 }} type="Departamento" guests={5} booking="instant" cancellation="flexible" />);
    const card = screen.getByRole("article", { name: "Deptos Miralejos 7" });
    expect(within(card).getByRole("heading", { level: 3, name: "Deptos Miralejos 7" })).toBeTruthy();
    expect(screen.getByText("Destacado")).toBeTruthy();
    expect(screen.getByRole("img", { name: "Puntaje 4,9 de 5, 107 valoraciones" })).toBeTruthy();
    expect(screen.getByText("Departamento hasta 5 personas")).toBeTruthy();
    expect(screen.getByText("Reserva inmediata")).toBeTruthy();
    expect(screen.getByText("Cancelación flexible")).toBeTruthy();
  });
  it("sin datos opcionales no muestra badge, puntaje ni etiquetas; isNew muestra Nuevo alojamiento", () => {
    const { unmount } = r(<AASearchResultCard name="Complejo Terrazze I" type="Complejo" guests={5} />);
    expect(screen.queryByText("Gold")).toBeNull();
    expect(screen.queryByRole("list")).toBeNull();
    expect(screen.queryByText(/valoraciones/)).toBeNull();
    unmount();
    r(<AASearchResultCard name="Casonas" badge="gold" isNew booking="online" />);
    expect(screen.getByText("Gold")).toBeTruthy();
    expect(screen.getByText("Nuevo alojamiento")).toBeTruthy();
    expect(screen.getByText("Reserva online")).toBeTruthy();
  });
  it("Mostrar precios: el nombre es el texto visible y la aclaración va como descripción", () => {
    r(<AASearchResultCard name="Lorem" />);
    const btn = screen.getByRole("button", { name: "Mostrar precios" });
    expect(btn.getAttribute("aria-describedby")).toMatch(/hint/);
    expect(screen.getByText(/elige las fechas de llegada/)).toBeTruthy();
  });
  it("favorito es un toggle", () => {
    const Demo = () => { const [f, setF] = useState(false); return <AASearchResultCard name="Lorem" favorite={f} onFavoriteChange={setF} />; };
    r(<Demo />);
    const fav = screen.getByRole("button", { name: "Agregar a favoritos" });
    expect(fav.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(fav);
    expect(fav.getAttribute("aria-pressed")).toBe("true");
  });
  it("puntos de las fotos: uno por foto, marcan la actual", () => {
    r(<AASearchResultCard name="Lorem" photos={[{ src: "a.jpg", alt: "A" }, { src: "b.jpg", alt: "B" }, { src: "c.jpg", alt: "C" }]} />);
    const dots = screen.getAllByRole("button", { name: /Ver foto/ });
    expect(dots).toHaveLength(3);
    expect(dots[0].getAttribute("aria-current")).toBe("true");
    fireEvent.click(dots[2]);
    expect(dots[2].getAttribute("aria-current")).toBe("true");
  });
  it("con fechas: precio, promo, cancelación gratuita y Contactar (mobile: Contactar al alojamiento)", () => {
    const props = { name: "Lorem", promo: "lastMinute", cancellation: "free", price: { amount: "$120.000", label: "por noche, 6 personas" }, action: "contact" };
    const { unmount } = r(<AASearchResultCard {...props} />);
    expect(screen.getByText("$120.000")).toBeTruthy();
    expect(screen.getByText("por noche, 6 personas")).toBeTruthy();
    expect(screen.getByText("¡Último minuto!")).toBeTruthy();
    expect(screen.getByText("Cancelación gratuita")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Contactar" }).getAttribute("aria-describedby")).not.toMatch(/hint/);
    expect(screen.queryByText(/elige las fechas/)).toBeNull();
    unmount();
    r(<AASearchResultCard {...props} breakpoint="mobile" />);
    expect(screen.getByRole("button", { name: "Contactar al alojamiento" })).toBeTruthy();
  });
  it("Precio a consultar, Reservar y Estadía flexible", () => {
    const { unmount } = r(<AASearchResultCard name="Lorem" priceOnRequest action="contact" />);
    expect(screen.getByText("Precio a consultar")).toBeTruthy();
    expect(screen.queryByText("por noche")).toBeNull();
    unmount();
    r(<AASearchResultCard name="Lorem" promo="flexibleStay" price={{ amount: "$85.000" }} action="book" />);
    expect(screen.getByRole("button", { name: "Reservar" })).toBeTruthy();
    expect(screen.getByText("Estadía flexible")).toBeTruthy();
    expect(screen.getByText("por noche")).toBeTruthy();
  });
  it("la misma foto dos veces no repite keys (1.28.3)", () => {
    const errors = [];
    const orig = console.error; console.error = (...a) => { errors.push(a.join(" ")); };
    try {
      r(<AASearchResultCard name="Lorem" photos={[{ src: "a.jpg", alt: "A" }, { src: "a.jpg", alt: "A" }]} />);
    } finally { console.error = orig; }
    expect(errors.some((e) => /same key/.test(e))).toBe(false);
    expect(screen.getAllByRole("button", { name: /Ver foto/ })).toHaveLength(2);
  });
});
