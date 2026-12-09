import React, { useId } from "react";
import { Box, Tooltip } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { niceScale, seriesColor, fmtFor, YAxis, Grid, Legend, Summary, focusRing, linePaths, sxList } from "./chartParts";

export const STR = {
  reference: { es: "Referencia", en: "Reference" },
  noData: { es: "sin dato", en: "no data" },
};

/*
 * Line Chart (1.29.0, familia Data; relevado de la Central de Datos de AA):
 * series en el tiempo, por ejemplo la tasa de los últimos 12 meses contra
 * los 12 anteriores.
 *   data: [{ label, value } | { label, values: { [serie]: n } }, sublabel?]
 *   series: [{ key, label, color?, dashed?, area?, muted? }]. `muted`:
 *   serie de comparación en data-axis-text (ej. año anterior); `dashed`:
 *   trazo punteado; `area`: relleno suave debajo.
 *   Trazo 2px (no se deforma al estirar), puntos 6px en el último valor (o
 *   en todos con `showDots`). Un null corta la línea.
 *   Escala: desde 0 (o desde el mínimo con `zeroBased={false}`), `max`.
 *   reference: { value, label } → línea horizontal punteada data-target.
 *   Ejes, grilla, leyenda y resumen como AABarChart.
 * Accesible: cada punto del eje X es un ítem con foco que se lee
 * "Ago 26: Tasa 2,8 %, Año anterior 2,1 %" y muestra el detalle en un
 * tooltip con mouse, teclado o tap.
 */
