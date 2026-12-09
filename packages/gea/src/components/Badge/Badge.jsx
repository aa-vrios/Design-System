import React from "react";
import { Box } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { chipColors } from "../Chip/Chip";
import { useComfortable } from "../../lib/Density";

export const STR = {
  sizes: { es: "Tamaños", en: "Sizes" },
  withDot: { es: "Con dot (slot \"Dot\", 4×4)", en: "With dot (\"Dot\" slot, 4×4)" },
  withIcon: { es: "Con ícono (slot \"circle\", 12/16/20 según tamaño)", en: "With icon (\"circle\" slot, 12/16/20 by size)" },
  featured: { es: "Destacado", en: "Featured" },
};

// Badge — página "Badge" del Figma (nodo 16:2836, verificado vía API contra
// las 150 variantes reales: 3 tamaños × 5 variantes × 10 tonos, incluyendo
// "Disabled" como un tono más, no un booleano aparte). El 10mo tono era
// "secondary" — faltaba porque el rol de marca Secondary no existía en el
// Figma todavía. La 5ta variante ("Filled" real de Figma → "solid" acá,
// para no romper el nombre "primary" ya usado por "Filled Soft") también
// faltaba por completo — se completaron ambas en la reconciliación 2026-08.
//   solid:     fill c.text sólido (el mismo tono que el texto usa en los
//              demás estilos) + texto blanco  — Variant=Filled
//   primary:   fill c.bg sólido, sin borde  — Variant=Filled Soft
//   secondary: fill c.softBg al 80% (tenue) + borde c.border  — Variant=Outline Soft
//   tertiary:  fill transparente (opacity 0) + borde c.border  — Variant=Outline
//   ghost:     fill transparente, sin borde, sin padding (hug), altura menor  — Variant=Ghost
// "Disabled" tiene sus PROPIOS bg/softBg/border/text — NO es chips.neutral:
// comparte bg/softBg con neutral pero el border es action.disabledBg (no
// border.default) y el texto es action.disabledText (no chips.neutral.text).
//
// Escaneando el árbol completo (no solo el ejemplo default) aparecen 2 slots
// ocultos en TODAS las 108 variantes — "Dot" (4x4, un punto de color) e
// "circle" (ícono 12/16/20 según tamaño) — ambos con fill = c.text. Nunca
// están visibles en el master, pero existen como opciones reales del
// componente: expuestos acá como props `dot` / `icon` opcionales.
export const TONES = ["primary", "secondary", "success", "error", "warning", "info", "violet", "teal", "maroon"];
export const DISABLED_TONE = {
  bg: tokens.action.disabledBg,
  softBg: tokens.chips.neutral.softBg,
  border: tokens.action.disabledBg,
  text: tokens.action.disabledText,
};
// Medido en el master 16:2836 (2026-10-15) — el componente manda sobre las
// variables "Badge/Font" (10/11/12) y "Badge/Padding X" (6/6/8), que no
// coinciden con lo que el master realmente usa:
//   Small:  alto 16, padding 4 + label 2 = 6 por lado, texto 8/12 SemiBold
//   Medium: alto 20, padding 8 + label 2 = 10 por lado, texto 10/14 SemiBold
//   Large:  alto 24, padding 8 + label 2 = 10 por lado, texto 12/16 SemiBold
//   Ghost:  sin padding de caja, alto 12/14/16 (= line-height).
// 2.0.0 (piso de accesibilidad de 12px): Small 20 / 12-16, Medium 24 /
// 12-16, Large 28 / 14-20 (antes 16 / 8-12, 20 / 10-14 y 24 / 12-16).
export const SIZES = {
  small:  { h: 20, ghostH: 16, fs: 12, lh: 16, px: 6,  icon: 12 },
  medium: { h: 24, ghostH: 16, fs: 12, lh: 16, px: 10, icon: 16 },
  large:  { h: 28, ghostH: 20, fs: 14, lh: 20, px: 10, icon: 20 },
};
// Variante del Badge → variante de Chip con las mismas variables.
const CHIP_VARIANT = { solid: "solid", primary: "filled", secondary: "outlineSoft", tertiary: "outline", ghost: "ghost" };

// `sx` se suma al estilo del DS; tone="disabled" equivale a `disabled`.
// El resto de los props (aria-*, id, className…) llegan al <span>.
export const AABadge = ({
  tone = "primary", variant = "primary", size = "medium", disabled,
  dot = false, icon: Icon, children = "Badge", sx, ...rest
}) => {
  if (tone === "disabled") { disabled = true; tone = "primary"; }
  const comfortable = useComfortable();
  // comfortable (1.28.5): texto mínimo 14/20; el alto crece para que entre.
  const s = comfortable ? { ...SIZES[size], fs: Math.max(SIZES[size].fs, 14), lh: Math.max(SIZES[size].lh, 20), h: Math.max(SIZES[size].h, 24), ghostH: Math.max(SIZES[size].ghostH ?? 0, 20), icon: Math.max(SIZES[size].icon ?? 0, 16) } : SIZES[size];
  const isGhost = variant === "ghost";
  let c, styles;
  if (disabled) {
    c = DISABLED_TONE;
    styles = {
      solid:     { background: c.bg, border: "1px solid transparent" },
      primary:   { background: c.bg, border: "1px solid transparent" },
      secondary: { background: c.softBg, border: `1px solid ${c.border}` },
      tertiary:  { background: "transparent", border: `1px solid ${c.border}` },
      ghost:     { background: "transparent", border: "1px solid transparent" },
    }[variant];
  } else {
    // Mismas variables que Chip (master 16:2836, 2026-10-21); Filled Soft
    // del Badge no lleva borde.
    const k = chipColors(tone, CHIP_VARIANT[variant]);
    c = { text: k.text };
    styles = { background: k.bg, border: `1px solid ${variant === "primary" ? "transparent" : k.border}` };
  }
  return (
    <Box
      component="span"
      {...rest}
      sx={[{
        color: c.text,
        ...styles,
        display: "inline-flex",
        alignItems: "center",
        gap: "2px",
        // width explícito en vez de confiar en el auto-size de inline-flex:
        // con borde real (Secondary/Tertiary) el navegador a veces calculaba
        // un ancho de más, dejando un hueco vacío del lado derecho.
        width: "max-content",
        maxWidth: "100%",
        height: isGhost ? s.ghostH : s.h,
        padding: isGhost ? 0 : `0 ${s.px - 1}px`, // borde interior en Figma: -1
        borderRadius: "4px",
        fontSize: s.fs,
        lineHeight: `${s.lh}px`,
        fontWeight: 600,
        letterSpacing: 0.1,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      }, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      {dot && (
        <span style={{ width: 4, height: 4, borderRadius: "50%", background: c.text, flexShrink: 0 }} />
      )}
      {Icon && <Icon style={{ fontSize: s.icon, color: c.text, flexShrink: 0 }} />}
      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{children}</span>
    </Box>
  );
};
