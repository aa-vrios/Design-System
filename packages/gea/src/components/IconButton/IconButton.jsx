import React from "react";
import { useState } from "react";
import { Box } from "@mui/material";
import { Edit } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useComfortable, HIT_AREA } from "../../lib/Density";

export const STR = {
  sizes: { es: "Tamaños", en: "Sizes" },
  edit: { es: "Editar", en: "Edit" },
  disabled: { es: "deshabilitado", en: "disabled" },
};

// Icon Button — master "Icon Button" de la página Button del Figma (nodo
// 14:655, verificado vía API): botón CUADRADO con icono; radio por tamaño
// como Button (button-radius-sm/md/lg/xl: 4 / 6 / 8 / 12).
// Las 5 variantes reales son Primary/Secondary/Soft/Tertiary/Ghost (antes
// este componente tenía "outline"/"tint" con colores que no correspondían
// a ninguna de las cinco). Datos extraídos de las 100 combinaciones
// tono×variante×estado (Size=Small) del archivo:
//   Primary:   fill main→hover→active, ícono blanco siempre
//   Secondary: fill chips.bg, sin borde en Default, borde aparece en
//              Hover/Active; ícono se mantiene en chips.text (solo Brand,
//              que tiene una escala de 4 pasos, oscurece su ícono también)
//   Soft:      igual que Secondary pero sin borde en ningún estado
//   Tertiary:  fill transparente + borde chips.border siempre; en Hover/
//              Active el fill se llena con chips.soft→chips.border
//   Ghost:     fill transparente→soft→bg del chip, ícono se oscurece en
//              los 3 pasos (ya eran los valores correctos de una pasada
//              anterior, se mantienen)
// Brand tiene 4 escalones de color (main/hover/active/deep) y por eso es
// el único tono donde el ícono cambia de tono en Secondary/Soft; los otros
// 4 (error/warning/success/info) solo tienen 3 escalones — su ícono se
// mantiene fijo en chips.text en esas dos variantes, tal como en Figma.
// extraLarge: 4to tamaño real (Size=Extra Large, nodo 14:655) — el DS solo
// tenía S/M/L. 60px = button-height-xxl, la misma escala que usa el Button
// de texto para su propio Extra Large (verificado vía API).
// Revisión 2026-10-15 contra el master: Small = 28 y Large = 52 (antes
// 32/48) — misma escala que Button (button-height-sm/md/lg/xxl 28/40/52/60).
export const SIZES = { small: 28, medium: 40, large: 52, extraLarge: 60 };
export const RADIUS = { small: 4, medium: 6, large: 8, extraLarge: 12 };
// Ícono interno — antes `px * 0.45` (14.4/18/21.6, sin relación con ningún
// token real). El archivo de Semantic Tokens trae una escala de tamaño de
// ícono propia (icon-sm/md/lg = 16/20/24) que sí corresponde 1:1 a estos 3
// tamaños de botón.
export const ICON_SIZES = { small: 16, medium: 20, large: 24, extraLarge: 28 };
// Sin tono "secondary": el Icon Button real de Figma (nodo 14:655, 312
// variantes) solo tiene 5 tonos — Brand/Error/Warning/Success/Info —
// verificado vía API. Se había agregado por analogía con Badge/Chip antes
// de poder leer el archivo directamente; no correspondía acá.
// Matriz de color (master 14:655, revisada 2026-10-21): la misma escalera
// en los 5 tonos, igual que Button. Pasos de la escala del tono:
//   s50 / s100 / s200 → fondos (button-ghost-*-hover / -active,
//                       chip-*-filled-soft-border)
//   b200 / b300       → bordes (chip-*-filled-soft-border, button-outline-*-border)
//   text              → ícono 800 (button-outline-*-text)
//   Secondary: s100 · s100 + borde b300 · s200 + borde b300
//   Soft:      s50 · s100 · s200
//   Tertiary:  borde b200 · s50 + b300 · s200 + b300
//   Ghost:     transparente · s50 · s100
// Primary: button-primary-*-bg/hover/active con ícono icon-inverse.
const V = tokens.v;
const steps = (x) => x === "brand"
  ? { s50: V["button-ghost-hover"], s100: V["button-ghost-active"], s200: V["chip-primary-filled-soft-border"], b200: V["chip-primary-filled-soft-border"], b300: V["button-outline-border"], text: V["button-outline-text"] }
  : { s50: V[`button-ghost-${x}-hover`], s100: V[`button-ghost-${x}-active`], s200: V[`chip-${x}-filled-soft-border`], b200: V[`chip-${x}-filled-soft-border`], b300: V[`button-outline-${x}-border`], text: V[`button-outline-${x}-text`] };
