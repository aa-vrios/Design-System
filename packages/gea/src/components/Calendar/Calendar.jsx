import React from "react";
import { useState } from "react";
import { Stack, Typography } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useComfortable } from "../../lib/Density";

export const STR = {
  states: {
    es: [["day", "Día"], ["past", "Día pasado"], ["locked", "Bloqueado"], ["today", "Hoy"], ["free", "Libre"], ["busy", "Ocupado"]],
    en: [["day", "Day"], ["past", "Past day"], ["locked", "Locked"], ["today", "Today"], ["free", "Free"], ["busy", "Busy"]],
  },
  rangeHint: {
    es: "Elige el día de entrada y después el de salida.",
    en: "Pick the check-in day, then the check-out day.",
  },
  clear: { es: "Limpiar", en: "Clear" },
};

export const WEEKDAY_LABELS = {
  es: ["Lu", "Ma", "Mi", "Ju", "Vi", "Sa", "Do"],
  en: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
};
export const WEEKDAYS = WEEKDAY_LABELS.es;

// ── Fechas ──────────────────────────────────────────────────────────────
const toDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a, b) => !!a && !!b && toDay(a).getTime() === toDay(b).getTime();
const isBefore = (a, b) => toDay(a).getTime() < toDay(b).getTime();
const dateLabel = (d, locale) =>
  d.toLocaleDateString(locale === "en" ? "en-US" : "es-AR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

// Celdas del mes empezando el lunes (como el master): null = hueco antes
// del día 1 o después del último, completando semanas de 7.
export const monthCells = (month) => {
  const y = month.getFullYear();
  const m = month.getMonth();
  const offset = (new Date(y, m, 1).getDay() + 6) % 7;
  const days = new Date(y, m + 1, 0).getDate();
  const cells = Array(offset).fill(null).concat(Array.from({ length: days }, (_, i) => new Date(y, m, i + 1)));
  while (cells.length % 7) cells.push(null);
  return cells;
};

// Calendar Panel — nodos 143:7878 (la celda) y 143:7905 (el panel).
// Estados de día: Past day (transparente + borde gris), Locked (fill gris),
// Today (info), Free (success), Busy (error), Day/Empty.
export const CELL_STYLES = {
  day:    { bg: "transparent", color: tokens.text.primary, border: "transparent" },
  empty:  { bg: "transparent", color: "transparent", border: "transparent" },
  past:   { bg: "transparent", color: tokens.text.disabled, border: tokens.border.default },
  // Fondos y números = variables del master 143:7878 (Calendar Day,
  // revisión de Marco 2026-11-18: fondo Ghost hover del tono y número en el
  // texto Outline del tono).
  locked: { bg: tokens.v["action-disabled-bg"], color: tokens.text.disabled, border: tokens.v["action-disabled-bg"] },
  today:  { bg: tokens.v["button-ghost-info-hover"], color: tokens.v["button-outline-info-text"], border: "transparent" },
  free:   { bg: tokens.v["button-ghost-success-hover"], color: tokens.v["button-outline-success-text"], border: "transparent" },
  busy:   { bg: tokens.v["button-ghost-error-hover"], color: tokens.v["button-outline-error-text"], border: "transparent" },
};

/* Al seleccionar, el fill usa el primary del tono del día — no el brand:
   libre → success, ocupado → error, hoy → info; solo el día neutro usa brand */
// Revisión 2026-10-21 (contraste en light y dark): fondo sólido del botón
// Primary del tono con text-inverse, como el master (Selected =
// button-primary-active). Antes: 500/600 con blanco fijo, que no llegaba a
// 4,5:1 y en dark quedaba blanco sobre un tono claro.
export const SELECTED_FILL = {
  day:   tokens.v["button-primary-active"],
  free:  tokens.v["button-primary-success-bg"],
  busy:  tokens.v["button-primary-error-bg"],
  today: tokens.v["button-primary-info-bg"],
};

// Celda del panel: 28px mobile / 52px desktop, número Bold 10 / 16
// (textos reales de 143:7878). Con onClick es un <button>; sin onClick
// (días pasados o bloqueados) es un <div>, porque no hay nada que operar.
export const DayCell = ({ day, status = "day", size = 48, onClick, selected, fluid = false, ariaLabel }) => {
  const comfortable = useComfortable(); // comfortable (1.28.7): texto mínimo 14/20.
  const fill = SELECTED_FILL[status] ?? SELECTED_FILL.day;
  const s = selected ? { bg: fill, color: tokens.v["text-inverse"], border: fill } : CELL_STYLES[status];
  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      aria-pressed={onClick ? !!selected : undefined}
      aria-label={ariaLabel}
      className={fluid ? "aa-cal-cell" : undefined}
      style={{
        ...(fluid ? {} : { width: size, height: size, fontSize: size >= 40 ? 16 : comfortable ? 14 : 12 }),
        borderRadius: tokens.radius.xs,
        border: `1px solid ${s.border}`,
        background: s.bg,
        color: s.color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 0,
        fontWeight: 700,
        cursor: onClick ? "pointer" : "default",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      }}
    >
      {day}
    </Tag>
  );
};

