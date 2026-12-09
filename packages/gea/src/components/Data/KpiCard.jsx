import React, { useId } from "react";
import { Box, Tooltip } from "@mui/material";
import { InfoOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { AAProgressBar } from "../Progress/Progress";

export const STR = {
  status: {
    exceeded: { es: "Superado", en: "Exceeded" },
    "on-track": { es: "En camino", en: "On track" },
    tight: { es: "Justo", en: "Tight" },
    "at-risk": { es: "En riesgo", en: "At risk" },
    "no-target": { es: "Sin objetivo", en: "No target" },
    manual: { es: "Carga manual", en: "Manual entry" },
  },
  noData: { es: "Sin dato", en: "No data" },
  ofTarget: { es: "del objetivo", en: "of target" },
  expected: { es: (p) => `esperado a hoy ${p} %`, en: (p) => `expected by today ${p} %` },
  definition: { es: (l) => `Qué mide: ${l}`, en: (l) => `What it measures: ${l}` },
};

// Estado → color del texto (data-*) y tono de la barra (AAProgressBar).
export const KPI_STATUS = {
  exceeded: { color: "data-positive", tone: "success" },
  "on-track": { color: "data-series-1", tone: "brand" },
  tight: { color: "data-warning", tone: "warning" },
  "at-risk": { color: "data-negative", tone: "error" },
  "no-target": { color: "data-neutral", tone: "disabled" },
  manual: { color: "data-neutral", tone: "disabled" },
};

const SIZES = {
  small: { value: [20, 28], pad: 15, gap: 8 },
  medium: { value: [28, 36], pad: 19, gap: 10 },
  large: { value: [36, 44], pad: 23, gap: 12 },
};

/*
 * KPI Card (1.29.0, familia Data; relevada de la Central de Datos de AA):
 * un indicador contra su objetivo.
 *   Encabezado: `label` 14/20 SemiBold text-secondary + `period` 12/16
 *   text-tertiary a la derecha; ⓘ con `definition` (tooltip, también con
 *   teclado y tap).
 *   Valor: `value` 20/28 (small, H5 Bold) · 28/36 (medium, H3 Bold) · 36/44 (large, H1 Bold)
 *   text-primary + `target` ("/ 65 %") 14/20 text-secondary + `percent`
 *   ("74 %") 14/20 SemiBold en el color del estado.
 *   Barra: AAProgressBar a todo el ancho con `progress` (0–100) y el
 *   marcador `expected` (esperado a hoy). Sin objetivo o carga manual: riel
 *   punteado.
 *   Pie: estado ("Superado", "En camino", "Justo", "En riesgo", "Sin
 *   objetivo", "Carga manual") 12/16 SemiBold en data-positive / data-series-1
 *   / data-warning / data-negative / data-neutral + `note` 12/16
 *   text-secondary. El estado va siempre en texto, no solo en color.
 * Contenedor: background-surface, borde border-subtle, radius 16.
 * value vacío (null/undefined/"") muestra "—" y se lee "Sin dato".
 */
export const AAKpiCard = ({
  label,
  period,
  value,
  target,
  percent,
  progress,
  expected,
  status = "on-track",
  statusLabel,
  note,
  definition,
  size = "medium",
  sx,
}) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const id = useId();
  const s = SIZES[size] ?? SIZES.medium;
  const st = KPI_STATUS[status] ?? KPI_STATUS["on-track"];
  const color = v[st.color];
  const empty = value == null || value === "";
  const pending = status === "manual" || status === "no-target" || progress == null;
  const stLabel = statusLabel ?? t(STR.status[status] ?? STR.status["on-track"]);
  return (
    <Box
      role="group"
      aria-labelledby={`${id}-l`}
      sx={[{
        background: v["background-surface"], border: `1px solid ${v["border-subtle"]}`, borderRadius: "16px",
        p: `${s.pad}px`, display: "flex", flexDirection: "column", gap: `${s.gap}px`, boxSizing: "border-box", minWidth: 0,
      }, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      <Box sx={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
        <Box id={`${id}-l`} sx={{ ...tx(14, 20), fontWeight: 600, color: v["text-secondary"], flex: 1, minWidth: 0 }}>
          {label}
          {definition && (
            <Tooltip title={definition} enterTouchDelay={0} leaveTouchDelay={4000} arrow>
              <Box component="button" type="button" aria-label={t(STR.definition)(label)}
                sx={{ all: "unset", cursor: "help", display: "inline-flex", verticalAlign: "-3px", ml: "4px", color: v["icon-secondary"], borderRadius: "50%",
                  "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "2px" } }}>
                <InfoOutlined sx={{ fontSize: 16 }} />
              </Box>
            </Tooltip>
          )}
        </Box>
        {period && <Box sx={{ ...tx(12, 16), color: v["text-tertiary"], flexShrink: 0, pt: "2px" }}>{period}</Box>}
      </Box>
      <Box sx={{ display: "flex", alignItems: "baseline", gap: "8px", flexWrap: "wrap" }}>
        <Box sx={{ ...tx(...s.value), fontWeight: 700, color: v["text-primary"], fontVariantNumeric: "tabular-nums" }}>
          {empty ? <span aria-label={t(STR.noData)}>—</span> : value}
        </Box>
        {target != null && <Box sx={{ ...tx(14, 20), color: v["text-secondary"] }}>/ {target}</Box>}
        {percent != null && (
          <Box sx={{ ...tx(14, 20), fontWeight: 600, color, ml: "auto", fontVariantNumeric: "tabular-nums" }}>
            {percent}<Box component="span" sx={HIDDEN}> {t(STR.ofTarget)}</Box>
          </Box>
        )}
      </Box>
      <AAProgressBar
        width="100%"
        value={progress ?? 0}
        tone={st.tone}
        pending={pending}
        marker={pending ? undefined : expected}
        markerLabel={expected != null && !pending ? t(STR.expected)(Math.round(expected)) : pending ? stLabel : undefined}
        label={label}
      />
      <Box sx={{ ...tx(12, 16), color: v["text-secondary"] }}>
        <Box component="span" sx={{ fontWeight: 600, color }}>{stLabel}</Box>
        {note && <> · {note}</>}
      </Box>
    </Box>
  );
};

const HIDDEN = { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" };