const primary = (x) => x === "brand"
  ? { main: V["button-primary-bg"], hover: V["button-primary-hover"], active: V["button-primary-active"] }
  : { main: V[`button-primary-${x}-bg`], hover: V[`button-primary-${x}-hover`], active: V[`button-primary-${x}-active`] };
export const TONE = Object.fromEntries(["brand", "error", "warning", "success", "info"].map((x) => [x, { ...primary(x), ...steps(x) }]));

export const none = "1px solid transparent";
export const line = (c) => `1px solid ${c}`;

export const styleFor = (variant, t, isBrand, state) => {
  if (isBrand) t = TONE.brand;
  const pick = (d, h, a) => (state === "active" ? a : state === "hover" ? h : d);
  switch (variant) {
    case "primary":
      return { background: pick(t.main, t.hover, t.active), color: V["icon-inverse"], border: none };
    case "tertiary":
      return { background: pick("transparent", t.s50, t.s200), color: t.text, border: line(pick(t.b200, t.b300, t.b300)) };
    case "secondary":
      return { background: pick(t.s100, t.s100, t.s200), color: t.text, border: state === "default" ? none : line(t.b300) };
    case "soft":
      return { background: pick(t.s50, t.s100, t.s200), color: t.text, border: none };
    case "ghost":
    default:
      return { background: pick("transparent", t.s50, t.s100), color: t.text, border: none };
  }
};
export const brandStyle = (variant, state) => styleFor(variant, TONE.brand, true, state);

// Inverse Color = Yes: en el master solo existe para Brand × Tertiary/Ghost.
// Tertiary inverse: borde button-outline-hover, fondo transparent /
// button-outline-hover / brand-primary-subtle e ícono icon-action-primary /
// -hover / -active.
// Ghost inverse (2026-10-20): ícono icon-inverse (blanco); Hover blanco
// 10 % (bg-transparent-clear-primary) y Active blanco 90 %
// (bg-transparent-clear-tertiary) con ícono brand-primary.
export const inverseStyle = (variant, state, borderless = false) => {
  // Variables Inverse/* fijas en los dos modos (revisión dark 2026-10-21):
  // blanco sobre transparente, Primary 800 sobre las superficies claras.
  const border = borderless ? "1px solid transparent" : `1px solid ${V["inverse-border"]}`;
  if (variant === "ghost") return {
    background: state === "active" ? V["bg-transparent-clear-tertiary"] : state === "hover" ? V["bg-transparent-clear-primary"] : "transparent",
    color: state === "active" ? V["inverse-brand-text"] : V["inverse-text"], border,
  };
  return {
    background: state === "active" ? V["inverse-bg-active"] : state === "hover" ? V["inverse-bg-hover"] : "transparent",
    color: state === "default" ? V["inverse-text"] : V["inverse-brand-text"], border,
  };
};

