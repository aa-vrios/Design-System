import React, { useRef } from "react";
import { Box } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useTextSize, useComfortable } from "../../lib/Density";

/*
 * Segmented Control (1.29.0, familia Data; relevado de la Central de Datos):
 * elegir una vista del mismo contenido (Día / Semana / Mes, Agrupar por
 * Comercial / Foco / Bucket). Para cambiar de contenido usar AATabs; para
 * filtrar, AAChip.
 *   Contenedor: borde 1px border-default, radius 8, fondo background-surface,
 *   padding 2, gap 2. Segmento: alto 28 (small) / 36 (medium), padding 0 12,
 *   radius 6, texto 12/16 (small) o 14/20 (medium) text-secondary.
 *   Seleccionado: fondo chip-primary-filled-soft-bg, texto button-outline-text
 *   SemiBold. Hover: button-outline-hover. Focus: anillo 2px border-focus.
 *   Deshabilitado: text-disabled.
 * options: [{ value, label, icon?, disabled? }], value, onChange(value),
 * size ("small" | "medium"), fullWidth, ariaLabel (obligatorio en la
 * práctica), label (texto visible a la izquierda, ej. "Ver por").
 * Accesible como radiogroup: un solo tabulador; flechas, Inicio y Fin
 * mueven y eligen.
 */
export const AASegmentedControl = ({ options = [], value, onChange, size = "small", fullWidth = false, ariaLabel, label, disabled = false, sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const comfortable = useComfortable();
  const refs = useRef([]);
  const enabled = options.map((o, i) => (!o.disabled && !disabled ? i : -1)).filter((i) => i >= 0);
  const current = options.findIndex((o) => o.value === value);
  const focusIdx = current >= 0 ? current : enabled[0] ?? 0;
  const pick = (i) => { if (i == null || i < 0) return; refs.current[i]?.focus(); if (options[i].value !== value) onChange?.(options[i].value); };
  const onKey = (e) => {
    const pos = enabled.indexOf(focusIdx);
    const map = { ArrowRight: pos + 1, ArrowDown: pos + 1, ArrowLeft: pos - 1, ArrowUp: pos - 1, Home: 0, End: enabled.length - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const next = (map[e.key] + enabled.length) % enabled.length;
    pick(enabled[next]);
  };
  const h = Math.max(size === "medium" ? 36 : 28, comfortable ? 40 : 0);
  const [fs, lh] = size === "medium" ? [14, 20] : [12, 16];
  const group = (
    <Box role="radiogroup" aria-label={ariaLabel} aria-disabled={disabled || undefined} onKeyDown={onKey}
      sx={{ display: fullWidth ? "flex" : "inline-flex", width: fullWidth ? "100%" : "auto", p: "1px", gap: "2px", border: `1px solid ${v["border-default"]}`, borderRadius: "8px", background: v["background-surface"], boxSizing: "border-box" }}>
      {options.map((o, i) => {
        const sel = o.value === value;
        const off = disabled || o.disabled;
        const Icon = o.icon;
        return (
          <Box key={String(o.value)} component="button" type="button" role="radio" aria-checked={sel} disabled={off}
            ref={(el) => { refs.current[i] = el; }} tabIndex={i === focusIdx && !off ? 0 : -1}
            onClick={() => !off && pick(i)}
            sx={{
              all: "unset", boxSizing: "border-box", flex: fullWidth ? 1 : "none", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "4px",
              height: h, px: "12px", borderRadius: "6px", cursor: off ? "default" : "pointer", fontFamily: "inherit", whiteSpace: "nowrap",
              ...tx(fs, lh), fontWeight: sel ? 600 : 400,
              color: off ? v["text-disabled"] : sel ? v["button-outline-text"] : v["text-secondary"],
              background: sel ? v["chip-primary-filled-soft-bg"] : "transparent",
              transition: "background-color var(--motion-duration-short, 100ms) ease",
              "&:hover": off || sel ? {} : { background: v["button-outline-hover"] },
              "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "1px" },
            }}>
            {Icon && <Icon aria-hidden sx={{ fontSize: fs + 4 }} />}
            {o.label}
          </Box>
        );
      })}
    </Box>
  );
  return (
    <Box sx={[{ display: fullWidth ? "flex" : "inline-flex", alignItems: "center", gap: "8px", width: fullWidth ? "100%" : "auto" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {label && <Box aria-hidden sx={{ ...tx(12, 16), color: v["text-secondary"], whiteSpace: "nowrap" }}>{label}</Box>}
      {group}
    </Box>
  );
};