/**
 * AAAvailabilityCalendar — Calendar Panel (143:7905): disponibilidad de una
 * propiedad mes a mes. Sin header ni flechas, igual que el master: el mes
 * lo decide quien lo usa (`month`).
 *
 * Gaps del master: desktop 52px con ~20px entre columnas y filas (482 =
 * 7×52 + 6×19.7); mobile 28px en 224 de ancho (columnas a ~4,7, semanas a
 * 12). En pantallas ≤640px las celdas se
 * vuelven fluidas para que el mes entre sin scroll horizontal.
 *
 * @prop {Date} month  cualquier día del mes a mostrar (default: hoy)
 * @prop {Date} today  referencia para "Hoy" y días pasados (default: hoy)
 * @prop {(date: Date) => "day"|"free"|"busy"|"locked"|"today"|"past"|undefined} getDayStatus
 *        estado de cada día; si devuelve undefined se usa past/today/day
 * @prop {Date|null} value / defaultValue  día seleccionado
 * @prop {(date: Date|null) => void} onChange
 * @prop {"desktop"|"mobile"} breakpoint
 */
export const AAAvailabilityCalendar = ({
  month = new Date(),
  today = new Date(),
  getDayStatus,
  value,
  defaultValue = null,
  onChange,
  breakpoint = "desktop",
}) => {
  const { locale } = useLocale();
  const [inner, setInner] = useState(defaultValue);
  const selected = value !== undefined ? value : inner;
  const desktop = breakpoint === "desktop";
  const size = desktop ? 52 : 28;
  // Master 143:7905 (2026-11-18): mobile de 224 de ancho (28 × 7 con las
  // columnas repartidas, ~4,7 px) y 12 entre semanas; desktop ~20 en ambos.
  const colGap = desktop ? 20 : 28 / 6;
  const rowGap = desktop ? 20 : 12;
  // comfortable (1.28.7): días y días de la semana en 14 como mínimo.
  const comfortable = useComfortable();
  const minFs = comfortable ? 14 : 0;
  const statusOf = (d) => getDayStatus?.(d) ?? (sameDay(d, today) ? "today" : isBefore(d, today) ? "past" : "day");
  const pick = (d) => {
    const next = sameDay(selected, d) ? null : d;
    if (value === undefined) setInner(next);
    onChange?.(next);
  };
  return (
    <div className="aa-cal" style={{ "--cell": `${size}px`, "--colgap": `${colGap}px`, "--rowgap": `${rowGap}px`, "--cellfs": `${desktop ? 16 : Math.max(12, minFs)}px`, "--wdfs": `${desktop ? 16 : Math.max(12, minFs)}px`, "--minfs": `${minFs}px` }}>
      <style>{`
        .aa-cal { display: block; width: 100%; max-width: calc(var(--cell) * 7 + var(--colgap) * 6); }
        .aa-cal .aa-cal-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); column-gap: var(--colgap); row-gap: var(--rowgap); }
        .aa-cal .aa-cal-cell { width: 100%; max-width: var(--cell); aspect-ratio: 1; font-size: var(--cellfs); }
        .aa-cal .aa-cal-wd { font-size: var(--wdfs) !important; }
        @media (max-width: 640px) {
          .aa-cal { --colgap: 12px !important; --rowgap: 12px !important; max-width: none; }
          .aa-cal .aa-cal-cell { max-width: none; font-size: max(13px, var(--minfs)); }
          .aa-cal .aa-cal-wd { font-size: max(12px, var(--minfs)) !important; }
        }
      `}</style>
      <div className="aa-cal-grid" style={{ marginBottom: rowGap }} aria-hidden="true">
        {WEEKDAY_LABELS[locale].map((d) => (
          // Días de la semana: Bold, brand-primary (143:7905)
          <Typography key={d} align="center" className="aa-cal-wd" sx={{ color: tokens.v["button-outline-text"], fontWeight: 700 }}>
            {d}
          </Typography>
        ))}
      </div>
      <div className="aa-cal-grid">
        {monthCells(month).map((d, i) => {
          if (!d) return <div key={i} />;
          const status = statusOf(d);
          const blocked = status === "past" || status === "locked";
          return (
            <DayCell
              key={i}
              day={d.getDate()}
              status={status}
              fluid
              selected={sameDay(selected, d)}
              ariaLabel={dateLabel(d, locale)}
              onClick={blocked ? undefined : () => pick(d)}
            />
          );
        })}
      </div>
    </div>
  );
};

