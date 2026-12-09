import React, { useId } from "react";
import { Box } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { aaFormatPercent } from "../../lib/format";
import { seriesColor, fmtFor, sxList, Summary } from "./chartParts";

// Donut Chart (1.29.0, PieChart de MUI X): partes de un total (hasta
// 6 categorías; si hay más, agruparlas en "Otros").
//   data: [{ label, value, color? }] (color: variable data-series-N o
//   cualquier variable de varTokens.v), size (160), thickness (24),
//   centerLabel (texto chico bajo el total, ej. "reservas"), total (si no,
//   la suma), format (del valor), legend (true: lista al costado con valor y
//   porcentaje; abajo si la caja es angosta), ariaLabel, summary.
//   Segmentos desde las 12 en sentido horario, separados 2px con el color de
//   la superficie; total 24/32 Bold, centerLabel 12/16 data-axis-text.
// Accesible: el gráfico es una imagen con un resumen; la leyenda es una
// lista con "Etiqueta: valor (porcentaje)" en texto, así nada depende del
// color ni del mouse.
export const AADonutChart = ({ data = [], size = 160, thickness = 24, centerLabel, total, format, legend = true, ariaLabel, summary, sx }) => {
  const v = tokens.v;
  const { locale } = useLocale();
  const tx = useTextSize();
  const id = useId();
  const fmt = format ?? fmtFor(locale);
  const sum = data.reduce((a, d) => a + (Number(d.value) > 0 ? Number(d.value) : 0), 0);
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const pct = (n) => (sum > 0 ? n / sum : 0);
  const color = (d, i) => (d.color ? v[d.color] ?? d.color : seriesColor({}, i));
  let acc = 0;
  const describe = data.map((d) => `${d.label}: ${fmt(Number(d.value) || 0)} (${aaFormatPercent(pct(Number(d.value) || 0), { ratio: true, locale, decimals: 0 })})`).join(", ");
  return (
    <Box sx={[{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "24px", minWidth: 0 }, ...sxList(sx)]}>
      <Box role="img" aria-label={`${ariaLabel ? `${ariaLabel}. ` : ""}${describe}`} aria-describedby={summary ? `${id}-s` : undefined}
        sx={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" style={{ transform: "rotate(-90deg)", display: "block" }}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={v["data-track"]} strokeWidth={thickness} />
          {data.map((d, i) => {
            const len = pct(Number(d.value) || 0) * c;
            const seg = (
              <circle key={i} data-segment cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color(d, i)} strokeWidth={thickness}
                strokeDasharray={`${Math.max(0, len)} ${c}`} strokeDashoffset={-acc} />
            );
            acc += len;
            return seg;
          })}
          {data.length > 1 && (() => { let a2 = 0; return data.map((d, i) => { a2 += pct(Number(d.value) || 0) * c; return (
            <circle key={`g${i}`} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={v["background-surface"]} strokeWidth={thickness + 2} strokeDasharray={`2 ${c}`} strokeDashoffset={-(a2 - 1)} />
          ); }); })()}
        </svg>
        <Box aria-hidden sx={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          <Box sx={{ ...tx(24, 32), fontWeight: 700, color: v["text-primary"], fontVariantNumeric: "tabular-nums" }}>{fmt(total ?? sum)}</Box>
          {centerLabel && <Box sx={{ ...tx(12, 16), color: v["data-axis-text"] }}>{centerLabel}</Box>}
        </Box>
      </Box>
      {legend && (
        <Box component="ul" aria-hidden sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexDirection: "column", gap: "8px", flex: "1 1 180px", minWidth: 0 }}>
          {data.map((d, i) => (
            <Box component="li" key={i} sx={{ display: "flex", alignItems: "center", gap: "8px", ...tx(14, 20), color: v["text-primary"] }}>
              <Box sx={{ width: 10, height: 10, borderRadius: "2px", background: color(d, i), flexShrink: 0 }} />
              <Box component="span" sx={{ flex: 1, minWidth: 0 }}>{d.label}</Box>
              <Box component="span" sx={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{fmt(Number(d.value) || 0)}</Box>
              <Box component="span" sx={{ width: 48, textAlign: "right", color: v["text-secondary"], fontVariantNumeric: "tabular-nums" }}>{aaFormatPercent(pct(Number(d.value) || 0), { ratio: true, locale, decimals: 0 })}</Box>
            </Box>
          ))}
        </Box>
      )}
      <Box sx={{ flexBasis: "100%" }}><Summary id={`${id}-s`} tx={tx}>{summary}</Summary></Box>
    </Box>
  );
};

