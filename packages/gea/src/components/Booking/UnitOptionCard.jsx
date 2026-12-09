import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { CheckCircle, RadioButtonUnchecked } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { AAPrice } from "./Price";

export const STR = {
  showPrices: { es: "Mostrar precios", en: "Show prices" },
  select: { es: "Seleccionar", en: "Select" },
  selected: { es: "Seleccionado", en: "Selected" },
  selectLabel: { es: (name) => `Seleccionar ${name}`, en: (name) => `Select ${name}` },
};

// Unit Option Card (1.28.8, auditoría de alquilerargentina.com): cada
// unidad o tipología de "Opciones disponibles" en la ficha.
//   Card con borde 1px border-default (elegida: 2px brand-primary), radius
//   16, fondo background-surface. Desktop (≥ 600): tres columnas separadas
//   por divisores — foto 160 × 100 (radius 8) con las `specs` debajo,
//   nombre (16/24 SemiBold) y `conditions`, y a la derecha la acción
//   (Mostrar precios o el precio) y la selección. Mobile: foto y specs
//   arriba, condiciones al medio y la acción con la selección abajo.
//   Specs y condiciones: ícono 16 icon-secondary + 14/20 text-secondary.
//   Selección: radio real (`role="radio"` dentro del radiogroup que arma el
//   contenedor) con "Seleccionar" / "Seleccionado" (check brand-primary).
export const AAUnitOptionCard = ({
  name,
  photo,
  photoAlt = "",
  specs = [],
  conditions = [],
  price,
  previousPrice,
  priceCaption,
  onShowPrices,
  showPricesLabel,
  selected = false,
  onSelect,
  onNameClick,
  breakpoint = "desktop",
  sx,
}) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const mobile = breakpoint === "mobile";
  const list = (items) => (
    <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
      {items.map((it, i) => {
        const Icon = it.icon;
        return (
          <Box component="li" key={it.key ?? i} sx={{ display: "flex", alignItems: "center", gap: "6px", ...tx(14, 20), color: v["text-secondary"] }}>
            {Icon && <Icon aria-hidden sx={{ fontSize: 16, color: v["icon-secondary"], flexShrink: 0 }} />}
            {it.label}
          </Box>
        );
      })}
    </Box>
  );
  const title = onNameClick ? (
    <Box component="button" type="button" onClick={onNameClick} sx={{ all: "unset", cursor: "pointer", ...tx(16, 24), fontWeight: 600, color: v["text-primary"], textDecoration: "underline", textUnderlineOffset: "2px", borderRadius: "4px", "&:focus-visible": { outline: `2px solid ${v["border-focus"]}` } }}>{name}</Box>
  ) : <Typography component="h3" sx={{ m: 0, ...tx(16, 24), fontWeight: 600, color: v["text-primary"] }}>{name}</Typography>;
  const action = price ? (
    <AAPrice amount={price} previous={previousPrice} caption={priceCaption} size="medium" layout="stacked" />
  ) : onShowPrices ? <Button variant="contained" color="primary" size="medium" onClick={onShowPrices}>{showPricesLabel ?? t(STR.showPrices)}</Button> : null;
  const selector = onSelect !== undefined || selected ? (
    <Box component="button" type="button" role="radio" aria-checked={selected} aria-label={t(STR.selectLabel)(typeof name === "string" ? name : "")} onClick={onSelect}
      sx={{ all: "unset", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: 40, ...tx(16, 24), fontWeight: 600, color: selected ? v["action-primary"] : v["text-primary"], borderRadius: "8px", "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "2px" } }}>
      {selected ? <CheckCircle aria-hidden sx={{ fontSize: 24, color: v["brand-primary"] }} /> : <RadioButtonUnchecked aria-hidden sx={{ fontSize: 24, color: v["icon-primary"] }} />}
      {t(STR[selected ? "selected" : "select"])}
    </Box>
  ) : null;
  const photoBox = photo ? <Box component="img" src={photo} alt={photoAlt} loading="lazy" sx={{ width: mobile ? 132 : 160, height: mobile ? 110 : 100, objectFit: "cover", borderRadius: "8px", flexShrink: 0, display: "block" }} /> : null;
  return (
    <Box data-selected={selected || undefined}
      sx={[{
        boxSizing: "border-box", width: "100%", background: v["background-surface"], borderRadius: "16px",
        border: selected ? `2px solid ${v["brand-primary"]}` : `1px solid ${v["border-default"]}`, m: selected ? 0 : "1px",
        display: "grid", overflow: "hidden",
        gridTemplateColumns: mobile ? "1fr" : "192px minmax(0, 1fr) 220px",
      }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {mobile ? (
        <>
          <Box sx={{ p: "16px", display: "flex", gap: "12px" }}>{photoBox}<Box sx={{ display: "flex", flexDirection: "column", gap: "8px", minWidth: 0 }}>{title}{list(specs)}</Box></Box>
          {conditions.length > 0 && <Box sx={{ p: "16px", borderTop: `1px solid ${v["border-subtle"]}` }}>{list(conditions)}</Box>}
          <Box sx={{ p: "16px", borderTop: `1px solid ${v["border-subtle"]}`, display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>{action}{selector}</Box>
        </>
      ) : (
        <>
          <Box sx={{ p: "16px", display: "flex", flexDirection: "column", gap: "16px", borderRight: `1px solid ${v["border-subtle"]}` }}>{photoBox}{list(specs)}</Box>
          <Box sx={{ p: "16px", display: "flex", flexDirection: "column", gap: "12px", minWidth: 0 }}>{title}{list(conditions)}</Box>
          <Box sx={{ p: "16px", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "flex-start", gap: "16px", borderLeft: `1px solid ${v["border-subtle"]}` }}>{action}{selector}</Box>
        </>
      )}
    </Box>
  );
};
