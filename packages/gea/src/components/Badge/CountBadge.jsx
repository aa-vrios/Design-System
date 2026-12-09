import React from "react";
import { Box } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useTextSize } from "../../lib/Density";

// Count Badge (1.29.0, Badge de MUI): contador o punto encima de
// otro elemento (ícono, botón, avatar). Lo que en el DS se llama "Badge"
// (AABadge) es la etiqueta; esto es el globito de notificación.
//   count (oculto en 0 salvo showZero), max (99 → "99+"), dot (punto de 8
//   sin número), tone: "error" (default) | "primary", anchor: "top-right" |
//   "bottom-right" | "top-left" | "bottom-left", overlap: "rectangular" |
//   "circular" (para íconos o avatares redondos), label: texto accesible
//   ("3 notificaciones") que se suma al hijo de forma oculta.
//   Medidas: alto 16, mínimo 16 de ancho (8 + padding 4), radio 8, texto 11/16
//   Bold tabular, borde de 2px del color de la superficie.
export const AACountBadge = ({ children, count = 0, max = 99, dot = false, showZero = false, tone = "error", anchor = "top-right", overlap = "rectangular", label, sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const visible = dot || count > 0 || showZero;
  const text = count > max ? `${max}+` : String(count);
  const [vy, vx] = anchor.split("-");
  const off = overlap === "circular" ? "14%" : 0;
  return (
    <Box component="span" sx={[{ position: "relative", display: "inline-flex", verticalAlign: "middle", flexShrink: 0 }, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}>
      {children}
      {label && <Box component="span" sx={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" }}>{label}</Box>}
      {visible && (
        <Box component="span" aria-hidden data-count-badge
          sx={{
            position: "absolute", [vy]: off, [vx]: off, transform: `translate(${vx === "right" ? "50%" : "-50%"}, ${vy === "top" ? "-50%" : "50%"})`,
            boxSizing: "content-box", minWidth: 8, height: dot ? 8 : "auto", px: dot ? 0 : "4px", borderRadius: "999px",
            border: `2px solid ${v["background-surface"]}`, display: "flex", alignItems: "center", justifyContent: "center",
            background: tone === "primary" ? v["button-primary-bg"] : v["button-primary-error-bg"], color: v["text-inverse"],
            fontFamily: '"Plus Jakarta Sans", sans-serif', ...(dot ? {} : tx(11, 16)), fontWeight: 700, fontVariantNumeric: "tabular-nums",
            pointerEvents: "none",
          }}>
          {dot ? null : text}
        </Box>
      )}
    </Box>
  );
};
