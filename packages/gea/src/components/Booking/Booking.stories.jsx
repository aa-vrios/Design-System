// Historias de Storybook. Los componentes viven en ./*.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import { figmaLinkMarkdown } from "../../figma";
import React, { useRef, useState } from "react";
import { Box, Button, Stack } from "@mui/material";
import {
  PersonOutlined, BedOutlined, BathtubOutlined, HighlightOffOutlined, PaidOutlined,
  AccessibilityNew, CheckRounded, CloseRounded, LoginOutlined, LogoutOutlined, BoltOutlined,
  AccountBalanceOutlined, EventBusyOutlined, HotelOutlined, CalendarTodayOutlined,
} from "@mui/icons-material";
import { PHOTOS } from "../../assets/photos";
import { AAPriceBreakdown } from "./PriceBreakdown";
import { AAPrice } from "./Price";
import { AABookingCard, AABookingBar } from "./BookingCard";
import { AADateRangePicker } from "./DateRangePicker";
import { AAGuestsPicker, guestsSummary } from "./GuestsPicker";
import { AAUnitOptionCard } from "./UnitOptionCard";
import { AAPolicySection, AAPolicyItem } from "./PolicyBlock";

export default {
  title: "Booking/Reserva",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1738:4")}\n\n` + "Piezas de la ficha y del checkout relevadas en alquilerargentina.com (1.28.8): card de reserva con desglose de precio, barra de reserva mobile, selector de fechas y de huéspedes, card de unidad y bloques de condiciones. Los montos llegan formateados.",
      },
    },
  },
};

const TODAY = new Date(2026, 10, 12);
const LINES = [
  { label: "Alojamiento por 4 noches", amount: "$320.000", details: [{ label: "22 nov", amount: "$80.000" }, { label: "23 nov", amount: "$80.000" }, { label: "24 nov", amount: "$80.000" }, { label: "25 nov", amount: "$80.000" }] },
  { label: "Descuento", amount: "-$40.000", tone: "discount" },
];

export const PriceBreakdown = () => (
  <Stack spacing={4} sx={{ width: 340 }}>
    <AAPriceBreakdown lines={LINES} total="$280.000" />
    <AAPriceBreakdown size="small" lines={LINES} total="$280.000" after={[{ label: "Seña 30 %", amount: "$84.000" }, { label: "Saldo al ingresar", amount: "$196.000" }]} />
  </Stack>
);

export const BookingCard = () => {
  const [dates, setDates] = useState(false);
  return (
    <Stack direction={{ xs: "column", md: "row" }} spacing={4} sx={{ alignItems: "flex-start" }}>
      <AABookingCard guests="2 personas" unit="Tipología 1" onDatesClick={() => setDates(true)} onReserve={() => {}} onContact={() => {}} />
      <AABookingCard price="$70.000" previousPrice="$80.000" checkIn="22/11/2026" checkOut="26/11/2026" guests="2 personas" unit="Tipología 1"
        onDatesClick={() => setDates(!dates)} onReserve={() => {}} onContact={() => {}} breakdown={<AAPriceBreakdown lines={LINES} total="$280.000" />} />
    </Stack>
  );
};

export const BookingBar = () => (
  <Stack spacing={2} sx={{ width: 390, maxWidth: "100%" }}>
    <AABookingBar position="static" onDatesClick={() => {}} onReserve={() => {}} />
    <AABookingBar position="static" price="$280.000" priceCaption="4 noches · 22 – 26 nov" onReserve={() => {}} />
  </Stack>
);

export const DateRangePicker = () => {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [value, setValue] = useState({ start: new Date(2026, 10, 22), end: new Date(2026, 10, 26) });
  return (
    <Stack spacing={3} sx={{ alignItems: "flex-start" }}>
      <Stack direction="row" spacing={2}>
        <Button ref={ref} variant="secondary" onClick={() => setOpen(true)}>Abrir (desktop)</Button>
        <Button variant="secondary" onClick={() => setSheet(true)}>Abrir (mobile)</Button>
      </Stack>
      <AADateRangePicker open={open} anchorEl={ref.current} onClose={() => setOpen(false)} today={TODAY} value={value} onChange={setValue} />
      <AADateRangePicker variant="sheet" open={sheet} onClose={() => setSheet(false)} today={TODAY} value={value} onChange={setValue} />
      <Box>
        <AADateRangePicker variant="inline" today={TODAY} month={new Date(2026, 10, 1)} />
      </Box>
    </Stack>
  );
};

export const GuestsPicker = () => {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState({ adults: 2, children: 0, babies: 0, pets: false });
  return (
    <Stack spacing={3} sx={{ alignItems: "flex-start" }}>
      <Button ref={ref} variant="secondary" onClick={() => setOpen(true)}>Huéspedes: {guestsSummary(value)}</Button>
      <AAGuestsPicker open={open} anchorEl={ref.current} onClose={() => setOpen(false)} value={value} onChange={setValue} />
      <Box>
        <AAGuestsPicker variant="inline" />
      </Box>
    </Stack>
  );
};

