import React, { Children, cloneElement, isValidElement, useRef } from "react";
import { Box } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useTextSize } from "../../lib/Density";

const list = (sx) => (Array.isArray(sx) ? sx : sx ? [sx] : []);

// Button Group (1.29.0, ButtonGroup de MUI): botones relacionados
// pegados en una sola pieza (ej. "Día · Semana · Mes" como acciones, o
// "Anterior · Hoy · Siguiente"). Los hijos son AAButton (Button de MUI).
//   variant: "outlined" (default) | "contained" — se le pasa a cada hijo
//   (salvo que el hijo traiga el suyo); size; orientation: "horizontal" |
//   "vertical"; fullWidth. Radio 6 solo en las puntas, 0 entre botones;
//   en outlined los bordes se superponen (-1px) para que no se dupliquen,
//   en contained los separa un divisor de 1px text-inverse al 40 %.
// Accesible: role="group" con `ariaLabel`. Para elegir una opción usar
// AASegmentedControl o AAToggleButtonGroup.
export const AAButtonGroup = ({ children, variant = "outlined", size, orientation = "horizontal", fullWidth = false, disabled, ariaLabel, sx }) => {
  const vertical = orientation === "vertical";
  const items = Children.toArray(children).filter(isValidElement);
  const n = items.length;
  const divider = `1px solid color-mix(in srgb, ${tokens.v["text-inverse"]} 40%, transparent)`;
  return (
    <Box role="group" aria-label={ariaLabel} sx={[{ display: fullWidth ? "flex" : "inline-flex", flexDirection: vertical ? "column" : "row", width: fullWidth ? "100%" : undefined }, ...list(sx)]}>
      {items.map((c, i) => {
        const first = i === 0, last = i === n - 1;
        const r = vertical
          ? { borderTopLeftRadius: first ? 6 : 0, borderTopRightRadius: first ? 6 : 0, borderBottomLeftRadius: last ? 6 : 0, borderBottomRightRadius: last ? 6 : 0 }
          : { borderTopLeftRadius: first ? 6 : 0, borderBottomLeftRadius: first ? 6 : 0, borderTopRightRadius: last ? 6 : 0, borderBottomRightRadius: last ? 6 : 0 };
        const v = c.props.variant ?? variant;
        const join = v === "outlined"
          ? (first ? {} : vertical ? { mt: "-1px" } : { ml: "-1px" })
          : (last ? {} : vertical ? { borderBottom: divider } : { borderRight: divider });
        return cloneElement(c, {
          key: c.key ?? i, variant: v, size: c.props.size ?? size, disabled: c.props.disabled ?? disabled,
          sx: [{ ...r, ...join, minWidth: 0, flex: fullWidth ? 1 : undefined, "&:hover, &:focus-visible": { zIndex: 1 } }, ...list(c.props.sx)],
        });
      })}
    </Box>
  );
};

// Toggle Button Group (1.29.0, ToggleButtonGroup de MUI): botones que
// se prenden y apagan, sobre todo de íconos (vista lista / grilla / mapa,
// negrita / cursiva). Para opciones de texto excluyentes, AASegmentedControl.
//   options: [{ value, label, icon, disabled }] (con `icon` y sin texto
//   visible, `label` es el nombre accesible y el tooltip nativo), value
//   (exclusive: un valor o null; multiple: array), onChange(value),
//   exclusive (true), size: "small" 32 | "medium" 40 (ícono 20 / 24),
//   ariaLabel. Borde button-outline-border, radio 6 en las puntas; activo:
//   fondo button-outline-active y texto/ícono button-outline-text;
//   inactivo: ícono icon-secondary.
// Accesible: cada botón con aria-pressed; flechas para moverse.
export const AAToggleButtonGroup = ({ options = [], value, onChange, exclusive = true, size = "medium", ariaLabel, disabled = false, sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const refs = useRef([]);
  const h = size === "small" ? 32 : 40;
  const ic = size === "small" ? 20 : 24;
  const on = (val) => (exclusive ? value === val : Array.isArray(value) && value.includes(val));
  const toggle = (val) => {
    if (exclusive) onChange?.(value === val ? null : val);
    else { const cur = Array.isArray(value) ? value : []; onChange?.(cur.includes(val) ? cur.filter((x) => x !== val) : [...cur, val]); }
  };
  const move = (i, d) => {
    for (let k = 1; k <= options.length; k++) { const j = (i + d * k + options.length) % options.length; if (!options[j].disabled) { refs.current[j]?.focus(); return; } }
  };
  return (
    <Box role="group" aria-label={ariaLabel} sx={[{ display: "inline-flex" }, ...list(sx)]}>
      {options.map((o, i) => {
        const pressed = on(o.value);
        const Icon = o.icon;
        const first = i === 0, last = i === options.length - 1;
        const dis = disabled || o.disabled;
        return (
          <Box key={o.value} component="button" type="button" ref={(el) => { refs.current[i] = el; }} aria-pressed={pressed} disabled={dis}
            aria-label={Icon && o.label ? o.label : undefined} title={Icon && o.label ? o.label : undefined}
            onClick={() => toggle(o.value)}
            onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); move(i, 1); } else if (e.key === "ArrowLeft") { e.preventDefault(); move(i, -1); } }}
            sx={{
              position: "relative", height: h, minWidth: h, px: Icon && !o.showLabel ? 0 : "12px", ml: first ? 0 : "-1px", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px",
              border: `1px solid ${dis ? v["button-outline-disabled-border"] : v["button-outline-border"]}`,
              borderRadius: `${first ? 6 : 0}px ${last ? 6 : 0}px ${last ? 6 : 0}px ${first ? 6 : 0}px`,
              background: pressed ? v["button-outline-active"] : "transparent", color: dis ? v["icon-disabled"] : pressed ? v["button-outline-text"] : v["icon-secondary"],
              fontFamily: "inherit", ...tx(14, 20), fontWeight: pressed ? 600 : 400, cursor: dis ? "not-allowed" : "pointer",
              "&:hover:not(:disabled)": { background: pressed ? v["button-outline-active"] : v["button-outline-hover"], zIndex: 1 },
              "&:focus-visible": { outline: `2px solid ${v["action-primary"]}`, outlineOffset: "2px", zIndex: 2 },
            }}>
            {Icon && <Icon aria-hidden sx={{ fontSize: ic }} />}
            {(!Icon || o.showLabel) && <span>{o.label}</span>}
          </Box>
        );
      })}
    </Box>
  );
};
