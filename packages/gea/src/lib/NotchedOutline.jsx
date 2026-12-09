import React from "react";
import { Box } from "@mui/material";

// Borde con corte real para el label flotante (Text Field y Quantity
// Stepper), como el NotchedOutline de MUI: el borde va en un <fieldset>
// absoluto y un <legend> invisible del ancho del label abre el hueco. El
// hueco es transparente, así que el label funciona sobre cualquier fondo
// (antes un parche background-surface dejaba un rectángulo blanco sobre
// background-default). En Figma el Input Label (170:297) tiene una variante
// Background para eso; en código no hace falta elegir nada.
//   El elemento que lo usa deja su borde transparente (mismo ancho, para no
//   mover nada) y background-clip padding-box.
//   `left`: x del hueco desde el borde exterior (incluye los 4px de aire a
//   cada lado del texto). `width`/`color`/`radius`: los del borde.
//   El legend tiene alto 0: así el borde queda en el borde superior real.
export const NotchedOutline = ({ width = 1, color, radius = 0, left = 12, label, show = true, fontWeight = 400, fontSize = 12 }) => (
  <Box
    component="fieldset"
    aria-hidden
    sx={{
      position: "absolute", top: -width, left: -width, right: -width, bottom: -width,
      m: 0, p: `0 0 0 ${Math.max(0, left - width)}px`, minWidth: 0,
      border: `${width}px solid ${color}`, borderRadius: typeof radius === "number" ? `${radius}px` : radius,
      pointerEvents: "none", overflow: "hidden",
    }}
  >
    <Box
      component="legend"
      sx={{
        float: "unset", width: "auto", display: "block", height: 0, p: 0, overflow: "hidden", whiteSpace: "nowrap",
        fontSize, lineHeight: "14px", fontWeight, fontFamily: "'Plus Jakarta Sans', sans-serif",
        maxWidth: show && label ? "100%" : "0.01px",
        transition: show ? "max-width 160ms ease" : "max-width 50ms ease",
        "@media (prefers-reduced-motion: reduce)": { transition: "none" },
      }}
    >
      {label && <Box component="span" sx={{ display: "inline-block", px: "4px", opacity: 0, visibility: "hidden" }}>{label}</Box>}
    </Box>
  </Box>
);

// "1px solid #abc" → { width: 1, color: "#abc" }.
export const parseBorder = (border) => {
  const m = /^(\d+(?:\.\d+)?)px\s+solid\s+(.+)$/.exec(String(border ?? ""));
  return m ? { width: Number(m[1]), color: m[2] } : null;
};
