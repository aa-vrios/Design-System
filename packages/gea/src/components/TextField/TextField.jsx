import React from "react";
import { useState } from "react";
import { Stack, Typography, Box, IconButton } from "@mui/material";
import { Close, InfoOutlined, ErrorOutlineOutlined, WarningAmberOutlined, Check } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { NotchedOutline, parseBorder } from "../../lib/NotchedOutline";
import { useLocale } from "../../i18n/LocaleContext";
import { useComfortable, useFieldHeight } from "../../lib/Density";

export const STR = {
  writeMe: { es: "Escríbeme (hover/focus reales)", en: "Type here (real hover/focus)" },
  requiredField: { es: "Campo obligatorio", en: "Required field" },
  withError: { es: "Con error", en: "With error" },
  fieldRequired: { es: "Este campo es obligatorio", en: "This field is required" },
  disabledPh: { es: "Deshabilitado", en: "Disabled" },
  search: { es: "Buscar", en: "Search" },
  searchProperty: { es: "Buscar propiedad", en: "Search property" },
  user: { es: "Usuario", en: "Username" },
  username: { es: "Nombre de usuario", en: "Username" },
  email: { es: "Email", en: "Email" },
  emailHelp: { es: "Usamos este email para notificarte", en: "We use this email to notify you" },
  emailInvalid: { es: "Ingresa un email válido", en: "Enter a valid email" },
  clearField: { es: "Limpiar campo", en: "Clear field" },
  sizes: { es: "Tamaños", en: "Sizes" },
  password: { es: "Contraseña", en: "Password" },
  weakPassword: { es: "La contraseña es débil", en: "The password is weak" },
  available: { es: "Nombre de usuario disponible", en: "Username available" },
};

