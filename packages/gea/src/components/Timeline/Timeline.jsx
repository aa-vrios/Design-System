import React from "react";
import { Box } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useTextSize } from "../../lib/Density";

const list = (sx) => (Array.isArray(sx) ? sx : sx ? [sx] : []);
const TONE = {
  neutral: { dot: "border-default", ring: "background-surface" },
  primary: { dot: "brand-primary", ring: "brand-primary-subtle" },
  success: { dot: "icon-success", ring: "background-surface" },
  warning: { dot: "icon-warning", ring: "background-surface" },
  error: { dot: "icon-error", ring: "background-surface" },
};

// Timeline (1.29.0, Timeline de MUI Lab; también en la Central de
// Datos): secuencia de eventos en el tiempo (historial de una reserva,
// cambios de un reporte, pasos de un pago).
//   items: [{ key, time (texto, ej. "21 nov · 10:40"), title, description,
//   tone ("neutral", "primary", "success", "warning", "error"), icon,
//   current }]. Punto de 12 con anillo de 4 (con `icon`, círculo de 32 con
//   el ícono 16 en el color del tono, o icon-secondary si es neutral), conector de 2 border-default entre puntos; hora 12/16
//   text-secondary, título 14/20 SemiBold text-primary, descripción 14/20
//   text-secondary. `position`: "right" (default, el contenido a la derecha
//   del eje) o "alternate" (desktop: se alternan a los lados con la hora en
//   el lado opuesto). `reverse`: el más nuevo arriba (solo cambia el orden).
// Accesible: lista ordenada; el actual lleva aria-current="step".
export const AATimeline = ({ items = [], position = "right", reverse = false, ariaLabel, sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const rows = reverse ? [...items].reverse() : items;
  const alt = position === "alternate";
  return (
    <Box component="ol" aria-label={ariaLabel} sx={[{ listStyle: "none", m: 0, p: 0 }, ...list(sx)]}>
      {rows.map((it, i) => {
        const tone = TONE[it.tone] ?? TONE.neutral;
        const Icon = it.icon;
        const last = i === rows.length - 1;
        const left = alt && i % 2 === 1;
        const size = Icon ? 32 : 12;
        const time = it.time && <Box component="span" sx={{ display: "block", ...tx(12, 16), color: v["text-secondary"], mb: alt ? 0 : "2px" }}>{it.time}</Box>;
        const body = (
          <Box sx={{ minWidth: 0, pb: last ? 0 : "24px", textAlign: left ? "right" : "left" }}>
            {!alt && time}
            {it.title && <Box component="span" sx={{ display: "block", ...tx(14, 20), fontWeight: 600, color: v["text-primary"] }}>{it.title}</Box>}
            {it.description && <Box component="span" sx={{ display: "block", ...tx(14, 20), color: v["text-secondary"], mt: "2px" }}>{it.description}</Box>}
          </Box>
        );
        const axis = (
          <Box aria-hidden sx={{ display: "flex", flexDirection: "column", alignItems: "center", width: 32, flexShrink: 0 }}>
            <Box sx={{ width: size, height: size, mt: Icon ? 0 : "4px", borderRadius: "50%", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center",
              background: Icon ? v[tone.ring === "background-surface" ? "background-subtle" : tone.ring] : v[tone.dot], color: v[it.tone && it.tone !== "neutral" ? tone.dot : "icon-secondary"],
              boxShadow: Icon ? "none" : `0 0 0 4px ${v[tone.ring]}` }}>
              {Icon && <Icon sx={{ fontSize: 16 }} />}
            </Box>
            {!last && <Box sx={{ flex: 1, width: 2, minHeight: 16, mt: "4px", background: v["border-default"] }} />}
          </Box>
        );
        return (
          <Box component="li" key={it.key ?? i} aria-current={it.current ? "step" : undefined}
            sx={{ display: "grid", gridTemplateColumns: alt ? "minmax(0, 1fr) 32px minmax(0, 1fr)" : "32px minmax(0, 1fr)", columnGap: "12px" }}>
            {alt ? (
              left ? (<>{body}{axis}<Box sx={{ pt: "2px" }}>{time}</Box></>)
                : (<><Box sx={{ pt: "2px", textAlign: "right" }}>{time}</Box>{axis}{body}</>)
            ) : (<>{axis}{body}</>)}
          </Box>
        );
      })}
    </Box>
  );
};
