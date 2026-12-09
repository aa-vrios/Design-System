// Historias de Storybook. El componente vive en ./Cards.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import {
  Stack,
  Box,
} from "@mui/material";
import {
  Event,
  TrendingUp,
  TrendingDown,
  Schedule,
  ErrorOutlineOutlined,
} from "@mui/icons-material";
import { AAStatusChip, STATUS_SPEC } from "../Chip/Chip";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  ReservationsCard,
  AmountSummaryCard,
  QuestionsCard,
} from "./Cards";

export default {
  title: "Data Display/Cards",
  tags: ["autodocs"],
  excludeStories: ["ReservationsCard", "AmountSummaryCard", "QuestionsCard"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("139:2589") } } },
};

// Booleanos del master: Has Timer y Show Debug Tag.
export const ReservationsPlayground = ({ breakpoint, status, hasTimer, showDebugTag, verified, brand }) => (
  <ReservationsCard breakpoint={breakpoint} status={status} hasTimer={hasTimer} showDebugTag={showDebugTag} verified={verified} brand={brand} />
);
ReservationsPlayground.storyName = "Reservations Card — Playground";
ReservationsPlayground.argTypes = {
  breakpoint: { control: "inline-radio", options: ["mobile", "desktop"] },
  status: { control: "select", options: ["received", "accepted", "confirmed", "upcoming", "cancelPending", "cancelled", "blocked"] },
  brand: { control: "select", options: ["Alquiler Argentina", "Booking", "Airbnb", "Dev"] },
  hasTimer: { control: "boolean" },
  showDebugTag: { control: "boolean" },
  verified: { control: "boolean" },
};
ReservationsPlayground.args = { breakpoint: "mobile", status: "received", brand: "Alquiler Argentina", hasTimer: true, showDebugTag: true, verified: true };

// Breakpoint del master: Mobile (309) y Desktop (248).
export const ReservationsBreakpoints = () => (
  <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: "wrap", alignItems: "flex-start" }}>
    <ReservationsCard breakpoint="mobile" status="received" />
    <ReservationsCard breakpoint="desktop" status="received" />
  </Stack>
);
ReservationsBreakpoints.storyName = "Reservations Card — Mobile / Desktop";

export const Reservations = () => (
  // alignItems:"stretch" (default de flex, explícito acá): las cards de una
  // misma fila igualan su alto al de la más alta — así el spacer antes del
  // CTA tiene espacio real para empujarlo al fondo en las cards más cortas.
  // Va en sx (bug recurrente de MUI Stack con props bare).
  <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: "wrap", alignItems: "stretch" }}>
    <ReservationsCard status="received" />
    <ReservationsCard
      status="confirmed"
      brand="Airbnb"
      location="Loft Palermo Soho · CABA"
      from="03/08/26"
      to="09/08/26"
      user="James Wilson"
      amount="AR$ 1.250.000"
    />
    <ReservationsCard
      status="cancelled"
      brand="Booking"
      location="Casa de Mar · Mar del Plata"
      from="22/08/26"
      to="29/08/26"
      user="Valentina Ríos"
      amount="AR$ 975.000"
    />
  </Stack>
);
Reservations.storyName = "Reservations Card";

// Los 7 estados del Base Component _ Request Chip (nodo 139:2642) — 4 son "filled" y
// 3 son "outline" (Reserva Aceptada, Cancelación Pendiente, Fecha
// Bloqueada). El componente real vive en Chip.stories.jsx; esto es solo una
// referencia rápida en contexto de Cards, debajo de Reservations Card.
export const AllStatuses = () => (
  <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: "wrap" }}>
    {Object.keys(STATUS_SPEC).map((status) => (
      <AAStatusChip key={status} status={status} />
    ))}
  </Stack>
);
AllStatuses.storyName = "Request Chip — 7 estados";

export const WithoutVerification = () => (
  <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: "wrap", alignItems: "stretch" }}>
    <ReservationsCard
      status="confirmed"
      brand="Airbnb"
      location="Loft Palermo Soho · CABA"
      from="03/08/26"
      to="09/08/26"
      user="James Wilson"
      amount="AR$ 1.250.000"
      verified={false}
    />
    <ReservationsCard
      status="upcoming"
      brand="Alquiler Argentina"
      location="Departamento Puerto Madero"
      from="14/07/26"
      to="21/07/26"
      user="Lucas Fernández"
      amount="AR$ 690.000"
      verified={false}
    />
  </Stack>
);
WithoutVerification.storyName = "Reservations Card — Sin verificación de identidad";

export const WithCheckoutBadge = () => (
  <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: "wrap", alignItems: "stretch" }}>
    <ReservationsCard
      status="upcoming"
      brand="Alquiler Argentina"
      location="Departamento Puerto Madero"
      from="14/07/26"
      to="21/07/26"
      user="Lucas Fernández"
      amount="AR$ 690.000"
      showCheckoutBadge
    />
  </Stack>
);
WithCheckoutBadge.storyName = "Reservations Card — Con badge de checkout";

