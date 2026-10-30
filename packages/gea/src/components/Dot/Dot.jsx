import React from "react";
import { Stack, Typography, Box } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

export const STR = {
  labels: {
    es: [["success", "Sincronizado con Airbnb"], ["warning", "Sincronización pendiente"], ["error", "Error de sincronización"], ["primary", "Reserva directa"]],
    en: [["success", "Synced with Airbnb"], ["warning", "Sync pending"], ["error", "Sync error"], ["primary", "Direct booking"]],
  },
  styles: { es: "Estilo (Full / Soft / Outline Soft / Outline)", en: "Style (Full / Soft / Outline Soft / Outline)" },
};

// Dot — página "Dot" del Figma (nodo 24:1244, COMPONENT_SET, 40 variantes:
// 2 tamaños × 10 tonos × 2 estilos, verificado vía API leyendo el binding
// real de cada Vector). Antes solo cubría 9 tonos con un único estilo —
// faltaban por completo el tono "secondary" (agregado junto con el resto
// del rol de marca Secondary) y todo el eje "Style" (Full = color sólido,
// Soft = fondo pastel del chip — mismo par que ya usan Badge/Chip).
// Revisado 2026-10-21: Full = chip-<tono>-filled-bg, Soft =
// chip-<tono>-filled-soft-bg (las mismas variables del Chip Filled y
// Filled Soft).
// 2026-10-27: el master suma Style "Outline Soft" (fondo filled-soft + borde
// chip-<tono>-outline-border de 1px) y "Outline" (solo el borde). Disabled:
// icon-disabled en Full, action-disabled-bg en Soft y Outline Soft, y borde
// button-outline-disabled-border en los dos Outline.
// style: "full" (Filled) | "soft" | "outlineSoft" | "outline".
export const TONES = ["primary", "secondary", "success", "error", "warning", "info", "violet", "teal", "maroon", "disabled"];
export const STYLES = ["full", "soft", "outlineSoft", "outline"];
export const toneColor = (tone, style) => {
  const V = tokens.v;
  if (tone === "disabled") return style === "full" ? V["icon-disabled"] : style === "outline" ? "transparent" : V["action-disabled-bg"];
  if (style === "outline") return "transparent";
  return V[`chip-${tone}-${style === "full" ? "filled" : "filled-soft"}-bg`];
};
export const toneBorder = (tone, style) => {
  if (style !== "outline" && style !== "outlineSoft") return null;
  return tone === "disabled" ? tokens.v["button-outline-disabled-border"] : tokens.v[`chip-${tone}-outline-border`];
};

export const Dot = ({ size = "medium", tone = "primary", style = "full" }) => (
  <span
    style={{
      display: "inline-block",
      width: size === "small" ? tokens.dims.dot.S : tokens.dims.dot.M,
      height: size === "small" ? tokens.dims.dot.S : tokens.dims.dot.M,
      borderRadius: "50%",
      background: toneColor(tone, style),
      boxSizing: "border-box",
      border: toneBorder(tone, style) ? `1px solid ${toneBorder(tone, style)}` : "none",
    }}
  />
);