export const AALineChart = ({
  data = [], series, height = 200, max, min, zeroBased = true, format, showDots = false, reference,
  legend, labelEvery, ariaLabel, summary, valueLabel, sx,
}) => {
  const v = tokens.v;
  const { t, locale } = useLocale();
  const tx = useTextSize();
  const id = useId();
  const fmt = format ?? fmtFor(locale);
  const ser = series?.length ? series : [{ key: "value", label: valueLabel ?? "" }];
  const val = (d, s) => { const x = d.values ? d.values[s.key] : s.key === "value" ? d.value : undefined; return x == null || Number.isNaN(Number(x)) ? null : Number(x); };
  const all = data.flatMap((d) => ser.map((s) => val(d, s))).filter((x) => x != null).concat(reference ? [reference.value] : []);
  const lo = min ?? (zeroBased ? 0 : Math.min(...all));
  const sc = niceScale((max ?? Math.max(1, ...all)) - lo);
  const top = lo + sc.max;
  const ticks = sc.ticks.map((tk) => Math.round((lo + tk) * 1e6) / 1e6);
  const pos = (n) => Math.max(0, Math.min(100, ((n - lo) / (top - lo || 1)) * 100));
  const xAt = (i) => ((i + 0.5) / Math.max(1, data.length)) * 100;
  const every = labelEvery ?? Math.max(1, Math.ceil(data.length / 12));
  const color = (s, i) => (s.muted ? v["data-axis-text"] : seriesColor(s, i));
  const describe = (d) => `${d.label}${d.sublabel ? ` ${d.sublabel}` : ""}: ${ser.map((s) => `${s.label ? `${s.label} ` : ""}${val(d, s) == null ? t(STR.noData) : fmt(val(d, s))}`).join(", ")}`;
  const tip = (d) => (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "2px", fontSize: 12, lineHeight: "16px" }}>
      <Box sx={{ fontWeight: 700 }}>{d.label}{d.sublabel ? ` · ${d.sublabel}` : ""}</Box>
      {ser.map((s, k) => (
        <Box key={s.key} sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
          {ser.length > 1 && <Box component="span" sx={{ width: 10, borderTop: `2px ${s.dashed ? "dashed" : "solid"} ${color(s, k)}` }} />}
          {s.label ? `${s.label}: ` : ""}{val(d, s) == null ? "—" : fmt(val(d, s))}
        </Box>
      ))}
    </Box>
  );
  const showLegend = legend ?? (ser.length > 1 || !!reference);
  return (
    <Box sx={[{ display: "flex", flexDirection: "column", gap: "12px", minWidth: 0 }, ...sxList(sx)]}>
      <Box sx={{ display: "flex", gap: "8px", pt: "8px" }}>
        <YAxis ticks={ticks} pos={pos} height={height} fmt={fmt} tx={tx} />
        <Box sx={{ position: "relative", flex: 1, minWidth: 0 }}>
          <Grid ticks={ticks} pos={pos} height={height} />
          <Box component="ul" role="list" aria-label={ariaLabel} aria-describedby={summary ? `${id}-s` : undefined}
            sx={{ listStyle: "none", m: 0, p: 0, position: "relative", display: "flex", height: height + 24 }}>
            {data.map((d, i) => (
              <Tooltip key={i} title={tip(d)} enterTouchDelay={0} leaveTouchDelay={4000} placement="top" arrow describeChild>
                <Box component="li" tabIndex={0} aria-label={describe(d)} data-point
                  sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", ...focusRing, "&:hover > div:first-of-type, &:focus-visible > div:first-of-type": { background: v["data-highlight-bg"] } }}>
                  <Box aria-hidden sx={{ height, background: d.highlight ? v["data-highlight-bg"] : "transparent" }} />
                  <Box aria-hidden sx={{ height: 24, pt: "4px", textAlign: "center", ...tx(12, 16), color: d.highlight ? v["text-primary"] : v["data-axis-text"], fontWeight: d.highlight ? 600 : 400, whiteSpace: "nowrap" }}>
                    {i % every === 0 || d.highlight ? d.label : ""}
                  </Box>
                </Box>
              </Tooltip>
            ))}
          </Box>
          <Box component="svg" aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none"
            sx={{ position: "absolute", left: 0, top: 0, width: "100%", height, overflow: "visible", pointerEvents: "none" }}>
            {reference && <line x1="0" x2="100" y1={100 - pos(reference.value)} y2={100 - pos(reference.value)} stroke={v["data-target"]} strokeWidth="2" strokeDasharray="4 3" vectorEffect="non-scaling-stroke" />}
            {ser.map((s, k) => {
              const pts = data.map((d, i) => (val(d, s) == null ? null : [xAt(i), pos(val(d, s))]));
              const paths = linePaths(pts);
              return (
                <g key={s.key}>
                  {s.area && paths.map((p, j) => {
                    const seg = pts.filter(Boolean);
                    return j === 0 && seg.length > 1 ? <path key={`a${j}`} d={`${p} L${seg.at(-1)[0]},100 L${seg[0][0]},100 Z`} fill={color(s, k)} fillOpacity="0.12" stroke="none" /> : null;
                  })}
                  {paths.map((p, j) => <path key={j} d={p} fill="none" stroke={color(s, k)} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={s.dashed ? "4 3" : undefined} vectorEffect="non-scaling-stroke" />)}
                </g>
              );
            })}
          </Box>
          <Box aria-hidden sx={{ position: "absolute", left: 0, right: 0, top: 0, height, pointerEvents: "none" }}>
            {ser.map((s, k) => data.map((d, i) => {
              const y = val(d, s);
              const last = i === data.map((dd) => val(dd, s)).findLastIndex((x) => x != null);
              if (y == null || s.muted || !(showDots || last)) return null;
              return <Box key={`${s.key}${i}`} data-dot sx={{ position: "absolute", left: `calc(${xAt(i)}% - 3px)`, bottom: `calc(${pos(y)}% - 3px)`, width: 6, height: 6, borderRadius: "50%", background: color(s, k), boxShadow: `0 0 0 2px ${v["background-surface"]}` }} />;
            }))}
          </Box>
        </Box>
      </Box>
      {showLegend && <Legend tx={tx} items={[...ser.map((s, k) => ({ label: s.label, color: color(s, k), kind: s.dashed ? "dashed" : "line" })), ...(reference ? [{ label: reference.label ?? t(STR.reference), kind: "target" }] : [])]} />}
      <Summary id={`${id}-s`} tx={tx}>{summary}</Summary>
    </Box>
  );
};
