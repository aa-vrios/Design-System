import React from "react";
import { Box } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { fmtFor, sxList } from "./chartParts";

export const STR = {
  between: { es: (lo, hi) => `entre ${lo} y ${hi}`, en: (lo, hi) => `between ${lo} and ${hi}` },
  ref: { es: "referencia", en: "reference" },
};

/*
 * Range / Confidence Bar (1.29.0, familia Data; relevado de los Estudios de
 * la Central de Datos): un valor con su intervalo (de confianza, de
 * mínimo a máximo, rango esperado) sobre una escala común, para comparar
 * varias filas (una por localidad, segmento…).
 *   value, low, high, min (0), max (100), reference (línea vertical de
 *   2px data-target, ej. promedio general; `referenceLabel`), format,
 *   tone: "brand" (data-series-1) | "positive" | "negative" | "neutral",
 *   label (texto a la izquierda, 14/20) y labelWidth (120; 0 sin
 *   etiqueta), showValue (valor e intervalo a la derecha, 12/16
 *   tabular: "2,8 (2,1 – 3,4)").
 *   Pista de 2 data-grid, intervalo de 8 en el tono al 35 %, punto de 12
 *   con borde de 2 background-surface en el valor.
 * Accesible: role="img" con "Etiqueta: 2,8, entre 2,1 y 3,4" (y la
 * referencia), así se entiende sin ver la barra.
 */
export const AARangeBar = ({ value, low, high, min = 0, max = 100, reference, referenceLabel, format, tone = "brand", label, labelWidth = 120, showValue = true, sx }) => {
  const v = tokens.v;
  const { t, locale } = useLocale();
  const tx = useTextSize();
  const fmt = format ?? fmtFor(locale);
  const pos = (n) => `${Math.max(0, Math.min(100, ((n - min) / (max - min || 1)) * 100))}%`;
  const color = { brand: v["data-series-1"], positive: v["data-positive"], negative: v["data-negative"], neutral: v["data-neutral"] }[tone] ?? v["data-series-1"];
  const hasRange = low != null && high != null;
  const aria = `${label ? `${label}: ` : ""}${fmt(value)}${hasRange ? `, ${t(STR.between)(fmt(low), fmt(high))}` : ""}${reference != null ? `; ${referenceLabel ?? t(STR.ref)} ${fmt(reference)}` : ""}`;
  return (
    <Box role="img" aria-label={aria} sx={[{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0 }, ...sxList(sx)]}>
      {label && labelWidth > 0 && <Box aria-hidden sx={{ width: labelWidth, flexShrink: 0, ...tx(14, 20), color: v["text-primary"], overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label}</Box>}
      <Box aria-hidden sx={{ position: "relative", flex: 1, minWidth: 80, height: 16 }}>
        <Box sx={{ position: "absolute", left: 0, right: 0, top: 7, height: 2, borderRadius: 1, background: v["data-grid"] }} />
        {hasRange && <Box data-range sx={{ position: "absolute", top: 4, height: 8, borderRadius: 4, left: pos(low), width: `calc(${pos(high)} - ${pos(low)})`, background: color, opacity: 0.35 }} />}
        {reference != null && <Box data-reference sx={{ position: "absolute", top: 0, height: 16, width: 2, ml: "-1px", left: pos(reference), background: v["data-target"], borderRadius: 1 }} />}
        <Box data-value sx={{ position: "absolute", top: 2, width: 12, height: 12, ml: "-6px", left: pos(value), borderRadius: "50%", background: color, boxShadow: `0 0 0 2px ${v["background-surface"]}` }} />
      </Box>
      {showValue && (
        <Box aria-hidden sx={{ flexShrink: 0, ...tx(12, 16), color: v["text-secondary"], fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
          <Box component="span" sx={{ fontWeight: 600, color: v["text-primary"] }}>{fmt(value)}</Box>{hasRange ? ` (${fmt(low)} – ${fmt(high)})` : ""}
        </Box>
      )}
    </Box>
  );
};
