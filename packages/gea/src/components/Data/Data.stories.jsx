// Historias de la familia Data (1.29.0). Los componentes viven en
// ./KpiCard.jsx y ./BarChart.jsx (lo que exporta la librería). Los datos de
// los ejemplos son inventados.
import React from "react";
import { figmaLinkMarkdown } from "../../figma";
import { Box } from "@mui/material";
import { AAKpiCard } from "./KpiCard";
import { AABarChart } from "./BarChart";
import { AAProgressBar } from "../Progress/Progress";

export default {
  title: "Data/Charts y KPIs",
  component: AAKpiCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `KPI Card ${figmaLinkMarkdown("1854:411")} · Progress Bar Marker ${figmaLinkMarkdown("1854:23")} · Bar Chart ${figmaLinkMarkdown("1855:430")} (Chart Bar 1855:246, Chart Bar Row 1855:313, Chart Legend Item 1855:320)\n\n` + "Familia Data (1.29.0, relevada de la Central de Datos de AA): KPI Card, Progress con marcador de ritmo y Bar Chart. Colores de los tokens Data/* (series, secuencial, estados y chart), en claro y oscuro.",
      },
    },
  },
};

const grid = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "12px" };

export const KpiCardEstados = () => (
  <Box sx={grid}>
    <AAKpiCard label="Renovación mismo mes o antes" period="noviembre" value="48,1 %" target="65 %" percent="74 %" progress={74} expected={83} status="tight" note="esperado hoy 53,9 % · oct cerró 59 %" definition="Contratos que renovaron en su mes de vencimiento o antes, sobre los que vencían." />
    <AAKpiCard label="Partners con botón de reserva" period="hoy" value="1.043" target="1.140" percent="4 %" progress={4} expected={62} status="at-risk" note="+4 de +101 desde el 1 oct" />
    <AAKpiCard label="Tope de financiación" period="noviembre" value="5,2 %" target="≤ 7,5 %" percent="100 %" progress={100} status="exceeded" note="oct cerró 6 %" />
    <AAKpiCard label="Altas del trimestre" period="Q4" value="312" target="480" percent="65 %" progress={65} expected={62} status="on-track" />
    <AAKpiCard label="Llamadas de fidelización" period="noviembre" value="8" status="no-target" note="objetivo a definir" />
    <AAKpiCard label="Satisfacción de partners" value={null} target="93 %" status="manual" note="se carga a mano" />
  </Box>
);
KpiCardEstados.storyName = "KPI Card · estados";

export const KpiCardTamanos = () => (
  <Box sx={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: 360 }}>
    {["small", "medium", "large"].map((size) => (
      <AAKpiCard key={size} size={size} label={`Tamaño ${size}`} period="noviembre" value="48,1 %" target="65 %" percent="74 %" progress={74} expected={83} status="tight" />
    ))}
  </Box>
);
KpiCardTamanos.storyName = "KPI Card · tamaños";

export const ProgressConMarcador = () => (
  <Box sx={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: 420 }}>
    <AAProgressBar width="100%" value={46} marker={62} markerLabel="esperado a hoy 62 %" label="Facturación del mes" />
    <AAProgressBar width="100%" value={74} tone="warning" marker={83} markerLabel="esperado a hoy 83 %" label="Renovación" />
    <AAProgressBar width="100%" value={100} tone="success" marker={62} label="Financiación" />
    <AAProgressBar width="100%" pending markerLabel="Carga manual" label="Satisfacción" />
  </Box>
);
ProgressConMarcador.storyName = "Progress · marcador y sin dato";

const dias = ["1", "2", "3", "4", "5", "8", "9", "10", "11", "12", "15", "16", "17", "18", "19", "22", "23", "24", "25", "26", "29", "30"];
const facturacion = dias.map((d, i) => ({
  label: d,
  value: i < 19 ? [3, 4, 2, 7, 5, 0, 11, 6, 5, 9, 8, 6, 8, 4, 6, 9, 12, 10, 8][i] : 0,
  target: i < 12 ? 9 : 12,
  muted: i >= 19,
  highlight: i === 18,
}));

export const BarrasConObjetivo = () => (
  <Box sx={{ maxWidth: 900 }}>
    <AABarChart
      ariaLabel="Facturación por día hábil de noviembre, en millones"
      data={facturacion}
      valueLabel="Facturación"
      format={(n) => `${n} M`}
      summary="Hoy se facturó el 67 % del objetivo diario; 8 de 18 días llegaron al objetivo."
    />
  </Box>
);
BarrasConObjetivo.storyName = "Bar Chart · objetivo por día";

const llamadas = [
  ["jue 12", 40, 110, 3, 1], ["vie 13", 33, 100, 4, 2], ["lun 16", 46, 128, 3, 2], ["mar 17", 38, 75, 5, 2],
  ["mié 18", 50, 152, 6, 4], ["jue 19", 52, 146, 7, 3], ["vie 20", 49, 138, 5, 3], ["lun 23", 2, 2, 1, 0], ["mar 24", 47, 143, 6, 2], ["mié 25", 61, 158, 9, 3],
].map(([label, a, b, c, d], i) => ({ label, values: { con: a, sin: b, ent: c, perd: d }, highlight: i === 9 }));

export const BarrasApiladas = () => (
  <Box sx={{ maxWidth: 900 }}>
    <AABarChart
      ariaLabel="Llamadas por día"
      data={llamadas}
      series={[
        { key: "con", label: "Salientes con conversación" },
        { key: "sin", label: "Salientes sin conversación", color: "data-muted" },
        { key: "ent", label: "Entrantes atendidas", color: "data-series-2" },
        { key: "perd", label: "Entrantes no atendidas", color: "data-negative" },
      ]}
      showValues
      height={220}
    />
  </Box>
);
BarrasApiladas.storyName = "Bar Chart · apiladas con valores";

export const BarrasHorizontales = () => (
  <Box sx={{ maxWidth: 640 }}>
    <AABarChart
      orientation="horizontal"
      ariaLabel="Llamadas por comercial"
      data={[
        { label: "Comercial A", values: { sal: 76, ent: 0 }, target: 60 },
        { label: "Comercial B", values: { sal: 54, ent: 1 }, target: 60 },
        { label: "Comercial C", values: { sal: 31, ent: 1 }, target: 60 },
        { label: "Comercial D", values: { sal: 28, ent: 0 }, target: 60 },
        { label: "Comercial E", values: { sal: 20, ent: 0 }, target: 60 },
      ]}
      series={[{ key: "sal", label: "Salientes" }, { key: "ent", label: "Entrantes atendidas", color: "data-series-2" }]}
      showValues
    />
  </Box>
);
BarrasHorizontales.storyName = "Bar Chart · horizontal (ranking)";

export const BarrasAgrupadas = () => (
  <Box sx={{ maxWidth: 720 }}>
    <AABarChart
      ariaLabel="Vencimientos y renovaciones por mes"
      stacked={false}
      data={["jun", "jul", "ago", "sep", "oct", "nov"].map((m, i) => ({ label: m, values: { ven: [3, 0, 5, 4, 0, 1][i], ren: [0, 0, 2, 1, 0, 0][i] } }))}
      series={[{ key: "ven", label: "Vencen" }, { key: "ren", label: "Renovaron", color: "data-series-3" }]}
      showValues
      height={160}
    />
  </Box>
);
BarrasAgrupadas.storyName = "Bar Chart · agrupadas";
