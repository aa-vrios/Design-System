import React from "react";
import { Box } from "@mui/material";
import { ArrowDropUp, ArrowDropDown } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { aaFormatDelta, aaFormatNumber } from "../../lib/format";

export const STR = {
  up: { es: "sube", en: "up" },
  down: { es: "baja", en: "down" },
  flat: { es: "sin cambios", en: "no change" },
  units: {
    es: { pp: "puntos porcentuales", "%": "por ciento" },
    en: { pp: "percentage points", "%": "percent" },
  },
};

/*
 * Delta (1.29.0, familia Data; relevado de la Central de Datos de AA):
 * variación con signo, flecha y color. "+0,53 pp ▲" / "−1,25 pp ▼" / "= 0".
 *   value: número (la variación). unit: "pp" | "%" | "" (o el texto que se
 *   quiera). decimals (1). format(n): formato propio en vez de aaFormatDelta.
 *   good: "up" (subir es bueno, default) | "down" (bajar es bueno: costos,
 *   bajas) | "none" (sin juicio: todo en data-neutral).
 *   threshold: |value| ≤ threshold cuenta como "sin cambios" (0).
 *   Colores: bueno data-positive, malo data-negative, sin cambios o sin
 *   juicio data-neutral. Siempre con signo y flecha, no solo color.
 *   size: "small" 12/16 · "medium" 14/20, SemiBold, cifras tabulares.
 *   context: texto chico a continuación ("vs ago 25") en text-secondary.
 * Lector de pantalla: "sube 0,5 puntos porcentuales" (el texto visible con
 * símbolos queda oculto para no leer "más" y "menos").
 */
export const AADelta = ({ value, unit = "", decimals = 1, format, good = "up", threshold = 0, size = "small", context, sx }) => {
  const v = tokens.v;
  const { t, locale } = useLocale();
  const tx = useTextSize();
  const n = Number(value);
  // Si al redondear da 0 (0,02 con 1 decimal) cuenta como "sin cambios".
  const flat = value == null || Number.isNaN(n) || Math.abs(Number(n.toFixed(decimals))) <= threshold;
  const dir = flat ? "flat" : n > 0 ? "up" : "down";
  const tone = flat || good === "none" ? "data-neutral" : (dir === good ? "data-positive" : "data-negative");
  const shown = format ? format(n) : flat && (value == null || Number.isNaN(n)) ? "—" : aaFormatDelta(flat ? 0 : n, { unit, decimals, locale });
  const unitWord = (STR.units[locale === "en" ? "en" : "es"])[unit] ?? unit;
  const spoken = flat ? t(STR.flat) : `${t(STR[dir])} ${format ? format(Math.abs(n)) : aaFormatNumber(Math.abs(n), { decimals, locale })}${unitWord ? ` ${unitWord}` : ""}`;
  const [fs, lh] = size === "medium" ? [14, 20] : [12, 16];
  const Icon = dir === "up" ? ArrowDropUp : dir === "down" ? ArrowDropDown : null;
  return (
    <Box component="span" sx={[{ display: "inline-flex", alignItems: "center", gap: "4px", whiteSpace: "nowrap", ...tx(fs, lh) }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box component="span" sx={{ display: "inline-flex", alignItems: "center", fontWeight: 600, color: v[tone], fontVariantNumeric: "tabular-nums" }}>
        <span aria-hidden="true">{shown}</span>
        {Icon ? <Icon aria-hidden sx={{ fontSize: fs + 6, mx: "-3px" }} /> : <span aria-hidden="true" style={{ marginLeft: 2 }}>=</span>}
        <Box component="span" sx={HIDDEN}>{spoken}</Box>
      </Box>
      {context && <Box component="span" sx={{ color: v["text-secondary"] }}>{context}</Box>}
    </Box>
  );
};

const HIDDEN = { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" };
