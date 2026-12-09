import React, { useEffect, useId, useRef } from "react";
import { Box, Button } from "@mui/material";
import { Add, DeleteOutlined } from "@mui/icons-material";
import { AATextField, AAHelperText } from "../TextField/TextField";
import { AAFieldLabel } from "../FieldLabel/FieldLabel";
import { AAIconButton } from "../IconButton/IconButton";
import { useLocale } from "../../i18n/LocaleContext";

export const STR = {
  add: { es: "Agregar otro", en: "Add another" },
  addFirst: { es: "Agregar", en: "Add" },
  remove: { es: (label, n) => `Quitar ${label} ${n}`.replace(/\s+/g, " "), en: (label, n) => `Remove ${label} ${n}`.replace(/\s+/g, " ") },
  field: { es: (label, n) => `${label} ${n}`, en: (label, n) => `${label} ${n}` },
};

// Field List — set 1677:431 de la página "Field List" (1677:4), leído
// 2026-11-07: Breakpoint (Desktop 482: Text Field Large + Icon Button Medium
// Ghost Error "delete"; Mobile 343: Medium + Icon Button Small) × State
// (Default 2 campos, Max Reached 3 campos y sin "Agregar", Error).
//   Columna gap 12: Field Label (con descripción) → campos (gap 8; cada fila
//   campo FILL + quitar, gap 8; el error va 4 debajo de su campo) → Button
//   Ghost Small Brand con ícono add "Agregar otro" (se oculta en el máximo).
// Foco: al agregar va al campo nuevo; al quitar, al anterior (o a "Agregar"
// si era el único).
// min={0} (1.28.2, pedido de Gandalf): con `value` vacío no hay campos, solo
// el label y el botón ("addFirstLabel", o `addLabel`, o "Agregar"). Al quitar
// el último, el foco va al botón. Con min ≥ 1 sigue igual: siempre queda al
// menos un campo.
const SIZE = {
  desktop: "large",
  mobile: "medium",
};
const BUTTON = {
  desktop: "medium",
  mobile: "small",
};

export const AAFieldList = ({
  label,
  description,
  value = [""],
  onChange,
  max,
  min = 1,
  addLabel,
  addFirstLabel,
  removeLabel,
  fieldProps = {},
  errors = [],
  breakpoint = "desktop",
  size,
  required,
  id,
}) => {
  const { t } = useLocale();
  const uid = useId();
  const base = id ?? `aa-fl-${uid.replace(/:/g, "")}`;
  const raw = Array.isArray(value) ? value : [];
  const list = raw.length || min === 0 ? raw : [""];
  const wrap = useRef(null);
  const pendingFocus = useRef(null);
  const fieldSize = size ?? SIZE[breakpoint] ?? "large";
  const btnSize = BUTTON[breakpoint] ?? "medium";
  const canAdd = max === undefined || list.length < max;
  const canRemove = list.length > min;
  const name = typeof label === "string" ? label : "";

  useEffect(() => {
    if (pendingFocus.current === null) return;
    const target = pendingFocus.current;
    pendingFocus.current = null;
    const el = target === "add" ? wrap.current?.querySelector("[data-add]") : document.getElementById(`${base}-${target}`);
    el?.focus();
  });

  const set = (i, text) => onChange?.(list.map((x, j) => (j === i ? text : x)));
  const add = () => { pendingFocus.current = list.length; onChange?.([...list, ""]); };
  const remove = (i) => {
    const next = list.filter((_, j) => j !== i);
    pendingFocus.current = next.length === 0 ? "add" : Math.max(0, i - 1);
    onChange?.(next.length || min === 0 ? next : [""]);
  };

  return (
    <Box ref={wrap} role="group" aria-labelledby={label ? `${base}-label` : undefined} data-breakpoint={breakpoint} sx={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%" }}>
      {label && <AAFieldLabel id={`${base}-label`} description={description} required={required} sx={{ mb: 0 }}>{label}</AAFieldLabel>}
      {list.length > 0 && <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {list.map((text, i) => {
          const err = errors[i];
          return (
            <Box key={i} sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <AATextField
                    {...fieldProps}
                    id={`${base}-${i}`}
                    size={fieldSize}
                    width="100%"
                    value={text}
                    onValueChange={(next) => set(i, next)}
                    error={Boolean(err)}
                    required={required}
                    aria-label={t(STR.field)(name || fieldProps.placeholder || "", i + 1).trim()}
                    {...(err && { "aria-describedby": `${base}-${i}-error` })}
                  />
                </Box>
                <AAIconButton size={btnSize} variant="ghost" tone="error" icon={DeleteOutlined}
                  aria-label={removeLabel ? removeLabel(i) : t(STR.remove)(name || fieldProps.placeholder || "", i + 1)}
                  disabled={!canRemove} onClick={() => remove(i)} />
              </Box>
              {err && <AAHelperText tone="error" id={`${base}-${i}-error`}>{err}</AAHelperText>}
            </Box>
          );
        })}
      </Box>}
      {canAdd && (
        <Box>
          <Button data-add variant="text" size="small" startIcon={<Add />} onClick={add}>{list.length === 0 ? (addFirstLabel ?? addLabel ?? t(STR.addFirst)) : (addLabel ?? t(STR.add))}</Button>
        </Box>
      )}
    </Box>
  );
};
