import React, { useId } from "react";
import { Box, Typography } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useTextSize } from "../../lib/Density";
import { gridColumns } from "../../lib/layout";

const TONE = { brand: "icon-action-primary", success: "icon-success", error: "icon-error", warning: "icon-warning", neutral: "icon-secondary" };

// Policy Section + Policy Item (1.28.8, auditoría de alquilerargentina.com):
// los bloques de "Condiciones de la reserva", "Normas del alojamiento"
// (Apto / No apto / Acepta / No acepta), "Horarios de ingreso y egreso",
// "Política de garantía", "Formas de pago" y "Política de cancelación", en
// la ficha y en el checkout.
//   Section: título Title/Medium (20/28 SemiBold), grilla de ítems (3
//   columnas en desktop, 1 en mobile; `columns`), gap 24, divisor
//   border-subtle debajo (`divider`).
//   Item: ícono 20 en el tono (`tone`: brand, success, error, warning,
//   neutral) + título 16/24 SemiBold; debajo `description` (texto, 14/20
//   text-secondary) o `items` (lista, uno por línea).
export const AAPolicySection = ({ title, children, columns = 3, breakpoint = "desktop", divider = true, sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const id = useId();
  return (
    <Box component="section" aria-labelledby={title ? id : undefined}
      sx={[{ display: "flex", flexDirection: "column", gap: "20px", pb: divider ? "32px" : 0, borderBottom: divider ? `1px solid ${v["border-subtle"]}` : "none" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {title && <Typography id={id} component="h2" sx={{ m: 0, ...tx(20, 28), fontWeight: 600, color: v["text-primary"] }}>{title}</Typography>}
      <Box sx={{ display: "grid", gridTemplateColumns: breakpoint === "mobile" ? "1fr" : gridColumns(columns, 200, 24), gap: "24px" }}>{children}</Box>
    </Box>
  );
};

export const AAPolicyItem = ({ icon: Icon, tone = "brand", title, description, items = [], sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  return (
    <Box sx={[{ display: "flex", flexDirection: "column", gap: "8px", minWidth: 0 }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box sx={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
        {Icon && <Icon aria-hidden sx={{ fontSize: 20, mt: "2px", color: v[TONE[tone] ?? TONE.brand], flexShrink: 0 }} />}
        <Typography component="h3" sx={{ m: 0, ...tx(16, 24), fontWeight: 600, color: v["text-primary"] }}>{title}</Typography>
      </Box>
      {description && <Typography sx={{ ...tx(14, 20), color: v["text-secondary"], pl: Icon ? "28px" : 0 }}>{description}</Typography>}
      {items.length > 0 && (
        <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, pl: Icon ? "28px" : 0, display: "flex", flexDirection: "column", gap: "8px" }}>
          {items.map((it, i) => <Box component="li" key={i} sx={{ ...tx(14, 20), color: v["text-secondary"] }}>{it}</Box>)}
        </Box>
      )}
    </Box>
  );
};