const SPECS = [{ icon: PersonOutlined, label: "4 personas máx." }, { icon: BedOutlined, label: "1 habitación" }, { icon: BathtubOutlined, label: "1 baño" }];
const CONDITIONS = [{ icon: HighlightOffOutlined, label: "Cancelación flexible" }, { icon: PaidOutlined, label: "Adelanto para reservar 30 %" }];

export const UnitOptionCard = () => {
  const [sel, setSel] = useState("a");
  return (
    <Stack spacing={4}>
      {["desktop", "mobile"].map((bp) => (
        <Stack key={bp} role="radiogroup" aria-label="Opciones disponibles" spacing={2} sx={{ width: bp === "desktop" ? 800 : 358, maxWidth: "100%" }}>
          <AAUnitOptionCard breakpoint={bp} name="Suite Parque" photo={PHOTOS[1].src} photoAlt={PHOTOS[1].alt} specs={SPECS} conditions={CONDITIONS} onShowPrices={() => {}} selected={sel === "a"} onSelect={() => setSel("a")} onNameClick={() => {}} />
          <AAUnitOptionCard breakpoint={bp} name="Loft Mirador" photo={PHOTOS[2].src} photoAlt={PHOTOS[2].alt} specs={SPECS} conditions={CONDITIONS} price="$70.000" priceCaption="por noche" selected={sel === "b"} onSelect={() => setSel("b")} />
        </Stack>
      ))}
    </Stack>
  );
};

export const PolicySections = () => (
  <Stack spacing={4} sx={{ width: 800, maxWidth: "100%" }}>
    <AAPolicySection title="Condiciones de la reserva">
      <AAPolicyItem icon={PaidOutlined} title="Pago anticipado" description="30 % en concepto de seña. El saldo restante lo abonás en el ingreso." />
      <AAPolicyItem icon={HotelOutlined} title="Estadía mínima" description="Variable de acuerdo a la fecha seleccionada" />
      <AAPolicyItem icon={CalendarTodayOutlined} title="Antelación mínima para reservar" description="2 días" />
    </AAPolicySection>
    <AAPolicySection title="Normas del alojamiento">
      <AAPolicyItem icon={AccessibilityNew} title="Apto" items={["Bebés (0 a 2 años)", "Niños (2 a 12 años)"]} />
      <AAPolicyItem icon={AccessibilityNew} tone="error" title="No apto" items={["Personas con movilidad reducida"]} />
      <AAPolicyItem icon={CheckRounded} tone="success" title="Acepta" items={["Familias", "Parejas", "Grupos de jóvenes"]} />
      <AAPolicyItem icon={CloseRounded} tone="error" title="No acepta" items={["Mascotas", "Fumar en el interior", "Hacer fiestas"]} />
    </AAPolicySection>
    <AAPolicySection title="Horarios de ingreso y egreso">
      <AAPolicyItem icon={LoginOutlined} title="Check-in" description="15:00 hs" />
      <AAPolicyItem icon={LogoutOutlined} title="Check-out" description="10:00 hs" />
    </AAPolicySection>
    <AAPolicySection title="Política de cancelación" columns={1}>
      <AAPolicyItem icon={EventBusyOutlined} title="Cancelación estricta" description="Seña no reembolsable. Ante la cancelación del huésped, el dueño del alojamiento no reintegrará el pago de la seña." />
    </AAPolicySection>
    <AAPolicySection title="Política de garantía y formas de pago" divider={false}>
      <AAPolicyItem icon={BoltOutlined} title="Se solicita garantía al ingreso" items={["AR$ 300.000 en efectivo (se reintegra al retirarse)", "Firma contrato de locación temporal"]} />
      <AAPolicyItem icon={AccountBalanceOutlined} title="Transferencia bancaria" />
      <AAPolicyItem icon={PaidOutlined} title="Efectivo" />
    </AAPolicySection>
  </Stack>
);

PriceBreakdown.parameters = { docs: { description: { story: figmaLinkMarkdown("1739:55") } } };

BookingCard.parameters = { docs: { description: { story: figmaLinkMarkdown("1739:148") } } };

BookingBar.parameters = { docs: { description: { story: figmaLinkMarkdown("1739:172") } } };

DateRangePicker.parameters = { docs: { description: { story: figmaLinkMarkdown("1741:1205") } } };

GuestsPicker.parameters = { docs: { description: { story: figmaLinkMarkdown("1741:54") } } };

UnitOptionCard.parameters = { docs: { description: { story: figmaLinkMarkdown("1741:1490") } } };

PolicySections.parameters = { docs: { description: { story: figmaLinkMarkdown("1741:1514") } } };

export const Price = () => (
  <Stack spacing={2}>
    <AAPrice amount="$70.000" previous="$90.000" caption="por noche" />
    <AAPrice amount="$48.000" caption="por noche" size="medium" layout="stacked" />
    <AAPrice amount="$280.000" size="small" />
  </Stack>
);
