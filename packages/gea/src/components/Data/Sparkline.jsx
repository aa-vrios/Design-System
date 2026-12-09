import React from "react";
import { Box } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { linePaths, fmtFor, sxList } from "./chartParts";
import { AADelta } from "./Delta";

export const STR = {
  trend: { es: (a, b, n) => `Tendencia de ${n} valores: de ${a} a ${b}`, en: (a, b, n) => `Trend of ${n} values: from ${a} to ${b}` },
  smallSample: { es: "muestra chica", en: "small sample" },
};

/*
 * Sparkline (1.29.0, familia Data): mini gráfico de línea sin ejes para
 * tarjetas y celdas. values: [n…] (null corta); compare: [n…] (serie de
 * comparación, ej. año anterior, en data-grid detrás); color (variable
 * data-* o color; default data-series-1); width ("100%") y height (32);
 * area (relleno suave); punto 4px en el último valor. Es una imagen con
 * texto alternativo: "Tendencia de 12 valores: de 1,2 a 1,5" (o `ariaLabel`).
 */
export const AASparkline = ({ values = [], compare, color, width = "100%", height = 32, area = false, format, ariaLabel, sx }) => {
  const v = tokens.v;
  const { t, locale } = useLocale();
  const fmt = format ?? ((n) => fmtFor(locale)(Math.round(n * 100) / 100));
  const nums = [...values, ...(compare ?? [])].filter((x) => x != null).map(Number);
  const lo = Math.min(...nums), hi = Math.max(...nums);
  const pos = (n) => (hi === lo ? 50 : 8 + ((n - lo) / (hi - lo)) * 84);
  const xs = (arr) => arr.map((n, i) => (n == null ? null : [arr.length > 1 ? (i / (arr.length - 1)) * 100 : 50, pos(Number(n))]));
  const main = xs(values);
  const c = v[color] ?? color ?? v["data-series-1"];
  const firstV = values.find((x) => x != null), lastIdx = values.map((x) => x != null).lastIndexOf(true);
  const label = ariaLabel ?? (values.length ? t(STR.trend)(fmt(firstV), fmt(values[lastIdx]), values.length) : "");
  const last = lastIdx >= 0 ? main[lastIdx] : null;
  return (
    <Box role="img" aria-label={label} sx={[{ position: "relative", width, height, flexShrink: 0 }, ...sxList(sx)]}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%" style={{ overflow: "visible", display: "block" }} aria-hidden="true">
        {compare && linePaths(xs(compare)).map((p, i) => <path key={`c${i}`} d={p} fill="none" stroke={v["data-grid"]} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />)}
        {area && main.filter(Boolean).length > 1 && (() => { const s = main.filter(Boolean); return <path d={`${linePaths(main)[0]} L${s.at(-1)[0]},100 L${s[0][0]},100 Z`} fill={c} fillOpacity="0.12" />; })()}
        {linePaths(main).map((p, i) => <path key={i} d={p} fill="none" stroke={c} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />)}
      </svg>
      {last && <Box aria-hidden sx={{ position: "absolute", left: `calc(${last[0]}% - 2px)`, bottom: `calc(${last[1]}% - 2px)`, width: 4, height: 4, borderRadius: "50%", background: c }} />}
    </Box>
  );
};

/*
 * Trend Card (1.29.0, familia Data; relevada de "Conversión por localidad"):
 * una cifra con su variación y su tendencia, para grillas de comparación.
 *   badge (nodo, ej. <AABadge>MBD</AABadge>), label (14/20 SemiBold
 *   text-primary), meta ("77 res.", 12/16 text-tertiary, a la derecha),
 *   value (20/28 Bold text-primary), delta ({ value, unit, good, decimals }
 *   → AADelta), sparkline ({ values, compare, color, area } → AASparkline,
 *   alto 40), context (12/16 text-secondary: "ago 26 vs ago 25"),
 *   warning (12/16 data-warning: "muestra chica"; true usa ese texto).
 *   href / onClick: toda la card es un link o un botón (con foco visible).
 * Contenedor: background-surface, borde border-subtle, radius 16, padding 16.
 */
export const AATrendCard = ({ label, badge, meta, value, delta, sparkline, context, warning, href, onClick, linkComponent, to, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const interactive = !!(href || onClick || to);
  const as = href ? "a" : to && linkComponent ? linkComponent : onClick ? "button" : "div";
  return (
    <Box component={as} href={href} to={to} type={as === "button" ? "button" : undefined} onClick={onClick}
      sx={[{
        all: interactive ? "unset" : undefined, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "8px", p: "15px", minWidth: 0,
        background: v["background-surface"], border: `1px solid ${v["border-subtle"]}`, borderRadius: "16px", textAlign: "left", fontFamily: "inherit",
        ...(interactive && { cursor: "pointer", "&:hover": { borderColor: v["button-outline-border"] }, "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "2px" } }),
      }, ...sxList(sx)]}>
      <Box sx={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
        {badge}
        <Box sx={{ ...tx(14, 20), fontWeight: 600, color: v["text-primary"], flex: 1, minWidth: 0 }}>{label}</Box>
        {meta && <Box sx={{ ...tx(12, 16), color: v["text-tertiary"], flexShrink: 0, pt: "2px" }}>{meta}</Box>}
      </Box>
      <Box sx={{ display: "flex", alignItems: "baseline", gap: "8px", flexWrap: "wrap" }}>
        <Box sx={{ ...tx(20, 28), fontWeight: 700, color: v["text-primary"], fontVariantNumeric: "tabular-nums" }}>{value ?? "—"}</Box>
        {delta && <AADelta {...delta} />}
      </Box>
      {sparkline && <AASparkline height={40} {...sparkline} />}
      {(context || warning) && (
        <Box sx={{ ...tx(12, 16), color: v["text-secondary"], display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {context && <span>{context}</span>}
          {warning && <Box component="span" sx={{ color: v["data-warning"], fontWeight: 600 }}>{warning === true ? t(STR.smallSample) : warning}</Box>}
        </Box>
      )}
    </Box>
  );
};
