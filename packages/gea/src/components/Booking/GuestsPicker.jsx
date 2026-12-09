import React, { useId, useState } from "react";
import { Box, Button, Checkbox, FormControlLabel, Popover, Typography } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { AAQuantityStepper } from "../QuantityStepper/QuantityStepper";
import { AADrawer } from "../Drawer/Drawer";

export const STR = {
  title: { es: "Seleccioná la cantidad de huéspedes", en: "Select the number of guests" },
  adults: { es: "Adultos", en: "Adults" },
  adultsHint: { es: "Más de 18 años", en: "Over 18" },
  children: { es: "Menores", en: "Children" },
  childrenHint: { es: "2 a 17 años", en: "Ages 2–17" },
  babies: { es: "Bebés", en: "Infants" },
  babiesHint: { es: "Menos de 2 años", en: "Under 2" },
  pets: { es: "¿Viajás con mascotas?", en: "Traveling with pets?" },
  apply: { es: "Aplicar", en: "Apply" },
  summary: {
    es: (n) => (n === 1 ? "1 persona" : `${n} personas`),
    en: (n) => (n === 1 ? "1 person" : `${n} people`),
  },
};

// Guests Picker (1.28.8, auditoría de alquilerargentina.com): el popover de
// Huéspedes del buscador y de la card de reserva.
//   Título 14/20 SemiBold. Filas (gap 16, divisor border-subtle): label
//   14/20 SemiBold + aclaración 12/16 text-secondary a la izquierda y
//   AAQuantityStepper Small a la derecha. Adultos con mínimo 1. Al final,
//   "¿Viajás con mascotas?" (Checkbox) y Aplicar (Primary Medium a lo ancho).
//   Desktop: Popover de 320 (padding 20, radius 16); mobile: AADrawer desde
//   abajo; "inline": el panel solo.
// value { adults, children, babies, pets }. `categories` permite sacar
// filas (ej. ["adults"] para un alojamiento que no admite menores).
// `guestsSummary(value)` devuelve "2 personas" para mostrar en el campo.
export const guestsSummary = (value, locale = "es") => STR.summary[locale === "en" ? "en" : "es"]((value?.adults ?? 0) + (value?.children ?? 0));

export const AAGuestsPicker = ({
  variant = "popover",
  open = false,
  anchorEl,
  onClose,
  value,
  defaultValue = { adults: 2, children: 0, babies: 0, pets: false },
  onChange,
  onApply,
  categories = ["adults", "children", "babies"],
  maxGuests = 20,
  showPets = true,
  title,
  applyLabel,
}) => {
  const { t } = useLocale();
  const [inner, setInner] = useState(defaultValue);
  const val = value !== undefined ? value : inner;
  const set = (patch) => { const next = { ...val, ...patch }; if (value === undefined) setInner(next); onChange?.(next); };
  const apply = () => { onApply?.(val); onClose?.(); };
  const panel = <Panel val={val} set={set} categories={categories} maxGuests={maxGuests} showPets={showPets} title={variant === "sheet" ? null : title ?? t(STR.title)} apply={apply} applyLabel={applyLabel ?? t(STR.apply)} compact={variant === "sheet"} />;
  if (variant === "inline") return panel;
  if (variant === "sheet") return <AADrawer open={open} onClose={onClose} anchor="bottom" breakpoint="mobile" title={title ?? t(STR.title)}>{panel}</AADrawer>;
  return (
    <Popover open={open} anchorEl={anchorEl} onClose={onClose} anchorOrigin={{ vertical: "bottom", horizontal: "right" }} transformOrigin={{ vertical: "top", horizontal: "right" }}
      slotProps={{ paper: { sx: { borderRadius: "16px", mt: "8px", boxShadow: "0 12px 40px rgba(20,20,20,0.18)" } } }}>
      {panel}
    </Popover>
  );
};

const ROWS = { adults: ["adults", "adultsHint", 1], children: ["children", "childrenHint", 0], babies: ["babies", "babiesHint", 0] };

const Panel = ({ val, set, categories, maxGuests, showPets, title, apply, applyLabel, compact }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const titleId = useId();
  const total = (val.adults ?? 0) + (val.children ?? 0);
  return (
    <Box role="group" aria-labelledby={title ? titleId : undefined} data-guests-picker
      sx={{ width: compact ? "100%" : 320, maxWidth: "100%", boxSizing: "border-box", p: compact ? 0 : "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
      {title && <Typography id={titleId} sx={{ ...tx(14, 20), fontWeight: 600, color: v["text-primary"] }}>{title}</Typography>}
      {categories.map((k, i) => {
        const [label, hint, min] = ROWS[k];
        const current = val[k] ?? 0;
        // Bebés no cuentan para el máximo (la web hace lo mismo).
        const max = k === "babies" ? 10 : current + Math.max(0, maxGuests - total);
        return (
          <Box key={k} sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", pt: i ? "16px" : 0, borderTop: i ? `1px solid ${v["border-subtle"]}` : "none" }}>
            <Box>
              <Typography sx={{ ...tx(14, 20), fontWeight: 600, color: v["text-primary"] }}>{t(STR[label])}</Typography>
              <Typography sx={{ ...tx(12, 16), color: v["text-secondary"] }}>{t(STR[hint])}</Typography>
            </Box>
            <AAQuantityStepper size="small" value={current} min={min} max={max} label={t(STR[label])} onChange={(n) => set({ [k]: n })} />
          </Box>
        );
      })}
      {showPets && (
        <FormControlLabel sx={{ m: 0, justifyContent: "space-between", borderTop: `1px solid ${v["border-subtle"]}`, pt: "12px", "& .MuiFormControlLabel-label": { ...tx(14, 20), fontWeight: 600 } }}
          labelPlacement="start" control={<Checkbox checked={Boolean(val.pets)} onChange={(e) => set({ pets: e.target.checked })} />} label={t(STR.pets)} />
      )}
      <Button variant="contained" color="primary" size="medium" fullWidth onClick={apply}>{applyLabel}</Button>
    </Box>
  );
};
