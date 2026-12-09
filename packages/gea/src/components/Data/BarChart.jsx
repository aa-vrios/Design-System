import React, { useId } from "react";
import { Box, Tooltip } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";

export const STR = {
  target: { es: "Objetivo", en: "Target" },
  total: { es: "Total", en: "Total" },
  targetOf: { es: (v) => `objetivo ${v}`, en: (v) => `target ${v}` },
  pending: { es: "todavía no pasó", en: "not yet" },
};

// Paleta categórica del DS (tokens Data/Series): la serie i usa
// data-series-(i+1) salvo que traiga `color` (nombre de variable o color).
export const SERIES_COLORS = ["data-series-1", "data-series-2", "data-series-3", "data-series-4", "data-series-5", "data-series-6"];

const fmtDefault = (locale) => (n) => (n == null ? "—" : Number(n).toLocaleString(locale === "en" ? "en-US" : "es-AR"));

// Escala "linda": máximo redondeado y 3–5 marcas.
export const niceScale = (max, ticks = 4) => {
  if (!(max > 0)) return { max: 1, step: 1, ticks: [0, 1] };
  const raw = max / ticks;
  const pow = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => s >= raw) ?? 10 * pow;
  const top = Math.ceil(max / step) * step;
  const out = [];
  for (let x = 0; x <= top + step / 2; x += step) out.push(Math.round(x * 1e6) / 1e6);
  return { max: top, step, ticks: out };
};

const colorOf = (v, s, i) => {
  const c = s?.color ?? SERIES_COLORS[i % SERIES_COLORS.length];
  return v[c] ?? c;
};

/*
 * Bar Chart (1.29.0, familia Data; relevado de la Central de Datos de AA).
 * Barras verticales u horizontales, simples o apiladas, con objetivo.
 *   data: [{ label, value } | { label, values: { [serie]: n } }, target?,
 *          muted?, highlight?, sublabel? }]
 *   series: [{ key, label, color? }] (sin series: una sola, "value").
 *   Colores: data-series-1…6; `muted` (lo que todavía no pasó) pinta la
 *   barra en data-muted; `highlight` (hoy) pone data-highlight-bg detrás de
 *   la columna.
 *   Objetivo: `target` por barra → línea punteada 2px data-target sobre la
 *   barra; entra en la escala y en la leyenda ("Objetivo").
 *   Ejes: grilla data-grid, marcas y etiquetas 12/16 data-axis-text; la
 *   escala se redondea sola (o `max`). `labelEvery` muestra 1 de cada N
 *   etiquetas del eje x (por defecto, las que entran: ~12).
 *   Valores: `showValues` escribe el total arriba de cada barra (o al final,
 *   en horizontal).
 * Accesible: el gráfico es una lista; cada barra es un ítem con foco que se
 * lee "Lun 12: Salientes 76, Entrantes 3, objetivo 100" y muestra el mismo
 * detalle en un tooltip con mouse, teclado o tap. `ariaLabel` nombra la lista
 * y `summary` (texto visible abajo) cuenta la conclusión.
 * Mobile: en vertical, si las barras no entran (`minBarWidth`, 16) el
 * gráfico scrollea en horizontal dentro de su caja.
 */