// Selector de rango (check-in/check-out) — nodo 758:8580 ("Calendar_Base")
// y 758:8609. El día ancla (Selected, o Left/Right en los extremos) es un
// círculo sólido brand.active con texto blanco; entre dos anclas el rango
// se pinta con una "pista" brand.light redondeada del lado de afuera y
// recta del lado de adentro, con el día encima transparente y texto
// brand.deep. Default = texto brand.border; Hover = círculo brand.soft y
// texto brand.main. "Selected sharp left/right": el corte de fila de la
// grilla redondea la pista sin ser el día ancla.
export const RangeDayCell = ({ day, size = 52, fluid = false, isAnchor, roundLeft, roundRight, isInRange, isHovered, disabled, onClick, onMouseEnter, onMouseLeave, ariaLabel }) => {
  const comfortable = useComfortable(); // comfortable (1.28.7): texto mínimo 14/20.
  const isSingle = isAnchor && roundLeft && roundRight;
  const showTrack = isInRange && !isSingle;
  const trackRadius = `${roundLeft ? 999 : 0}px ${roundRight ? 999 : 0}px ${roundRight ? 999 : 0}px ${roundLeft ? 999 : 0}px`;
  return (
    // fluid: la columna es más ancha que el día; el día va centrado y la pista
    // llena la columna (continua entre días) salvo del lado redondeado, donde
    // arranca en el borde del círculo.
    <div style={{ position: "relative", width: fluid ? "100%" : size, height: size, flexShrink: 0, display: fluid ? "flex" : undefined, justifyContent: "center" }}>
      {showTrack && <div style={{ position: "absolute", top: 0, bottom: 0, left: fluid && roundLeft ? `calc(50% - ${size / 2}px)` : 0, right: fluid && roundRight ? `calc(50% - ${size / 2}px)` : 0, background: tokens.v["brand-primary-subtle"], borderRadius: trackRadius }} />}
      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        aria-label={ariaLabel}
        aria-pressed={!!isInRange}
        style={{
          position: "relative",
          width: size,
          height: size,
          borderRadius: "50%",
          border: "none",
          padding: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: size >= 52 ? 16 : comfortable ? 14 : 12,
          lineHeight: size >= 52 ? "24px" : "20px",
          fontWeight: 700,
          cursor: disabled ? "not-allowed" : "pointer",
          background: isAnchor ? tokens.v["button-primary-active"] : isHovered && !isInRange ? tokens.brand.soft : "transparent",
          color: disabled ? tokens.text.disabled
            : isAnchor ? tokens.v["text-inverse"]
            : tokens.v["button-outline-text"],
        }}
      >
        {day}
      </button>
    </div>
  );
};

/**
 * AARangeCalendar — Calendar (758:8609): elegir entrada y salida.
 * Celdas 52px (desktop) / 40px (mobile), sin gap entre columnas (la pista
 * del rango es continua) y 8px entre semanas.
 *
 * @prop {Date} month  cualquier día del mes a mostrar (default: hoy)
 * @prop {Date} today  referencia para deshabilitar días pasados
 * @prop {{start: Date|null, end: Date|null}} value / defaultValue
 * @prop {(range: {start: Date|null, end: Date|null}) => void} onChange
 * @prop {(date: Date) => boolean} isDateDisabled  default: días pasados
 * @prop {"desktop"|"mobile"} breakpoint
 * @prop {boolean} showHint  texto de ayuda + "Limpiar" debajo
 * @prop {boolean} fluid  ocupa el ancho del contenedor y reparte los días
 *   como el Calendar del master al estirarlo (primero y último contra los
 *   bordes, mismo espacio entre días). Lo usa el Date Range Picker en mobile.
 */
