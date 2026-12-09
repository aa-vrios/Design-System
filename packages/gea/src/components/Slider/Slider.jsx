import React from "react";
import { Box, Slider } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { TONES } from "../Progress/Progress";
import { useTextSize } from "../../lib/Density";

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

// Es la Progress Bar arrastrable: el riel usa los mismos tonos que
// AAProgressBar (`tone`: brand, success, warning, error; `disabled` usa el
// tono Disabled). En Figma, el tono se elige en la Progress Bar anidada
// (State) y el estado de cada manija en el Circle anidado (State).
// La manija mantiene el color de acción en todos los tonos.
// Tabla local (y no TONES directo) para que build-types saque la unión.
const BAR_TONES = {
  brand: TONES.brand,
  success: TONES.success,
  warning: TONES.warning,
  error: TONES.error,
};
// Complementos de MUI (1.29.0), todos opcionales:
//   marks: true (una marca por `step`) o [{ value, label }]: puntos de 4 en
//   el riel (sobre el relleno, background-surface) y etiquetas 12/16
//   text-secondary debajo. step={null} + marks: solo se puede elegir una
//   marca. valueLabel: "auto" (al arrastrar o con foco) | "on" (siempre):
//   globo con el valor como el Tooltip del DS (valueText da el texto).
//   orientation="vertical" + height (200): riel vertical (Figma: Slider ·
//   Vertical 1903:1360).
export const AASlider = ({ breakpoint = "mobile", layout = "left", tone = "brand", value, defaultValue, onChange, min = 0, max = 100, step = 1, disabled = false, ariaLabel, getAriaLabel, valueText, width, marks, valueLabel = "off", orientation = "horizontal", height = 200 }) => {
  const t = tokens;
  const tx = useTextSize();
  const vertical = orientation === "vertical";
  const labeled = Array.isArray(marks) && marks.some((m) => m.label != null);
  const s = SIZES[breakpoint] || SIZES.mobile;
  const bar = disabled ? TONES.disabled : BAR_TONES[tone] || BAR_TONES.brand;
  const halo = t.v["bg-transparent-dark-primary"];
  const ring = (s.box - s.knob) / 2;
  const initial = defaultValue ?? (layout === "center" ? [30, 70] : 50);
  return (
    <Box sx={vertical ? { height, py: `${s.box / 2}px`, px: labeled ? "8px" : 0, boxSizing: "border-box", display: "inline-flex" } : { width: width ?? s.width, maxWidth: "100%", px: `${s.box / 2}px`, pb: labeled ? "24px" : 0, boxSizing: "border-box" }}>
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
        valueLabelDisplay={valueLabel}
        valueLabelFormat={valueText}
        marks={marks}
        orientation={orientation}
        sx={{
          ...(vertical ? { width: 8, height: "100%", p: `0 ${(s.box - 8) / 2}px` } : { height: 8, p: `${(s.box - 8) / 2}px 0` }),
          "& .MuiSlider-mark": { width: 4, height: 4, borderRadius: "50%", backgroundColor: bar.fill, opacity: 1 },
          "& .MuiSlider-markActive": { backgroundColor: t.v["background-surface"] },
          "& .MuiSlider-markLabel": { ...tx(12, 16), fontFamily: "inherit", color: t.v["text-secondary"], top: vertical ? undefined : `${s.box + 4}px` },
          "& .MuiSlider-valueLabel": { ...tx(12, 16), fontWeight: 600, background: t.v["tooltip-bg"], color: t.v["tooltip-text"], border: `1px solid ${t.v["tooltip-border"]}`, borderRadius: "4px", px: "8px", py: "4px", "&::before": { display: "none" } },
          // Riel y relleno = Progress Bar del tono (master: riel
          // progress-track-primary, relleno progress-primary en Brand).
          "& .MuiSlider-rail": { backgroundColor: bar.track, opacity: 1, borderRadius: 999 },
          "& .MuiSlider-track": { backgroundColor: bar.fill, border: "none", borderRadius: 999 },
          // Layout Right: MUI implementa track="inverted" intercambiando
          // colores (el track sigue a la izquierda pero claro, el riel
          // completo toma el color de relleno).
          "&.MuiSlider-trackInverted .MuiSlider-track": { backgroundColor: bar.track },
          "&.MuiSlider-trackInverted .MuiSlider-rail": { backgroundColor: bar.fill },
          // Manija = Base Component _ Circle: Default con sombra; Hover y
          // Focus con el halo bg-transparent-dark-primary del tamaño de la
          // caja; Focus suma el anillo de 2px action-primary por fuera.
          "& .MuiSlider-thumb": {
            width: s.knob, height: s.knob, backgroundColor: t.v["action-primary-active"], boxShadow: "0 1px 1px rgba(0,0,0,0.25)",
            "&::before": { boxShadow: "none" },
            "&:hover, &.Mui-focusVisible, &.Mui-active": { boxShadow: `0 1px 1px rgba(0,0,0,0.25), 0 0 0 ${ring}px ${halo}` },
            "&.Mui-focusVisible": { outline: `2px solid ${t.v["action-primary"]}`, outlineOffset: `${ring}px` },
          },
          // Disabled: Progress Bar Disabled y Circle State=Disabled
          // (action-disabled-text, sin sombra).
          "&.Mui-disabled .MuiSlider-thumb": { backgroundColor: t.v["action-disabled-text"], boxShadow: "none" },
        }}
      />
    </Box>
  );
};
