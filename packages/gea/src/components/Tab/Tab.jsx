import React, { useEffect, useRef, useState } from "react";
import { Box } from "@mui/material";
import {
  Close,
} from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useComfortable } from "../../lib/Density";

export const STR = {
  tab: { es: "Pestaña", en: "Tab" },
  remove: { es: "Quitar", en: "Remove" },
  hostTabs: {
    es: ["Resumen", "Calendario", "Mensajes", "Reseñas"],
    en: ["Overview", "Calendar", "Messages", "Reviews"],
  },
  panels: {
    es: [
      "3 reservas activas y 2 solicitudes pendientes de respuesta.",
      "Julio: 18 noches reservadas, 4 bloqueadas.",
      "Tienes 5 conversaciones sin leer.",
      "Calificación promedio 4,8 sobre 32 reseñas.",
    ],
    en: [
      "3 active bookings and 2 requests awaiting a reply.",
      "July: 18 nights booked, 4 blocked.",
      "You have 5 unread conversations.",
      "Average rating 4.8 across 32 reviews.",
    ],
  },
  soon: { es: "Próximamente", en: "Coming soon" },
  filters: {
    es: ["Palermo", "3 ambientes", "Con cochera", "Mascotas"],
    en: ["Palermo", "3 rooms", "With garage", "Pets allowed"],
  },
  noFilters: { es: "Sin filtros aplicados", en: "No filters applied" },
  sizes: { es: "Tamaños", en: "Sizes" },
  states: { es: "Estados", en: "States" },
};

// Tab — página "Tab" del Figma (master 18:888, revisado 2026-10-15): 12
// variantes Size (Small/Medium/Large) × State (Default/Hover/Active) ×
// Is Disabled (Yes = deshabilitado, solo en Default). Booleanos: Has
// Leading Icon, Has Trailing Icon e Is Removable — los tres ocultos por
// default en el master (capas "Icon Primitive" ×2 y "Close Icon").
//   Altura: tab-height-sm/md/lg = 28/36/44 · ícono 16/20/24 (tab-icon-size-*)
//   Padding horizontal 12 y gap 4 en los tres tamaños (así está el master).
//   Texto: button-outline-text (800 de Primary) en todos los estados
//   (2026-10-21, antes brand 500 sin contraste suficiente); Regular en Default
//   y Hover, Bold en Active (master revisado 2026-10-19).
//   Default: fondo transparente, borde inferior 1px button-outline-border.
//   Hover:   fondo button-outline-hover, borde inferior 1px.
//   Active:  fondo button-outline-active, borde inferior 2px (indicador).
//   Disabled: fondo button-primary-disabled-bg, borde 1px
//             button-outline-disabled-border, texto icon-disabled.
// Tipografía (master corregido 2026-10-21): estilos Component/Tab S/M/L =
// 12/12, 14/16 y 16/20 (antes los tres tamaños usaban 12px).
export const SIZES = {
  small:  { h: tokens.dims.tab.height.S, icon: tokens.dims.tab.icon.S },
  medium: { h: tokens.dims.tab.height.M, icon: tokens.dims.tab.icon.M },
  large:  { h: tokens.dims.tab.height.L, icon: tokens.dims.tab.icon.L },
};
export const TAB_FONT = { small: 12, medium: 14, large: 16 };
export const TAB_LH = { small: 12, medium: 16, large: 20 };
// Component/Tab S/M/L: letter-spacing 0.3 / 0.2 / 0.2 (antes 0.3 en los tres).
export const TAB_LS = { small: "0.3px", medium: "0.2px", large: "0.2px" };

export const tabStyles = (state, disabled, t) => {
  const V = t.v;
  if (disabled) return { background: V["button-primary-disabled-bg"], borderBottom: `1px solid ${V["button-outline-disabled-border"]}`, color: V["icon-disabled"] };
  if (state === "active") return { background: V["button-outline-active"], borderBottom: `2px solid ${V["button-outline-border"]}`, color: V["button-outline-text"] };
  if (state === "hover") return { background: V["button-outline-hover"], borderBottom: `1px solid ${V["button-outline-border"]}`, color: V["button-outline-text"] };
  return { background: "transparent", borderBottom: `1px solid ${V["button-outline-border"]}`, color: V["button-outline-text"] };
};