// Gauge (1.29.0, Gauge de MUI X): un valor contra su rango en medio
// aro (ocupación, cumplimiento de objetivo).
//   value, min (0), max (100), target (marca de 2px data-target), format,
//   tone: "brand" (data-series-1) | "positive" | "warning" | "negative" |
//   "auto" (contra `target`: llega → positive, a más del 80 % → warning,
//   si no negative), size (200 de ancho), label (texto bajo el número),
//   ariaLabel. Grosor 16, extremos redondeados, pista data-track; número
//   28/36 Bold y min/max 12/16 data-axis-text en las puntas.
// Accesible: role="meter" con aria-valuenow/min/max y el texto formateado.
export const AAGauge = ({ value = 0, min = 0, max = 100, target, format, tone = "brand", size = 200, label, ariaLabel, sx }) => {
  const v = tokens.v;
  const { locale } = useLocale();
  const tx = useTextSize();
  const fmt = format ?? fmtFor(locale);
  const w = 16;
  const r = (size - w) / 2;
  const half = Math.PI * r;
  const frac = (n) => Math.max(0, Math.min(1, (n - min) / (max - min || 1)));
  const f = frac(value);
  const autoTone = target == null ? "brand" : value >= target ? "positive" : value >= target * 0.8 ? "warning" : "negative";
  const t2 = tone === "auto" ? autoTone : tone;
  const fill = { brand: v["data-series-1"], positive: v["data-positive"], warning: v["data-warning"], negative: v["data-negative"] }[t2] ?? v["data-series-1"];
  const cx = size / 2, cy = size / 2;
  const path = `M ${w / 2} ${cy} A ${r} ${r} 0 0 1 ${size - w / 2} ${cy}`;
  const ta = target != null ? Math.PI * (1 - frac(target)) : null;
  return (
    <Box role="meter" aria-valuenow={value} aria-valuemin={min} aria-valuemax={max} aria-valuetext={`${fmt(value)}${label ? ` ${label}` : ""}`} aria-label={ariaLabel}
      sx={[{ display: "inline-flex", flexDirection: "column", alignItems: "center", width: size, maxWidth: "100%" }, ...sxList(sx)]}>
      <Box sx={{ position: "relative", width: size, height: size / 2 + w / 2 }}>
        <svg width={size} height={size / 2 + w / 2} viewBox={`0 0 ${size} ${size / 2 + w / 2}`} aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
          <path d={path} fill="none" stroke={v["data-track"]} strokeWidth={w} strokeLinecap="round" />
          {f > 0 && <path data-value d={path} fill="none" stroke={fill} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${f * half} ${half}`} />}
          {ta != null && (
            <line data-target x1={cx + (r - w / 2 - 4) * Math.cos(ta)} y1={cy - (r - w / 2 - 4) * Math.sin(ta)} x2={cx + (r + w / 2 + 4) * Math.cos(ta)} y2={cy - (r + w / 2 + 4) * Math.sin(ta)}
              stroke={v["data-target"]} strokeWidth="2" strokeLinecap="round" />
          )}
        </svg>
        <Box aria-hidden sx={{ position: "absolute", left: 0, right: 0, bottom: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Box sx={{ ...tx(28, 36), fontWeight: 700, color: v["text-primary"], fontVariantNumeric: "tabular-nums" }}>{fmt(value)}</Box>
        </Box>
      </Box>
      <Box aria-hidden sx={{ width: "100%", display: "flex", justifyContent: "space-between", ...tx(12, 16), color: v["data-axis-text"], mt: "4px" }}>
        <span>{fmt(min)}</span>
        {label && <Box component="span" sx={{ color: v["text-secondary"] }}>{label}</Box>}
        <span>{fmt(max)}</span>
      </Box>
    </Box>
  );
};
