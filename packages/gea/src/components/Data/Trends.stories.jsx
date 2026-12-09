// Historias de la tercera tanda de la familia Data (1.29.0): Line Chart,
// Sparkline, Trend Card, Combo Chart y Heatmap. Datos inventados.
import React from "react";
import { Box } from "@mui/material";
import { AALineChart } from "./LineChart";
import { AASparkline, AATrendCard } from "./Sparkline";
import { AAComboChart } from "./ComboChart";
import { AAHeatmap } from "./Heatmap";
import { AABadge } from "../Badge/Badge";
import { aaFormat } from "../../lib/format";
import { figmaLinkMarkdown } from "../../figma";

export default {
  title: "Data/Tendencias y heatmap",
  component: AALineChart,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `Line Chart ${figmaLinkMarkdown("1861:400")} · Sparkline ${figmaLinkMarkdown("1861:365")} · Trend Card ${figmaLinkMarkdown("1861:369")} · Combo Chart ${figmaLinkMarkdown("1861:443")} · Heatmap ${figmaLinkMarkdown("1861:551")} (Heatmap Cell 1861:550)\n\n` + "Familia Data, tercera tanda (1.29.0, relevada de la Central de Datos de AA): Line Chart (series en el tiempo con comparación y referencia), Sparkline y Trend Card (cifra + variación + tendencia para grillas), Combo Chart (barras y línea con dos escalas) y Heatmap (matriz con la escala secuencial del DS).",
      },
    },
  },
};

const meses = ["sep", "oct", "nov", "dic", "ene", "feb", "mar", "abr", "may", "jun", "jul", "ago"];
const tasa = [1.6, 1.8, 2.4, 3.1, 3.6, 2.9, 2.2, 1.9, 1.7, 1.8, 2.3, 2.8];
const prev = [1.9, 2.0, 2.2, 2.7, 3.0, 2.6, 2.1, 2.0, 1.8, 1.7, 2.0, 2.1];
const pct = (n) => aaFormat.percent(n);

export const LineaConComparacion = () => (
  <Box sx={{ maxWidth: 860 }}>
    <AALineChart
      ariaLabel="Conversión mixta de los últimos 12 meses"
      data={meses.map((m, i) => ({ label: m, values: { a: tasa[i], b: prev[i] }, highlight: i === 11 }))}
      series={[{ key: "a", label: "Últimos 12 meses", area: true }, { key: "b", label: "12 meses anteriores", muted: true, dashed: true }]}
      reference={{ value: 2.5, label: "Objetivo 2,5 %" }}
      format={pct}
      summary="Agosto cerró en 2,8 %, 0,7 puntos arriba del año anterior."
    />
  </Box>
);
LineaConComparacion.storyName = "Line Chart · comparación y referencia";

export const LineaVariasSeries = () => (
  <Box sx={{ maxWidth: 860 }}>
    <AALineChart
      ariaLabel="Seguidores por red"
      showDots
      data={meses.map((m, i) => ({ label: m, values: { ig: 1200 + i * 90, fb: 2100 - i * 20, tk: i < 4 ? null : 300 + i * 60 } }))}
      series={[{ key: "ig", label: "Instagram" }, { key: "fb", label: "Facebook" }, { key: "tk", label: "TikTok (desde ene)" }]}
    />
  </Box>
);
LineaVariasSeries.storyName = "Line Chart · varias series y puntos";

const loc = [
  ["MBD", "Tandil", 1.27, -0.34, 73, [1.4, 1.2, 1.3, 1.6, 1.1, 1.2, 1.3, 1.5, 1.2, 1.1, 1.3, 1.27]],
  ["Otros", "Villa Icho Cruz", 7.65, 5.02, 51, [2.1, 2.6, 2.2, 3.0, 2.4, 2.5, 3.1, 2.9, 3.6, 4.2, 5.9, 7.65]],
  ["TBD", "Villa La Angostura", 4.31, 1.71, 39, [2.6, 2.8, 2.5, 3.0, 3.6, 3.1, 2.8, 3.3, 3.9, 3.7, 4.0, 4.31]],
  ["MBD", "Miramar", 0.73, -0.95, 46, [1.9, 1.7, 1.5, 1.6, 1.3, 1.2, 1.0, 0.9, 1.1, 0.8, 0.9, 0.73]],
];

export const TrendCards = () => (
  <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "12px", maxWidth: 1040 }}>
    {loc.map(([seg, name, v, d, n, s]) => (
      <AATrendCard key={name} badge={<AABadge size="small" tone={seg === "MBD" ? "violet" : seg === "TBD" ? "info" : "secondary"}>{seg}</AABadge>}
        label={name} meta={`${n} res.`} value={pct(v)} delta={{ value: d, unit: "pp", decimals: 2 }}
        sparkline={{ values: s, compare: s.map((x) => x * 0.9 + 0.2) }} context="ago 26 vs ago 25" warning={n < 60} onClick={() => {}} />
    ))}
  </Box>
);
TrendCards.storyName = "Trend Card · grilla";

export const Sparklines = () => (
  <Box sx={{ display: "flex", flexDirection: "column", gap: "16px", width: 200 }}>
    <AASparkline values={tasa} />
    <AASparkline values={tasa} compare={prev} area />
    <AASparkline values={[3, 2, 4, null, 5, 6]} color="data-series-3" />
  </Box>
);

export const ComboBarrasYLinea = () => (
  <Box sx={{ maxWidth: 860 }}>
    <AAComboChart
      ariaLabel="Reservas y tasa de conversión por mes"
      data={meses.map((m, i) => ({ label: m, values: { res: [120, 140, 210, 330, 420, 300, 190, 150, 130, 140, 200, 260][i], tasa: tasa[i] }, highlight: i === 11 }))}
      bars={[{ key: "res", label: "Reservas" }]}
      lines={[{ key: "tasa", label: "Conversión", color: "data-series-5" }]}
      lineFormat={pct}
      summary="Las reservas siguen la temporada; la conversión sube con ellas."
    />
  </Box>
);
ComboBarrasYLinea.storyName = "Combo Chart · barras y línea";

const franjas = ["antes de 9", "9 a 12", "12 a 15", "15 a 18", "18 a 20", "después de 20"];
const dias = ["lun", "mar", "mié", "jue", "vie", "sáb"];
const seed = [[2, 3, 2, 1, 0, 0], [40, 46, 49, 38, 30, 6], [44, 50, 54, 47, 33, 4], [61, 70, 82, 66, 52, 2], [28, 35, 39, 30, 22, 0], [3, 4, 5, 2, 1, 0]];

export const Heatmap = () => (
  <Box sx={{ maxWidth: 720 }}>
    <AAHeatmap caption="Llamadas por día y franja horaria" showCaption
      rows={franjas.map((f) => ({ key: f, label: f }))} columns={dias.map((d) => ({ key: d, label: d }))}
      values={Object.fromEntries(franjas.map((f, r) => [f, Object.fromEntries(dias.map((d, c) => [d, seed[r][c] > 20 ? { value: seed[r][c], sub: `${(seed[r][c] % 9) + 1} % entr.` } : seed[r][c]]))]))} />
  </Box>
);
