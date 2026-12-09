import React from "react";
import { Box } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useTextSize } from "../../lib/Density";

// Progress Circle (1.29.0, CircularProgress determinado de MUI):
// avance de 0 a 100 en un aro. Para "cargando" sin porcentaje sigue
// AASpinner.
//   value, size: "small" 24 (grosor 3) | "medium" 40 (4) | "large" 56 (4),
//   tone: "brand" | "success" | "warning" | "error", showValue (porcentaje
//   al centro, 12/16 SemiBold en medium y 14/20 en large; no en small),
//   label (nombre accesible). Pista data-track, relleno del tono, extremos
//   redondeados, arranca arriba y gira en sentido horario.
// Accesible: role="progressbar" con aria-valuenow/min/max y el nombre.
export const SIZES = { small: { px: 24, w: 3, fs: 0 }, medium: { px: 40, w: 4, fs: 12 }, large: { px: 56, w: 4, fs: 14 } };
export const AAProgressCircle = ({ value = 0, size = "medium", tone = "brand", showValue = false, label, sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const s = SIZES[size] || SIZES.medium;
  const pct = Math.max(0, Math.min(100, Number(value) || 0));
  const r = (s.px - s.w) / 2;
  const c = 2 * Math.PI * r;
  const fill = { brand: v["brand-primary"], success: v["icon-success"], warning: v["icon-warning"], error: v["icon-error"] }[tone] ?? v["brand-primary"];
  return (
    <Box role="progressbar" aria-label={label} aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}
      sx={[{ position: "relative", width: s.px, height: s.px, display: "inline-flex", flexShrink: 0 }, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}>
      <svg width={s.px} height={s.px} viewBox={`0 0 ${s.px} ${s.px}`} aria-hidden="true" style={{ transform: "rotate(-90deg)" }}>
        <circle cx={s.px / 2} cy={s.px / 2} r={r} fill="none" stroke={v["data-track"]} strokeWidth={s.w} />
        <circle cx={s.px / 2} cy={s.px / 2} r={r} fill="none" stroke={fill} strokeWidth={s.w} strokeLinecap={pct > 0 ? "round" : "butt"}
          strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} style={{ transition: "stroke-dashoffset 0.3s ease" }} />
      </svg>
      {showValue && s.fs > 0 && (
        <Box aria-hidden sx={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...tx(s.fs, size === "large" ? 20 : 16), fontWeight: 600, color: v["text-primary"], fontVariantNumeric: "tabular-nums", fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
          {Math.round(pct)}%
        </Box>
      )}
    </Box>
  );
};
