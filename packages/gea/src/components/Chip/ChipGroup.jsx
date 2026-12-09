import React, { useId, useRef } from "react";
import { Box } from "@mui/material";
import { Check } from "@mui/icons-material";
import { AAChip, chipColors } from "./Chip";
import { AAHelperText } from "../TextField/TextField";
import { useComfortable } from "../../lib/Density";

// Chip Group — página "Chip" del Figma (set 1438:8931, 2026-10-26).
// Selection Single/Multiple × Size Small/Medium/Large/XL × Has Error.
// XL (size="xlarge") deja cada chip en 44 de alto, el objetivo táctil
// mínimo, para formularios en mobile.
//   Sin elegir: Chip Outline Soft. Elegido: Chip Filled (sólido, `solid` en
//   código) con check adelante. Gap 8, filas que bajan solas.
//   Error: Helper Text Error debajo, a 8.
// Accesibilidad:
//   single   → role="radiogroup", cada chip role="radio" + aria-checked;
//              un solo tab stop (roving tabindex) y flechas para moverse y
//              elegir, como un grupo de radios nativo.
//   multiple → role="group", cada chip role="checkbox" + aria-checked;
//              cada chip es un tab stop y se alterna con Espacio/Enter.
// value: string (single) o array (multiple). options: [{ value, label, disabled }].
export const AAChipGroup = ({
  options = [],
  value,
  onChange,
  multiple = false,
  size = "medium",
  tone = "primary",
  error = false,
  errorText,
  disabled = false,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  // Opcionales (1.28.0, Amenity Picker): `variant` de las opciones sin
  // elegir (default outlineSoft) y `selectedStyle`: "check" (default: Filled
  // con tilde) o "active" (la misma variante en su State Active, sin tilde).
  variant = "outlineSoft",
  selectedStyle = "check",
  sx,
}) => {
  const comfortable = useComfortable();
  const activeColors = chipColors(tone, variant, false);
  const errId = useId();
  const refs = useRef(null);
  const selected = multiple ? (Array.isArray(value) ? value : []) : value;
  const isOn = (v) => (multiple ? selected.includes(v) : selected === v);
  const enabled = options.map((o, i) => (!disabled && !o.disabled ? i : null)).filter((i) => i !== null);

  const toggle = (v) => {
    if (!multiple) return onChange?.(v);
    onChange?.(isOn(v) ? selected.filter((x) => x !== v) : [...selected, v]);
  };

  // Single: el tab stop es el elegido (o el primero habilitado).
  const selIndex = options.findIndex((o) => o.value === selected);
  const tabStop = enabled.includes(selIndex) ? selIndex : enabled[0];

  const onKeyDown = (e, i) => {
    if (multiple) return;
    const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    const pos = enabled.indexOf(i);
    const next = enabled[(pos + dir + enabled.length) % enabled.length];
    refs.current?.querySelectorAll('[role="radio"]')[next]?.focus();
    onChange?.(options[next].value);
  };

  return (
    <Box sx={[{ display: "flex", flexDirection: "column", gap: "8px" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box
        ref={refs}
        role={multiple ? "group" : "radiogroup"}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        aria-invalid={!multiple && error ? true : undefined}
        aria-describedby={error && errorText ? errId : undefined}
        sx={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
      >
        {options.map((o, i) => {
          const on = isOn(o.value);
          const off = disabled || o.disabled;
          return (
            <AAChip
              key={o.value}
              role={multiple ? "checkbox" : "radio"}
              aria-checked={on}
              aria-disabled={off || undefined}
              tabIndex={off ? -1 : multiple ? 0 : i === tabStop ? 0 : -1}
              label={o.label}
              size={size}
              tone={tone}
              variant={on && selectedStyle !== "active" ? "solid" : variant}
              icon={on && selectedStyle !== "active" ? <Check /> : undefined}
              sx={{
                ...(on && selectedStyle === "active" && { background: activeColors.bgActive, borderColor: activeColors.borderActive }),
                // comfortable (1.28.5): opciones en 16/24 y 48 de alto.
                ...(comfortable && { fontSize: 16, lineHeight: "24px", height: 48 }),
              }}
              disabled={off}
              clickable
              onClick={() => toggle(o.value)}
              onKeyDown={(e) => onKeyDown(e, i)}
            />
          );
        })}
      </Box>
      {error && errorText && <AAHelperText tone="error" id={errId}>{errorText}</AAHelperText>}
    </Box>
  );
};
