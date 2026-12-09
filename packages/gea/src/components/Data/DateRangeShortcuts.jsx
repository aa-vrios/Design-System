import React, { useId, useRef, useState } from "react";
import { Box, Button, Popover } from "@mui/material";
import { CalendarMonthOutlined, ChevronLeft, ChevronRight, ExpandMore } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { AARangeCalendar } from "../Calendar/Calendar";
import { AAIconButton } from "../IconButton/IconButton";
import { AADrawer } from "../Drawer/Drawer";
import { sxList } from "./chartParts";

export const STR = {
  label: { es: "Período", en: "Period" },
  apply: { es: "Aplicar", en: "Apply" },
  cancel: { es: "Cancelar", en: "Cancel" },
  shortcuts: { es: "Atajos", en: "Shortcuts" },
  prev: { es: "Mes anterior", en: "Previous month" },
  next: { es: "Mes siguiente", en: "Next month" },
  pick: { es: "Elegí el inicio y el fin", en: "Pick start and end" },
  days: { es: (n) => (n === 1 ? "1 día" : `${n} días`), en: (n) => (n === 1 ? "1 day" : `${n} days`) },
  presets: {
    es: { today: "Hoy", yesterday: "Ayer", last7: "Últimos 7 días", last30: "Últimos 30 días", thisMonth: "Este mes", lastMonth: "Mes pasado", thisQuarter: "Este trimestre", ytd: "Año a la fecha" },
    en: { today: "Today", yesterday: "Yesterday", last7: "Last 7 days", last30: "Last 30 days", thisMonth: "This month", lastMonth: "Last month", thisQuarter: "This quarter", ytd: "Year to date" },
  },
};

const day = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, 1);
const same = (a, b) => a && b && day(a).getTime() === day(b).getTime();

// Rangos de los atajos, relativos a `today`.
export const dataRangePresets = (today = new Date()) => {
  const t = day(today);
  const q = Math.floor(t.getMonth() / 3) * 3;
  return {
    today: { start: t, end: t },
    yesterday: { start: addDays(t, -1), end: addDays(t, -1) },
    last7: { start: addDays(t, -6), end: t },
    last30: { start: addDays(t, -29), end: t },
    thisMonth: { start: new Date(t.getFullYear(), t.getMonth(), 1), end: t },
    lastMonth: { start: new Date(t.getFullYear(), t.getMonth() - 1, 1), end: new Date(t.getFullYear(), t.getMonth(), 0) },
    thisQuarter: { start: new Date(t.getFullYear(), q, 1), end: t },
    ytd: { start: new Date(t.getFullYear(), 0, 1), end: t },
  };
};

/*
 * Date Range con atajos (1.29.0, familia Data; relevado de los filtros de la
 * Central de Datos): elegir el período de un reporte. A diferencia de
 * AADateRangePicker (reservas, hacia adelante), mira hacia atrás: los días
 * después de `maxDate` (hoy) no se pueden elegir.
 *   value { start, end } (Date), onChange(range) al aplicar, presets
 *   (claves de dataRangePresets: today, yesterday, last7, last30,
 *   thisMonth, lastMonth, thisQuarter, ytd; default: las ocho), today,
 *   maxDate, minDate, label (visible arriba del campo, "Período"),
 *   breakpoint ("desktop": popover con atajos a la izquierda y dos meses;
 *   "mobile": hoja desde abajo con los atajos como chips y un mes).
 *   Campo: alto 40, borde border-default, radio 8, ícono calendar_month,
 *   texto 14/20 ("Últimos 7 días" si coincide con un atajo, si no
 *   "1 nov – 26 nov 2026") y flecha. Atajos: lista 14/20, el elegido en
 *   brand-primary-subtle y SemiBold. Pie: "7 días · 20 nov – 26 nov" +
 *   Cancelar / Aplicar.
 * Accesible: el campo es un botón con aria-haspopup="dialog" y el período
 * en su nombre; los atajos son botones con aria-pressed.
 */
