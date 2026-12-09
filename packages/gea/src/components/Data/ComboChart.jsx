import React, { useId } from "react";
import { Box, Tooltip } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { niceScale, seriesColor, fmtFor, YAxis, Grid, Legend, Summary, focusRing, linePaths, sxList } from "./chartParts";

export const STR = { noData: { es: "sin dato", en: "no data" } };

/*
 * Combo Chart (1.29.0, familia Data; relevado de la Central de Datos):
 * barras con una escala (eje izquierdo) y líneas con otra (eje derecho),
 * ej. ventas del mes en barras y tasa de conversión en línea.
 *   data: [{ label, values: { [serie]: n }, highlight?, muted?, sublabel? }]
 *   bars: [{ key, label, color? }] (apiladas) · lines: [{ key, label,
 *   color?, dashed? }]. Por defecto las barras usan data-series-1… y las
 *   líneas siguen la paleta después de las barras.
 *   barFormat / lineFormat, barMax / lineMax, height (200).
 *   Eje derecho 12/16 data-axis-text con la escala de las líneas.
 * Accesible: cada mes es un ítem con foco que se lee con todas las series
 * y muestra el detalle en un tooltip (mouse, teclado, tap).
 */
export const AAComboChart = ({
  data = [], bars = [], lines = [], height = 200, barFormat, lineFormat, barMax, lineMax,
  legend = true, labelEvery, ariaLabel, summary, sx,
}) => {
  const v = tokens.v;
  const { t, locale } = useLocale();
  const tx = useTextSize();
  const id = useId();
  const fb = barFormat ?? fmtFor(locale);
  const fl = lineFormat ?? fmtFor(locale);
  const num = (d, k) => { const x = d.values?.[k]; return x == null || Number.isNaN(Number(x)) ? null : Number(x); };
  const totals = data.map((d) => bars.reduce((a, s) => a + (num(d, s.key) ?? 0), 0));
  const bs = niceScale(barMax ?? Math.max(1, ...totals));
  const ls = niceScale(lineMax ?? Math.max(1, ...data.flatMap((d) => lines.map((s) => num(d, s.key) ?? 0))));
  const bpos = (n) => Math.max(0, Math.min(100, (n / bs.max) * 100));
  const lpos = (n) => Math.max(0, Math.min(100, (n / ls.max) * 100));
  const lcolor = (s, k) => seriesColor(s, bars.length + k);
  const xAt = (i) => ((i + 0.5) / Math.max(1, data.length)) * 100;
  const every = labelEvery ?? Math.max(1, Math.ceil(data.length / 12));
  const describe = (d) => `${d.label}${d.sublabel ? ` ${d.sublabel}` : ""}: ${[...bars.map((s) => [s, fb]), ...lines.map((s) => [s, fl])].map(([s, f]) => `${s.label} ${num(d, s.key) == null ? t(STR.noData) : f(num(d, s.key))}`).join(", ")}`;
  const tip = (d) => (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "2px", fontSize: 12, lineHeight: "16px" }}>
      <Box sx={{ fontWeight: 700 }}>{d.label}{d.sublabel ? ` · ${d.sublabel}` : ""}</Box>
      {bars.map((s, k) => <Box key={s.key}>{s.label}: {num(d, s.key) == null ? "—" : fb(num(d, s.key))}</Box>)}
      {lines.map((s, k) => <Box key={s.key}>{s.label}: {num(d, s.key) == null ? "—" : fl(num(d, s.key))}</Box>)}
    </Box>
  );
  return (
    <Box sx={[{ display: "flex", flexDirection: "column", gap: "12px", minWidth: 0 }, ...sxList(sx)]}>
      <Box sx={{ display: "flex", gap: "8px", pt: "8px" }}>
        <YAxis ticks={bs.ticks} pos={bpos} height={height} fmt={fb} tx={tx} />
        <Box sx={{ position: "relative", flex: 1, minWidth: 0 }}>
          <Grid ticks={bs.ticks} pos={bpos} height={height} />
          <Box component="ul" role="list" aria-label={ariaLabel} aria-describedby={summary ? `${id}-s` : undefined}
            sx={{ listStyle: "none", m: 0, p: 0, position: "relative", display: "flex", gap: "4px" }}>
            {data.map((d, i) => (
              <Tooltip key={i} title={tip(d)} enterTouchDelay={0} leaveTouchDelay={4000} placement="top" arrow describeChild>
                <Box component="li" tabIndex={0} aria-label={describe(d)} data-bar sx={{ flex: 1, minWidth: 16, display: "flex", flexDirection: "column", ...focusRing }}>
                  <Box aria-hidden sx={{ position: "relative", height, display: "flex", alignItems: "flex-end", justifyContent: "center", background: d.highlight ? v["data-highlight-bg"] : "transparent" }}>
                    <Box sx={{ width: "64%", maxWidth: 40, height: `${bpos(totals[i])}%`, display: "flex", flexDirection: "column-reverse", borderRadius: "2px 2px 0 0", overflow: "hidden" }}>
                      {bars.map((s, k) => (num(d, s.key) ?? 0) > 0 && <Box key={s.key} data-seg sx={{ flex: `${num(d, s.key)} 0 0`, background: d.muted ? v["data-muted"] : seriesColor(s, k) }} />)}
                    </Box>
                  </Box>
                  <Box aria-hidden sx={{ height: 24, pt: "4px", textAlign: "center", ...tx(12, 16), color: d.highlight ? v["text-primary"] : v["data-axis-text"], fontWeight: d.highlight ? 600 : 400, whiteSpace: "nowrap" }}>
                    {i % every === 0 || d.highlight ? d.label : ""}
                  </Box>
                </Box>
              </Tooltip>
            ))}
          </Box>
          <Box component="svg" aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" sx={{ position: "absolute", left: 0, top: 0, width: "100%", height, overflow: "visible", pointerEvents: "none" }}>
            {lines.map((s, k) => linePaths(data.map((d, i) => (num(d, s.key) == null ? null : [xAt(i), lpos(num(d, s.key))]))).map((p, j) => (
              <path key={`${s.key}${j}`} d={p} fill="none" stroke={lcolor(s, k)} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={s.dashed ? "4 3" : undefined} vectorEffect="non-scaling-stroke" />
            )))}
          </Box>
          <Box aria-hidden sx={{ position: "absolute", left: 0, right: 0, top: 0, height, pointerEvents: "none" }}>
            {lines.map((s, k) => data.map((d, i) => num(d, s.key) == null ? null : (
              <Box key={`${s.key}${i}`} data-dot sx={{ position: "absolute", left: `calc(${xAt(i)}% - 3px)`, bottom: `calc(${lpos(num(d, s.key))}% - 3px)`, width: 6, height: 6, borderRadius: "50%", background: lcolor(s, k), boxShadow: `0 0 0 2px ${v["background-surface"]}` }} />
            )))}
          </Box>
        </Box>
        {lines.length > 0 && <YAxis ticks={ls.ticks} pos={lpos} height={height} fmt={fl} tx={tx} align="left" />}
      </Box>
      {legend && <Legend tx={tx} items={[...bars.map((s, k) => ({ label: s.label, color: seriesColor(s, k), kind: "box" })), ...lines.map((s, k) => ({ label: s.label, color: lcolor(s, k), kind: s.dashed ? "dashed" : "line" }))]} />}
      <Summary id={`${id}-s`} tx={tx}>{summary}</Summary>
    </Box>
  );
};
