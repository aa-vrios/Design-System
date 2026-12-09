import React from "react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, within } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAPriceBreakdown } from "./PriceBreakdown";
import { AAPrice } from "./Price";
import { AABookingCard, AABookingBar } from "./BookingCard";
import { AADateRangePicker } from "./DateRangePicker";
import { AAGuestsPicker, guestsSummary } from "./GuestsPicker";
import { AAUnitOptionCard } from "./UnitOptionCard";
import { AAPolicySection, AAPolicyItem } from "./PolicyBlock";
import { AAFilterPanel, AAFilterSection, AAFilterCheckboxGroup, AAPriceRangeFilter } from "../Filters/FilterPanel";

afterEach(cleanup);
const wrap = (ui) => render(<AAProvider>{ui}</AAProvider>);

describe("AAPriceBreakdown", () => {
  it("lista los conceptos y despliega el detalle", () => {
    wrap(<AAPriceBreakdown lines={[{ label: "4 noches", amount: "$320.000", details: [{ label: "22 nov", amount: "$80.000" }] }, { label: "Descuento", amount: "-$40.000", tone: "discount" }]} total="$280.000" after={[{ label: "Seña", amount: "$84.000" }]} />);
    expect(screen.getByRole("heading", { name: "Detalle del precio" })).toBeTruthy();
    expect(screen.queryByText("22 nov")).toBeNull();
    const toggle = screen.getByRole("button", { name: /4 noches/ });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("22 nov")).toBeTruthy();
    expect(screen.getByText("$280.000")).toBeTruthy();
    expect(screen.getByText("Seña")).toBeTruthy();
  });
});

describe("AABookingCard / AABookingBar", () => {
  it("sin precio invita a elegir fechas; las celdas abren los selectores", () => {
    const onDates = vi.fn(), onGuests = vi.fn(), onReserve = vi.fn();
    wrap(<AABookingCard guests="2 personas" onDatesClick={onDates} onGuestsClick={onGuests} onReserve={onReserve} onContact={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: /Elegí fechas/ }));
    fireEvent.click(screen.getByRole("button", { name: /Llegada/ }));
    fireEvent.click(screen.getByRole("button", { name: /Huéspedes/ }));
    fireEvent.click(screen.getByRole("button", { name: "Reservar" }));
    expect(onDates).toHaveBeenCalledTimes(2);
    expect(onGuests).toHaveBeenCalledTimes(1);
    expect(onReserve).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Contactar al alojamiento" })).toBeTruthy();
  });
  it("con precio muestra el anterior tachado", () => {
    wrap(<AABookingCard price="$70.000" previousPrice="$80.000" checkIn="22/11" checkOut="26/11" guests="2" />);
    expect(screen.getByText("$70.000")).toBeTruthy();
    expect(screen.getByText("$80.000").tagName).toBe("S");
  });
  it("la barra mobile muestra el precio o el link", () => {
    const onReserve = vi.fn();
    wrap(<AABookingBar position="static" price="$280.000" priceCaption="4 noches" onReserve={onReserve} />);
    fireEvent.click(screen.getByRole("button", { name: "Reservar" }));
    expect(onReserve).toHaveBeenCalled();
    expect(screen.getByText("4 noches")).toBeTruthy();
  });
});

