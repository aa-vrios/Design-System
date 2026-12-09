import React from "react";
import { Box, Stack } from "@mui/material";
import { AADonutChart, AAGauge } from "./DonutChart";
import { aaFormat } from "../../lib/format";

export default { title: "Data/Dona y gauge", component: AADonutChart, tags: ["autodocs"],
  parameters: { docs: { description: { component: "Partes de un total (PieChart de MUI X) y un valor contra su rango (Gauge). 1.29.0. Datos inventados." } } } };

export const Dona = () => (
  <Box sx={{ maxWidth: 560 }}>
    <AADonutChart ariaLabel="Reservas por canal" centerLabel="reservas" summary="La web trae casi la mitad de las reservas."
      data={[{ label: "Web", value: 412 }, { label: "App", value: 268 }, { label: "Teléfono", value: 121 }, { label: "WhatsApp", value: 96 }, { label: "Otros", value: 31 }]} />
  </Box>
);

export const Gauge = () => (
  <Stack direction="row" spacing={4} sx={{ flexWrap: "wrap" }}>
    <AAGauge ariaLabel="Ocupación" value={72} format={(n) => aaFormat.percent(n, { decimals: 0 })} label="ocupación" />
    <AAGauge ariaLabel="Objetivo del mes" value={84} target={100} tone="auto" label="del objetivo" format={(n) => aaFormat.percent(n, { decimals: 0 })} />
    <AAGauge ariaLabel="Respuestas" value={38} target={60} tone="auto" max={80} size={160} label="respuestas" />
  </Stack>
);
