// Historias de la segunda tanda de la familia Data (1.29.0): Data Table,
// Segmented Control, Delta y formateo de números. Datos inventados.
import React, { useState } from "react";
import { Box } from "@mui/material";
import { AADataTable } from "./DataTable";
import { AASegmentedControl } from "./SegmentedControl";
import { AADelta } from "./Delta";
import { aaFormat } from "../../lib/format";
import { figmaLinkMarkdown } from "../../figma";

export default {
  title: "Data/Tabla, controles y formato",
  component: AADataTable,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `Data Table ${figmaLinkMarkdown("1858:335")} (celdas 1858:301 y 1858:334) · Segmented Control ${figmaLinkMarkdown("1857:393")} (Segment 1857:338) · Delta ${figmaLinkMarkdown("1857:317")}\n\n` + "Familia Data, segunda tanda (1.29.0, relevada de la Central de Datos de AA): Data Table (tabla de lectura con totales, orden, barras y deltas en celda, CSV y \"Ver todas\"), Segmented Control (elegir la vista), Delta (variación con signo, flecha y color) y las funciones aaFormat para que todas las cifras se lean igual.",
      },
    },
  },
};

const ventas = [
  { id: 1, comercial: "Comercial A", facturado: 4160000, ordenes: 6, objetivo: 70600000, conv: 3.2, delta: 0.53 },
  { id: 2, comercial: "Comercial B", facturado: 2340000, ordenes: 3, objetivo: 9110000, conv: 2.1, delta: -1.25 },
  { id: 3, comercial: "Comercial C", facturado: 1950000, ordenes: 4, objetivo: 32700000, conv: 1.8, delta: 0.02 },
  { id: 4, comercial: "Comercial D", facturado: 1850000, ordenes: 4, objetivo: 70600000, conv: 1.1, delta: -0.4 },
  { id: 5, comercial: "Comercial E", facturado: 135250, ordenes: 2, objetivo: 9110000, conv: 0.9, delta: 0 },
  { id: 6, comercial: "Comercial F", facturado: 59000, ordenes: 1, objetivo: 4550000, conv: 0.6, delta: 0.3 },
];
const money = (n) => aaFormat.currency(n, { compact: true });

export const DataTableCompleta = () => {
  const [grupo, setGrupo] = useState("comercial");
  return (
    <Box sx={{ maxWidth: 960 }}>
      <AADataTable
        title="Cada venta · ayer"
        actions={<AASegmentedControl label="Agrupar por" ariaLabel="Agrupar por" value={grupo} onChange={setGrupo}
          options={[{ value: "comercial", label: "Comercial" }, { value: "foco", label: "Foco" }, { value: "bucket", label: "Bucket" }]} />}
        exportCsv="ventas-ayer"
        defaultSort={{ key: "facturado", dir: "desc" }}
        totals
        stickyFirstColumn
        columns={[
          { key: "comercial", label: "Comercial" },
          { key: "facturado", label: "Facturado", type: "bar", format: money, total: "sum" },
          { key: "ordenes", label: "Órdenes", type: "number", total: "sum" },
          { key: "ticket", label: "Ticket", type: "number", value: (r) => (r.ordenes ? r.facturado / r.ordenes : null), format: (v) => aaFormat.currency(v), total: (rows) => rows.reduce((a, r) => a + r.facturado, 0) / rows.reduce((a, r) => a + r.ordenes, 0) },
          { key: "objetivo", label: "Objetivo del mes", type: "number", format: money },
          { key: "conv", label: "Conversión", type: "number", format: (v) => aaFormat.percent(v) },
          { key: "delta", label: "vs mes anterior", type: "delta", unit: "pp", decimals: 2 },
        ]}
        rows={ventas}
      />
    </Box>
  );
};
DataTableCompleta.storyName = "Data Table · totales, barras, deltas y CSV";

