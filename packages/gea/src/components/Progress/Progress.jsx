import React from "react";
import { Box } from "@mui/material";
import { keyframes } from "@mui/material/styles";
import { varTokens as tokens } from "../../theme";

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
  // inverse (1.28.5): sobre la barra de marca del Header (Design=New).
  inverse:  { track: tokens.v["bg-transparent-clear-primary"], fill: tokens.v["inverse-text"] },
};

export const WIDTHS = { mobile: 296, desktop: 482 };
export const JUSTIFY = { left: "flex-start", center: "center", right: "flex-end" };

// marker (1.29.0, familia Data): marca vertical de "esperado a hoy" (0–100)
// sobre el riel, color data-target, 2 × 16 centrada; `markerLabel` se suma
// al texto que lee el lector de pantalla. pending: sin dato todavía (carga
// manual, sin objetivo): riel punteado data-grid y sin relleno. Sin estas
// props la barra es la misma de siempre.
// buffer (1.29.0, LinearProgress "buffer" de MUI): segunda capa con lo
// ya cargado (relleno del tono al 30 %) detrás del avance. indeterminate:
// carga sin porcentaje, un tramo del 30 % que recorre el riel (sin
// animación con prefers-reduced-motion: queda quieto al inicio) y sin
// aria-valuenow.
const slide = keyframes`0%{transform:translateX(-100%)}100%{transform:translateX(340%)}`;
export function AAProgressBar({ value = 0, tone = "brand", breakpoint = "mobile", layout = "left", width, label, marker, markerLabel, pending = false, buffer, indeterminate = false }) {
  const t = TONES[tone] || TONES.brand;
  const v = Math.max(0, Math.min(100, value));
  if (buffer != null || indeterminate) {
    const b = buffer != null ? Math.max(v, Math.min(100, buffer)) : null;
    return (
      <Box role="progressbar" aria-valuenow={indeterminate ? undefined : v} aria-valuemin={0} aria-valuemax={100} aria-label={label} aria-busy={indeterminate || undefined}
        sx={{ position: "relative", width: width ?? WIDTHS[breakpoint] ?? WIDTHS.mobile, maxWidth: "100%", height: 8, borderRadius: 999, backgroundColor: t.track, overflow: "hidden" }}>
        {indeterminate ? (
          <Box data-indeterminate sx={{ position: "absolute", top: 0, bottom: 0, left: 0, width: "30%", borderRadius: 999, backgroundColor: t.fill, animation: `${slide} 1.4s ease-in-out infinite`, "@media (prefers-reduced-motion: reduce)": { animation: "none" } }} />
        ) : (
          <>
            <Box data-buffer sx={{ position: "absolute", top: 0, bottom: 0, left: 0, width: `${b}%`, backgroundColor: t.fill, opacity: 0.3, transition: "width 300ms ease", "@media (prefers-reduced-motion: reduce)": { transition: "none" } }} />
            <Box sx={{ position: "absolute", top: 0, bottom: 0, left: 0, width: `${v}%`, backgroundColor: t.fill, transition: "width 300ms ease", "@media (prefers-reduced-motion: reduce)": { transition: "none" } }} />
          </>
        )}
      </Box>
    );
  }
  if (marker != null || pending) {
    const m = marker != null ? Math.max(0, Math.min(100, marker)) : null;
    return (
      <Box
        role="progressbar"
        aria-valuenow={pending ? undefined : v}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
        aria-valuetext={pending ? markerLabel ?? "Sin dato" : `${Math.round(v)} %${markerLabel ? ` · ${markerLabel}` : ""}`}
        sx={{ position: "relative", width: width ?? WIDTHS[breakpoint] ?? WIDTHS.mobile, maxWidth: "100%", height: 16, display: "flex", alignItems: "center" }}
      >
        {pending ? (
          <Box sx={{ width: "100%", height: 0, borderTop: `2px dashed ${tokens.v["data-grid"]}` }} />
        ) : (
          <Box sx={{ width: "100%", height: 8, borderRadius: 999, backgroundColor: t.track, overflow: "hidden", display: "flex", justifyContent: JUSTIFY[layout] || JUSTIFY.left }}>
            <Box sx={{ height: 8, width: `${v}%`, backgroundColor: t.fill, transition: "width 300ms ease", "@media (prefers-reduced-motion: reduce)": { transition: "none" } }} />
          </Box>
        )}
        {m != null && !pending && (
          <Box aria-hidden data-marker sx={{ position: "absolute", top: 0, left: `calc(${m}% - 1px)`, width: 2, height: 16, borderRadius: 1, backgroundColor: tokens.v["data-target"] }} />
        )}
      </Box>
    );
  }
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
      <Box sx={{ height: 8, width: `${v}%`, backgroundColor: t.fill, transition: "width 300ms ease", "@media (prefers-reduced-motion: reduce)": { transition: "none" } }} />
    </Box>
  );
}