describe("AADateRangePicker", () => {
  it("elige un rango, cuenta las noches y aplica", () => {
    const onApply = vi.fn();
    wrap(<AADateRangePicker variant="inline" today={new Date(2026, 10, 1)} month={new Date(2026, 10, 1)} onApply={onApply} />);
    const apply = screen.getByRole("button", { name: "Aplicar" });
    expect(apply.disabled).toBe(true);
    const days = screen.getAllByRole("button", { name: /22|26/ });
    fireEvent.click(screen.getAllByRole("button").find((b) => b.textContent === "22"));
    fireEvent.click(screen.getAllByRole("button").find((b) => b.textContent === "26"));
    expect(days.length).toBeGreaterThan(0);
    expect(screen.getByText(/4 noches/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Aplicar" }));
    expect(onApply).toHaveBeenCalledTimes(1);
    const r = onApply.mock.calls[0][0];
    expect(r.start.getDate()).toBe(22);
    expect(r.end.getDate()).toBe(26);
  });
  it("muestra dos meses y avanza", () => {
    wrap(<AADateRangePicker variant="inline" today={new Date(2026, 10, 1)} month={new Date(2026, 10, 1)} />);
    expect(screen.getByRole("heading", { name: /noviembre 2026/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /diciembre 2026/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Mes anterior" }).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Mes siguiente" }));
    expect(screen.getByRole("heading", { name: /enero 2027/i })).toBeTruthy();
  });
});

describe("AAGuestsPicker", () => {
  it("suma huéspedes, marca mascotas y aplica", () => {
    const onApply = vi.fn();
    wrap(<AAGuestsPicker variant="inline" onApply={onApply} />);
    const group = screen.getByRole("group", { name: /huéspedes/ });
    const adults = within(group).getAllByRole("spinbutton")[0];
    fireEvent.keyDown(adults, { key: "ArrowUp" });
    fireEvent.click(screen.getByRole("checkbox", { name: "¿Viajás con mascotas?" }));
    fireEvent.click(screen.getByRole("button", { name: "Aplicar" }));
    expect(onApply).toHaveBeenCalledWith({ adults: 3, children: 0, babies: 0, pets: true });
    expect(guestsSummary({ adults: 3, children: 1 })).toBe("4 personas");
  });
});

describe("AAUnitOptionCard", () => {
  it("es un radio con estado y nombre", () => {
    const onSelect = vi.fn();
    wrap(<div role="radiogroup" aria-label="Opciones"><AAUnitOptionCard name="Suite" specs={[{ label: "2 personas" }]} conditions={[{ label: "Cancelación flexible" }]} onShowPrices={() => {}} onSelect={onSelect} /></div>);
    const radio = screen.getByRole("radio", { name: "Seleccionar Suite" });
    expect(radio.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(radio);
    expect(onSelect).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Mostrar precios" })).toBeTruthy();
  });
});

describe("AAPolicySection", () => {
  it("arma títulos y listas", () => {
    wrap(<AAPolicySection title="Normas"><AAPolicyItem title="No acepta" tone="error" items={["Mascotas", "Fiestas"]} /></AAPolicySection>);
    expect(screen.getByRole("region", { name: "Normas" })).toBeTruthy();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });
});

describe("AAFilterPanel", () => {
  it("checkboxes, rango de precio y pie con cantidad", () => {
    const onChange = vi.fn(), onApply = vi.fn(), onPrice = vi.fn();
    wrap(
      <AAFilterPanel resultCount={150} onApply={onApply} onClear={() => {}}>
        <AAFilterSection title="Populares"><AAFilterCheckboxGroup value={[]} onChange={onChange} options={[{ value: "pileta", label: "Pileta" }]} /></AAFilterSection>
        <AAFilterSection title="Precio"><AAPriceRangeFilter min={0} max={1000} value={[0, 1000]} onChange={onPrice} /></AAFilterSection>
      </AAFilterPanel>,
    );
    fireEvent.click(screen.getByRole("checkbox", { name: "Pileta" }));
    expect(onChange).toHaveBeenCalledWith(["pileta"]);
    fireEvent.click(screen.getByRole("button", { name: "Aplicar (150)" }));
    expect(onApply).toHaveBeenCalled();
    expect(screen.getByRole("group", { name: "Populares" })).toBeTruthy();
    expect(screen.getAllByRole("slider")).toHaveLength(2);
  });
});

describe("AAPrice", () => {
  it("monto, anterior tachado anunciado y aclaración", () => {
    wrap(<AAPrice amount="$70.000" previous="$90.000" caption="por noche" />);
    const prev = screen.getByText("$90.000", { exact: false }).closest("s");
    expect(prev.textContent).toBe("Antes: $90.000");
    expect(screen.getByText("por noche")).toBeTruthy();
  });
});