export const DataTableLarga = () => (
  <Box sx={{ maxWidth: 720 }}>
    <AADataTable
      title="Vencimientos"
      maxRows={5}
      dense
      columns={[{ key: "anuncio", label: "Anuncio" }, { key: "comercial", label: "Comercial" }, { key: "vence", label: "Vence en (días)", type: "number" }, { key: "monto", label: "Monto", type: "number", format: (v) => aaFormat.currency(v) }]}
      rows={Array.from({ length: 18 }, (_, i) => ({ id: i, anuncio: `a${(i * 37 + 11).toString(36)}`, comercial: `Comercial ${"ABCDE"[i % 5]}`, vence: (i * 23) % 360, monto: 70000 + (i % 6) * 10000 }))}
    />
  </Box>
);
DataTableLarga.storyName = "Data Table · Ver todas y densa";

export const SegmentedControl = () => {
  const [a, setA] = useState("dia");
  const [b, setB] = useState("ventas");
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}>
      <AASegmentedControl label="Ver por" ariaLabel="Ver por" value={a} onChange={setA} options={[{ value: "dia", label: "Día" }, { value: "semana", label: "Semana" }, { value: "mes", label: "Mes" }]} />
      <AASegmentedControl size="medium" ariaLabel="Detalle" value={b} onChange={setB} options={[{ value: "ventas", label: "Ventas" }, { value: "altas", label: "Altas y bajas" }, { value: "x", label: "Próximamente", disabled: true }]} />
      <Box sx={{ width: 320 }}><AASegmentedControl fullWidth ariaLabel="Período" value={a} onChange={setA} options={[{ value: "dia", label: "Día" }, { value: "semana", label: "Semana" }, { value: "mes", label: "Mes" }]} /></Box>
    </Box>
  );
};

export const Delta = () => (
  <Box sx={{ display: "flex", flexDirection: "column", gap: "12px" }}>
    <AADelta value={0.53} unit="pp" context="vs ago 25" />
    <AADelta value={-1.25} unit="pp" context="vs ago 25" />
    <AADelta value={0} unit="pp" />
    <AADelta value={12} unit="%" size="medium" />
    <AADelta value={-8} unit="%" good="down" context="bajas, menos es mejor" />
    <AADelta value={3.4} unit="%" good="none" context="sin juicio" />
  </Box>
);

export const Formato = () => (
  <Box component="table" sx={{ borderCollapse: "collapse", "& td": { p: "6px 16px 6px 0", fontSize: 14 } }}>
    <tbody>
      {[
        ["aaFormat.number(1043)", aaFormat.number(1043)],
        ["aaFormat.number(48.14, { decimals: 1 })", aaFormat.number(48.14, { decimals: 1 })],
        ["aaFormat.compact(8320000)", aaFormat.compact(8320000)],
        ["aaFormat.compact(123100000)", aaFormat.compact(123100000)],
        ["aaFormat.currency(341100)", aaFormat.currency(341100)],
        ["aaFormat.currency(8320000, { compact: true })", aaFormat.currency(8320000, { compact: true })],
        ["aaFormat.percent(48.1)", aaFormat.percent(48.1)],
        ["aaFormat.percent(0.481, { ratio: true })", aaFormat.percent(0.481, { ratio: true })],
        ["aaFormat.delta(0.53, { unit: \"pp\", decimals: 2 })", aaFormat.delta(0.53, { unit: "pp", decimals: 2 })],
        ["aaFormat.delta(-1.25, { unit: \"pp\", decimals: 2 })", aaFormat.delta(-1.25, { unit: "pp", decimals: 2 })],
        ["aaFormat.multiplier(3.2)", aaFormat.multiplier(3.2)],
        ["aaFormat.number(1043, { locale: \"en\" })", aaFormat.number(1043, { locale: "en" })],
      ].map(([code, out]) => <tr key={code}><td><code>{code}</code></td><td><b>{out}</b></td></tr>)}
    </tbody>
  </Box>
);
Formato.storyName = "Formato de números (aaFormat)";
