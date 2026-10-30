import React, { useState } from "react";
import { Box, Stack, Typography, Slider } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

export const STR = {
  value: { es: "Valor", en: "Value" },
  priceRange: { es: "Precio por noche", en: "Price per night" },
  minPrice: { es: "Precio mínimo", en: "Minimum price" },
  maxPrice: { es: "Precio máximo", en: "Maximum price" },
  distance: { es: "Distancia máxima al centro", en: "Max distance to center" },
  discount: { es: "Descuento por estadía larga", en: "Long-stay discount" },
};

// Slider — página "Slider" del Figma (master 817:3590, revisado
// 2026-10-15): 66 variantes Progress % × Layout (Left/Center/Right) ×
// Breakpoint (Mobile 300 / Desktop 482).
//   Riel: instancia de Progress Bar Brand (alto 8, radius 999, riel
//   progress-track-primary, relleno progress-primary).
//   Manija: "Base Component _ Circle" — Mobile Small (caja 24, círculo
//   16), Desktop Medium (caja 38, círculo 20); círculo action-primary-
//   active con sombra 0 1 1 rgba(0,0,0,.25). Hover: halo del tamaño de la
//   caja con bg-transparent-dark-primary (#141414 al 5 %).
//   Layout: Left = un valor desde el inicio; Center = rango con dos
//   manijas; Right = un valor con el relleno hacia el final.
// Se usa el Slider de MUI (role="slider", flechas, Page Up/Down, Home/End,
// aria-valuetext) con la estética del master.
export const SIZES = { mobile: { width: 300, box: 24, knob: 16 }, desktop: { width: 482, box: 38, knob: 20 } };

export const AASlider = ({ breakpoint = "mobile", layout = "left", value, defaultValue, onChange, min = 0, max = 100, step = 1, disabled = false, ariaLabel, getAriaLabel, valueText, width }) => {
  const t = tokens;
  const s = SIZES[breakpoint] || SIZES.mobile;
  const initial = defaultValue ?? (layout === "center" ? [30, 70] : 50);
  return (
    <Box sx={{ width: width ?? s.width, maxWidth: "100%", px: `${s.box / 2}px`, boxSizing: "border-box" }}>
      <Slider
        value={value}
        defaultValue={value === undefined ? initial : undefined}
        onChange={(_, v) => onChange?.(v)}
        min={min} max={max} step={step}
        disabled={disabled}
        track={layout === "right" ? "inverted" : "normal"}
        aria-label={layout === "center" ? undefined : ariaLabel}
        getAriaLabel={layout === "center" ? getAriaLabel : undefined}
        getAriaValueText={valueText}
        valueLabelDisplay="off"
        sx={{
          height: 8, p: `${(s.box - 8) / 2}px 0`,
          "& .MuiSlider-rail": { backgroundColor: t.brand.light, opacity: 1, borderRadius: 999 },
          "& .MuiSlider-track": { backgroundColor: t.brand.main, border: "none", borderRadius: 999 },
          // Layout Right: MUI implementa track="inverted" intercambiando
          // colores (el track sigue a la izquierda pero claro, el riel
          // completo toma el color de relleno).
          "&.MuiSlider-trackInverted .MuiSlider-track": { backgroundColor: t.brand.light },
          "&.MuiSlider-trackInverted .MuiSlider-rail": { backgroundColor: t.brand.main },
          "& .MuiSlider-thumb": {
            width: s.knob, height: s.knob, backgroundColor: t.v["action-primary-active"], boxShadow: "0 1px 1px rgba(0,0,0,0.25)",
            "&::before": { boxShadow: "none" },
            "&:hover, &.Mui-focusVisible": { boxShadow: `0 1px 1px rgba(0,0,0,0.25), 0 0 0 ${(s.box - s.knob) / 2}px rgba(20,20,20,0.05)` },
            "&.Mui-focusVisible": { outline: `2px solid ${t.brand.border}`, outlineOffset: `${(s.box - s.knob) / 2}px` },
            "&.Mui-active": { boxShadow: `0 1px 1px rgba(0,0,0,0.25), 0 0 0 ${(s.box - s.knob) / 2}px rgba(20,20,20,0.10)` },
          },
          "&.Mui-disabled": {
            "& .MuiSlider-track": { backgroundColor: t.text.disabled },
            "& .MuiSlider-rail": { backgroundColor: t.chips.primary.bg },
            "& .MuiSlider-thumb": { backgroundColor: t.action.disabledText },
          },
        }}
      />
    </Box>
  );
};
