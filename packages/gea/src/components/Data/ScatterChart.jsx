import React, { useId } from "react";
import { Box, Tooltip } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { niceScale, seriesColor, fmtFor, YAxis, Grid, Legend, Summary, focusRing, sxList } from "./chartParts";

/*
 * Scatter Chart (1.29.0, ScatterChart de MUI X): relación entre dos
 * medidas (precio vs. puntaje, consultas vs. reservas por localidad).
 *   points: [{ x, y, label, series? }], series: [{ key, label, color? }]
 *   (sin series, un solo grupo data-series-1), xLabel / yLabel (nombres de
 *   los ejes), xFormat / yFormat, xMax / yMax, height (240), ariaLabel,
 *   summary, legend. Punto de 10 con borde de 2 background-surface;
 *   ejes y grilla como el resto de los charts; nombre del eje X centrado
 *   abajo y del Y arriba a la izquierda (12/16 data-axis-text).
 * Accesible: cada punto es un ítem con foco y tooltip ("Tandil: precio
 * 120.000, puntaje 4,6"), así se puede recorrer con teclado.
 */
export const AAScatterChart = ({ points = [], series, xLabel, yLabel, xFormat, yFormat, xMax, yMax, height = 240, ariaLabel, summary, legend = true, sx }) => {
  const v = tokens.v;
  const { locale } = useLocale();
  const tx = useTextSize();
  const id = useId();
  const fx = xFormat ?? fmtFor(locale);
  const fy = yFormat ?? fmtFor(locale);
  const xs = niceScale(xMax ?? Math.max(1, ...points.map((p) => Number(p.x) || 0)));
  const ys = niceScale(yMax ?? Math.max(1, ...points.map((p) => Number(p.y) || 0)));
  const px = (n) => Math.max(0, Math.min(100, (n / xs.max) * 100));
  const py = (n) => Math.max(0, Math.min(100, (n / ys.max) * 100));
  const ser = series ?? [{ key: "_", label: "" }];
  const colorOf = (p) => { const i = Math.max(0, ser.findIndex((s) => s.key === (p.series ?? ser[0].key))); return seriesColor(ser[i], i); };
  const desc = (p) => `${p.label ? `${p.label}: ` : ""}${xLabel ?? "x"} ${fx(p.x)}, ${yLabel ?? "y"} ${fy(p.y)}`;
  return (
    <Box sx={[{ display: "flex", flexDirection: "column", gap: "8px", minWidth: 0 }, ...sxList(sx)]}>
      {yLabel && <Box aria-hidden sx={{ ...tx(12, 16), color: v["data-axis-text"] }}>{yLabel}</Box>}
      <Box sx={{ display: "flex", gap: "8px", pt: "8px" }}>
        <YAxis ticks={ys.ticks} pos={py} height={height} fmt={fy} tx={tx} />
        <Box sx={{ position: "relative", flex: 1, minWidth: 0 }}>
          <Grid ticks={ys.ticks} pos={py} height={height} />
          <Box component="ul" role="list" aria-label={ariaLabel} aria-describedby={summary ? `${id}-s` : undefined} sx={{ listStyle: "none", m: 0, p: 0, position: "relative", height }}>
            {points.map((p, i) => (
              <Tooltip key={i} title={desc(p)} enterTouchDelay={0} leaveTouchDelay={4000} placement="top" arrow describeChild>
                <Box component="li" tabIndex={0} aria-label={desc(p)} data-point
                  sx={{ position: "absolute", left: `calc(${px(Number(p.x) || 0)}% - 8px)`, bottom: `calc(${py(Number(p.y) || 0)}% - 8px)`, width: 16, height: 16, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", ...focusRing, "&:focus-visible": { boxShadow: `0 0 0 2px ${v["border-focus"]}`, borderRadius: "50%" } }}>
                  <Box aria-hidden sx={{ width: 10, height: 10, borderRadius: "50%", background: colorOf(p), boxShadow: `0 0 0 2px ${v["background-surface"]}` }} />
                </Box>
              </Tooltip>
            ))}
          </Box>
          <Box aria-hidden sx={{ position: "relative", height: 20, mt: "4px", ...tx(12, 16), color: v["data-axis-text"] }}>
            {xs.ticks.map((tk) => <Box key={tk} component="span" sx={{ position: "absolute", left: `${px(tk)}%`, transform: tk === 0 ? "none" : tk === xs.max ? "translateX(-100%)" : "translateX(-50%)", whiteSpace: "nowrap" }}>{fx(tk)}</Box>)}
          </Box>
          {xLabel && <Box aria-hidden sx={{ textAlign: "center", ...tx(12, 16), color: v["data-axis-text"] }}>{xLabel}</Box>}
        </Box>
      </Box>
      {legend && series && <Legend tx={tx} items={series.map((s, i) => ({ label: s.label, color: seriesColor(s, i), kind: "box" }))} />}
      <Summary id={`${id}-s`} tx={tx}>{summary}</Summary>
    </Box>
  );
};