// Las 8 variantes del master: Status × Breakpoint.
export const AmountSummary = () => (
  <Stack spacing={3}>
    {["mobile", "desktop"].map((bp) => (
      <Stack key={bp} direction="row" spacing={2} useFlexGap sx={{ flexWrap: "wrap", alignItems: "flex-start" }}>
        {["default", "warning", "error", "info"].map((st) => (
          <AmountSummaryCard key={st} breakpoint={bp} status={st} />
        ))}
      </Stack>
    ))}
  </Stack>
);
AmountSummary.storyName = "Amount Summary Card — Status × Breakpoint";

// Con chart (1.29.1): mini línea o barras debajo del monto, en el color de la card.
const ING = [2.1, 2.4, 2.2, 2.8, 3.0, 2.7, 3.2, 3.6];
const PREV = [2.0, 2.1, 2.3, 2.4, 2.6, 2.5, 2.8, 3.2];
export const AmountSummaryConChart = () => (
  <Stack spacing={3}>
    {["mobile", "desktop"].map((bp) => (
      <Stack key={bp} direction="row" spacing={2} useFlexGap sx={{ flexWrap: "wrap", alignItems: "flex-start" }}>
        <AmountSummaryCard breakpoint={bp} chart={{ values: ING, compare: PREV }} />
        <AmountSummaryCard breakpoint={bp} status="warning" chart={{ type: "bars", values: [4, 6, 5, 8, 7, 9, 6, 10] }} />
        <AmountSummaryCard breakpoint={bp} status="error" chipIcon={TrendingDown} chipLabel="-8,2%" chart={{ values: [3.6, 3.4, 3.5, 3.1, 3.0, 2.8, 2.9, 2.6] }} />
        <AmountSummaryCard breakpoint={bp} status="info" chart={{ type: "bars", values: [2, 3, 3, 4, 5, 4, 6, 7] }} />
      </Stack>
    ))}
  </Stack>
);
AmountSummaryConChart.storyName = "Amount Summary Card — con chart (línea y barras)";

// Casos reales del panel del anfitrión: ingresos con tendencia, pagos
// pendientes (warning), cobros rechazados (error) y un dato informativo con
// el ícono de ayuda (Has Help Icon) y sin moneda (Has Currency = No).
export const AmountSummaryInContext = () => {
  const { t } = useLocale();
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: "wrap", alignItems: "flex-start" }}>
      <AmountSummaryCard breakpoint="desktop" amount="3.600.000" chipLabel="+12,4%" />
      <AmountSummaryCard
        breakpoint="desktop" status="warning" icon={Schedule} title={t(STR.pendingPayouts)}
        amount="840.000" chipIcon={Schedule} chipLabel={t(STR.twoBookings)} supportingText={t(STR.releaseOnCheckin)}
      />
      <AmountSummaryCard
        breakpoint="desktop" status="error" icon={ErrorOutlineOutlined} title={t(STR.declinedCharges)}
        amount="125.000" chipIcon={TrendingDown} chipLabel="-8,2%" supportingText={t(STR.vsLastMonth)}
      />
      <AmountSummaryCard
        breakpoint="desktop" status="info" icon={Event} title={t(STR.occupancy)} hasCurrency={false}
        amount="78%" chipIcon={TrendingUp} chipLabel="+5 pts" supportingText={t(STR.next30Days)} helpText={t(STR.occupancyHelp)}
      />
    </Stack>
  );
};
AmountSummaryInContext.storyName = "Amount Summary Card — En contexto";

// Dos cards por fila en mobile (390 y 320 px de pantalla, 16 de margen):
// con width="100%" la card no fija un ancho mínimo y no desborda.
export const AmountSummaryTwoPerRow = () => (
  <Stack spacing={3}>
    {[390, 320].map((w) => (
      <Box key={w} sx={{ width: w, boxSizing: "border-box", px: 2 }}>
        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
          <AmountSummaryCard breakpoint="mobile" width="100%" />
          <AmountSummaryCard breakpoint="mobile" status="warning" width="100%" />
        </Box>
      </Box>
    ))}
  </Stack>
);
AmountSummaryTwoPerRow.storyName = "Amount Summary — dos por fila (390 y 320 px)";

export const AmountSummaryPlayground = (args) => <AmountSummaryCard {...args} />;
AmountSummaryPlayground.storyName = "Amount Summary Card — Playground";
AmountSummaryPlayground.argTypes = {
  breakpoint: { control: "inline-radio", options: ["mobile", "desktop"] },
  status: { control: "select", options: ["default", "warning", "error", "info"] },
  title: { control: "text" },
  hasCurrency: { control: "boolean" },
  amount: { control: "text" },
  hasChip: { control: "boolean" },
  chipLabel: { control: "text" },
  supportingText: { control: "text" },
  helpText: { control: "text" },
};
AmountSummaryPlayground.args = { breakpoint: "mobile", status: "default", hasCurrency: true, amount: "3.600.000", hasChip: true, chipLabel: "+12,4%", helpText: "" };

export const Questions = () => (
  <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: "wrap", alignItems: "flex-start" }}>
    <QuestionsCard breakpoint="mobile" />
    <QuestionsCard breakpoint="desktop" />
  </Stack>
);
Questions.storyName = "Questions Card";
