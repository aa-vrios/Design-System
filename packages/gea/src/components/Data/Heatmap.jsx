import React from "react";
import { Box } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { fmtFor, HIDDEN, sxList } from "./chartParts";

export const STR = {
  less: { es: "Menos", en: "Less" },
  more: { es: "Más", en: "More" },
  empty: { es: "sin datos", en: "no data" },
};

// Nivel 0 (vacío) a 5 según el valor sobre el máximo.
export const heatLevel = (n, max) => (n == null || !(n > 0) || !(max > 0) ? 0 : Math.min(5, Math.max(1, Math.ceil((n / max) * 5))));

/*
 * Heatmap (1.29.0, familia Data; relevado de "Cuándo hay más teléfono"):
 * matriz filas × columnas (ej. franja horaria × día) pintada con la escala
 * secuencial del DS.
 *   rows: [{ key, label }], columns: [{ key, label }],
 *   values: { [rowKey]: { [colKey]: n | { value, sub } } } (sub: segunda
 *   línea chica, ej. "10 % entr."), max (default: el mayor), format.
 *   Celda: alto 40 (o `cellHeight`), radius 4, fondo data-seq-1…5 según el
 *   nivel (vacía: data-track con "·"), valor 12/16 SemiBold en
 *   data-seq-N-text (contraste AA en claro y oscuro), sub 12/14 Regular.
 *   Encabezados 12/16 data-axis-text (columnas arriba en mayúsculas cortas,
 *   filas a la izquierda). Leyenda Menos → Más con los 5 tonos.
 *   caption: nombre de la tabla (visible arriba si `showCaption`).
 *   Mobile: scrollea en horizontal dentro de su caja.
 * Accesible: es una <table> con encabezados de fila y columna; cada celda
 * se lee con su valor.
 */
export const AAHeatmap = ({ rows = [], columns = [], values = {}, max, format, caption, showCaption = false, legend = true, cellHeight = 40, rowLabelWidth = 96, minCellWidth = 48, sx }) => {
  const v = tokens.v;
  const { t, locale } = useLocale();
  const tx = useTextSize();
  const fmt = format ?? fmtFor(locale);
  const get = (r, c) => { const x = values?.[r.key]?.[c.key]; return x != null && typeof x === "object" ? x : { value: x }; };
  const top = max ?? Math.max(0, ...rows.flatMap((r) => columns.map((c) => Number(get(r, c).value) || 0)));
  return (
    <Box sx={[{ display: "flex", flexDirection: "column", gap: "12px", minWidth: 0 }, ...sxList(sx)]}>
      <Box sx={{ position: "relative", overflowX: "auto", contain: "inline-size" }}>
        <Box component="table" sx={{ borderCollapse: "separate", borderSpacing: "4px", width: "100%", minWidth: rowLabelWidth + columns.length * (minCellWidth + 4), tableLayout: "fixed" }}>
          {caption && <Box component="caption" sx={showCaption ? { ...tx(14, 20), fontWeight: 600, color: v["text-primary"], textAlign: "left", pb: "8px" } : HIDDEN}>{caption}</Box>}
          <thead>
            <tr>
              <Box component="td" sx={{ width: rowLabelWidth }} />
              {columns.map((c) => <Box component="th" scope="col" key={c.key} sx={{ ...tx(12, 16), fontWeight: 600, color: v["data-axis-text"], textAlign: "center", textTransform: "uppercase", letterSpacing: "0.4px", pb: "4px" }}>{c.label}</Box>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key}>
                <Box component="th" scope="row" sx={{ ...tx(12, 16), fontWeight: 400, color: v["data-axis-text"], textAlign: "left", whiteSpace: "nowrap", pr: "8px" }}>{r.label}</Box>
                {columns.map((c) => {
                  const cell = get(r, c);
                  const lvl = heatLevel(Number(cell.value), top);
                  return (
                    <Box component="td" key={c.key} data-level={lvl}
                      sx={{ height: cellHeight, borderRadius: "4px", textAlign: "center", verticalAlign: "middle", p: "2px",
                        background: lvl ? v[`data-seq-${lvl}`] : v["data-track"], color: lvl ? v[`data-seq-${lvl}-text`] : v["text-tertiary"] }}>
                      {lvl ? (
                        <Box sx={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
                          <Box component="span" sx={{ ...tx(12, 16), fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{fmt(Number(cell.value))}</Box>
                          {cell.sub && <Box component="span" sx={{ ...tx(12, 14) }}>{cell.sub}</Box>}
                        </Box>
                      ) : (<><span aria-hidden="true">·</span><Box component="span" sx={HIDDEN}>{t(STR.empty)}</Box></>)}
                    </Box>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </Box>
      </Box>
      {legend && (
        <Box aria-hidden sx={{ display: "flex", alignItems: "center", gap: "6px", ...tx(12, 16), color: v["data-axis-text"] }}>
          {t(STR.less)}
          {[1, 2, 3, 4, 5].map((n) => <Box key={n} sx={{ width: 16, height: 12, borderRadius: "2px", background: v[`data-seq-${n}`] }} />)}
          {t(STR.more)}
        </Box>
      )}
    </Box>
  );
};