// Una sola pestaña. `selected` es el estado Active; Hover sale solo del
// mouse (o se fuerza con `forceState` para documentar la matriz).
export const AATab = ({
  label = "Tab",
  size = "small",
  selected = false,
  disabled = false,
  leadingIcon: LeadingIcon,
  // activeIcon: versión Filled del ícono para la pestaña seleccionada.
  activeIcon: ActiveIcon,
  trailingIcon: TrailingIcon,
  onRemove,
  forceState,
  id,
  controls,
  onClick,
  onKeyDown,
  tabRef,
  // count (1.29.0, Tab con Badge de MUI): cantidad en una píldora
  // después del texto (background-subtle / text-secondary; en la activa
  // brand-primary-subtle / button-outline-text), 12/16 SemiBold.
  count,
  countLabel,
  // vertical (1.29.0): pestaña de una lista vertical; la línea va a la
  // derecha y el texto a la izquierda. Figma: Tab Orientation=Vertical.
  vertical = false,
}) => {
  const t = tokens;
  const { t: tr } = useLocale();
  const [hover, setHover] = useState(false);
  const comfortable = useComfortable();
  // comfortable (1.28.5): 48 de alto mínimo y texto mínimo 14.
  const s0 = SIZES[size] || SIZES.small;
  const s = comfortable ? { ...s0, h: Math.max(s0.h, 48) } : s0;
  const tabFont = comfortable ? Math.max(TAB_FONT[size] ?? 12, 14) : TAB_FONT[size];
  const tabLh = comfortable ? Math.max(TAB_LH[size] ?? 12, 20) : TAB_LH[size];
  const state = forceState ?? (selected ? "active" : hover ? "hover" : "default");
  const st = tabStyles(state, disabled, t);
  return (
    <Box
      component="button"
      type="button"
      role="tab"
      id={id}
      ref={tabRef}
      aria-selected={selected}
      aria-controls={controls}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      tabIndex={selected ? 0 : -1}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      sx={{
        // OJO con el orden: "border: none" tiene que ir ANTES del
        // borderBottom. Si el spread de `st` define borderBottom primero, la
        // clave conserva su posición original en el objeto y el "border:
        // none" posterior la pisa (bug real: la línea inferior no se veía).
        border: "none",
        background: st.background, color: st.color, ...(vertical ? { borderRight: st.borderBottom, width: "100%" } : { borderBottom: st.borderBottom }),
        borderRadius: 0, height: s.h, boxSizing: "border-box", px: "12px", py: 0,
        position: "relative", display: "inline-flex", alignItems: "center", justifyContent: vertical ? "flex-start" : "center", gap: "4px",
        fontFamily: "inherit", fontSize: tabFont, lineHeight: `${tabLh}px`, fontWeight: state === "active" && !disabled ? 700 : 400, letterSpacing: TAB_LS[size],
        whiteSpace: "nowrap", cursor: disabled ? "not-allowed" : "pointer",
        transition: "background-color 150ms ease, border-color 150ms ease",
        // Focus (master 18:888, State=Focus): Focus Ring de 2px action-primary por dentro.
        "&:focus-visible": { outline: `2px solid ${t.v["action-primary"]}`, outlineOffset: "-2px" },
      }}
    >
      {LeadingIcon && (() => { const I = ActiveIcon && (selected || forceState === "active") ? ActiveIcon : LeadingIcon; return <I sx={{ fontSize: s.icon }} />; })()}
      <span>{label}</span>
      {count != null && (
        <Box component="span" data-count sx={{ ml: "2px", px: "6px", borderRadius: "999px", fontSize: comfortable ? 14 : 12, lineHeight: comfortable ? "20px" : "16px", fontWeight: 600, fontVariantNumeric: "tabular-nums",
          background: selected ? t.v["brand-primary-subtle"] : t.v["background-subtle"], color: selected ? t.v["button-outline-text"] : t.v["text-secondary"] }}>
          <span aria-hidden="true">{count}</span>
          <Box component="span" sx={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" }}>{countLabel ?? `(${count})`}</Box>
        </Box>
      )}
      {TrailingIcon && <TrailingIcon sx={{ fontSize: s.icon }} />}
      {onRemove && (
        // "Close Icon" (Is Removable): span con role=button porque el tab
        // ya es un <button> y no se pueden anidar.
        <Box
          component="span"
          role="button"
          tabIndex={-1}
          aria-label={`${tr(STR.remove)} ${label}`}
          onClick={(e) => { e.stopPropagation(); if (!disabled) onRemove(); }}
          sx={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: s.icon, height: s.icon, borderRadius: "4px", "&:hover": { background: disabled ? "none" : t.brand.light } }}
        >
          <Close sx={{ fontSize: s.icon * 0.75 }} />
        </Box>
      )}
    </Box>
  );
};

