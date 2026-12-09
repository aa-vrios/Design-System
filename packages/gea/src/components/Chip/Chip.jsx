import React from "react";
import { Chip, Box } from "@mui/material";
import {
  MoveToInbox,
  Check,
  CheckCircle,
  Block,
  FlightLand,
  Timer,
} from "@mui/icons-material";
import FreeCancellation from "../../lib/icons/FreeCancellation";
import { varTokens as tokens } from "../../theme";
import { AAStateIcon } from "../../lib/StateIcon";
import { useLocale } from "../../i18n/LocaleContext";
import { useComfortable } from "../../lib/Density";

// Chip — página "Chip" del Figma (nodo 16:1899, verificado vía API contra
// las 150 variantes reales: 3 tamaños × 5 variantes × 10 tonos, incluyendo
// Disabled). "secondary" (10mo tono) agregado en la reconciliación 2026-08
// junto con el resto del rol de marca Secondary; "solid" y "outlineSoft"
// (variantes 4ta y 5ta) agregadas en la misma pasada — faltaban por
// completo. Tres correcciones sobre la versión anterior:
//   1. Outline: fondo TRANSPARENTE (antes usaba background.surface, blanco
//      opaco — se notaba mal en dark mode, donde el chip quedaba con un
//      fondo blanco que no correspondía).
//   2. borderRadius: 999 como número plano en sx se multiplica por
//      theme.shape.borderRadius (mismo bug ya visto en Badge/Avatar) —
//      pasa a string para evitarlo.
//   3. "solid" faltaba: el Filled real de Figma (fondo saturado) — el DS
//      solo tenía la variante pastel bajo el nombre "filled".
// Nombres en código → Figma: solid = Filled, filled = Filled Soft, outline =
// Outline, outlineSoft = Outline Soft, ghost = Ghost (ver chipColors).
// Slot oculto "Dot" (8×8) encontrado al escanear el árbol — expuesto como
// prop `dot`, alternativo al `icon` nativo de MUI (no se combinan).
// Slot oculto "Avatar" (nestea una instancia real de Avatar Photos,
// 715:605) — mismo lugar que el ícono/dot, para chips tipo "Asignado a
// [foto]". Expuesto como prop `avatar` (pasa directo al `avatar` nativo de
// MUI Chip), antes ausente por completo.
export const TONES = ["primary", "secondary", "success", "error", "warning", "info", "violet", "teal", "maroon", "neutral"];
// gap: nuevo — el archivo de Semantic Tokens define chip-gap-sm/md/lg =
// 4/6/8 (espacio ícono↔label), antes ausente (MUI Chip traía su propio
// margin interno del ícono, sin relación con esta escala).
export const SIZES = {
  // lh: line-height del label en el master (12/16 · 13/18 · 14/20)
  small:  { h: 28, fs: 12, lh: 16, px: 8,  icon: 14, gap: 4 },
  medium: { h: 32, fs: 13, lh: 18, px: 8,  icon: 16, gap: 6 },
  large:  { h: 36, fs: 14, lh: 20, px: 10, icon: 18, gap: 8 },
  // XL (2026-10-29): 44 de alto para chips que se tocan en mobile (Chip
  // Group como selector); en Figma solo existe en Outline Soft y Filled.
  xlarge: { h: 44, fs: 14, lh: 20, px: 12, icon: 20, gap: 8 },
};

// Colores por variante y estado (master 16:1899, revisado 2026-10-21): cada
// capa está atada a Chip/<Variante>/<Tono>/chip-<tono>-<variante>-<prop>,
// con State Default/Hover/Active. El texto no cambia con el estado; Ghost
// no tiene fondo en reposo y usa chip-*-ghost-bg-hover/-active al
// interactuar. Disabled es un tono más del master, con
// grises neutros. "neutral" no existe en Figma: se mantiene por compatibilidad
// con el gris de chips.neutral, sin estados.
const SLUG = { solid: "filled", filled: "filled-soft", outline: "outline", outlineSoft: "outline-soft", ghost: "ghost" };
const DISABLED = {
  solid:       { bg: "action-disabled-bg" },
  filled:      { bg: "action-disabled-bg", border: "border-default" },
  outline:     { border: "button-outline-disabled-border" },
  outlineSoft: { bg: "background-default", border: "button-outline-disabled-border" },
  ghost:       {},
};
const same = (bg, border, text, icon = text) => ({ bg, bgHover: bg, bgActive: bg, border, borderHover: border, borderActive: border, text, icon });
export const chipColors = (tone, variant, disabled) => {
  const V = tokens.v, T = "transparent";
  if (disabled) {
    const d = DISABLED[variant];
    return same(d.bg ? V[d.bg] : T, d.border ? V[d.border] : T, V["text-disabled"]);
  }
  if (tone === "neutral") {
    const n = tokens.chips.neutral;
    return {
      solid: same(n.text, T, tokens.text.inverse), filled: same(n.bg, T, n.text),
      outline: same(T, n.border, n.text), outlineSoft: same(n.softBg, n.border, n.text), ghost: same(T, T, n.text),
    }[variant];
  }
  const k = (prop) => V[`chip-${tone}-${SLUG[variant]}-${prop}`];
  const hasBg = variant !== "ghost", hasBorder = variant !== "solid" && variant !== "ghost";
  return {
    bg: hasBg ? k("bg") : T, bgHover: k("bg-hover"), bgActive: k("bg-active"),
    border: hasBorder ? k("border") : T, borderHover: hasBorder ? k("border-hover") : T, borderActive: hasBorder ? k("border-active") : T,
    text: k("text"), icon: k("icon"),
  };
};