// Text Field — master 171:76, revisado 2026-10-15: 96 variantes = 4 tamaños
// (Small/Medium/Large/Extra Large) × 4 variantes (Primary/Secondary/
// Tertiary/Ghost) × Error × 4 estados (Default/Hover/Active/Disabled).
// Booleanos: Has Leading/Trailing/Close Icon, Has Input Label, Helper Text. Mismo set
// de slots que Autocomplete (Leading Icon, Placeholder + asterisco, Trailing
// Icon, Close Icon, Input Label flotante, Helper Text) — comparten nombres
// de capa idénticos en el árbol de Figma, así que acá se reusa el mismo
// patrón de label flotante en foco ya validado en Autocomplete.
//   Primary:   caja completa 4 bordes, radius 4 (radius.xs). Fill SIEMPRE
//               transparente salvo Hover(brand.soft)/Active(brand.light).
//               Borde brand.border 1px (2px en Active), button-outline-error-border en
//               error, border.default en disabled.
//   Secondary: SOLO borde inferior (radius solo arriba). Fill SIEMPRE
//               background.default salvo Hover/Active/Disabled. A diferencia
//               de la versión anterior, el borde inferior está SIEMPRE
//               visible (brand.border) — antes era transparente en reposo y
//               solo aparecía en focus/error, bug real corregido acá.
//   Tertiary:  compacta, solo borde inferior, SIN fill nunca. El borde SÍ
//               cambia de ancho en Active (1→2px) aunque el color se
//               mantenga — la versión anterior asumía "no cambia en hover/
//               active", verificado como incorrecto contra los datos reales
//               (individualStrokeWeights bottom 1→2 en Active).
// boxSizing:border-box en el contenedor: como el alto de cada size es fijo,
// el borde 1→2px no puede empujar el tamaño total — solo resta 1px al área
// de contenido, así que no hace falta compensar el padding a mano.
export const VARIANT = (t, r = t.radius.xs) => ({
  primary: {
    base:   { borderRadius: `${r}px`, background: "transparent", border: `1px solid ${t.brand.outline}`, padding: "0 11px" }, // alto fijo: el texto se centra con flex (con 16 de padding, Small medía 34 en vez de 32)
    hover:  { background: t.brand.soft },
    active: { background: t.brand.light, border: `2px solid ${t.brand.outline}`, padding: "0 10px" },
    error:  { border: `1px solid ${t.v["button-outline-error-border"]}` },
    errorHover: { background: t.error.soft, border: `2px solid ${t.v["button-outline-error-border"]}`, padding: "0 10px" },
    errorActive: { background: t.error.soft, border: `2px solid ${t.v["button-outline-error-border"]}`, padding: "0 10px" },
    disabled: { background: "transparent", border: `1px solid ${t.action.disabledBorder}` },
  },
  secondary: {
    // padding-top era 6 (bottom 12) — resto vestigial de cuando el label
    // flotante vivía DENTRO de la caja (ver comentario de LABEL_POS más
    // abajo); ahora que el label flota afuera, esa asimetría solo lograba
    // que el placeholder/input quedaran 3.5px por encima del centro real
    // de la caja. Simetrizado a 12/12 — reportado por Marco.
    base:   { borderRadius: `${r}px ${r}px 0 0`, background: t.background.default, borderBottom: `1px solid ${t.brand.outline}`, padding: "12px" },
    hover:  { background: t.brand.soft },
    active: { background: t.brand.light, borderBottom: `2px solid ${t.brand.outline}` },
    error:  { borderBottom: `1px solid ${t.v["button-outline-error-border"]}` },
    errorHover: { background: t.error.soft, borderBottom: `2px solid ${t.v["button-outline-error-border"]}` },
    errorActive: { background: t.error.soft, borderBottom: `2px solid ${t.v["button-outline-error-border"]}` },
    disabled: { background: t.action.disabledBg, borderBottom: `1px solid ${t.text.disabled}` },
  },
  tertiary: {
    // Mismo bug que Secondary (ver comentario ahí) pero peor: padding-top
    // era 0 vs bottom 12, el input quedaba 6.5px por encima del centro.
    // Simetrizado a 12/12 vertical, sin tocar el horizontal (sigue en 0 —
    // Tertiary es a propósito sin padding lateral, el texto arranca en el
    // borde). Con esto Tertiary y Secondary quedan con la misma geometría
    // vertical interna, no solo el mismo alto de caja (que ya coincidía).
    base:   { borderRadius: `${r}px ${r}px 0 0`, background: "transparent", borderBottom: `1px solid ${t.brand.outline}`, padding: "12px 0" },
    // Revisión 2026-10-15: Tertiary ahora SÍ tiene fondo en Hover
    // (button-outline-hover) y Active (button-outline-active), igual que
    // Secondary — antes no tenía fill en ningún estado.
    hover:  { background: t.brand.soft },
    active: { background: t.brand.light, borderBottom: `2px solid ${t.brand.outline}` },
    error:  { borderBottom: `1px solid ${t.v["button-outline-error-border"]}` },
    errorHover: { background: t.error.soft, borderBottom: `2px solid ${t.v["button-outline-error-border"]}` },
    errorActive: { background: t.error.soft, borderBottom: `2px solid ${t.v["button-outline-error-border"]}` },
    disabled: { borderBottom: `1px solid ${t.text.disabled}` },
  },
  // Ghost — 4ª variante (nueva en el master 171:76): sin borde en ningún
  // estado (el trazo inferior existe en la capa pero sin pintura), solo
  // cambia el fondo: Hover = button-outline-hover, Active =
  // button-outline-active. Es la que usa "New Search" dentro de sus celdas.
  ghost: {
    base:   { borderRadius: `${r}px`, background: "transparent", border: "1px solid transparent", padding: "6px 11px" },
    hover:  { background: t.brand.soft },
    active: { background: t.brand.light },
    error:  {},
    errorHover: { background: t.error.soft },
    errorActive: { background: t.error.soft },
    disabled: { background: "transparent" },
  },
});

