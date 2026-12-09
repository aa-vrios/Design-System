import React, { useEffect, useId, useRef, useState } from "react";
import { Box, Popover } from "@mui/material";
import { ScheduleOutlined, ExpandMore } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";

export const STR = { placeholder: { es: "Elegí un horario", en: "Choose a time" } };

const toMin = (s) => { const [h, m] = String(s).split(":").map(Number); return h * 60 + (m || 0); };
const toStr = (n) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
export const timeOptions = (min = "00:00", max = "23:30", step = 30) => { const out = []; for (let n = toMin(min); n <= toMin(max); n += step) out.push(toStr(n)); return out; };

// Time Picker (1.29.0, Time Picker de MUI X): elegir un horario de una
// lista (check-in desde las 14:00, horario de llamada).
//   value ("HH:MM"), onChange(value), min ("00:00"), max ("23:30"), step
//   (30 minutos), label (visible arriba), placeholder, isDisabled(time),
//   disabled, width (200), format(time) (texto mostrado, default "14:30").
//   Campo como el resto del DS: alto 40, borde border-default, radio 8,
//   ícono schedule, flecha. Lista: alto máximo 280, opciones de 40, la
//   elegida en brand-primary-subtle SemiBold.
// Accesible (combobox de solo selección): el campo es un botón con
// aria-haspopup="listbox"; la lista es role="listbox" con option y
// aria-selected; ↑/↓, Inicio/Fin, Enter elige, Escape cierra.
export const AATimePicker = ({ value, onChange, min = "00:00", max = "23:30", step = 30, label, placeholder, isDisabled, disabled = false, width = 200, format, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const id = useId();
  const anchor = useRef(null);
  const opts = useRef([]);
  const [open, setOpen] = useState(false);
  const times = timeOptions(min, max, step);
  const [active, setActive] = useState(0);
  const show = format ?? ((s) => s);
  useEffect(() => {
    if (!open) return;
    const i = Math.max(0, times.indexOf(value));
    setActive(i);
    requestAnimationFrame(() => { opts.current[i]?.focus(); opts.current[i]?.scrollIntoView?.({ block: "center" }); });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  const pick = (s) => { if (isDisabled?.(s)) return; onChange?.(s); setOpen(false); anchor.current?.focus(); };
  const move = (i) => { const n = Math.max(0, Math.min(times.length - 1, i)); setActive(n); opts.current[n]?.focus(); };
  return (
    <Box sx={[{ display: "inline-flex", flexDirection: "column", gap: "4px", width, maxWidth: "100%" }, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}>
      {label && <Box component="span" id={`${id}-l`} sx={{ ...tx(12, 16), fontWeight: 600, color: v["text-secondary"] }}>{label}</Box>}
      <Box component="button" type="button" ref={anchor} disabled={disabled} aria-haspopup="listbox" aria-expanded={open} aria-labelledby={label ? `${id}-l ${id}-v` : undefined} aria-label={label ? undefined : value ? show(value) : placeholder ?? t(STR.placeholder)}
        onClick={() => setOpen(true)} onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); setOpen(true); } }}
        sx={{ height: 40, display: "flex", alignItems: "center", gap: "8px", px: "12px", border: `1px solid ${v["border-default"]}`, borderRadius: "8px", background: disabled ? v["action-disabled-bg"] : v["background-surface"], fontFamily: "inherit", cursor: disabled ? "not-allowed" : "pointer",
          color: value ? v["text-primary"] : v["text-secondary"], "&:hover:not(:disabled)": { borderColor: v["button-outline-border"] }, "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "2px" } }}>
        <ScheduleOutlined aria-hidden sx={{ fontSize: 20, color: v["icon-secondary"] }} />
        <Box component="span" id={`${id}-v`} sx={{ ...tx(14, 20), flex: 1, textAlign: "left", fontVariantNumeric: "tabular-nums" }}>{value ? show(value) : placeholder ?? t(STR.placeholder)}</Box>
        <ExpandMore aria-hidden sx={{ fontSize: 20, color: v["icon-secondary"] }} />
      </Box>
      <Popover open={open} anchorEl={anchor.current} onClose={() => { setOpen(false); anchor.current?.focus(); }} anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        slotProps={{ paper: { sx: { mt: "4px", width, borderRadius: "8px", border: `1px solid ${v["border-subtle"]}`, boxShadow: "0 4px 16px rgba(0,0,0,0.12)", backgroundImage: "none" } } }}>
        <Box component="ul" role="listbox" aria-labelledby={label ? `${id}-l` : undefined} sx={{ listStyle: "none", m: 0, p: "6px", maxHeight: 280, overflowY: "auto", position: "relative" }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); move(active + 1); }
            else if (e.key === "ArrowUp") { e.preventDefault(); move(active - 1); }
            else if (e.key === "Home") { e.preventDefault(); move(0); }
            else if (e.key === "End") { e.preventDefault(); move(times.length - 1); }
            else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(times[active]); }
          }}>
          {times.map((s, i) => {
            const sel = s === value; const dis = isDisabled?.(s);
            return (
              <Box component="li" key={s} role="option" aria-selected={sel} aria-disabled={dis || undefined} tabIndex={i === active ? 0 : -1} ref={(el) => { opts.current[i] = el; }}
                onClick={() => pick(s)}
                sx={{ height: 40, display: "flex", alignItems: "center", px: "10px", borderRadius: "6px", cursor: dis ? "not-allowed" : "pointer", outline: "none", ...tx(14, 20), fontVariantNumeric: "tabular-nums",
                  color: dis ? v["text-disabled"] : sel ? v["button-outline-text"] : v["text-primary"], fontWeight: sel ? 600 : 400, background: sel ? v["brand-primary-subtle"] : "transparent",
                  "&:hover": { background: dis ? "transparent" : sel ? v["brand-primary-subtle"] : v["button-ghost-hover"] }, "&:focus-visible": { boxShadow: `inset 0 0 0 2px ${v["border-focus"]}` } }}>
                {show(s)}
              </Box>
            );
          })}
        </Box>
      </Popover>
    </Box>
  );
};
