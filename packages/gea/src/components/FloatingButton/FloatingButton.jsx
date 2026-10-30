import React from "react";
import { Stack, Typography } from "@mui/material";
import { useState } from "react";
import { Add } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

export const ADD_LABEL = { es: "Agregar", en: "Add" };

// Floating Button — verificado vía Figma API (nodo 36:171, 36 variantes:
// 3 tamaños × 3 variantes × 4 estados Default/Hover/Active/Disabled).
// Varias correcciones sobre la versión anterior:
//   1. El ícono NO escala con el tamaño del botón — es 16px FIJO en Small,
//      Medium y Large por igual (la versión anterior lo escalaba a
//      px*0.5 = 20/24/28, inventado, no coincide con ningún dato real).
//   2. La sombra es SIEMPRE la misma cuando está presente — 0 2px 4px
//      rgba(0,0,0,0.25), neutra — la versión anterior usaba una sombra
//      teñida de color y con blur/offset mucho más grandes (0 4px 12px)
//      inventada, no verificada contra Figma.
//   3. Presencia de sombra varía por VARIANTE, no solo por estado:
//      Primary la tiene en Default/Hover/Active (se apaga solo en
//      Disabled); Secondary/Ghost NO tienen sombra en reposo (Default) ni
//      en Disabled — aparece recién en Hover/Active. Antes Secondary/Ghost
//      tenían sombra siempre, constante.
//   4. Secondary y Ghost arrancan con fondo BLANCO (background.surface) en
//      Default, no un tinte teal como asumía la versión anterior — el
//      tinte (brand.soft/brand.light) aparece recién en Hover/Active.
//   5. El color del ícono en Secondary/Ghost sigue una escalera de 3
//      pasos brand.main → brand.active → brand.deep (Default/Hover/Active)
//      — SALTEA brand.hover por completo, no es el main→hover→active típico
//      de otros componentes. Verificado 2 veces contra el hex real.
export const SIZES = { small: 40, medium: 48, large: 56 };
// Ícono por tamaño medido en el master 36:171 (2026-10-15): 20/24/28. Antes
// era 16 fijo para los tres — el "+" se veía diminuto dentro del círculo.
export const ICON_SIZES = { small: 20, medium: 24, large: 28 };
export const SHADOW = "0 2px 4px rgba(0,0,0,0.25)";

// Variables exactas del master 36:171 (revisión 2026-10-17). Secondary y
// Ghost tienen fondo transparente (bg-transparent-clear) en Default.
export const VARIANT = (t) => {
  const V = t.v;
  const ink = { default: V["brand-primary"], hover: V["brand-primary-hover"], active: V["brand-primary-active"], disabled: V["icon-disabled"] };
  return {
    primary: {
      bg: { default: V["button-primary-bg"], hover: V["button-primary-hover"], active: V["button-primary-active"], disabled: V["action-disabled-bg"] },
      icon: { default: V["icon-inverse"], hover: V["icon-inverse"], active: V["icon-inverse"], disabled: V["icon-disabled"] },
      border: null,
      shadow: { default: true, hover: true, active: true, disabled: false },
    },
    secondary: {
      bg: { default: "transparent", hover: V["button-outline-hover"], active: V["button-outline-active"], disabled: "transparent" },
      icon: ink,
      border: { default: V["button-outline-border"], hover: V["button-outline-border"], active: V["button-outline-border"], disabled: V["border-default"] },
      shadow: { default: false, hover: true, active: true, disabled: false },
    },
    ghost: {
      bg: { default: "transparent", hover: V["button-outline-hover"], active: V["brand-primary-subtle"], disabled: "transparent" },
      icon: ink,
      border: null,
      shadow: { default: false, hover: true, active: true, disabled: false },
    },
  };
};

// activeIcon: versión Filled del ícono, presionado (regla del DS: Outlined
// en reposo y hover, Filled en Active).
export const AAFab = ({ size = "medium", variant = "primary", icon: Icon = Add, activeIcon: ActiveIcon, disabled, onClick, "aria-label": ariaLabel, style: styleProp, ...rest }) => {
  const { t } = useLocale();
  const label = ariaLabel ?? t(ADD_LABEL);
  const px = SIZES[size];
  const v = VARIANT(tokens)[variant];
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);
  // "active" acá es el estado de PRESIONADO (mousedown), no un toggle
  // seleccionado — mismo significado que en el resto del DS (Button,
  // IconButton). Se resetea también en mouseleave para no quedar pegado
  // si el usuario suelta el mouse fuera del botón.
  const state = disabled ? "disabled" : pressed ? "active" : hover ? "hover" : "default";
  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={label}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onClick={onClick}
      {...rest}
      style={{
        ...styleProp,
        width: px,
        height: px,
        flexShrink: 0,
        borderRadius: "50%",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 0,
        background: v.bg[state],
        border: v.border ? `1px solid ${v.border[state]}` : "1px solid transparent",
        boxShadow: v.shadow[state] ? SHADOW : "none",
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "background 0.15s ease, box-shadow 0.15s ease",
      }}
    >
      {(() => { const I = ActiveIcon && state === "active" ? ActiveIcon : Icon; return <I sx={{ fontSize: ICON_SIZES[size], color: v.icon[state] }} />; })()}
    </button>
  );
};