export const AABarChart = ({
  data = [],
  series,
  orientation = "vertical",
  stacked = true,
  height = 200,
  max,
  format,
  showValues = false,
  legend,
  labelEvery,
  minBarWidth = 16,
  labelWidth = 120,
  ariaLabel,
  summary,
  valueLabel,
  sx,
}) => {
  const v = tokens.v;
  const { t, locale } = useLocale();
  const tx = useTextSize();
  const id = useId();
  const fmt = format ?? fmtDefault(locale);
  const ser = series?.length ? series : [{ key: "value", label: valueLabel ?? "" }];
  const vals = (d) => ser.map((s) => Number((d.values ? d.values[s.key] : s.key === "value" ? d.value : undefined) ?? 0));
  const totals = data.map((d) => vals(d).reduce((a, b) => a + b, 0));
  const peaks = data.map((d, i) => (stacked ? totals[i] : Math.max(0, ...vals(d))));
  const hasTarget = data.some((d) => d.target != null);
  const scale = niceScale(max ?? Math.max(0, ...peaks, ...data.map((d) => d.target ?? 0)));
  const pct = (n) => `${Math.max(0, Math.min(100, (n / scale.max) * 100))}%`;
  const showLegend = legend ?? (ser.length > 1 || hasTarget);
  const every = labelEvery ?? Math.max(1, Math.ceil(data.length / 12));

  const describe = (d, i) => {
    const parts = ser.length > 1 ? ser.map((s, k) => `${s.label} ${fmt(vals(d)[k])}`) : [fmt(totals[i])];
    if (ser.length > 1 && stacked) parts.push(`${t(STR.total)} ${fmt(totals[i])}`);
    if (d.target != null) parts.push(t(STR.targetOf)(fmt(d.target)));
    if (d.muted) parts.push(t(STR.pending));
    return `${d.label}${d.sublabel ? ` ${d.sublabel}` : ""}: ${parts.join(", ")}`;
  };
  const tip = (d, i) => (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "2px", fontSize: 12, lineHeight: "16px" }}>
      <Box sx={{ fontWeight: 700 }}>{d.label}{d.sublabel ? ` · ${d.sublabel}` : ""}</Box>
      {ser.map((s, k) => (
        <Box key={s.key} sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
          {ser.length > 1 && <Box component="span" sx={{ width: 8, height: 8, borderRadius: "2px", background: colorOf(v, s, k), flexShrink: 0 }} />}
          {ser.length > 1 ? `${s.label}: ` : ""}{fmt(vals(d)[k])}
        </Box>
      ))}
      {ser.length > 1 && stacked && <Box>{t(STR.total)}: {fmt(totals[i])}</Box>}
      {d.target != null && <Box>{t(STR.target)}: {fmt(d.target)}</Box>}
    </Box>
  );
  const focusRing = { outline: "none", "&:focus-visible": { boxShadow: `0 0 0 2px ${v["border-focus"]}`, borderRadius: "4px" } };
  const segs = (d, horiz) => {
    const vs = vals(d);
    if (!stacked && ser.length > 1) {
      return (
        <Box sx={{ display: "flex", flexDirection: horiz ? "column" : "row", alignItems: horiz ? "flex-start" : "flex-end", gap: "2px", width: "100%", height: "100%" }}>
          {vs.map((n, k) => (
            <Box key={k} data-seg sx={{ flex: 1, ...(horiz ? { width: pct(n), height: "auto" } : { height: pct(n) }), background: d.muted ? v["data-muted"] : colorOf(v, ser[k], k), borderRadius: horiz ? "0 2px 2px 0" : "2px 2px 0 0", minWidth: 0 }} />
          ))}
        </Box>
      );
    }
    return (
      <Box sx={{ display: "flex", flexDirection: horiz ? "row" : "column-reverse", ...(horiz ? { width: pct(vs.reduce((a, b) => a + b, 0)), height: "100%" } : { height: pct(vs.reduce((a, b) => a + b, 0)), width: "100%" }), borderRadius: horiz ? "0 2px 2px 0" : "2px 2px 0 0", overflow: "hidden" }}>
        {vs.map((n, k) => n > 0 && (
          <Box key={k} data-seg sx={{ flex: `${n} 0 0`, background: d.muted ? v["data-muted"] : colorOf(v, ser[k], k), minWidth: 0, minHeight: 0 }} />
        ))}
      </Box>
    );
  };
  const legendEl = showLegend && (
    <Box component="ul" aria-hidden sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexWrap: "wrap", gap: "4px 16px", ...tx(12, 16), color: v["data-axis-text"] }}>
      {ser.length > 1 && ser.map((s, k) => (
        <Box component="li" key={s.key} sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <Box sx={{ width: 10, height: 10, borderRadius: "2px", background: colorOf(v, s, k) }} />{s.label}
        </Box>
      ))}
      {hasTarget && (
        <Box component="li" sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <Box sx={{ width: 14, borderTop: `2px dashed ${v["data-target"]}` }} />{t(STR.target)}
        </Box>
      )}
    </Box>
  );
  const summaryEl = summary && <Box id={`${id}-s`} sx={{ ...tx(14, 20), color: v["text-secondary"] }}>{summary}</Box>;
  const wrap = (children) => (
    <Box sx={[{ display: "flex", flexDirection: "column", gap: "12px", minWidth: 0 }, ...(Array.isArray(sx) ? sx : [sx])]}>{children}</Box>
  );

  if (orientation === "horizontal") {
    return wrap(<>
      <Box component="ul" role="list" aria-label={ariaLabel} aria-describedby={summary ? `${id}-s` : undefined} sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
        {data.map((d, i) => (
          <Tooltip key={i} title={tip(d, i)} enterTouchDelay={0} leaveTouchDelay={4000} placement="top" arrow describeChild>
            <Box component="li" tabIndex={0} aria-label={describe(d, i)} data-bar
              sx={{ display: "flex", alignItems: "center", gap: "12px", minHeight: 24, px: "4px", background: d.highlight ? v["data-highlight-bg"] : "transparent", ...focusRing }}>
              <Box aria-hidden sx={{ width: labelWidth, flexShrink: 0, ...tx(12, 16), color: v["text-primary"], overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.label}</Box>
              <Box aria-hidden sx={{ position: "relative", flex: 1, height: ser.length > 1 && !stacked ? 8 * ser.length + 2 * (ser.length - 1) : 12, background: v["data-track"], borderRadius: "2px" }}>
                {segs(d, true)}
                {d.target != null && <Box data-target sx={{ position: "absolute", top: -3, bottom: -3, left: pct(d.target), borderLeft: `2px dashed ${v["data-target"]}` }} />}
              </Box>
              {showValues && <Box aria-hidden sx={{ minWidth: 40, textAlign: "right", ...tx(12, 16), fontWeight: 600, color: v["text-primary"], fontVariantNumeric: "tabular-nums" }}>{fmt(totals[i])}</Box>}
            </Box>
          </Tooltip>
        ))}
      </Box>
      {legendEl}
      {summaryEl}
    </>);
  }

  return wrap(<>
    <Box sx={{ display: "flex", gap: "8px", pt: "8px" }}>
      <Box aria-hidden sx={{ position: "relative", width: 40, flexShrink: 0, height, mb: "24px" }}>
        {scale.ticks.map((tk) => (
          <Box key={tk} sx={{ position: "absolute", right: 0, bottom: `calc(${pct(tk)} - 8px)`, ...tx(12, 16), color: v["data-axis-text"], fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{fmt(tk)}</Box>
        ))}
      </Box>
      <Box data-scroll sx={{ position: "relative", flex: 1, minWidth: 0, overflowX: "auto", mt: "-8px", pt: "8px", pb: "2px" }}>
      <Box sx={{ position: "relative", minWidth: data.length * (minBarWidth + 4) }}>
        <Box aria-hidden sx={{ position: "absolute", left: 0, right: 0, top: 0, height }}>
          {scale.ticks.map((tk) => (
            <Box key={tk} sx={{ position: "absolute", left: 0, right: 0, bottom: pct(tk), borderTop: `1px solid ${v["data-grid"]}` }} />
          ))}
        </Box>
        <Box component="ul" role="list" aria-label={ariaLabel} aria-describedby={summary ? `${id}-s` : undefined}
          sx={{ listStyle: "none", m: 0, p: 0, position: "relative", display: "flex", alignItems: "stretch", gap: "4px" }}>
          {data.map((d, i) => (
            <Tooltip key={i} title={tip(d, i)} enterTouchDelay={0} leaveTouchDelay={4000} placement="top" arrow describeChild>
              <Box component="li" tabIndex={0} aria-label={describe(d, i)} data-bar
                sx={{ flex: 1, minWidth: minBarWidth, display: "flex", flexDirection: "column", alignItems: "stretch", ...focusRing }}>
                <Box aria-hidden sx={{ position: "relative", height, display: "flex", alignItems: "flex-end", justifyContent: "center", background: d.highlight ? v["data-highlight-bg"] : "transparent", borderRadius: "2px 2px 0 0" }}>
                  <Box sx={{ position: "relative", width: "72%", maxWidth: 48, height: "100%", display: "flex", alignItems: "flex-end" }}>
                    {segs(d, false)}
                  </Box>
                  {d.target != null && <Box data-target sx={{ position: "absolute", left: "4%", right: "4%", bottom: pct(d.target), borderTop: `2px dashed ${v["data-target"]}` }} />}
                  {showValues && totals[i] > 0 && (
                    <Box sx={{ position: "absolute", left: 0, right: 0, bottom: `calc(${pct(peaks[i])} + 2px)`, textAlign: "center", ...tx(12, 16), fontWeight: 600, color: v["text-primary"], fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{fmt(totals[i])}</Box>
                  )}
                </Box>
                <Box aria-hidden sx={{ height: 24, pt: "4px", textAlign: "center", ...tx(12, 16), color: d.highlight ? v["text-primary"] : v["data-axis-text"], fontWeight: d.highlight ? 600 : 400, whiteSpace: "nowrap", overflow: "visible" }}>
                  {i % every === 0 || d.highlight ? d.label : ""}
                </Box>
              </Box>
            </Tooltip>
          ))}
        </Box>
      </Box>
      </Box>
    </Box>
    {legendEl}
    {summaryEl}
  </>);
};
