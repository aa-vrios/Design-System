import React from "react";
import { Box, Tooltip } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { sxList } from "./chartParts";

export const STR = {
  ok: { es: "Actualizado", en: "Updated" },
  stale: { es: "Desactualizado", en: "Out of date" },
  error: { es: "No se pudo actualizar", en: "Update failed" },
  manual: { es: "Carga manual", en: "Manual upload" },
  loading: { es: "Actualizando…", en: "Updating…" },
  today: { es: "hoy", en: "today" },
  yesterday: { es: "ayer", en: "yesterday" },
  source: { es: "Fuente", en: "Source" },
  next: { es: "Próxima actualización", en: "Next update" },
};
const TONE = {
  ok: "data-positive",
  stale: "data-warning",
  error: "data-negative",
  manual: "data-neutral",
  loading: "data-neutral",
};

/*
 * Data Freshness (1.29.0, familia Data; relevado del monitoreo de frescura
 * de la Central de Datos): de cuándo es el dato que se está mirando.
 *   updatedAt (Date), now (default: ahora), staleAfterHours (26: pasado ese
 *   tiempo se marca "Desactualizado" en data-warning), status (fuerza el
 *   estado: "ok", "stale", "error", "manual", "loading"), source (texto,
 *   ej. "CRM · 07:00"), nextUpdate (texto), variant: "inline" (punto + texto
 *   12/16, para el encabezado de un reporte) | "chip" (con fondo
 *   background-subtle, radio 999).
 *   Texto: "Actualizado hoy 07:40" / "ayer 07:40" / "21 nov 07:40". El punto
 *   de 8 lleva el color del estado; el texto queda en text-secondary
 *   (contraste AA). Con source o nextUpdate, el detalle va en un Tooltip.
 * Accesible: el estado se dice en texto (no depende del color) y el detalle
 * del tooltip también se anuncia como descripción.
 */
export const AADataFreshness = ({ updatedAt, now = new Date(), staleAfterHours = 26, status, source, nextUpdate, variant = "inline", sx }) => {
  const v = tokens.v;
  const { t, locale } = useLocale();
  const tx = useTextSize();
  const d = updatedAt ? new Date(updatedAt) : null;
  const hours = d ? (now - d) / 3600000 : Infinity;
  const st = status ?? (!d ? "manual" : hours > staleAfterHours ? "stale" : "ok");
  const loc = locale === "en" ? "en-US" : "es-AR";
  const time = d ? d.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" }) : "";
  const dayDiff = d ? Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000) : null;
  const when = !d ? "" : dayDiff === 0 ? `${t(STR.today)} ${time}` : dayDiff === 1 ? `${t(STR.yesterday)} ${time}` : `${d.toLocaleDateString(loc, { day: "numeric", month: "short" }).replace(".", "")} ${time}`;
  const label = st === "ok" || st === "stale" ? `${t(STR[st])} ${when}`.trim() : st === "manual" && d ? `${t(STR.manual)} · ${when}` : t(STR[st]);
  const detail = [source && `${t(STR.source)}: ${source}`, nextUpdate && `${t(STR.next)}: ${nextUpdate}`].filter(Boolean).join(" · ");
  const body = (
    <Box component="span" tabIndex={detail ? 0 : undefined} role="status" data-status={st}
      sx={[{ display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: "6px", ...tx(12, 16), color: v["text-secondary"], whiteSpace: "nowrap", outline: "none",
        ...(variant === "chip" && { background: v["background-subtle"], borderRadius: "999px", px: "10px", py: "4px" }),
        "&:focus-visible": { boxShadow: `0 0 0 2px ${v["border-focus"]}`, borderRadius: "999px" } }, ...sxList(sx)]}>
      <Box component="span" aria-hidden sx={{ width: 8, height: 8, borderRadius: "50%", background: v[TONE[st]], flexShrink: 0,
        ...(st === "loading" && { animation: "aa-fresh 1.2s ease-in-out infinite", "@keyframes aa-fresh": { "50%": { opacity: 0.3 } }, "@media (prefers-reduced-motion: reduce)": { animation: "none" } }) }} />
      {label}
    </Box>
  );
  return detail ? <Tooltip title={detail} describeChild enterTouchDelay={0} arrow>{body}</Tooltip> : body;
};
