import React, { useId, useState } from "react";
import { Box, Typography } from "@mui/material";
import { ExpandMore } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";

export const STR = {
  title: { es: "Detalle del precio", en: "Price details" },
  total: { es: "Total con impuestos (ARS)", en: "Total incl. taxes (ARS)" },
};

// Price Breakdown (1.28.8, auditoría de alquilerargentina.com): el "Detalle
// del precio" de la ficha y del checkout.
//   Título Title/Small (16/24 SemiBold). Filas Body/Medium 14/20: concepto a
//   la izquierda y monto a la derecha (tabular). Una fila con `details` se
//   despliega (chevron) y muestra el detalle por noche en text-secondary.
//   `tone: "discount"` pinta la fila en action-primary (como la web).
//   Divisor 1px border-subtle y Total en 16/24 Bold (monto 20/28 en
//   desktop). `after`: filas debajo del total (Seña 30 %, Saldo al ingresar)
//   en 14/20 text-secondary.
// Los montos llegan ya formateados ("$320.000"): el DS no conoce la moneda.
export const AAPriceBreakdown = ({
  title,
  lines = [],
  total,
  totalLabel,
  after = [],
  size = "medium",
  hideTitle = false,
  sx,
}) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const small = size === "small";
  const titleId = useId();
  return (
    <Box component="section" aria-labelledby={hideTitle ? undefined : titleId} sx={[{ display: "flex", flexDirection: "column", gap: "8px" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {!hideTitle && (
        <Typography id={titleId} component="h3" sx={{ m: 0, ...tx(16, 24), fontWeight: 600, color: v["text-primary"] }}>{title ?? t(STR.title)}</Typography>
      )}
      <Box component="dl" sx={{ m: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
        {lines.map((l, i) => <Line key={l.key ?? i} line={l} small={small} />)}
      </Box>
      {total !== undefined && (
        <Box sx={{ borderTop: `1px solid ${v["border-subtle"]}`, pt: "8px", display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px" }}>
          <Typography sx={{ ...tx(14, 20), fontWeight: 700, color: v["text-primary"] }}>{totalLabel ?? t(STR.total)}</Typography>
          <Typography data-total sx={{ ...tx(small ? 16 : 20, small ? 24 : 28), fontWeight: 700, color: v["text-primary"], fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{total}</Typography>
        </Box>
      )}
      {after.length > 0 && (
        <Box component="dl" sx={{ m: 0, display: "flex", flexDirection: "column", gap: "4px" }}>
          {after.map((l, i) => <Line key={l.key ?? i} line={l} small muted />)}
        </Box>
      )}
    </Box>
  );
};

const Line = ({ line, small, muted }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const [open, setOpen] = useState(Boolean(line.defaultExpanded));
  const detailsId = useId();
  const color = line.tone === "discount" ? v["button-primary-hover"] : muted ? v["text-secondary"] : v["text-primary"];
  const text = { ...tx(small ? 12 : 14, small ? 16 : 20), color };
  const hasDetails = Array.isArray(line.details) && line.details.length > 0;
  // Grupo <div> con <dt> y <dd> directos (válido dentro de <dl>); el
  // detalle desplegable es otro <dd> a lo ancho.
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", alignItems: "center", columnGap: "12px" }}>
      <Box component="dt" sx={{ m: 0, minWidth: 0 }}>
        {hasDetails ? (
          <Box component="button" type="button" aria-expanded={open} aria-controls={detailsId} onClick={() => setOpen((o) => !o)}
            sx={{ all: "unset", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "4px", ...text, borderRadius: "4px", "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "2px" } }}>
            {line.label}
            <ExpandMore aria-hidden sx={{ fontSize: 18, transition: "transform 150ms", transform: open ? "rotate(180deg)" : "none" }} />
          </Box>
        ) : (
          <Typography component="span" sx={text}>{line.label}</Typography>
        )}
      </Box>
      <Box component="dd" sx={{ m: 0, ...text, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", fontWeight: line.strong ? 700 : 400 }}>{line.amount}</Box>
      {hasDetails && open && (
        <Box component="dd" id={detailsId} sx={{ gridColumn: "1 / -1", m: 0, mt: "4px", pl: "12px", display: "flex", flexDirection: "column", gap: "2px" }}>
          {line.details.map((d, i) => (
            <Box key={d.key ?? i} sx={{ display: "flex", justifyContent: "space-between", gap: "12px", ...tx(12, 16), color: v["text-secondary"] }}>
              <span>{d.label}</span><span style={{ fontVariantNumeric: "tabular-nums" }}>{d.amount}</span>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};
