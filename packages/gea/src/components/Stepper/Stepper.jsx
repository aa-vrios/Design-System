import React from "react";
import { Box } from "@mui/material";
import { Check } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";

export const STR = {
  stepOf: { es: (n, total) => `Paso ${n} de ${total}`, en: (n, total) => `Step ${n} of ${total}` },
  steps: { es: "Progreso del formulario", en: "Form progress" },
  done: { es: "completo", en: "complete" },
  pending: { es: "pendiente", en: "pending" },
  completed: { es: "completado", en: "completed" },
  goTo: { es: (n, label) => `Ir al paso ${n}: ${label}`, en: (n, label) => `Go to step ${n}: ${label}` },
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

// Numbered Stepper — set 1666:141 de la página Stepper (1121:332), leído
// 2026-11-06: Orientation Horizontal (600) / Vertical (320), armado con
// "Base Component _ Numbered Step" (1666:87) y el círculo "Base Component _
// Stepper" (1121:347, 48 × 48, radius-round, Component/Button/Large 16/24).
//   Done    = círculo Active: button-primary-bg con check (24)
//             text-inverse en lugar del número (2.0.0: antes brand-primary
//             con el número, 2.8:1; ahora 4.51:1 en claro y 10.83:1 en
//             oscuro, el mismo par que el Button Primary).
//   Current = círculo Hover: button-outline-hover + borde 1px
//             button-outline-border, número button-outline-text; label
//             Label/Large/SemiBold text-primary.
//   Pending = círculo Disabled: action-disabled-bg, número text-secondary
//             (2.0.0; antes text-disabled, 1.84:1; ahora 5.31:1);
//             label y descripción text-secondary.
//   Label Label/Large 14/20 (0.2); descripción Caption/Medium/Regular 12/16
//   (0.3) text-secondary, gap 2.
//   Líneas de 2px: antes del paso, progress-primary salvo Pending
//   (border-default); después, progress-primary solo si Done.
//   Horizontal: pasos de igual ancho; fila círculo + líneas con gap 8 (sin
//   línea antes del primero ni después del último, el círculo sigue
//   centrado); texto centrado 8 debajo.
//   Vertical: círculo a la izquierda y la línea debajo (gap 4) hasta el
//   paso siguiente; texto a la derecha (gap 16, padding 12 arriba, 24 abajo).
const CIRCLE = {
  done:    { background: V["button-primary-bg"], color: V["text-inverse"], border: "1px solid transparent", fontWeight: 700 },
  current: { background: V["button-outline-hover"], color: V["button-outline-text"], border: `1px solid ${V["button-outline-border"]}`, fontWeight: 400 },
  pending: { background: V["action-disabled-bg"], color: V["text-secondary"], border: "1px solid transparent", fontWeight: 400 },
};
const lineColor = (on) => (on ? V["progress-primary"] : V["border-default"]);
const hidden = { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" };

// onStepClick (1.29.0, Stepper no lineal de MUI): los pasos ya hechos
// (o todos con `nonLinear`) son botones que llevan a ese paso; el botón cubre
// el paso entero, se lee "Ir al paso 2: Fotos" y muestra el foco del DS.
const NumberedStepper = ({ steps, current, orientation, ariaLabel, sx, t, onStepClick, nonLinear }) => {
  const tx = useTextSize(); // comfortable (1.28.7): texto mínimo 14/20.
  const vertical = orientation === "vertical";
  return (
    <Box
      component="ol"
      aria-label={ariaLabel ?? t(STR.steps)}
      data-orientation={orientation}
      sx={[{ listStyle: "none", m: 0, p: 0, fontFamily: font, display: "flex", flexDirection: vertical ? "column" : "row" }, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      {steps.map((s, i) => {
        const state = i < current ? "done" : i === current ? "current" : "pending";
        const first = i === 0;
        const last = i === steps.length - 1;
        const clickable = onStepClick && i !== current && (nonLinear || i < current);
        const hit = clickable && (
          <Box component="button" type="button" aria-label={t(STR.goTo)(i + 1, s.label)} onClick={() => onStepClick(i)}
            sx={{ position: "absolute", inset: 0, p: 0, m: 0, border: 0, background: "transparent", cursor: "pointer", borderRadius: "8px", zIndex: 1,
              "&:hover": { background: V["button-ghost-hover"] }, "&:focus-visible": { outline: `2px solid ${V["border-focus"]}`, outlineOffset: "2px" } }} />
        );
        const circle = (
          <Box aria-hidden data-step-circle={state} sx={{ ...CIRCLE[state], width: 48, height: 48, flexShrink: 0, boxSizing: "border-box", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, lineHeight: "24px", letterSpacing: "0.2px" }}>
            {state === "done" ? <Check data-step-check="" sx={{ fontSize: 24, color: "inherit" }} /> : i + 1}
          </Box>
        );
        const text = (
          <Box sx={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: 0, textAlign: vertical ? "left" : "center", ...(vertical ? { flex: 1, pt: "12px", pb: "24px" } : { width: "100%" }) }}>
            <Box component="span" sx={{ fontSize: 14, lineHeight: "20px", letterSpacing: "0.2px", fontWeight: state === "current" ? 600 : 400, color: V[state === "pending" ? "text-secondary" : "text-primary"] }}>
              {s.label}
              {state !== "current" && <Box component="span" sx={hidden}>{`, ${t(state === "done" ? STR.completed : STR.pending)}`}</Box>}
            </Box>
            {s.description && (
              <Box component="span" sx={{ ...tx(12, 16), letterSpacing: "0.3px", color: V["text-secondary"] }}>{s.description}</Box>
            )}
          </Box>
        );
        return vertical ? (
          <Box component="li" key={i} aria-current={state === "current" ? "step" : undefined} sx={{ position: "relative", display: "flex", gap: "16px", alignItems: "stretch" }}>
            {hit}
            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", flexShrink: 0 }}>
              {circle}
              {!last && <Box aria-hidden data-line="after" sx={{ flex: 1, width: 2, background: lineColor(state === "done") }} />}
            </Box>
            {text}
          </Box>
        ) : (
          <Box component="li" key={i} aria-current={state === "current" ? "step" : undefined} sx={{ position: "relative", flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
            {hit}
            <Box sx={{ width: "100%", display: "flex", alignItems: "center", gap: "8px" }}>
              <Box aria-hidden sx={{ flex: 1, height: 2, background: first ? "transparent" : lineColor(state !== "pending") }} />
              {circle}
              <Box aria-hidden sx={{ flex: 1, height: 2, background: last ? "transparent" : lineColor(state === "done") }} />
            </Box>
            {text}
          </Box>
        );
      })}
    </Box>
  );
};

// variant: "bars" (default, master 1432:8058) o "numbered" (1666:141, con
// `orientation` "horizontal" | "vertical" y `description` en cada paso).
export const AAStepper = ({ steps = [], current = 0, progress = 0, summary, breakpoint = "desktop", variant = "bars", orientation = "horizontal", onStepClick, nonLinear = false, "aria-label": ariaLabel, sx }) => {
  const tx = useTextSize();
  const { t } = useLocale();
  if (variant === "numbered") return <NumberedStepper steps={steps} current={current} orientation={orientation === "vertical" ? "vertical" : "horizontal"} ariaLabel={ariaLabel} sx={sx} t={t} onStepClick={onStepClick} nonLinear={nonLinear} />;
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
                <Box sx={{ ...tx(13, 18), letterSpacing: "0.2px", fontWeight: state === "current" ? 600 : 400, color: V[state === "pending" ? "text-secondary" : "text-primary"], overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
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
        <Box sx={{ ...tx(13, 18), letterSpacing: "0.2px", fontWeight: 600, color: V["text-primary"], display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {steps[current].label}
        </Box>
      )}
    </Box>
  );
};