// `size` — eje independiente del `variant` de arriba (mismo patrón que
// Button: tone/variant separado de size). El archivo de Semantic Tokens
// define una escala Large/Medium/Small (height 66/48/40, icon 20/18/16,
// gap 8/8/6) que antes no tenía dónde vivir: antes el alto estaba
// hardcodeado por variante (Primary/Secondary=60, Tertiary=32), una mezcla
// de dos ejes distintos (estilo visual vs. tamaño) en una sola prop. Se
// decidió (confirmado) NO tocar los padding internos por variante (padX/
// padY): esos valores están ligados a mano al posicionamiento del label
// flotante (`LABEL_POS`, medido vía Playwright) — cambiarlos por tamaño
// arriesgaba romper esa geometría ya verificada sin necesidad, ya que el
// alto del box no afecta esa posición (el label es absolute, mide desde el
// borde superior del box, no desde su alto).
// Revisión 2026-10-15 (decisión de Marco: el componente manda sobre las
// variables "Text Field/Height" 40/48/66, que quedaron desactualizadas en
// Figma): el master ahora tiene 4 tamaños con la MISMA escala que Button —
// 32/40/52/60 — e íconos 16/20/24/24. La tipografía del valor/placeholder
// también escala por tamaño: 10/18 · 12/20 · 16/24 · 16/24.
export const SIZES = {
  // gap ícono↔texto = 4 en los cuatro tamaños (master 171:76, 2026-10-18;
  // antes 6/8/8/8). Las variables text-field-* (alto 40/48/66, ícono
  // 16/18/20) están desactualizadas: manda el master.
  // mlHeight: alto inicial de la variante Multiline (master 171:76,
  // Multiline=Yes, State=Default, medido 2026-11-07: 60 / 64 / 72 / 72).
  // radius por tamaño (2026-10-26): radius-xs / sm / md / lg, igual en
  // Autocomplete y Quantity Stepper; las esquinas que en Figma son 0 siguen en 0.
  small:      { height: 32, mlHeight: 60, icon: 16, gap: 4, fs: 12, lh: 18, radius: 4 }, // 2.0.0: texto 10 → 12
  medium:     { height: 40, mlHeight: 64, icon: 20, gap: 4, fs: 12, lh: 20, radius: 6 },
  large:      { height: 52, mlHeight: 72, icon: 24, gap: 4, fs: 16, lh: 24, radius: 8 },
  extraLarge: { height: 60, mlHeight: 72, icon: 32, gap: 4, fs: 16, lh: 24, radius: 12 }, // ícono 32 como el master
};

// Posición del label flotante por variante. Las coordenadas de "Input
// Label" en el JSON de Figma son restos de un layout viejo (quedan
// solapadas con "Input" incluso ahí — el master nunca muestra esta
// combinación activa en ninguna de las 15 variantes, siempre está oculta),
// así que no son una referencia confiable para el gap vertical exacto.
// Estos valores están recalculados a mano vía Playwright/getBoundingClientRect
// para que el label quede con un espacio real (no pegado) antes del texto:
//   Primary corta el borde de arriba (necesita el "parche" de fondo
//   background.surface detrás del texto para tapar la línea, mismo truco
//   que Autocomplete) — quedó con más margen que antes (-8 → -12) para que
//   no quede tan pegado al valor de abajo.
//   Secondary y Tertiary NO tienen borde arriba que cortar (solo borde
//   inferior), así que flotan por completo arriba de la caja — antes
//   "Secondary" vivía DENTRO del padding-top propio (6px, insuficiente
//   para un label de 16px) y "Tertiary" no subía lo suficiente dado que su
//   caja no reserva padding-top — ambos quedaban literalmente superpuestos
//   con el valor. Sin parche de fondo: no hace falta, no hay borde que tapar.
// `reserve`: como Secondary/Tertiary flotan el label FUERA de su propia
// caja (no tienen borde arriba que lo "corte" como Primary), necesitan
// espacio reservado arriba en el flujo normal del documento — si no,
// chocan con lo que sea que esté antes en la página (ej. un título arriba
// en un formulario). Se reserva siempre que haya `label` (no solo cuando
// está enfocado) para que el layout no salte al hacer foco.
export const LABEL_POS = {
  primary:   { top: -12, left: 12, patch: true,  reserve: 0 },
  secondary: { top: -22, left: 12, patch: false, reserve: 20 },
  tertiary:  { top: -30, left: 0,  patch: false, reserve: 28 },
  // Ghost no reserva espacio propio: el contenedor que lo usa (las celdas
  // de New Search) ya suma 16px de padding-top en estado Filled, que es
  // exactamente donde vive el label en el master.
  ghost:     { top: -16, left: 12, patch: false, reserve: 0 },
};