// activeIcon: versión Filled del ícono (ej. FavoriteOutlined → Favorite). Se
// muestra presionado y con `selected` (toggle: aria-pressed). Regla del DS:
// Outlined en reposo y hover, Filled en Active o seleccionado.
// aria-haspopup / aria-expanded / aria-controls (1.28.5): para un Icon Button
// que abre un menú o panel (ej. la cuenta en el header mobile).
// aria-busy (opcional, 1.28.0): para un botón que muestra un Spinner como
// ícono mientras trabaja (ej. "Escribir con IA" del AI Assist Field).
export const AAIconButton = ({ size = "medium", tone = "brand", variant = "primary", inverse = false, borderless = false, disabled, icon: Icon = Edit, activeIcon: ActiveIcon, selected, onClick, "aria-label": ariaLabel, "aria-busy": ariaBusy, "aria-describedby": ariaDescribedby, "aria-haspopup": ariaHaspopup, "aria-expanded": ariaExpanded, "aria-controls": ariaControls }) => {
  const { t } = useLocale();
  const comfortable = useComfortable();
  const t2 = TONE[tone];
  const px = SIZES[size];
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);
  const state = pressed || selected ? "active" : hover ? "hover" : "default";
  const ShownIcon = ActiveIcon && (pressed || selected) ? ActiveIcon : Icon;
  // Disabled por variante (master 14:655 solo define Is Disabled=Yes para
  // Primary, Secondary y Tertiary): Primary = action-disabled-bg,
  // Secondary = button-secondary-disabled-bg, Tertiary = transparente con
  // borde border-default. Soft/Ghost no tienen variante disabled en el
  // master: quedan transparentes (igual que el Button Ghost deshabilitado).
  const disabledStyle = {
    primary:   { background: V["action-disabled-bg"], border: "1px solid transparent" },
    secondary: { background: V["button-secondary-disabled-bg"], border: "1px solid transparent" },
    tertiary:  { background: "transparent", border: `1px solid ${V["border-default"]}` },
  }[variant] ?? { background: "transparent", border: "1px solid transparent" };
  const styles = disabled
    ? { ...disabledStyle, color: V["icon-disabled"] }
    : inverse
      ? inverseStyle(variant === "tertiary" ? "tertiary" : "ghost", state, borderless)
      : styleFor(variant, t2, tone === "brand", state);
  // Sin fallback, un consumidor que se olvida de pasar aria-label deja el
  // botón sin nombre accesible (WCAG 4.1.2) — mismo patrón ya usado en
  // AAFab (FloatingButton.stories.jsx): un default genérico es mejor que
  // nada, aunque lo ideal siga siendo que cada instancia pase el suyo.
  const label = ariaLabel ?? t(STR.edit);
  return (
    <Box
      component="button"
      // Focus (master 14:655, State=Focus): fondo de reposo + Focus Ring de
      // 2px a 2px del botón (radio + 4); action-primary, o inverse-text en
      // Inverse Color.
      // comfortable (1.28.5): área táctil invisible de 48 × 48 (el tamaño
      // visual no cambia, para no romper miniaturas ni barras de acciones).
      sx={{ "&:focus-visible": { outline: `2px solid ${inverse && !disabled ? V["inverse-text"] : V["action-primary"]}`, outlineOffset: "2px" }, ...(comfortable && px < 48 && HIT_AREA) }}
      type="button"
      disabled={disabled}
      aria-label={label}
      aria-busy={ariaBusy || undefined}
      aria-describedby={ariaDescribedby}
      aria-haspopup={ariaHaspopup}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
      aria-pressed={selected === undefined ? undefined : Boolean(selected)}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      style={{
        ...styles,
        width: px,
        height: px,
        // Nunca se achica dentro de una fila flex (bug real: en el header
        // de Table el buscador lo comprimía a 35×40, dejaba de ser cuadrado).
        flexShrink: 0,
        borderRadius: RADIUS[size] ?? 6,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: disabled ? "not-allowed" : "pointer",
        padding: 0,
        boxSizing: "border-box",
        transition: "background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease",
      }}
    >
      <ShownIcon sx={{ fontSize: ICON_SIZES[size] }} />
    </Box>
  );
};
