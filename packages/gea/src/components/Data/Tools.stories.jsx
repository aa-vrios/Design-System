// Historias de la cuarta tanda Data (1.29.0): Date Range con atajos, Data
// Freshness, Side Navigation, Range Bar y Scatter Chart. Datos inventados.
import React, { useState } from "react";
import { Box, Stack } from "@mui/material";
import { HomeOutlined, InsightsOutlined, CampaignOutlined, StorefrontOutlined, MenuBookOutlined, SettingsOutlined } from "@mui/icons-material";
import { AADateRangeShortcuts, dataRangePresets } from "./DateRangeShortcuts";
import { AADataFreshness } from "./DataFreshness";
import { AASideNav } from "./SideNav";
import { AARangeBar } from "./RangeBar";
import { AAScatterChart } from "./ScatterChart";
import { aaFormat } from "../../lib/format";

export default { title: "Data/Herramientas del panel", component: AADateRangeShortcuts, tags: ["autodocs"],
  parameters: { docs: { description: { component: "Familia Data, cuarta tanda (1.29.0, relevada de la Central de Datos): período con atajos, frescura del dato, navegación lateral, valor con intervalo y dispersión." } } } };

const HOY = new Date(2026, 10, 26);
export const DateRangeConAtajos = () => {
  const [r, setR] = useState(dataRangePresets(HOY).last7);
  const [m, setM] = useState(dataRangePresets(HOY).thisMonth);
  return (
    <Stack direction="row" spacing={4} sx={{ flexWrap: "wrap", minHeight: 120 }}>
      <AADateRangeShortcuts value={r} onChange={setR} today={HOY} />
      <AADateRangeShortcuts value={m} onChange={setM} today={HOY} breakpoint="mobile" label="Período (mobile)" />
    </Stack>
  );
};
DateRangeConAtajos.storyName = "Date Range con atajos";

const AHORA = new Date(2026, 10, 26, 10, 15);
export const DataFreshness = () => (
  <Stack spacing={2}>
    <AADataFreshness updatedAt={new Date(2026, 10, 26, 7, 40)} now={AHORA} source="CRM · todos los días 07:00" nextUpdate="mañana 07:00" />
    <AADataFreshness updatedAt={new Date(2026, 10, 25, 7, 40)} now={AHORA} />
    <AADataFreshness updatedAt={new Date(2026, 10, 23, 7, 40)} now={AHORA} variant="chip" />
    <AADataFreshness status="error" variant="chip" source="Planilla de Comercial" />
    <AADataFreshness status="manual" updatedAt={new Date(2026, 10, 20, 16, 0)} now={AHORA} />
    <AADataFreshness status="loading" />
  </Stack>
);

const SECTIONS = [
  { items: [{ key: "inicio", label: "Mi central", icon: HomeOutlined }] },
  { title: "Áreas", items: [
    { key: "comercial", label: "Comercial", icon: StorefrontOutlined, children: [{ key: "objetivos", label: "Objetivos" }, { key: "performance", label: "Performance", count: 5 }, { key: "retencion", label: "Retención" }] },
    { key: "growth", label: "Growth", icon: CampaignOutlined, children: [{ key: "paid", label: "Paid" }, { key: "redes", label: "Redes" }] },
    { key: "producto", label: "Producto", icon: InsightsOutlined },
  ] },
  { title: "Transversal", items: [{ key: "catalogo", label: "Catálogo de métricas", icon: MenuBookOutlined }, { key: "ajustes", label: "Ajustes", icon: SettingsOutlined }] },
];
export const SideNavigation = () => {
  const [v, setV] = useState("performance");
  const [c, setC] = useState(false);
  return (
    <Stack direction="row" spacing={4} sx={{ height: 560 }}>
      <AASideNav sections={SECTIONS} value={v} onSelect={setV} collapsed={c} onCollapsedChange={setC} header={<Box sx={{ fontWeight: 700 }}>Central de Datos</Box>} ariaLabel="Central de Datos" />
      <AASideNav sections={SECTIONS} value={v} onSelect={setV} collapsed ariaLabel="Central de Datos (contraído)" />
    </Stack>
  );
};

const pct = (n) => aaFormat.percent(n);
export const RangeBar = () => (
  <Stack spacing={1.5} sx={{ maxWidth: 640 }}>
    {[["Tandil", 2.8, 2.1, 3.4], ["Villa Gesell", 4.1, 3.6, 4.7], ["Miramar", 1.2, 0.6, 2.0], ["Pinamar", 3.3, 2.0, 4.9]].map(([l, x, lo, hi]) => (
      <AARangeBar key={l} label={l} value={x} low={lo} high={hi} min={0} max={6} reference={2.9} referenceLabel="promedio" format={pct} />
    ))}
  </Stack>
);
RangeBar.storyName = "Range / Confidence Bar";

export const Scatter = () => (
  <Box sx={{ maxWidth: 720 }}>
    <AAScatterChart ariaLabel="Precio por noche y puntaje por localidad" xLabel="Precio por noche" yLabel="Puntaje" yMax={5}
      xFormat={(n) => aaFormat.compact(n)} yFormat={(n) => aaFormat.number(n, { decimals: 1 })}
      series={[{ key: "mbd", label: "Costa" }, { key: "tbd", label: "Sierras" }]}
      points={[["Tandil", 90000, 4.6, "tbd"], ["Villa Gesell", 120000, 4.3, "mbd"], ["Miramar", 70000, 4.1, "mbd"], ["Pinamar", 160000, 4.7, "mbd"], ["Carlos Paz", 85000, 4.4, "tbd"], ["Merlo", 60000, 4.8, "tbd"]].map(([label, x, y, s]) => ({ label, x, y, series: s }))}
      summary="Las localidades de sierras tienen mejor puntaje a precios más bajos." />
  </Box>
);
Scatter.storyName = "Scatter Chart";