export const AARangeCalendar = ({
  month = new Date(),
  today = new Date(),
  value,
  defaultValue = { start: null, end: null },
  onChange,
  isDateDisabled,
  breakpoint = "desktop",
  showHint = true,
  fluid = false,
}) => {
  const comfortable = useComfortable(); // comfortable (1.28.7): texto mínimo 14/20.
  const { locale, t } = useLocale();
  const [inner, setInner] = useState(defaultValue);
  const range = value !== undefined ? value : inner;
  const [hovered, setHovered] = useState(null);
  const desktop = breakpoint === "desktop";
  const size = desktop ? 52 : 40;
  const disabledFor = (d) => (isDateDisabled ? isDateDisabled(d) : isBefore(d, today));
  const update = (next) => {
    if (value === undefined) setInner(next);
    onChange?.(next);
  };
  const handleClick = (d) => {
    const { start, end } = range;
    if (!start || (start && end)) return update({ start: d, end: null });
    return update(isBefore(d, start) ? { start: d, end: start } : { start, end: d });
  };
  // Sin segundo click el extremo es el día con hover (vista previa) o el
  // propio inicio, así el día recién elegido siempre se ve como ancla.
  const start = range.start;
  const previewEnd = range.end ?? (start ? hovered ?? start : null);
  const lo = start ? Math.min(toDay(start).getTime(), toDay(previewEnd).getTime()) : null;
  const hi = start ? Math.max(toDay(start).getTime(), toDay(previewEnd).getTime()) : null;
  const cells = monthCells(month);

  return (
    <Stack spacing={1.5} sx={{ width: fluid ? "100%" : size * 7 }}>
      <div className={fluid ? "aa-cal-range aa-cal-range-fluid" : "aa-cal-range"} style={{ "--cell": `${size}px` }}>
        <style>{`
          .aa-cal-range { display: block; width: calc(var(--cell) * 7); }
          .aa-cal-range .aa-cal-range-grid { display: grid; grid-template-columns: repeat(7, var(--cell)); column-gap: 0; row-gap: 8px; }
          /* fluid: 7 columnas iguales con el centro del primer y del último día
             a media celda del borde (space-between del master). Margen
             negativo = 7·celda/12 − ancho/12. */
          .aa-cal-range.aa-cal-range-fluid { width: 100%; }
          .aa-cal-range.aa-cal-range-fluid .aa-cal-range-grid { grid-template-columns: repeat(7, 1fr); margin-inline: calc(var(--cell) * 7 / 12 - 8.3333%); }
        `}</style>
        <div className="aa-cal-range-grid" style={{ marginBottom: 8 }} aria-hidden="true">
          {WEEKDAY_LABELS[locale].map((d) => (
            // Días de la semana: Bold 12/16, text-disabled (758:8609)
            <Typography key={d} align="center" sx={{ color: tokens.text.disabled, fontWeight: 700, fontSize: desktop ? 16 : comfortable ? 14 : 12 }}>
              {d}
            </Typography>
          ))}
        </div>
        <div className="aa-cal-range-grid">
          {cells.map((d, i) => {
            if (!d) return <div key={i} />;
            const time = toDay(d).getTime();
            const disabled = disabledFor(d);
            const isInRange = lo !== null && time >= lo && time <= hi;
            const col = i % 7;
            return (
              <RangeDayCell
                key={i}
                day={d.getDate()}
                size={size}
                fluid={fluid}
                disabled={disabled}
                isAnchor={time === lo || time === hi}
                roundLeft={time === lo || (isInRange && col === 0)}
                roundRight={time === hi || (isInRange && col === 6)}
                isInRange={isInRange}
                isHovered={sameDay(hovered, d)}
                ariaLabel={dateLabel(d, locale)}
                onClick={() => !disabled && handleClick(d)}
                onMouseEnter={() => setHovered(d)}
                onMouseLeave={() => setHovered(null)}
              />
            );
          })}
        </div>
      </div>
      {showHint && (
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>{t(STR.rangeHint)}</Typography>
          {(range.start || range.end) && (
            <Typography
              component="button"
              onClick={() => update({ start: null, end: null })}
              variant="caption"
              sx={{ color: tokens.v["button-outline-text"], fontWeight: 600, background: "none", border: "none", cursor: "pointer", p: 0 }}
            >
              {t(STR.clear)}
            </Typography>
          )}
        </Stack>
      )}
    </Stack>
  );
};

// ── Demo del master ─────────────────────────────────────────────────────
// Mismo mes que el Figma: julio 2025 (el 1 cae martes), hoy = 4.
export const DEMO_MONTH = new Date(2025, 6, 1);
export const DEMO_TODAY = new Date(2025, 6, 4);
const DEMO_STATUS = { 5: "busy", 6: "busy", 7: "free", 8: "free", 9: "free", 10: "locked", 11: "locked", 12: "free", 13: "free", 25: "free", 26: "free", 27: "free", 28: "free", 29: "free", 30: "free", 31: "free" };
export const demoDayStatus = (d) => DEMO_STATUS[d.getDate()] ?? (d.getDate() >= 14 && d.getDate() <= 24 ? "busy" : undefined);

// Compatibilidad con las historias y Select: el mes del master.
export const MonthGrid = ({ size = 52 }) => (
  <AAAvailabilityCalendar month={DEMO_MONTH} today={DEMO_TODAY} getDayStatus={demoDayStatus} breakpoint={size >= 40 ? "desktop" : "mobile"} />
);
export const RangeMonthGrid = ({ size = 52 }) => (
  <AARangeCalendar
    month={DEMO_MONTH}
    today={DEMO_TODAY}
    isDateDisabled={(d) => isBefore(d, DEMO_TODAY) || demoDayStatus(d) === "locked"}
    breakpoint={size >= 52 ? "desktop" : "mobile"}
  />
);
