import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent, act } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AACarousel } from "./Carousel";

afterEach(() => { cleanup(); vi.useRealTimers(); });
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);
const cards = ["A", "B", "C"].map((x) => <div key={x}>{x}</div>);

describe("AACarousel", () => {
  it("avanza solo y los puntos marcan la card activa", () => {
    vi.useFakeTimers();
    const onChange = vi.fn();
    r(<AACarousel aria-label="Reseñas" onChange={onChange}>{cards}</AACarousel>);
    expect(screen.getByRole("button", { name: "Ir a la card 1" }).getAttribute("aria-current")).toBe("true");
    act(() => { vi.advanceTimersByTime(5000); });
    expect(onChange).toHaveBeenCalledWith(1);
    expect(screen.getByRole("button", { name: "Ir a la card 2" }).getAttribute("aria-current")).toBe("true");
  });
  it("se pausa con el botón y navega con los puntos", () => {
    vi.useFakeTimers();
    const onChange = vi.fn();
    r(<AACarousel aria-label="Reseñas" onChange={onChange}>{cards}</AACarousel>);
    fireEvent.click(screen.getByRole("button", { name: "Pausar el carrusel" }));
    act(() => { vi.advanceTimersByTime(10000); });
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Ir a la card 3" }));
    expect(onChange).toHaveBeenCalledWith(2);
  });
  it("desktop muestra flechas y cada card es un grupo con su posición", () => {
    r(<AACarousel breakpoint="desktop" perView={2} autoPlay={false} aria-label="Reseñas">{cards}</AACarousel>);
    expect(screen.getByRole("button", { name: "Siguiente" })).toBeTruthy();
    expect(screen.getByRole("group", { name: "1 de 3" })).toBeTruthy();
    expect(screen.getAllByRole("button", { name: /Ir a la card/ })).toHaveLength(2);
  });
});
