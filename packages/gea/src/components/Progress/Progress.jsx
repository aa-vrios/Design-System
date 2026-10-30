import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import { useState, useEffect } from "react";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

export const STR = {
  completeProfile: { es: "Completa tu perfil", en: "Complete your profile" },
  uploadingPhotos: { es: "Subiendo fotos…", en: "Uploading photos…" },
  steps: {
    es: [
      { label: "Datos personales", done: true },
      { label: "Fotos del alojamiento", done: true },
      { label: "Precios y disponibilidad", done: true },
      { label: "Datos de facturación", done: false },
      { label: "Verificación de identidad", done: false },
    ],
    en: [
      { label: "Personal information", done: true },
      { label: "Listing photos", done: true },
      { label: "Pricing & availability", done: true },
      { label: "Billing information", done: false },
      { label: "Identity verification", done: false },
    ],
  },
};

/*
 * Progress Bar — master 454:454 (revisado 2026-10-15): 330 variantes =
 * Progress % (0–100, de a 10) × Breakpoint (Mobile 296 / Desktop 482) ×
 * State (Brand/Success/Warning/Error/Disabled) × Layout (Left/Center/Right).
 *   Riel: alto 8, radius 999, SIN borde (el borde 1px de la versión
 *   anterior ya no existe en el master).
 *   Brand:    riel progress-track-primary · relleno progress-primary
 *   Success/Warning/Error: riel chip-*-filled-soft-bg · relleno icon-* (600, igual que Brand)
 *   Disabled: riel action-disabled-bg · relleno text-disabled
 *   Layout: Left = el relleno crece desde la izquierda; Center = centrado
 *   (crece hacia ambos lados); Right = crece desde la derecha.
 */
export const TONES = {
  brand:    { track: tokens.v["progress-track-primary"], fill: tokens.v["progress-primary"] },
  success:  { track: tokens.v["chip-success-filled-soft-bg"], fill: tokens.v["icon-success"] },
  warning:  { track: tokens.v["chip-warning-filled-soft-bg"], fill: tokens.v["icon-warning"] },
  error:    { track: tokens.v["chip-error-filled-soft-bg"], fill: tokens.v["icon-error"] },
  disabled: { track: tokens.action.disabledBg,    fill: tokens.text.disabled },
};

export const WIDTHS = { mobile: 296, desktop: 482 };
export const JUSTIFY = { left: "flex-start", center: "center", right: "flex-end" };

export function AAProgressBar({ value = 0, tone = "brand", breakpoint = "mobile", layout = "left", width, label }) {
  const t = TONES[tone] || TONES.brand;
  const v = Math.max(0, Math.min(100, value));
  return (
    <Box
      role="progressbar"
      aria-valuenow={v}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      aria-disabled={tone === "disabled" || undefined}
      sx={{
        width: width ?? WIDTHS[breakpoint] ?? WIDTHS.mobile,
        maxWidth: "100%",
        height: 8,
        borderRadius: 999,
        backgroundColor: t.track,
        overflow: "hidden",
        display: "flex",
        justifyContent: JUSTIFY[layout] || JUSTIFY.left,
      }}
    >
      <Box sx={{ height: 8, width: `${v}%`, backgroundColor: t.fill, transition: "width 300ms ease" }} />
    </Box>
  );
}
