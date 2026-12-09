import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { Add, Remove } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AAIconButton } from "../IconButton/IconButton";
import { AAHelperText } from "../TextField/TextField";
import { NotchedOutline } from "../../lib/NotchedOutline";
import { useLocale } from "../../i18n/LocaleContext";
import { useComfortable, useFieldHeight } from "../../lib/Density";

export const STR = {
  decrease: { es: "Restar", en: "Decrease" },
  increase: { es: "Sumar", en: "Increase" },
  quantity: { es: "Cantidad", en: "Quantity" },
  guests: { es: "Huéspedes", en: "Guests" },
  rows: {
    es: [["Adultos", "13 años o más"], ["Niños", "De 2 a 12 años"], ["Bebés", "Menos de 2 años"], ["Mascotas", "No admitidas en este alojamiento"]],
    en: [["Adults", "Age 13+"], ["Children", "Ages 2–12"], ["Infants", "Under 2"], ["Pets", "Not allowed at this place"]],
  },
  total: { es: "Total", en: "Total" },
  max: { es: "Máximo", en: "Max" },
};

// Quantity Stepper — página "Quantity Stepper" del Figma (master
// 1014:657, revisado 2026-10-26): Size (Small/Medium/Large/Extra Large) ×
// Is Disabled × State × Error. Texto: Number.
//   Mismo alto que Text Field y Autocomplete de cada tamaño (32/40/52/60),
//   borde 1px button-outline-border que no suma al alto; radio por tamaño:
//   radius-sm 6 / sm 6 / md 8 / md 8 (Small y Extra Large ajustados por
//   Marco, 2026-10-26; el Text Field usa 4 / 6 / 8 / 12).
//   A los lados, instancias reales de Icon Button Brand Soft (remove / add)
//   — Small 28 en Small y Medium, Medium 40 en Large, Large 52 en Extra
//   Large — con padding space-2 / space-6 / space-6 / padding-xs. Sus
//   estados Hover/Active son los del propio Icon Button. En el centro el
//   número, 12/16 SemiBold: text-tertiary en reposo y hover, text-primary en
//   Active, en una columna de 56px.
//   Disabled: borde button-outline-disabled-border; los botones pasan a
//   Icon Button Primary deshabilitado (action-disabled-bg) y el número a
//   text-disabled.
// Accesibilidad: el número es un role="spinbutton" con aria-valuenow/min/
// max (flechas ↑/↓, Home/End), y cada botón se deshabilita en su límite.
// Uso en formularios (revisión 2026-10-17): `showLabel` muestra el label
// arriba ("top") o a la izquierda ("start", fila con el stepper a la
// derecha); `required` suma el asterisco; `error` pinta el borde con
// button-outline-error-border, los botones pasan a Icon Button Error Soft
// y `helperText` va debajo con ícono (Helper Text Tone=Error, 2026-10-20).
// labelPosition="floating" (master "Has Input Label", 2026-10-25): el
// Input Label del Text Field apoyado sobre el borde (10/14, Bold con foco,
// fondo background-surface que corta la línea), para alinearlo con Text
// Fields de label flotante en una misma fila.
// 1.28.1 (pedido de Gandalf): con label flotante el stepper mide al menos
// lo que su label (en Bold, con 12 a cada lado), así el título no se parte
// en dos líneas; con `fullWidth` ocupa todo el ancho y los botones quedan en
// los extremos (la columna del número crece desde 56).
const SIZES = {
  small:      { h: 32, button: "small", pad: 2, radius: 6 },
  medium:     { h: 40, button: "small", pad: 6, radius: 6 },
  large:      { h: 52, button: "medium", pad: 6, radius: 8 },
  extraLarge: { h: 60, button: "large", pad: 4, radius: 8 },
};