// trailingIcon: "Has Trailing Icon" del master (16:1899), oculto por
// default. El Chip de MUI solo tiene ícono final cuando es removible
// (deleteIcon + onDelete), así que el ícono decorativo va dentro del label.
// activeIcon: versión Filled del ícono; se ve presionado o seleccionado
// (aria-pressed / aria-checked), con AAStateIcon.
export const AAChip = ({ tone = "primary", variant = "filled", size = "medium", disabled, dot = false, label = "Chip", icon, activeIcon, avatar, trailingIcon: TrailingIcon, ...props }) => {
  const comfortable = useComfortable();
  // comfortable (1.28.5): texto mínimo 14/20 en Small y Medium.
  const s = comfortable ? { ...SIZES[size], fs: Math.max(SIZES[size].fs, 14), lh: Math.max(SIZES[size].lh, 20) } : SIZES[size];
  const c = chipColors(tone, variant, disabled);
  const styles = { background: c.bg, color: c.text, border: `1px solid ${c.border}` };
  const V = tokens.v;
  // Focus (master 16:1899, State=Focus): colores de Hover + Focus Ring de 2px
  // action-primary a 2px del chip.
  const interaction = disabled ? {} : {
    "&.MuiChip-clickable:hover": { background: c.bgHover, borderColor: c.borderHover },
    "&.MuiChip-clickable:active": { background: c.bgActive, borderColor: c.borderActive, boxShadow: "none" },
    "&.MuiChip-clickable.Mui-focusVisible": { background: c.bgHover, outline: `2px solid ${V["action-primary"]}`, outlineOffset: "2px" },
  };
  const dotIcon = dot ? (
    <Box component="span" sx={{ width: 8, height: 8, borderRadius: "50%", background: c.icon, display: "inline-block", flexShrink: 0 }} />
  ) : undefined;
  return (
    <Chip
      // disabled también llega al Chip de MUI: bloquea click y foco. Su
      // opacidad .38 se anula: el aspecto deshabilitado ya viene del master.
      disabled={disabled}
      label={TrailingIcon ? (
        // Master 16:1899: el ícono final es Icon Semantic de 16 en los tres
        // tamaños, a 4px del texto (padding del Label) y pegado al padding
        // del chip.
        <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
          {label}
          <TrailingIcon aria-hidden sx={{ fontSize: 16 }} />
        </Box>
      ) : label}
      icon={dot ? dotIcon : icon && activeIcon ? <AAStateIcon icon={icon} activeIcon={activeIcon} /> : icon}
      avatar={avatar}
      {...props}
      sx={{
        ...styles,
        // Ghost: sin caja (alto = line-height 16/20/24 según tamaño).
        height: variant === "ghost" ? s.h - 12 : s.h,
        fontSize: s.fs,
        lineHeight: `${s.lh}px`,
        fontWeight: 600,
        borderRadius: "999px",
        // Bug real: paddingLeft del label era SIEMPRE s.px+4, pensado para
        // el caso "solo texto" (separación entre el borde curvo del chip y
        // la primera letra, sin nada más ahí). Con un ícono custom (ej. el
        // ícono de tendencia de Amount Summary Card) ese padding se sumaba
        // AL gap que ya pone el ícono (marginRight: s.gap), dejando un
        // hueco enorme entre ícono y texto — se veían "desconectados". El
        // dot NO se toca (decisión previa documentada abajo, deliberada).
        // Medido en el master 16:1899 (2026-10-18): padding del chip 8/8/10
        // (S/M/L) + padding del Label 4 a cada lado. Con ícono o avatar, el
        // ícono queda a 8/8/10 del borde y a 4 del texto en los tres tamaños.
        // El borde de 1px del chip es interior en Figma; en CSS suma → -1.
        "& .MuiChip-label": { paddingLeft: (icon || avatar) && !dot ? "4px" : `${s.px + 3}px`, paddingRight: TrailingIcon ? `${s.px - 1}px` : `${s.px + 3}px` },
        // Solo se toca el margin IZQUIERDO del dot (padding entre el borde
        // del chip y el dot) — el gap entre el dot y el label queda con el
        // default de MUI, sin tocar.
        "& .MuiChip-icon": dot
          ? { color: c.icon, marginLeft: `${s.px - 1}px` }
          : { color: c.icon, fontSize: s.icon, marginLeft: `${s.px - 1}px`, marginRight: 0 },
        "& .MuiChip-avatar": { width: s.icon, height: s.icon, marginLeft: `${s.px - 1}px`, marginRight: 0 },
        "& .MuiChip-deleteIcon": { color: styles.color, opacity: 0.6, "&:hover": { color: styles.color, opacity: 1 } },
        ...interaction,
        "&.Mui-disabled": { opacity: 1, cursor: "not-allowed", pointerEvents: "none" },
        ...props.sx,
      }}
    />
  );
};

