import React, { Children } from "react";
import { Box, Button, useMediaQuery } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";

export const STR = {
  apply: { es: "Filtrar", en: "Filter" },
  clear: { es: "Borrar filtros", en: "Clear filters" },
  label: { es: "Filtros", en: "Filters" },
};

// Filter Bar (1.29.0, página "Ofertas imperdibles" de alquilerargentina.com):
// filtros en una fila arriba de un listado (Tipo de oferta, Provincia,
// Capacidad, Mes, Precio…), con "Filtrar" al final y "Borrar filtros"
// opcional. Cada hijo es un campo del DS (AAAutocomplete como select, con
// cantidades en las opciones si hace falta, o AAPriceRangeFilter) y ocupa
// lo mismo (mínimo `minFieldWidth`, 160); `widths` fija el ancho de alguno
// (ej. [null, null, null, null, 260] para el precio). Desktop: una fila (los
// campos se achican hasta `minFieldWidth`; si la caja es más angosta, pasan a
// la línea siguiente en vez de aplastarse, 1.29.0) sobre
// background-surface, borde border-default, radius 16, padding 16 y gap 12;
// campos y botones centrados en alto. Mobile: los campos y el botón uno
// debajo del otro a todo el ancho. Es un <form role="search">: Enter en un
// campo también filtra.
export const AAFilterBar = ({ children, onApply, onClear, applyLabel, clearLabel, ariaLabel, breakpoint = "auto", minFieldWidth = 160, widths = [], sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const wide = useMediaQuery("(min-width:900px)", { noSsr: true });
  const mobile = breakpoint === "mobile" || (breakpoint === "auto" && !wide);
  const clear = onClear && <Button type="button" variant="text" color="primary" size="large" onClick={onClear}>{clearLabel ?? t(STR.clear)}</Button>;
  return (
    <Box component="form" role="search" aria-label={ariaLabel ?? t(STR.label)} noValidate
      onSubmit={(e) => { e.preventDefault(); onApply?.(); }}
      sx={[{
        display: "flex", flexDirection: mobile ? "column" : "row", flexWrap: mobile ? "nowrap" : "wrap", alignItems: mobile ? "stretch" : "center",
        gap: "12px", p: "15px", border: `1px solid ${v["border-default"]}`, borderRadius: "16px", background: v["background-surface"], boxSizing: "border-box",
      }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {Children.toArray(children).map((c, i) => (
        <Box key={i} sx={{ flex: mobile ? "none" : widths[i] ? `0 0 ${typeof widths[i] === "number" ? widths[i] + "px" : widths[i]}` : `1 1 ${minFieldWidth}px`, minWidth: mobile || widths[i] ? 0 : `min(100%, ${minFieldWidth}px)`, "& > *": { width: "100% !important", maxWidth: "100%" } }}>{c}</Box>
      ))}
      <Box sx={{ display: "flex", gap: "12px", alignItems: "center", flexShrink: 0, ml: mobile ? 0 : "auto", ...(mobile && { flexDirection: "column", alignItems: "stretch" }) }}>
        {/* Mobile: "Filtrar" arriba y "Borrar filtros" abajo, en ese orden también para el teclado. */}
        {!mobile && clear}
        <Button type="submit" variant="contained" color="primary" size="large" fullWidth={mobile}>{applyLabel ?? t(STR.apply)}</Button>
        {mobile && clear}
      </Box>
    </Box>
  );
};
