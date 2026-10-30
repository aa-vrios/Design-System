import React from "react";
import { Stack, Typography } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

export const STR = { item: { es: "Ítem de contenido", en: "Content item" } };

// Scroll bar — página "Scroll bar" del Figma (nodo 193:8080), verificado
// vía API leyendo el fill real de cada Rectangle: track=action.disabledBg
// (no background.subtle, un paso más claro), thumb=action.disabledText (no
// "#9e9e9e" hardcodeado, que no correspondía a ningún token real — quedaba
// cerca pero no exacto de action.disabledText #a6a6a6). Geometría del
// master (2026-10-15): carril de 14px con 4px de aire alrededor; riel y
// pulgar de 6px, radius 4 (antes 8px pegados al borde).
export const AAScrollTrack = ({ height = 220, thumb = 56, offset = 12 }) => (
  <div style={{ width: 14, height, padding: 4, boxSizing: "border-box", position: "relative", flexShrink: 0 }}>
    <div style={{ width: 6, height: "100%", background: tokens.action.disabledBg, borderRadius: 4, position: "relative" }}>
      <div style={{ position: "absolute", top: offset, left: 0, width: 6, height: thumb, background: tokens.action.disabledText, borderRadius: 4 }} />
    </div>
  </div>
);