// "Helper Text" (170:168): 6 tonos. Error/Warning/Success/Info: ícono 12 +
// texto 12/16 SemiBold en chip-*-text. Neutral (master 2026-10-27): ícono
// info en icon-tertiary y texto text-secondary, para ayudas que no son un
// estado. Disabled: ícono icon-disabled y texto text-disabled.
const HELPER_ICONS = { error: ErrorOutlineOutlined, warning: WarningAmberOutlined, success: Check, info: InfoOutlined, neutral: InfoOutlined, disabled: InfoOutlined };
const helperColors = (tone) => {
  const V = tokens.v;
  if (tone === "neutral") return { icon: V["icon-tertiary"], text: V["text-secondary"] };
  if (tone === "disabled") return { icon: V["icon-disabled"], text: V["text-disabled"] };
  return { icon: tokens.chips[tone].text, text: tokens.chips[tone].text };
};
// 12/16 en los dos tamaños (piso de 12px; antes small era 10/14); ícono de 12.
// `size` se conserva por compatibilidad.
const HelperContent = ({ tone, text, size = "medium" }) => {
  const HelperIcon = HELPER_ICONS[tone];
  const c = helperColors(tone);
  // comfortable (1.28.5): 14/20 con ícono de 16.
  const comfortable = useComfortable();
  return (
    <>
      {HelperIcon && <HelperIcon aria-hidden sx={{ fontSize: comfortable ? 16 : 12, color: c.icon, flexShrink: 0 }} />}
      <Typography sx={{ fontSize: comfortable ? 14 : 12, lineHeight: comfortable ? "20px" : "16px", fontWeight: 600, color: c.text }}>{text}</Typography>
    </>
  );
};

// Texto de ayuda suelto (debajo de un Chip Group, un Selectable Card, etc.).
export const AAHelperText = ({ tone = "info", size = "medium", children, id, sx }) => (
  <Stack direction="row" id={id} sx={[{ alignItems: "center", gap: "2px" }, ...(Array.isArray(sx) ? sx : [sx])]}>
    <HelperContent tone={tone} text={children} size={size} />
  </Stack>
);