export const AADateRangeShortcuts = ({ value, onChange, presets = ["today", "yesterday", "last7", "last30", "thisMonth", "lastMonth", "thisQuarter", "ytd"], today = new Date(), maxDate, minDate, label, breakpoint = "desktop", sx }) => {
  const v = tokens.v;
  const { t, locale } = useLocale();
  const tx = useTextSize();
  const id = useId();
  const anchor = useRef(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(value ?? { start: null, end: null });
  const [first, setFirst] = useState(() => addMonths(day(today), -1));
  const max = day(maxDate ?? today);
  const all = dataRangePresets(today);
  const names = t(STR.presets);
  const mobile = breakpoint === "mobile";
  const loc = locale === "en" ? "en-US" : "es-AR";
  const fmt = (d, year) => d.toLocaleDateString(loc, { day: "numeric", month: "short", ...(year && { year: "numeric" }) }).replace(/\./g, "").replace(" de ", " ");
  const matchKey = (r) => presets.find((k) => r?.start && r?.end && same(all[k].start, r.start) && same(all[k].end, r.end));
  const text = (r) => { if (!r?.start) return t(STR.pick); const k = matchKey(r); if (k) return names[k]; return r.end && !same(r.start, r.end) ? `${fmt(r.start)} – ${fmt(r.end, true)}` : fmt(r.start, true); };
  const days = draft.start && draft.end ? Math.round((day(draft.end) - day(draft.start)) / 86400000) + 1 : 0;
  const openIt = () => { setDraft(value ?? { start: null, end: null }); setFirst(addMonths(day(value?.end ?? today), mobile ? 0 : -1)); setOpen(true); };
  const close = () => { setOpen(false); anchor.current?.focus(); };
  const apply = () => { if (draft.start) onChange?.({ start: draft.start, end: draft.end ?? draft.start }); close(); };
  const disabled = (d) => day(d) > max || (minDate && day(d) < day(minDate));
  const choose = (k) => { setDraft(all[k]); setFirst(addMonths(all[k].end, mobile ? 0 : -1)); };
  const current = matchKey(draft);
  const count = mobile ? 1 : 2;
  const canNext = addMonths(first, count) <= new Date(max.getFullYear(), max.getMonth(), 1);

  const shortcuts = (
    <Box role="group" aria-label={t(STR.shortcuts)} sx={mobile ? { display: "flex", gap: "8px", overflowX: "auto", pb: "4px" } : { display: "flex", flexDirection: "column", gap: "2px", width: 176, pr: "16px", borderRight: `1px solid ${v["border-subtle"]}` }}>
      {presets.map((k) => {
        const on = current === k;
        return (
          <Box key={k} component="button" type="button" aria-pressed={on} onClick={() => choose(k)}
            sx={{ textAlign: "left", border: mobile ? `1px solid ${on ? v["button-outline-border"] : v["border-default"]}` : 0, borderRadius: mobile ? "999px" : "6px", px: "12px", py: mobile ? "6px" : "8px", flexShrink: 0, whiteSpace: "nowrap",
              background: on ? v["brand-primary-subtle"] : "transparent", color: on ? v["button-outline-text"] : v["text-primary"], fontFamily: "inherit", ...tx(14, 20), fontWeight: on ? 600 : 400, cursor: "pointer",
              "&:hover": { background: on ? v["brand-primary-subtle"] : v["button-ghost-hover"] }, "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "1px" } }}>
            {names[k]}
          </Box>
        );
      })}
    </Box>
  );
  const monthName = (d) => { const s = d.toLocaleDateString(loc, { month: "long", year: "numeric" }).replace(" de ", " "); return s.charAt(0).toUpperCase() + s.slice(1); };
  const calendars = (
    <Box sx={{ display: "flex", gap: "24px", flexWrap: "wrap", justifyContent: "center" }}>
      {Array.from({ length: count }, (_, i) => {
        const m = addMonths(first, i);
        return (
          <Box key={i} sx={{ display: "flex", flexDirection: "column", gap: "12px", ...(mobile && { width: "100%" }) }}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 28 }}>
              {i === 0 ? <AAIconButton size="small" variant="ghost" icon={ChevronLeft} aria-label={t(STR.prev)} onClick={() => setFirst(addMonths(first, -1))} /> : <span style={{ width: 28 }} />}
              <Box component="h3" aria-live="polite" sx={{ m: 0, ...tx(16, 24), fontWeight: 600, color: v["text-primary"] }}>{monthName(m)}</Box>
              {i === count - 1 ? <AAIconButton size="small" variant="ghost" icon={ChevronRight} aria-label={t(STR.next)} disabled={!canNext} onClick={() => setFirst(addMonths(first, 1))} /> : <span style={{ width: 28 }} />}
            </Box>
            <AARangeCalendar month={m} today={max} value={draft} onChange={setDraft} isDateDisabled={disabled} breakpoint="mobile" showHint={false} fluid={mobile} />
          </Box>
        );
      })}
    </Box>
  );
  const footer = (
    <Box sx={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", borderTop: `1px solid ${v["border-subtle"]}`, pt: "16px" }}>
      <Box sx={{ ...tx(14, 20), fontWeight: 600, color: v["text-primary"] }}>{days ? `${t(STR.days)(days)} · ${fmt(draft.start)} – ${fmt(draft.end)}` : t(STR.pick)}</Box>
      <Box sx={{ display: "flex", gap: "8px", ml: "auto" }}>
        <Button variant="text" size="medium" onClick={close}>{t(STR.cancel)}</Button>
        <Button variant="contained" size="medium" disabled={!draft.start} onClick={apply}>{t(STR.apply)}</Button>
      </Box>
    </Box>
  );
  const panel = mobile
    ? <Box sx={{ display: "flex", flexDirection: "column", gap: "16px" }}>{shortcuts}{calendars}{footer}</Box>
    : <Box role="dialog" aria-labelledby={`${id}-l`} sx={{ p: "24px", display: "flex", flexDirection: "column", gap: "16px" }}><Box sx={{ display: "flex", gap: "16px" }}>{shortcuts}{calendars}</Box>{footer}</Box>;

  return (
    <Box sx={[{ display: "inline-flex", flexDirection: "column", gap: "4px", minWidth: 0 }, ...sxList(sx)]}>
      <Box component="span" id={`${id}-l`} sx={{ ...tx(12, 16), fontWeight: 600, color: v["text-secondary"] }}>{label ?? t(STR.label)}</Box>
      <Box component="button" type="button" ref={anchor} aria-haspopup="dialog" aria-expanded={open} aria-labelledby={`${id}-l ${id}-v`} onClick={openIt}
        sx={{ height: 40, display: "inline-flex", alignItems: "center", gap: "8px", px: "12px", border: `1px solid ${v["border-default"]}`, borderRadius: "8px", background: v["background-surface"], color: v["text-primary"], fontFamily: "inherit", cursor: "pointer", minWidth: 0,
          "&:hover": { borderColor: v["button-outline-border"] }, "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "2px" } }}>
        <CalendarMonthOutlined aria-hidden sx={{ fontSize: 20, color: v["icon-secondary"] }} />
        <Box component="span" id={`${id}-v`} sx={{ ...tx(14, 20), whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{text(value)}</Box>
        <ExpandMore aria-hidden sx={{ fontSize: 20, color: v["icon-secondary"], ml: "auto" }} />
      </Box>
      {mobile ? (
        <AADrawer open={open} onClose={close} anchor="bottom" breakpoint="mobile" title={label ?? t(STR.label)}>{panel}</AADrawer>
      ) : (
        <Popover open={open} anchorEl={anchor.current} onClose={close} anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
          slotProps={{ paper: { sx: { borderRadius: "16px", mt: "8px", boxShadow: "0 12px 40px rgba(20,20,20,0.18)", backgroundImage: "none" } } }}>
          {panel}
        </Popover>
      )}
    </Box>
  );
};
