// Piezas compartidas por los charts de la familia Data (1.29.0): escala,
// eje Y, grilla, leyenda, colores de serie y formato por defecto. Mismo
// estilo que AABarChart (ejes 12/16 data-axis-text, grilla 1px data-grid).
import React from "react";
import { Box } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { aaFormatNumber } from "../../lib/format";

export { niceScale } from "./BarChart";

export const SERIES = ["data-series-1", "data-series-2", "data-series-3", "data-series-4", "data-series-5", "data-series-6"];
export const seriesColor = (s, i) => {
  const c = s?.color ?? SERIES[i % SERIES.length];
  return tokens.v[c] ?? c;
};
export const fmtFor = (locale) => (n) => aaFormatNumber(n, { locale });
export const HIDDEN = { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" };
export const focusRing = { outline: "none", "&:focus-visible": { boxShadow: `0 0 0 2px ${tokens.v["border-focus"]}`, borderRadius: "4px" } };
export const sxList = (sx) => (Array.isArray(sx) ? sx : [sx]);

// Eje Y: marcas `ticks` sobre un alto `height`; `pos(t)` devuelve 0–100 %.
export const YAxis = ({ ticks, pos, height, fmt, tx, align = "right", width = 40 }) => (
  <Box aria-hidden sx={{ position: "relative", width, flexShrink: 0, height }}>
    {ticks.map((tk) => (
      <Box key={tk} sx={{ position: "absolute", [align === "right" ? "right" : "left"]: 0, bottom: `calc(${pos(tk)}% - 8px)`, ...tx(12, 16), color: tokens.v["data-axis-text"], fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{fmt(tk)}</Box>
    ))}
  </Box>
);

export const Grid = ({ ticks, pos, height }) => (
  <Box aria-hidden sx={{ position: "absolute", left: 0, right: 0, top: 0, height, pointerEvents: "none" }}>
    {ticks.map((tk) => <Box key={tk} sx={{ position: "absolute", left: 0, right: 0, bottom: `${pos(tk)}%`, borderTop: `1px solid ${tokens.v["data-grid"]}` }} />)}
  </Box>
);

// items: [{ label, color, kind: "box" | "line" | "dashed" | "target" }]
export const Legend = ({ items, tx }) => (
  <Box component="ul" aria-hidden sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexWrap: "wrap", gap: "4px 16px", ...tx(12, 16), color: tokens.v["data-axis-text"] }}>
    {items.map((it, i) => (
      <Box component="li" key={i} sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
        {it.kind === "box" ? <Box sx={{ width: 10, height: 10, borderRadius: "2px", background: it.color }} />
          : <Box sx={{ width: 14, borderTop: `2px ${it.kind === "line" ? "solid" : "dashed"} ${it.color ?? tokens.v["data-target"]}` }} />}
        {it.label}
      </Box>
    ))}
  </Box>
);

export const Summary = ({ id, children, tx }) => children ? <Box id={id} sx={{ ...tx(14, 20), color: tokens.v["text-secondary"] }}>{children}</Box> : null;

// Polilínea en un SVG 0–100 sin deformar el trazo; corta en los null.
export const linePaths = (pts) => {
  const segs = []; let cur = [];
  pts.forEach((p) => { if (p == null) { if (cur.length) segs.push(cur); cur = []; } else cur.push(p); });
  if (cur.length) segs.push(cur);
  return segs.map((s) => s.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(3)},${(100 - y).toFixed(3)}`).join(" "));
};
