import React, { useId, useState } from "react";
import { Box, Checkbox } from "@mui/material";
import { ChevronLeft, ChevronRight, FirstPage, LastPage } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { AAIconButton } from "../IconButton/IconButton";
import { slots } from "../../lib/muiCompat";

export const STR = {
  available: { es: "Disponibles", en: "Available" },
  chosen: { es: "Elegidos", en: "Selected" },
  selected: { es: (n, total) => `${n} de ${total} marcados`, en: (n, total) => `${n} of ${total} checked` },
  all: { es: (title) => `Marcar todos en ${title}`, en: (title) => `Check all in ${title}` },
  toRight: { es: "Pasar los marcados a la derecha", en: "Move checked right" },
  toLeft: { es: "Pasar los marcados a la izquierda", en: "Move checked left" },
  allRight: { es: "Pasar todos a la derecha", en: "Move all right" },
  allLeft: { es: "Pasar todos a la izquierda", en: "Move all left" },
  empty: { es: "Sin elementos", en: "No items" },
};

// Transfer List (1.29.0, Transfer List de MUI): pasar elementos de una
// lista a otra (columnas de un reporte, localidades de una campaña).
//   options: [{ value, label }], value (los elegidos, a la derecha),
//   onChange(values), titles ([izquierda, derecha]), height (280).
//   Cada lista: borde border-default, radio 8, encabezado con "marcar
//   todos" y "2 de 8 marcados" (12/16 text-secondary), filas de 40 con
//   checkbox. Entre las listas, cuatro Icon Button Secondary Small: todos →,
//   marcados →, ← marcados, ← todos. En mobile las listas van una debajo
//   de la otra y los botones giran.
// Accesible: cada lista es un grupo con nombre; los botones tienen nombre
// propio y quedan deshabilitados cuando no hay nada para pasar.
export const AATransferList = ({ options = [], value = [], onChange, titles, height = 280, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const id = useId();
  const [checked, setChecked] = useState([]);
  const right = options.filter((o) => value.includes(o.value));
  const left = options.filter((o) => !value.includes(o.value));
  const [tl, tr] = titles ?? [t(STR.available), t(STR.chosen)];
  const toggle = (val) => setChecked((c) => (c.includes(val) ? c.filter((x) => x !== val) : [...c, val]));
  const move = (vals, toRight) => { onChange?.(toRight ? [...value, ...vals.filter((x) => !value.includes(x))] : value.filter((x) => !vals.includes(x))); setChecked((c) => c.filter((x) => !vals.includes(x))); };
  const leftChecked = checked.filter((x) => left.some((o) => o.value === x));
  const rightChecked = checked.filter((x) => right.some((o) => o.value === x));
  const panel = (list, title, key) => {
    const marked = list.filter((o) => checked.includes(o.value));
    const all = list.length > 0 && marked.length === list.length;
    return (
      <Box role="group" aria-labelledby={`${id}-${key}`} sx={{ flex: "1 1 220px", minWidth: 0, border: `1px solid ${v["border-default"]}`, borderRadius: "8px", background: v["background-surface"], display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: "4px", px: "8px", py: "6px", borderBottom: `1px solid ${v["border-subtle"]}` }}>
          <Checkbox size="small" checked={all} indeterminate={marked.length > 0 && !all} disabled={!list.length}
            onChange={() => setChecked((c) => (all ? c.filter((x) => !list.some((o) => o.value === x)) : [...new Set([...c, ...list.map((o) => o.value)])]))}
            {...slots({ input: { "aria-label": t(STR.all)(title) } }, { input: "inputProps" })} />
          <Box>
            <Box id={`${id}-${key}`} sx={{ ...tx(14, 20), fontWeight: 600, color: v["text-primary"] }}>{title}</Box>
            <Box sx={{ ...tx(12, 16), color: v["text-secondary"] }}>{t(STR.selected)(marked.length, list.length)}</Box>
          </Box>
        </Box>
        <Box component="ul" sx={{ listStyle: "none", m: 0, p: "4px 0", height, overflowY: "auto", position: "relative" }}>
          {list.length === 0 && <Box component="li" sx={{ ...tx(14, 20), color: v["text-secondary"], px: "16px", py: "8px" }}>{t(STR.empty)}</Box>}
          {list.map((o) => (
            <Box component="li" key={o.value}>
              <Box component="label" sx={{ display: "flex", alignItems: "center", gap: "4px", minHeight: 40, px: "8px", cursor: "pointer", ...tx(14, 20), color: v["text-primary"], "&:hover": { background: v["button-ghost-hover"] } }}>
                <Checkbox size="small" checked={checked.includes(o.value)} onChange={() => toggle(o.value)} />
                {o.label}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    );
  };
  return (
    <Box sx={[{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px" }, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}>
      {panel(left, tl, "l")}
      <Box sx={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "center", flex: "0 0 auto", mx: "auto" }}>
        <AAIconButton size="small" variant="secondary" icon={LastPage} aria-label={t(STR.allRight)} disabled={!left.length} onClick={() => move(left.map((o) => o.value), true)} />
        <AAIconButton size="small" variant="secondary" icon={ChevronRight} aria-label={t(STR.toRight)} disabled={!leftChecked.length} onClick={() => move(leftChecked, true)} />
        <AAIconButton size="small" variant="secondary" icon={ChevronLeft} aria-label={t(STR.toLeft)} disabled={!rightChecked.length} onClick={() => move(rightChecked, false)} />
        <AAIconButton size="small" variant="secondary" icon={FirstPage} aria-label={t(STR.allLeft)} disabled={!right.length} onClick={() => move(right.map((o) => o.value), false)} />
      </Box>
      {panel(right, tr, "r")}
    </Box>
  );
};