export const AATextField = ({
  variant = "primary",
  size = "medium",
  label,
  placeholder = "Input",
  required = false,
  disabled = false,
  error = false,
  helperText,
  helperTone = "info",
  leadingIcon: LeadingIcon,
  trailingIcon: TrailingIcon,
  // endAdornment: nodo interactivo al final del campo (ej. el AAIconButton
  // para mostrar u ocultar una contraseña). Reemplaza a trailingIcon.
  endAdornment,
  clearable = false,
  width = 284,
  // "floating" (master: el label aparece arriba del borde al enfocar) o
  // "top": label siempre visible encima del campo, como <label> real.
  labelPlacement = "floating",
  // multiline: <textarea> (descripciones); `rows` es el alto inicial en
  // líneas y crece con el contenido hasta `maxRows`.
  multiline = false,
  // Sin `rows`, el alto inicial es el del master por tamaño (1.28.0; antes
  // 3 líneas, que en Medium daba 86 en vez de 64).
  rows,
  maxRows,
  // prefix: texto fijo antes del valor (ej. "alquilerargentina.com/").
  prefix,
  sx,
  // Modo controlado opcional: si se pasa `value`, el padre es dueño del
  // texto (ej. el formulario de New Search). Sin `value`, sigue siendo
  // no controlado como antes.
  value: controlledValue,
  onValueChange,
  // Handlers del input: se encadenan con los del componente (antes, al ir en
  // el spread final, un onFocus propio pisaba el que sube el label).
  onFocus,
  onBlur,
  onChange,
  ...inputProps
}) => {
  const { t: tr } = useLocale();
  const t = tokens;
  const [innerValue, setInnerValue] = useState("");
  const value = controlledValue ?? innerValue;
  const setValue = (v) => { if (controlledValue === undefined) setInnerValue(v); onValueChange?.(v); };
  const [focused, setFocused] = useState(false);
  const [hover, setHover] = useState(false);
  // comfortable (1.28.5): 56 de alto en desktop / 48 en mobile, valor en
  // 16/24 y label flotante en 14/20 (sube 3 para seguir centrado en el borde).
  const comfortable = useComfortable();
  const sz0 = SIZES[size] || SIZES.medium;
  const fieldH = useFieldHeight(sz0.height);
  const sz = comfortable ? { ...sz0, height: fieldH, fs: Math.max(sz0.fs, 16), lh: Math.max(sz0.lh, 24), icon: Math.max(sz0.icon, 20) } : sz0;
  const v = VARIANT(t, sz.radius)[variant];
  const pos0 = LABEL_POS[variant];
  const pos = comfortable
    ? { ...pos0, top: pos0.top - 3, reserve: pos0.reserve ? pos0.reserve + 6 : 0 }
    : { ...pos0, top: pos0.top - 1, reserve: pos0.reserve ? pos0.reserve + 2 : 0 }; // label 12/16 (antes 10/14)
  const style = {
    ...v.base,
    ...(multiline ? { minHeight: sz.mlHeight, height: "auto", alignItems: "flex-start", paddingTop: "12px", paddingBottom: "12px" } : { height: sz.height }),
    ...(error ? v.error : {}),
    ...(hover && !focused && !disabled ? (error ? v.errorHover : v.hover) : {}),
    ...(focused && !disabled ? (error ? v.errorActive : v.active) : {}),
    ...(disabled ? v.disabled : {}),
  };
  // El label flotante no está atado solo al foco: si ya hay un valor
  // tipeado y el campo pierde el foco, el label se queda arriba en vez de
  // desmontarse y dejar el valor "huérfano" sin contexto — el master de
  // Figma no define un estado "con valor + blur" (solo Default/Hover/
  // Active/Error/Disabled), así que esto es una decisión de UX razonable,
  // no una desviación de un estado explícito.
  const showLabel = focused || value.length > 0;
  const topLabel = labelPlacement === "top";
  // Label flotante (revisión Gandalf 2026-10-27): en reposo y vacío, el
  // placeholder ES el label (con asterisco si es required); con foco o
  // valor, el label sube al borde y adentro queda `placeholder` (el ejemplo),
  // sin repetir el asterisco.
  const floating = Boolean(label) && !topLabel;
  const overlayText = floating && !showLabel ? label : placeholder;
  const overlayAsterisk = required && !topLabel && !(floating && showLabel);
  const reactId = React.useId();
  const inputId = inputProps.id ?? reactId;
  const iconColor = disabled ? t.text.disabled : error ? t.error.main : t.brand.border;
  const showClear = clearable && value && !disabled;
  // Label flotante sobre el borde (Primary): borde con corte real en vez de
  // un parche de fondo (ver NotchedOutline).
  const notch = label && !topLabel && pos.patch ? parseBorder(style.border) : null;
  const boxStyle = notch ? { ...style, border: `${notch.width}px solid transparent`, backgroundClip: "padding-box" } : style;
  return (
    <Box sx={{ width, ...sx }}>
      {/* Spacer real (no margin/padding): el selector de spacing de MUI
          Stack le gana por especificidad a un margin-top puesto acá vía sx
          — mismo bug ya visto con `alignItems` bare de Stack, pero esta vez
          del lado del margin que Stack inyecta a sus hijos. Un bloque con
          altura real, en vez de un margin, no lo toca — y al ser un hijo
          DENTRO de este wrapper (no el propio wrapper), tampoco corre el
          "top" del label flotante, que sigue midiéndose desde el contenedor
          `position:relative` de abajo, sin tener que recalcular el offset. */}
      {label && topLabel && (
        <Typography component="label" htmlFor={inputId} sx={{ display: "block", mb: "8px", fontSize: 14, lineHeight: "20px", fontWeight: 600, color: disabled ? t.text.disabled : t.text.primary }}>
          {label}
          {required && <Box component="span" aria-hidden sx={{ color: disabled ? t.text.disabled : t.chips.error.text }}> *</Box>}
        </Typography>
      )}
      {label && !topLabel && pos.reserve > 0 && <Box sx={{ height: `${pos.reserve}px` }} />}
      <Box sx={{ position: "relative" }}>
      {label && !topLabel && (
        <Box
          sx={{
            position: "absolute",
            top: pos.top,
            left: pos.left,
            px: pos.patch ? 0.5 : 0,
            zIndex: 1,
            lineHeight: 0,
            opacity: showLabel ? 1 : 0,
            transform: showLabel ? "translateY(0)" : "translateY(3px)",
            transition: "opacity 0.16s ease, transform 0.16s ease",
            pointerEvents: "none",
          }}
        >
          {/* "Input Label" (170:297): 12/16 Regular (piso de 12px); Bold en estado Active
              (con foco). Error = chip-error-text, Disabled = text-disabled. */}
          <Typography sx={{ fontSize: comfortable ? 14 : 12, lineHeight: comfortable ? "20px" : "16px", fontWeight: focused && !disabled ? 700 : 400, color: disabled ? t.text.disabled : error ? t.chips.error.text : t.text.primary }}>
            {label}
            {required && <Box component="span" sx={{ color: disabled ? t.text.disabled : t.chips.error.text }}> *</Box>}
          </Typography>
        </Box>
      )}
      <Box
        onMouseEnter={() => !disabled && setHover(true)}
        onMouseLeave={() => setHover(false)}
        sx={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          gap: `${sz.gap}px`,
          boxSizing: "border-box",
          cursor: disabled ? "not-allowed" : "text",
          ...boxStyle,
        }}
      >
        {notch && (
          <NotchedOutline
            width={notch.width} color={notch.color} radius={style.borderRadius} left={pos.left}
            show={showLabel} fontWeight={focused && !disabled ? 700 : 400} fontSize={comfortable ? 14 : 12}
            label={<>{label}{required && " *"}</>}
          />
        )}
        {LeadingIcon && <LeadingIcon sx={{ fontSize: sz.icon, color: iconColor, flexShrink: 0 }} />}
        {prefix && (
          <Typography component="span" aria-hidden sx={{ flexShrink: 0, mr: `${-sz.gap}px`, fontSize: sz.fs, lineHeight: `${sz.lh}px`, color: disabled ? t.text.disabled : t.text.secondary, whiteSpace: "nowrap" }}>
            {prefix}
          </Typography>
        )}
        <Box sx={{ position: "relative", flex: 1, minWidth: 0 }}>
          <Box
            component={multiline ? "textarea" : "input"}
            rows={multiline ? rows ?? 1 : undefined}
            onInput={multiline ? (e) => {
              // Autoalto: crece con el contenido hasta maxRows.
              const el = e.currentTarget; el.style.height = "auto";
              const max = maxRows ? maxRows * sz.lh : Infinity;
              el.style.height = `${Math.min(el.scrollHeight, max)}px`;
              el.style.overflowY = el.scrollHeight > max ? "auto" : "hidden";
            } : undefined}
            value={value}
            disabled={disabled}
            onChange={(e) => { setValue(e.target.value); onChange?.(e); }}
            onFocus={(e) => { setFocused(true); onFocus?.(e); }}
            onBlur={(e) => { setFocused(false); onBlur?.(e); }}
            // Sin <label> real (el label es flotante y el placeholder es un
            // overlay, no el atributo): el nombre accesible sale de acá.
            // inputProps puede pisarlo con su propio aria-label.
            id={inputId}
            aria-label={topLabel && label ? undefined : prefix ? `${label ?? placeholder} (${prefix})` : label ?? placeholder}
            aria-required={required || undefined}
            aria-invalid={error || undefined}
            aria-describedby={helperText ? `${inputId}-helper` : undefined}
            sx={{
              all: "unset",
              display: "block",
              width: "100%",
              boxSizing: "border-box",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: sz.fs,
              lineHeight: `${sz.lh}px`,
              color: disabled ? t.text.disabled : t.text.primary,
              cursor: disabled ? "not-allowed" : "text",
              ...(multiline && { resize: "none", whiteSpace: "pre-wrap", overflowWrap: "anywhere", minHeight: rows ? `${rows * sz.lh}px` : `${sz.mlHeight - 26}px` }),
            }}
            {...inputProps}
          />
          {!value && (
            <Box
              sx={{
                position: "absolute", inset: 0, display: "flex", alignItems: multiline ? "flex-start" : "center",
                pointerEvents: "none", fontSize: sz.fs, lineHeight: `${sz.lh}px`, fontFamily: "'Plus Jakarta Sans', sans-serif",
                // Placeholder del master Text Field (171:76, 2026-10-18):
                // text-tertiary (también con error desde 1.28.5: en
                // chip-error-text parecía un valor cargado), disabled =
                // text-disabled. El asterisco va en 16/24 chip-error-text.
                // Sobre el fondo tintado de Hover/Active pasa a text-secondary
                // (text-tertiary no llegaba a 4,5:1, revisión 2026-10-21).
                color: disabled ? t.text.disabled : (hover || focused) ? t.text.secondary : t.text.tertiary, overflow: "hidden", whiteSpace: multiline ? "normal" : "nowrap",
              }}
            >
              {overlayText}
              {overlayAsterisk && <Box component="span" sx={{ color: disabled ? t.text.disabled : t.chips.error.text, fontSize: 16, lineHeight: "24px", ml: "2px" }}>*</Box>}
            </Box>
          )}
        </Box>
        {showClear ? (
          // Antes un <Close onClick> suelto — mismo problema que el cierre
          // del Toast: sin foco de teclado, sin nombre accesible, target de
          // 16px (bajo el mínimo de 24×24 de WCAG 2.5.8). IconButton real
          // agranda el área táctil sin cambiar el tamaño visual del ícono.
          // A propósito NO es AAIconButton — mismo criterio documentado en
          // Toast.stories.jsx (glyph de utilidad inline, no una instancia
          // del Icon Button cuadrado standalone de 32/40/48px del DS).
          <IconButton
            size="small"
            onClick={() => setValue("")}
            aria-label={tr(STR.clearField)}
            sx={{ p: 0.5, flexShrink: 0, color: error ? t.error.main : t.text.tertiary }}
          >
            <Close sx={{ fontSize: sz.icon }} />
          </IconButton>
        ) : endAdornment ? (
          <Box sx={{ display: "flex", alignItems: "center", flexShrink: 0, my: "-8px", mr: "-8px" }}>{endAdornment}</Box>
        ) : (
          TrailingIcon && <TrailingIcon sx={{ fontSize: sz.icon, color: iconColor, flexShrink: 0 }} />
        )}
      </Box>
      {helperText && (
        // OJO: alignItems como prop bare de Stack no aplica (bug recurrente
        // de MUI Stack en este DS) — tiene que ir dentro de sx.
        <Stack direction="row" id={`${inputId}-helper`} sx={{ alignItems: "center", gap: "2px", mt: 0.5 }}>
          {/* Helper Text (170:168) pegado al borde izquierdo, sin sangría
              (master revisado por Marco 2026-10-27). */}
          <HelperContent tone={error ? "error" : disabled ? "disabled" : helperTone} text={helperText} size={size === "small" ? "small" : "medium"} />
        </Stack>
      )}
      </Box>
    </Box>
  );
};