// Grupo de pestañas con el patrón WAI-ARIA "Tabs": flechas izquierda/
// derecha, Home/End, activación automática y Supr/Backspace para quitar
// una pestaña removible.
// scrollable (1.29.0, variant="scrollable" de MUI): si las pestañas
// no entran, se desplazan en horizontal adentro de su caja (sin barra
// visible, con 2px arriba y abajo para el foco) y la activa se trae a la
// vista al cambiar. Sin `scrollable` se ven igual que antes. Figma: Tabs ·
// Desplazables (1903:1063).
// orientation="vertical" (1.29.0): lista vertical (flechas arriba y
// abajo), cada pestaña a todo el ancho con la línea a la derecha.
// items[].count: cantidad en una píldora (ej. "Mensajes 3").
export const AATabs = ({ items = [], value, onChange, size = "small", onRemove, ariaLabel, idPrefix = "aa-tab", fullWidth = false, scrollable = false, orientation = "horizontal" }) => {
  const vertical = orientation === "vertical";
  const refs = useRef([]);
  const selectedIndex = items.findIndex((it) => it.value === value);
  useEffect(() => {
    if (!scrollable) return;
    refs.current[selectedIndex]?.scrollIntoView?.({ block: "nearest", inline: "nearest", behavior: "smooth" });
  }, [scrollable, selectedIndex]);
  const enabled = items.map((it, i) => (!it.disabled ? i : null)).filter((i) => i !== null);
  const move = (from, dir) => {
    const pos = enabled.indexOf(from);
    const next = enabled[(pos + dir + enabled.length) % enabled.length];
    onChange(items[next].value);
    refs.current[next]?.focus();
  };
  return (
    <Box role="tablist" aria-label={ariaLabel} aria-orientation={vertical ? "vertical" : undefined} sx={{ display: "flex", flexDirection: vertical ? "column" : "row", alignItems: vertical ? "stretch" : undefined, width: fullWidth ? "100%" : "auto", "& > *": fullWidth ? { flex: 1 } : scrollable ? { flexShrink: 0 } : {},
      ...(scrollable && { position: "relative", maxWidth: "100%", overflowX: "auto", py: "2px", my: "-2px", scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } }) }}>
      {items.map((it, i) => (
        <AATab
          key={it.value}
          id={`${idPrefix}-${it.value}`}
          controls={`${idPrefix}-panel-${it.value}`}
          tabRef={(el) => (refs.current[i] = el)}
          label={it.label}
          size={size}
          selected={it.value === value}
          disabled={it.disabled}
          leadingIcon={it.icon}
          activeIcon={it.activeIcon}
          trailingIcon={it.trailingIcon}
          count={it.count}
          countLabel={it.countLabel}
          vertical={vertical}
          onRemove={onRemove && it.removable ? () => onRemove(it.value) : undefined}
          onClick={() => onChange(it.value)}
          onKeyDown={(e) => {
            if (e.key === (vertical ? "ArrowDown" : "ArrowRight")) { e.preventDefault(); move(i, 1); }
            else if (e.key === (vertical ? "ArrowUp" : "ArrowLeft")) { e.preventDefault(); move(i, -1); }
            else if (e.key === "Home") { e.preventDefault(); onChange(items[enabled[0]].value); refs.current[enabled[0]]?.focus(); }
            else if (e.key === "End") { e.preventDefault(); const last = enabled[enabled.length - 1]; onChange(items[last].value); refs.current[last]?.focus(); }
            else if ((e.key === "Delete" || e.key === "Backspace") && onRemove && it.removable) { e.preventDefault(); onRemove(it.value); }
          }}
        />
      ))}
    </Box>
  );
};
