import React, { useState } from "react";
import { Box, Button, Popover, Typography } from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { AARangeCalendar } from "../Calendar/Calendar";
import { AAIconButton } from "../IconButton/IconButton";
import { AADrawer } from "../Drawer/Drawer";

export const STR = {
  title: { es: "Seleccioná las fechas de tu estadía", en: "Select your dates" },
  hint: { es: "Elegí las fechas para ver los precios", en: "Choose dates to see prices" },
  apply: { es: "Aplicar", en: "Apply" },
  clear: { es: "Borrar fechas", en: "Clear dates" },
  prev: { es: "Mes anterior", en: "Previous month" },
  next: { es: "Mes siguiente", en: "Next month" },
  nights: { es: (n) => (n === 1 ? "1 noche" : `${n} noches`), en: (n) => (n === 1 ? "1 night" : `${n} nights`) },
};

const addMonths = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, 1);
const startOfMonth = (d) => new Date(d.getFullYear(), d.getMonth(), 1);
const nightsBetween = (a, b) => Math.round((new Date(b.getFullYear(), b.getMonth(), b.getDate()) - new Date(a.getFullYear(), a.getMonth(), a.getDate())) / 86400000);

// Date Range Picker (1.28.8, auditoría de alquilerargentina.com): el selector
// de fechas del buscador, de "Mostrar precios" y de la card de reserva.
//   Desktop ("popover"): dos meses lado a lado (AARangeCalendar con celdas
//   de 40), cabecera con el mes (Title/Small) y flechas (Icon Button Ghost
//   Small) en los extremos, padding 24, radius 16, sombra raised.
//   Pie: con rango, "4 noches · 22 nov – 26 nov" (14/20 SemiBold) + Aplicar
//   (Primary Medium); sin rango, el aviso "Elegí las fechas para ver los
//   precios" (`hint`). "Borrar fechas" (Link) cuando hay algo elegido.
//   Mobile ("sheet"): un mes, en un AADrawer desde abajo con título; el
//   calendario ocupa todo el ancho (master 2026-11-18: Months y Calendar en
//   Fill, los días repartidos).
//   "inline": el panel solo, sin popover (para maquetas o páginas).
// value { start, end } (Date). onChange al elegir cada día; onApply al
// confirmar (y cierra).
export const AADateRangePicker = ({
  variant = "popover",
  open = false,
  anchorEl,
  onClose,
  value,
  defaultValue = { start: null, end: null },
  onChange,
  onApply,
  month,
  today = new Date(),
  isDateDisabled,
  months,
  title,
  hint,
  applyLabel,
  formatDate,
}) => {
  const { t, locale } = useLocale();
  const [inner, setInner] = useState(defaultValue);
  const range = value !== undefined ? value : inner;
  const [first, setFirst] = useState(() => startOfMonth(month ?? range.start ?? today));
  const count = months ?? (variant === "sheet" ? 1 : 2);
  const update = (next) => { if (value === undefined) setInner(next); onChange?.(next); };
  const fmt = formatDate ?? ((d) => d.toLocaleDateString(locale === "en" ? "en-US" : "es-AR", { day: "numeric", month: "short" }).replace(".", ""));
  const nights = range.start && range.end ? nightsBetween(range.start, range.end) : 0;
  const apply = () => { onApply?.(range); onClose?.(); };

  const panel = (
    <Panel first={first} setFirst={setFirst} count={count} range={range} update={update} today={today}
      isDateDisabled={isDateDisabled} nights={nights} fmt={fmt} hint={hint ?? t(STR.hint)} apply={apply}
      applyLabel={applyLabel ?? t(STR.apply)} compact={variant === "sheet"} />
  );
  if (variant === "inline") return panel;
  if (variant === "sheet") {
    return <AADrawer open={open} onClose={onClose} anchor="bottom" breakpoint="mobile" title={title ?? t(STR.title)}>{panel}</AADrawer>;
  }
  return (
    <Popover open={open} anchorEl={anchorEl} onClose={onClose} anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      slotProps={{ paper: { sx: { borderRadius: "16px", mt: "8px", boxShadow: "0 12px 40px rgba(20,20,20,0.18)" } } }}>
      {panel}
    </Popover>
  );
};

const Panel = ({ first, setFirst, count, range, update, today, isDateDisabled, nights, fmt, hint, apply, applyLabel, compact }) => {
  const v = tokens.v;
  const { t, locale } = useLocale();
  const tx = useTextSize();
  const monthName = (d) => {
    const s = d.toLocaleDateString(locale === "en" ? "en-US" : "es-AR", { month: "long", year: "numeric" }).replace(" de ", " ");
    return s.charAt(0).toUpperCase() + s.slice(1);
  };
  const canPrev = startOfMonth(today) < first;
  return (
    <Box data-date-range-picker sx={{ p: compact ? 0 : "24px", display: "flex", flexDirection: "column", gap: "16px", boxSizing: "border-box", maxWidth: "100%" }}>
      <Box sx={{ display: "flex", gap: "32px", flexWrap: "wrap", justifyContent: "center" }}>
        {Array.from({ length: count }, (_, i) => {
          const m = addMonths(first, i);
          return (
            <Box key={i} sx={{ display: "flex", flexDirection: "column", gap: "12px", ...(compact && { width: "100%" }) }}>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 28 }}>
                {i === 0 ? <AAIconButton size="small" variant="ghost" icon={ChevronLeft} aria-label={t(STR.prev)} disabled={!canPrev} onClick={() => setFirst(addMonths(first, -1))} /> : <span style={{ width: 28 }} />}
                <Typography component="h3" aria-live="polite" sx={{ m: 0, ...tx(16, 24), fontWeight: 600, color: v["text-primary"] }}>{monthName(m)}</Typography>
                {i === count - 1 ? <AAIconButton size="small" variant="ghost" icon={ChevronRight} aria-label={t(STR.next)} onClick={() => setFirst(addMonths(first, 1))} /> : <span style={{ width: 28 }} />}
              </Box>
              <AARangeCalendar month={m} today={today} value={range} onChange={update} isDateDisabled={isDateDisabled} breakpoint="mobile" showHint={false} fluid={compact} />
            </Box>
          );
        })}
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap", borderTop: `1px solid ${v["border-subtle"]}`, pt: "16px" }}>
        {nights > 0 ? (
          <Typography data-nights sx={{ ...tx(14, 20), fontWeight: 600, color: v["text-primary"] }}>
            {t(STR.nights)(nights)} · {fmt(range.start)} – {fmt(range.end)}
          </Typography>
        ) : (
          <Typography sx={{ ...tx(14, 20), fontWeight: 600, color: v["text-primary"] }}>{hint}</Typography>
        )}
        <Box sx={{ display: "flex", alignItems: "center", gap: "12px", ml: "auto" }}>
          {(range.start || range.end) && <Button variant="link" size="small" onClick={() => update({ start: null, end: null })}>{t(STR.clear)}</Button>}
          <Button variant="contained" color="primary" size="medium" disabled={!nights} onClick={apply}>{applyLabel}</Button>
        </Box>
      </Box>
    </Box>
  );
};