export const AAQuantityStepper = ({ size = "large", value, defaultValue = 1, onChange, min = 0, max = 99, disabled = false, label, showLabel = false, labelPosition = "top", required = false, error = false, helperText, helperTone = "neutral", id, fullWidth = false }) => {
  const t = tokens;
  const { t: tr } = useLocale();
  const [inner, setInner] = useState(defaultValue);
  const v = value ?? inner;
  const set = (n) => {
    const next = Math.max(min, Math.min(max, n));
    if (value === undefined) setInner(next);
    onChange?.(next);
  };
  const name = label ?? tr(STR.quantity);
  const helpId = helperText && id ? `${id}-help` : undefined;
  const floating = showLabel && labelPosition === "floating";
  // comfortable (1.28.5): 56 / 48 de alto, botones Medium (40, con área
  // táctil de 48), número 16/24 y label 14/20.
  const comfortable = useComfortable();
  const sz0 = SIZES[size] ?? SIZES.large;
  const fieldH = useFieldHeight(sz0.h);
  // 1.29.1: el padding es la mitad de lo que sobra alrededor del botón de 40
  // (8 en 56, 4 en 48), igual arriba y a los costados. Antes era 4 fijo y en
  // 56 el botón quedaba a 3px del borde (el anillo de foco lo pisaba).
  const sz = comfortable ? { ...sz0, h: fieldH, button: "medium", pad: Math.max(4, (fieldH - 40) / 2) } : sz0;
  const start = labelPosition === "start";
  const stretch = fullWidth && !start;
  const borderColor = disabled ? t.v["button-outline-disabled-border"] : error ? t.v["button-outline-error-border"] : t.v["button-outline-border"];
  const box = (
    <Box
      sx={{
        display: stretch ? "flex" : "inline-flex", width: stretch ? "100%" : undefined, alignItems: "center", height: sz.h, p: `${sz.pad - 1}px`, borderRadius: `${sz.radius}px`, boxSizing: "border-box", flexShrink: 0, // el borde no suma al alto (mismo alto que Text Field)
        position: "relative",
        ...(floating && !disabled ? { "&:focus-within .aa-qs-label, &:active .aa-qs-label": { fontWeight: 700 } } : {}),
        // Con label flotante, el borde lo dibuja NotchedOutline (corte real).
        border: `1px solid ${floating ? "transparent" : borderColor}`,
        ...(floating && { backgroundClip: "padding-box", "&:focus-within legend, &:active legend": { fontWeight: disabled ? 400 : 700 } }),
        // Status=Active del master: mientras se presiona, el número pasa a text-primary.
        ...(!disabled ? { "&:active [role=spinbutton]": { color: t.text.primary } } : {}),
      }}
    >
      {floating && (
        <NotchedOutline width={1} color={borderColor} radius={sz.radius} left={9} fontSize={comfortable ? 14 : 12} label={<>{name}{required && " *"}</>} />
      )}
      {floating && (
        <Box component="label" htmlFor={id} sx={{ position: "absolute", top: comfortable ? "-12px" : "-10px", left: "8px", px: "4px", lineHeight: 0, pointerEvents: "none", zIndex: 1 }}>
          <Box component="span" className="aa-qs-label" sx={{ whiteSpace: "nowrap", fontSize: comfortable ? 14 : 12, lineHeight: comfortable ? "20px" : "16px", fontWeight: 400, color: disabled ? t.text.disabled : error ? t.chips.error.text : t.text.primary }}>
            {name}
            {required && <Box component="span" aria-hidden sx={{ color: disabled ? t.text.disabled : t.chips.error.text }}> *</Box>}
          </Box>
        </Box>
      )}
      <AAIconButton
        size={sz.button} variant={disabled ? "primary" : "soft"} tone={error && !disabled ? "error" : "brand"} icon={Remove}
        disabled={disabled || v <= min} onClick={() => set(v - 1)} aria-label={`${tr(STR.decrease)} ${name}`}
      />
      <Box
        role="spinbutton"
        id={id}
        tabIndex={disabled ? -1 : 0}
        aria-label={name}
        aria-invalid={error || undefined}
        aria-required={required || undefined}
        aria-describedby={helpId}
        aria-valuenow={v}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-disabled={disabled || undefined}
        onKeyDown={(e) => {
          if (disabled) return;
          if (e.key === "ArrowUp" || e.key === "ArrowRight") { e.preventDefault(); set(v + 1); }
          else if (e.key === "ArrowDown" || e.key === "ArrowLeft") { e.preventDefault(); set(v - 1); }
          else if (e.key === "Home") { e.preventDefault(); set(min); }
          else if (e.key === "End") { e.preventDefault(); set(max); }
        }}
        sx={{
          flex: "1 0 56px", minWidth: 56, height: "100%", display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: comfortable ? 16 : 12, lineHeight: comfortable ? "24px" : "16px", fontWeight: 600, color: disabled ? t.text.disabled : t.text.tertiary,
          borderRadius: "4px", "&:focus-visible": { outline: `2px solid ${t.brand.border}`, color: t.text.primary },
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {v}
      </Box>
      <AAIconButton
        size={sz.button} variant={disabled ? "primary" : "soft"} tone={error && !disabled ? "error" : "brand"} icon={Add}
        disabled={disabled || v >= max} onClick={() => set(v + 1)} aria-label={`${tr(STR.increase)} ${name}`}
      />
    </Box>
  );
  // Label flotante: el label va en absoluto, así que una copia invisible en
  // la misma celda de grilla le da al stepper su ancho mínimo.
  const field = floating ? (
    <Box sx={{ display: stretch ? "grid" : "inline-grid", width: stretch ? "100%" : undefined, "& > *": { gridArea: "1 / 1" } }}>
      {box}
      <Box aria-hidden sx={{ height: 0, overflow: "hidden", visibility: "hidden", whiteSpace: "nowrap", px: "12px", fontSize: comfortable ? 14 : 12, lineHeight: comfortable ? "20px" : "16px", fontWeight: 700 }}>
        {name}{required && " *"}
      </Box>
    </Box>
  ) : box;
  if ((!showLabel || floating) && !helperText) return field;
  return (
    <Box sx={{ display: fullWidth || start ? "flex" : "inline-flex", flexDirection: "column", gap: "4px", width: fullWidth ? "100%" : undefined }}>
      <Box sx={{ display: "flex", flexDirection: start ? "row" : "column", alignItems: start ? "center" : "flex-start", justifyContent: "space-between", gap: start ? "16px" : "8px" }}>
        {showLabel && !floating && (
          <Typography component="label" htmlFor={id} sx={{ fontSize: 14, lineHeight: "20px", fontWeight: 600, color: disabled ? t.text.disabled : t.text.primary }}>
            {name}
            {required && <Box component="span" aria-hidden sx={{ color: disabled ? t.text.disabled : t.chips.error.text, ml: "2px" }}>*</Box>}
          </Typography>
        )}
        {field}
      </Box>
      {helperText && (
        // Error (master 1014:657, Error=Yes): Helper Text Tone=Error, ícono
        // 12 + texto 12/16 SemiBold con gap 2, 4 debajo del stepper.
        // helperTone (2026-10-29): como AATextField (neutral, info, warning,
        // success); con error pasa a error y deshabilitado a disabled.
        <AAHelperText id={helpId} tone={error ? "error" : disabled ? "disabled" : helperTone}>{helperText}</AAHelperText>
      )}
    </Box>
  );
};