// Base Component _ Request Chip — master aparte del Figma (nodo 139:2642, verificado
// vía API), NO una variante más de AAChip: 7 estados fijos, cada uno con su
// propio ícono y su propia combinación tono+filled/outline (no se derivan
// de las 3 variantes genéricas de arriba).
//   Solicitud Recibida    → warning filled  · move_to_inbox
//   Reserva Aceptada      → success outline · check
//   Reserva Confirmada    → success filled  · check_circle
//   Ingreso Próximo       → info    filled  · flight_land
//   Cancelación Pendiente → error   outline · timer
//   Reserva Cancelada     → error   filled  · free_cancellation
//   Fecha Bloqueada       → neutral outline · block (usa text.disabled/border.default, no chips.neutral)
// Claves estables (no el label visible) — así el status sirve de key/prop
// de comparación en Cards.stories.jsx sin importar el idioma activo.
export const STATUS_SPEC = {
  received:      { tone: "warning", Icon: MoveToInbox,      filled: true,  labelEs: "Solicitud recibida",    labelEn: "Request received" },
  accepted:      { tone: "success", Icon: Check,             filled: false, labelEs: "Reserva aceptada",      labelEn: "Booking accepted" },
  confirmed:     { tone: "success", Icon: CheckCircle,       filled: true,  labelEs: "Reserva confirmada",    labelEn: "Booking confirmed" },
  upcoming:      { tone: "info",    Icon: FlightLand,        filled: true,  labelEs: "Ingreso próximo",       labelEn: "Upcoming check-in" },
  cancelPending: { tone: "error",   Icon: Timer,              filled: false, labelEs: "Cancelación pendiente", labelEn: "Cancellation pending" },
  cancelled:     { tone: "error",   Icon: FreeCancellation,  filled: true,  labelEs: "Reserva cancelada",     labelEn: "Booking cancelled" },
  blocked:       { tone: "neutral", Icon: Block,              filled: false, labelEs: "Fecha bloqueada",       labelEn: "Date blocked" },
};

// Size (master 2026-10-18): Small 28 (texto 12/16, ícono 14, padding Y 4)
// y Medium 32 (13/18, ícono 16, padding Y 6). Horizontal: 8 a la izquierda
// y 12 a la derecha (el label lleva 4 de padding), con borde interior.
export const AAStatusChip = ({ status = "received", size = "medium" }) => {
  const comfortable = useComfortable(); // comfortable (1.28.7): texto mínimo 14/20.
  const { locale } = useLocale();
  const { tone, Icon, filled, labelEs, labelEn } = STATUS_SPEC[status] ?? STATUS_SPEC.received;
  const label = locale === "en" ? labelEn : labelEs;
  const isBlocked = status === "blocked";
  const c = tokens.chips[tone];
  // "Fecha Bloqueada" es la única excepción: usa el par disabled, no chips.neutral
  // text-tertiary (1.28.11): "Fecha bloqueada" es un estado, no un control deshabilitado (text-disabled daba 2.3:1).
  const color = isBlocked ? tokens.text.tertiary : c.text;
  // Master: las rellenas llevan el borde de Filled Soft; las otras, el de Outline.
  const border = isBlocked ? tokens.v["button-outline-disabled-border"]
    : tone === "neutral" ? c.border
    : tokens.v[`chip-${tone}-${filled ? "filled-soft" : "outline"}-border`];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        // width explícito, no confiar en el auto-size de inline-flex — con
        // borde visible (variantes outline) el navegador a veces calcula de
        // más y deja hueco vacío a la derecha (mismo bug visto en Badge).
        width: "max-content",
        height: size === "small" ? 28 : 32,
        padding: "0 11px 0 7px",
        borderRadius: 999,
        background: filled ? c.bg : "transparent",
        border: `1px solid ${border}`,
        color,
        fontSize: comfortable ? 14 : size === "small" ? 12 : 13,
        lineHeight: comfortable ? "20px" : size === "small" ? "16px" : "18px",
        fontWeight: 600,
        letterSpacing: 0.2,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        boxSizing: "border-box",
        whiteSpace: "nowrap",
      }}
    >
      <Icon sx={{ fontSize: size === "small" ? 14 : 16, color: "inherit", flexShrink: 0 }} />
      {label}
    </span>
  );
};
