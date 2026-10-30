import React from "react";
import { Box } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";

export const STR = {
  stepOf: { es: (n, total) => `Paso ${n} de ${total}`, en: (n, total) => `Step ${n} of ${total}` },
  steps: { es: "Progreso del formulario", en: "Form progress" },
  done: { es: "completo", en: "complete" },
  pending: { es: "pendiente", en: "pending" },
};

// Stepper — página "Stepper" del Figma (master 1432:8058, paso base
// 1432:8026; 2026-10-26). Barra de pasos de un formulario largo:
//   Resumen opcional arriba (Body/Medium, text-secondary).
//   Cada paso: nombre (Label/Medium; el actual SemiBold, los pendientes en
//   text-secondary) sobre una barra de 4px con radio redondo: fondo
//   progress-track-primary, relleno progress-primary (completo en done,
//   parcial en el actual, vacío en pending). Gap 8 entre pasos y 12 entre
//   filas.
//   Mobile: solo las barras y, debajo, el nombre del paso actual (hasta 2
//   líneas). Desktop: todos los nombres.
// Accesibilidad: <ol> con aria-current="step" en el actual; cada barra es
// un role="progressbar" con aria-valuenow 0–100 y nombre propio.
const V = tokens.v;
const font = "'Plus Jakarta Sans', sans-serif";
const clamp = (n) => Math.max(0, Math.min(100, Math.round(n)));

export const AAStepper = ({ steps = [], current = 0, progress = 0, summary, breakpoint = "desktop", "aria-label": ariaLabel, sx }) => {
  const { t } = useLocale();
  const mobile = breakpoint === "mobile";
  const total = steps.length;
  const pct = clamp(progress);
  // summary: true = resumen automático ("Paso 2 de 3 · 55% — Nombre"); texto = propio.
  const autoSummary = `${t(STR.stepOf)(current + 1, total)} · ${pct}% — ${steps[current]?.label ?? ""}`;
  const summaryText = summary === true ? autoSummary : summary;
  return (
    <Box sx={[{ display: "flex", flexDirection: "column", gap: "12px", fontFamily: font }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {summaryText && (
        <Box aria-hidden sx={{ fontSize: 14, lineHeight: "20px", letterSpacing: "0.1px", color: V["text-secondary"] }}>{summaryText}</Box>
      )}
      <Box component="ol" aria-label={ariaLabel ?? t(STR.steps)} sx={{ listStyle: "none", m: 0, p: 0, display: "flex", gap: "8px" }}>
        {steps.map((s, i) => {
          const state = i < current ? "done" : i === current ? "current" : "pending";
          const value = state === "done" ? 100 : state === "current" ? pct : 0;
          return (
            <Box component="li" key={i} aria-current={state === "current" ? "step" : undefined} sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
              {!mobile && (
                <Box sx={{ fontSize: 13, lineHeight: "18px", letterSpacing: "0.2px", fontWeight: state === "current" ? 600 : 400, color: V[state === "pending" ? "text-secondary" : "text-primary"], overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {s.label}
                </Box>
              )}
              <Box
                role="progressbar"
                aria-label={`${s.label} · ${state === "done" ? t(STR.done) : state === "pending" ? t(STR.pending) : value + "%"}`}
                aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}
                sx={{ height: 4, borderRadius: "999px", background: V["progress-track-primary"], overflow: "hidden" }}
              >
                <Box sx={{ height: "100%", width: `${value}%`, background: V["progress-primary"], borderRadius: "999px", transition: "width var(--motion-duration-standard, 200ms) var(--motion-easing-standard, ease)" }} />
              </Box>
            </Box>
          );
        })}
      </Box>
      {mobile && steps[current] && (
        <Box sx={{ fontSize: 13, lineHeight: "18px", letterSpacing: "0.2px", fontWeight: 600, color: V["text-primary"], display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {steps[current].label}
        </Box>
      )}
    </Box>
  );
};
