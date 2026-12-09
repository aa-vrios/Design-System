import React, { useState } from "react";
import { Box, Typography, Checkbox, Radio } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { AAHelperText } from "../TextField/TextField";
import { useTextSize } from "../../lib/Density";
import { slots } from "../../lib/muiCompat";

export const STR = {
  sample: { es: "Morem ipsum dolor sit amet, consectetur adipiscing elit.", en: "Morem ipsum dolor sit amet, consectetur adipiscing elit." },
  amenities: {
    es: ["Wi-Fi de alta velocidad", "Pileta climatizada", "Cochera cubierta para 2 autos", "Se aceptan mascotas", "Aire acondicionado en todos los ambientes"],
    en: ["High-speed Wi-Fi", "Heated pool", "Covered parking for 2 cars", "Pets allowed", "Air conditioning in every room"],
  },
  amenitiesTitle: { es: "¿Qué ofrece tu alojamiento?", en: "What does your place offer?" },
  cancelTitle: { es: "Política de cancelación", en: "Cancellation policy" },
  cancel: {
    es: ["Flexible: reembolso total hasta 24 h antes", "Moderada: reembolso total hasta 5 días antes", "Estricta: 50 % de reembolso hasta 7 días antes"],
    en: ["Flexible: full refund up to 24 h before", "Moderate: full refund up to 5 days before", "Strict: 50% refund up to 7 days before"],
  },
  selectedCount: { es: "seleccionadas", en: "selected" },
};

// Selectable Card — página "Selectable Card" del Figma (master 1025:2392,
// cerrado 2026-10-26): Control Checkbox/Radio × Status Default/Hover/Focus/
// Active/Error × Is Available. Texto: Label.
//   Caja 360×64, padding 8, radius Card/card-radius (16). A la izquierda la
//   instancia real de "Checkbox & Radio _ Base" (40×40); el Label va en un
//   contenedor con padding 8, texto 12/16 Regular text-primary.
//   Default:  fondo background-default.
//   Hover:    fondo button-outline-hover.
//   Active:   fondo button-outline-hover + borde brand-primary
//             (border-width-sm) + control marcado.
//   Error:    fondo alert-error-bg (master 2026-12-01) + borde
//             button-outline-error-border y el control en Error=Yes
//             (icon-error; master 2026-11-18).
//   Focus:    anillo de 1px brand-primary separado 4px (radius-2xl, 20).
//   Disabled: fondo action-disabled-bg, control y texto deshabilitados.
// En CSS el borde de 1px está siempre (transparente en reposo) para que
// la tarjeta no salte de alto al marcarla.
// Toda la tarjeta es el área clickeable (un <label> que envuelve el input
// real), no solo el checkbox. `control="radio"` usa el mismo Base
// Component en su estilo Radio para selección única.
export const AASelectableCard = ({
  label,
  checked = false,
  onChange,
  disabled = false,
  control = "checkbox",
  name,
  value,
  forceState,
  width = 360,
  // Contenido libre debajo del label (ej. precio y beneficios de un plan).
  // Con contenido, el control se alinea arriba. La página del master está
  // en construcción (🚀): esta API puede ajustarse cuando se cierre.
  children,
  // labelSize="large": título 16/24 Bold (ej. nombre de un plan).
  // surface: fondo background-surface con borde border-subtle, para
  // destacarse sobre una página con fondo background-default.
  // error + errorText: fondo alert-error-bg, borde button-outline-error-border
  // y mensaje debajo.
  labelSize = "small",
  surface = false,
  error = false,
  errorText,
  id,
}) => {
  const t = tokens;
  // comfortable (1.28.7): el label es una opción para leer y elegir, como
  // las de Chip Group: 12/16 → 16/24.
  const tx = useTextSize();
  const errId = error && errorText && id ? `${id}-error` : undefined;
  const [hover, setHover] = useState(false);
  const state = forceState ?? (checked ? "active" : hover ? "hover" : "default");
  const Control = control === "radio" ? Radio : Checkbox;
  return (
    <>
    <Box
      component="label"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      sx={{
        width, maxWidth: "100%", minHeight: 64, boxSizing: "border-box", p: "7px", borderRadius: "16px",
        display: "flex", alignItems: children ? "flex-start" : "center", cursor: disabled ? "not-allowed" : "pointer",
        background: disabled ? t.action.disabledBg : error ? t.v["alert-error-bg"] : state === "hover" || state === "active" ? t.v["button-outline-hover"] : surface ? t.background.surface : t.background.default,
        border: `1px solid ${error ? t.v["button-outline-error-border"] : state === "active" && !disabled ? t.v["brand-primary"] : surface ? t.border.subtle : "transparent"}`,
        transition: "background-color var(--motion-duration-short, 100ms) var(--motion-easing-standard, ease), border-color var(--motion-duration-short, 100ms) var(--motion-easing-standard, ease)",
        outline: forceState === "focus" ? `1px solid ${t.brand.border}` : "none", outlineOffset: "4px",
        // El foco real lo recibe el input: se refleja en la tarjeta entera.
        "&:has(input:focus-visible)": { outline: `1px solid ${t.brand.border}`, outlineOffset: "4px" },
      }}
    >
      <Control
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked, e)}
        disabled={disabled}
        name={name}
        value={value}
        id={id}
        {...slots({ input: { "aria-invalid": error || undefined, "aria-describedby": errId } }, { input: "inputProps" })}
        color={error && !disabled ? "error" : "primary"}
        size="small"
        disableRipple
        sx={{ p: "11px", flexShrink: 0, "&:hover": { background: "transparent" } }}
      />
      <Box sx={{ p: "8px", flex: 1, minWidth: 0 }}>
        <Typography sx={{ ...(labelSize === "large" ? { fontSize: 16, lineHeight: "24px", fontWeight: 700 } : { ...tx(12, 16, true), fontWeight: 400 }), color: disabled ? t.text.disabled : t.text.primary }}>
          {label}
        </Typography>
        {children && <Box sx={{ mt: "8px", color: disabled ? t.text.disabled : t.text.primary }}>{children}</Box>}
      </Box>
    </Box>
    {error && errorText && <AAHelperText tone="error" id={errId} sx={{ mt: "4px" }}>{errorText}</AAHelperText>}
    </>
  );
};
