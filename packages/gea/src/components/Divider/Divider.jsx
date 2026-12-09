import React from "react";
import { Box } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useTextSize } from "../../lib/Density";

// Divider — página "Divider" del Figma (set 1438:37, 2026-10-26).
//   Has Label=No:  línea de 1px border-subtle.
//   Has Label=Yes: línea · texto · línea, gap 12; texto Label/Medium/Regular
//   (13/18) en text-secondary. Ej. "o" entre dos formas de ingresar.
// tone: "subtle" (border-subtle, default) | "default" (border-default).
// Sin label es un <hr> (role separator implícito). Con label, el texto se
// lee normal y las líneas quedan aria-hidden.
const V = tokens.v;

export const AADivider = ({ label, tone = "subtle", sx }) => {
  const tx = useTextSize(); // comfortable (1.28.7): texto mínimo 14/20.
  const color = V[tone === "default" ? "border-default" : "border-subtle"];
  const line = { flex: 1, height: "1px", background: color, border: 0, m: 0 };
  if (!label) return <Box component="hr" sx={[line, { width: "100%", flex: "none" }, ...(Array.isArray(sx) ? sx : [sx])]} />;
  return (
    <Box role="separator" aria-label={typeof label === "string" ? label : undefined} sx={[{ display: "flex", alignItems: "center", gap: "12px", width: "100%" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box aria-hidden sx={line} />
      <Box component="span" aria-hidden={typeof label === "string" || undefined} sx={{ fontFamily: "'Plus Jakarta Sans', sans-serif", ...tx(13, 18), letterSpacing: "0.2px", color: V["text-secondary"], flexShrink: 0 }}>{label}</Box>
      <Box aria-hidden sx={line} />
    </Box>
  );
};
