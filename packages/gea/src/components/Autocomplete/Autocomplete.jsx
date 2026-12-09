import React from "react";
import { Autocomplete as MuiAutocomplete } from "@mui/material";
import { Box } from "@mui/material";
import { Typography } from "@mui/material";
import {
  ExpandMore,
  Close,
  Check,
} from "@mui/icons-material";
import { useState } from "react";
import { varTokens as tokens } from "../../theme";
import { AAHelperText } from "../TextField/TextField";
import { useComfortable, useFieldHeight } from "../../lib/Density";
import { slots } from "../../lib/muiCompat";

export const STR = {
  defaultHover: { es: "Default (hover/focus real con el mouse)", en: "Default (real hover/focus with mouse)" },
  error: { es: "Error", en: "Error" },
  disabled: { es: "Disabled", en: "Disabled" },
  fieldRequired: { es: "Este campo es obligatorio", en: "This field is required" },
  neighborhoodOrArea: { es: "Barrio o zona", en: "Neighborhood or area" },
  egPalermo: { es: "Ej: Palermo", en: "E.g.: Palermo" },
  neighborhoodsOfInterest: { es: "Barrios de interés", en: "Neighborhoods of interest" },
  selectOneOrMore: { es: "Selecciona uno o más barrios", en: "Select one or more neighborhoods" },
  neighborhoodSelected: { es: "barrio", en: "neighborhood" },
  neighborhoodsSelected: { es: "barrios", en: "neighborhoods" },
  selected: { es: "seleccionado", en: "selected" },
  selectedPlural: { es: "seleccionados", en: "selected" },
  searchByTypeOrArea: { es: "Buscar por tipo o barrio", en: "Search by type or neighborhood" },
  typeToSearch: { es: "Escribe para buscar", en: "Type to search" },
  propertyTypeGroup: { es: "Tipo de propiedad", en: "Property type" },
  neighborhoodGroup: { es: "Barrio", en: "Neighborhood" },
  propertyType: { es: "Tipo de propiedad", en: "Property type" },
  chooseType: { es: "Elige un tipo", en: "Choose a type" },
  chooseNeighborhood: { es: "Elige un barrio", en: "Choose a neighborhood" },
  searchArea: { es: "Buscar zona", en: "Search area" },
  enterNeighborhood: { es: "Ingresa el barrio", en: "Enter the neighborhood" },
  showingPropertiesIn: { es: "Mostrando propiedades en", en: "Showing properties in" },
  enterNeighborhoodToSearch: { es: "Ingresa el barrio donde quieres buscar", en: "Enter the neighborhood you want to search" },
};

// Autocomplete — verificado vía Figma API (nodo 1452:859). 4 variantes reales
// (no un solo look con "outlined/filled" como MUI trae por default):
//   Primary:   caja completa 4 bordes, radius 4, alto 60, padding 12/16
//               Default border=brand.border · Hover fill=brand.soft ·
//               Active fill=brand.light + border 2px · Error border=button-outline-error-border ·
//               Disabled border=border.default
//   Secondary: mismo alto 60 pero "filled" — solo radius arriba, borde inferior
//               1px, fondo SIEMPRE background.default (cambia con hover/active)
//   Tertiary:  compacta, alto 32, solo borde inferior 1px, sin fondo nunca —
//               el borde NO cambia en hover/active (a diferencia de Primary)
//   Ghost:     igual a Tertiary pero sin borde en ningún estado — texto solo
// El leading icon, el ícono de "clear" (x), el label flotante y el helper
// text son slots opcionales — todos ocultos por defecto en el Figma, se
// muestran solo si el consumidor los pasa por props.
// Revisión 2026-10-15 contra el master 1452:859 (regla: manda el master):
// el componente ahora tiene un eje Size igual a Text Field — Small 32 /
// Medium 40 (default) / Large 52 / Extra Large 60, texto 10/18 · 12/20 ·
// 16/24 · 16/24 e íconos 16/20/24/24 — en las 4 variantes. Antes el alto
// estaba atado a la variante (Primary/Secondary 60, Tertiary/Ghost 32).
// Padding horizontal 12 en todas; el alto fijo centra el contenido.
export const AC_SIZES = {
  // radius por tamaño (2026-10-26), igual que Text Field; también el panel de opciones.
  small:      { h: 32, fs: 12, lh: 18, icon: 12, radius: 4 }, // 2.0.0: texto 10 → 12 // íconos 12 en Small (ajuste de Marco, 2026-10-26)
  medium:     { h: 40, fs: 12, lh: 20, icon: 20, radius: 6 },
  large:      { h: 52, fs: 16, lh: 24, icon: 24, radius: 8 },
  extraLarge: { h: 60, fs: 16, lh: 24, icon: 24, radius: 12 },
};
export const VARIANT_BOX = (t, r = t.radius.xs) => ({
  primary: {
    // OJO: "borderRadius" en sx trata un número plano como múltiplo de
    // theme.shape.borderRadius (=4 en este DS) — pasar el string en px
    // evita que 4 se multiplique a 16.
    borderRadius: `${r}px`,
    border: `1px solid ${t.brand.outline}`,
    background: "transparent",
    padding: "0 11px", // borde interior en Figma: -1
  },
  secondary: {
    borderRadius: `${r}px ${r}px 0 0`,
    border: "none",
    borderBottom: `1px solid ${t.brand.outline}`,
    background: t.background.default,
    padding: "0 12px",
  },
  tertiary: {
    borderRadius: `${r}px ${r}px 0 0`,
    border: "none",
    borderBottom: `1px solid ${t.brand.outline}`,
    background: "transparent",
    padding: "0 12px",
  },
  ghost: {
    borderRadius: `${r}px`,
    border: "none",
    background: "transparent",
    padding: "0 12px",
  },
});

// Indicador de selección por opción — oculto por defecto (lista plana, sin
// ícono) y opt-in vía `optionIndicator="radio"|"checkbox"` cuando el
// consumidor necesita selección visible en la lista (single/multi select).
// Figma: _Option Indicator (1904:4158) y Autocomplete · Lista, Indicator.
export const OptionIndicator = ({ kind, selected, t }) => {
  if (kind === "radio") {
    return (
      <Box
        component="span"
        sx={{
          flexShrink: 0, width: 20, height: 20, borderRadius: "50%",
          borderWidth: "2px", borderStyle: "solid", borderColor: t.brand.border,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        {selected && <Box sx={{ width: 10, height: 10, borderRadius: "50%", background: t.brand.border }} />}
      </Box>
    );
  }
  if (kind === "checkbox") {
    return (
      <Box
        component="span"
        sx={{
          flexShrink: 0, width: 18, height: 18, borderRadius: "4px",
          borderWidth: selected ? 0 : "2px", borderStyle: "solid", borderColor: t.brand.border,
          background: selected ? t.brand.border : "transparent",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        {selected && <Check sx={{ fontSize: 14, color: t.text.inverse }} />}
      </Box>
    );
  }
  return null;
};

export const AAAutocomplete = ({
  variant = "primary",
  size = "medium",
  label,
  placeholder = "Selecciona una opción",
  required = false,
  disabled = false,
  error = false,
  helperText,
  leadingIcon: LeadingIcon,
  optionIndicator = "none",
  getOptionIcon,
  // Texto de resumen (ej. valores elegidos en un multi-select con checkbox,
  // separados por coma) que se muestra en reposo en vez del placeholder.
  // Va en un <span> real superpuesto, no en el atributo placeholder: los
  // navegadores no aplican text-overflow:ellipsis de forma confiable sobre
  // ::placeholder, así que el corte con "…" no se veía.
  valueSummary,
  multiple = false,
  // "floating" (master) o "top": label siempre visible encima del campo.
  labelPlacement = "floating",
  // Opciones en varias líneas (ej. direcciones completas); el master es de
  // una línea de 44px con "…".
  wrapOptions = false,
  // MUI exige options: [] por defecto para que el campo se monte vacío.
  options = [],
  // attachedBottom (1.28.12, pedido de Gandalf): esquinas de abajo rectas,
  // para pegar debajo un AALocationMap variant="field" attached y que se
  // lean como una sola caja.
  attachedBottom = false,
  groupHeaders = false,
  sx,
  ...autocompleteProps
}) => {
  const t = tokens;
  // Texto de cada opción: el getOptionLabel que llega por props (el mismo que
  // MUI usa para el input y los tags) o, si no viene, el string tal cual o
  // option.label. Así el renglón de la lista y el campo muestran lo mismo.
  const getLabel = autocompleteProps.getOptionLabel
    ?? ((o) => (typeof o === "string" ? o : o?.label ?? ""));
  // Figma: el Label flotante que corta el borde arriba SOLO aparece cuando
  // el usuario hace foco/click en el campo — no es un rótulo permanente.
  // En reposo solo se ve el Placeholder adentro del input.
  const [focused, setFocused] = useState(false);
  // Revisión Gandalf 2026-10-27: el label también queda arriba con una
  // opción elegida o texto escrito, no solo con foco. Se sigue el valor
  // encadenando onChange/onInputChange (los del consumidor se llaman igual).
  const { onChange: onChangeProp, onInputChange: onInputChangeProp } = autocompleteProps;
  const hasInitial = (v) => (Array.isArray(v) ? v.length > 0 : v != null && v !== "");
  const [hasText, setHasText] = useState(() => hasInitial(autocompleteProps.inputValue) || hasInitial(autocompleteProps.value) || hasInitial(autocompleteProps.defaultValue));
  const [hasChoice, setHasChoice] = useState(() => hasInitial(autocompleteProps.value) || hasInitial(autocompleteProps.defaultValue));
  const controlledChoice = autocompleteProps.value !== undefined ? hasInitial(autocompleteProps.value) : hasChoice;
  // comfortable (1.28.5): 56 / 48 de alto, valor 16/24, label 14/20.
  const comfortable = useComfortable();
  const sz0 = AC_SIZES[size] || AC_SIZES.medium;
  const fieldH = useFieldHeight(sz0.h);
  const sz = comfortable ? { ...sz0, h: fieldH, fs: Math.max(sz0.fs, 16), lh: Math.max(sz0.lh, 24), icon: Math.max(sz0.icon, 20) } : sz0;
  const base0 = { ...VARIANT_BOX(t, sz.radius)[variant], height: sz.h };
  const base = attachedBottom ? { ...base0, borderBottomLeftRadius: 0, borderBottomRightRadius: 0 } : base0;
  const hasBorderState = true;
  // En error, el hover/focus tiene que seguir leyéndose como error (rojo
  // tenue), no taparlo con el teal genérico de brand — antes el hover
  // pisaba el estado de error por completo.
  const hoverFill = error ? t.error.soft : t.brand.soft;
  const focusFill = error ? t.error.soft : t.brand.light;
  const activeBorder = error ? t.v["button-outline-error-border"] : t.brand.outline;
  const borderColorsBySate = hasBorderState
    ? {
        // Error + Hover: borde de 2px (master 1452:859), como Active.
        "&:hover": !disabled && {
          background: hoverFill,
          borderColor: activeBorder,
          ...(error && (variant === "primary"
            ? { border: `2px solid ${activeBorder}`, padding: "0 10px" }
            : variant === "ghost" ? {} : { borderBottom: `2px solid ${activeBorder}` })),
        },
        "&:focus-within": !disabled && {
          background: focusFill,
          ...(variant === "primary"
            ? { border: `2px solid ${activeBorder}`, padding: "0 10px" }
            : variant === "ghost"
              ? {}
              : { borderBottom: `2px solid ${activeBorder}` }),
        },
      }
    : {};

  const stateOverride = disabled
    ? {
        opacity: 1,
        ...(variant === "primary" && { borderColor: t.action.disabledBorder }),
        ...(variant === "secondary" && { borderBottomColor: t.text.disabled }),
        ...(variant === "tertiary" && { borderBottomColor: t.text.disabled }),
        background: variant === "secondary" ? t.background.default : base.background,
        cursor: "not-allowed",
      }
    : error
    ? {
        ...(variant === "primary" && { borderColor: t.v["button-outline-error-border"] }),
        ...(variant === "secondary" && { borderBottomColor: t.v["button-outline-error-border"] }),
        ...(variant === "tertiary" && { borderBottomColor: t.v["button-outline-error-border"] }),
        // El valor y el placeholder no se pintan de error (1.28.5): un
        // placeholder rojo parecía un valor cargado. Error = borde, ícono y
        // helper text, como en AATextField.
        "& .MuiAutocomplete-popupIndicator svg": { color: `${t.error.main} !important` },
      }
    : {};

  const topLabel = labelPlacement === "top";
  const reactId = React.useId();
  const inputId = autocompleteProps.id ?? reactId;
  const showLabel = focused || hasText || controlledChoice || Boolean(valueSummary);
  // En reposo y vacío el placeholder es el label (con asterisco si es
  // required); con foco o valor, el label sube y adentro queda `placeholder`
  // sin repetir el asterisco. Solo donde hay label flotante (Primary y
  // Secondary); en Tertiary/Ghost sigue el placeholder de siempre.
  const floating = Boolean(label) && !topLabel && variant !== "tertiary" && variant !== "ghost";
  // El asterisco va en un <span> chip-error-text sobre el input, como en
  // AATextField (1.28.3): dentro del placeholder nativo salía gris.
  const restText = floating && !showLabel ? label : placeholder;
  const restAsterisk = required && !topLabel && (floating ? !showLabel : true);
  const showRest = restAsterisk && !hasText && !valueSummary && !controlledChoice;
  const placeholderText = showRest ? "" : restText;
  return (
    // data-aa-attached: el AALocationMap variant="field" attached que va
    // justo debajo lee el foco y el error de acá (1.28.13).
    <Box data-aa-attached={attachedBottom ? (error ? "error" : "default") : undefined} sx={{ width: 284, position: "relative", ...sx }}>
      {label && topLabel && (
        <Typography component="label" htmlFor={inputId} sx={{ display: "block", mb: "8px", fontSize: 14, lineHeight: "20px", fontWeight: 600, color: disabled ? t.text.disabled : t.text.primary }}>
          {label}
          {required && <Box component="span" aria-hidden sx={{ color: disabled ? t.text.disabled : t.chips.error.text }}> *</Box>}
        </Typography>
      )}
      {/* El panel abierto (nodo 192:7274) nestea una instancia real de
          "Scroll Bar" (componentId 193:8080) — mismos tokens que
          ScrollBar.stories.jsx (AAScrollTrack): track=action.disabledBg,
          thumb=action.disabledText. Antes decía "mismo patrón" en el
          comentario pero seguía con background.subtle/#9e9e9e hardcodeado,
          los valores viejos de antes de corregir el componente ScrollBar. */}
      <style>{`
        .aa-autocomplete-listbox::-webkit-scrollbar { width: 14px; }
        .aa-autocomplete-listbox::-webkit-scrollbar-track { background: ${t.action.disabledBg}; border-radius: 8px; border: 4px solid transparent; background-clip: content-box; }
        .aa-autocomplete-listbox::-webkit-scrollbar-thumb { background: ${t.action.disabledText}; border-radius: 8px; border: 4px solid transparent; background-clip: content-box; }
      `}</style>
      {label && !topLabel && variant !== "tertiary" && variant !== "ghost" && (
        // Montado siempre (no condicionado a `focused`) para que la
        // transición de opacity/transform pueda animar in/out — si se
        // desmontara con el estado, aparecería/desaparecería de golpe.
        <Box
          sx={{
            position: "absolute",
            top: comfortable ? -11 : -9,
            left: 12,
            px: 0.5,
            background: t.background.surface,
            zIndex: 1,
            lineHeight: 0,
            opacity: showLabel ? 1 : 0,
            transform: showLabel ? "translateY(0)" : "translateY(3px)",
            transition: "opacity 0.16s ease, transform 0.16s ease",
            pointerEvents: "none",
          }}
        >
          {/* "Input Label" (170:297): 12/16, Bold en Active (con foco) y
              Regular con valor y sin foco, como el Text Field. */}
          <Typography sx={{ fontSize: comfortable ? 14 : 12, lineHeight: comfortable ? "20px" : "16px", fontWeight: focused ? 700 : 400, color: error ? t.chips.error.text : t.text.primary }}>
            {label}
            {required && <Box component="span" sx={{ color: t.chips.error.text }}> *</Box>}
          </Typography>
        </Box>
      )}
      <MuiAutocomplete
        options={options}
        id={inputId}
        disabled={disabled}
        multiple={multiple}
        popupIcon={<ExpandMore sx={{ color: disabled ? t.text.disabled : t.brand.border, fontSize: sz.icon }} />}
        clearIcon={<Close sx={{ color: t.text.tertiary, fontSize: 16 }} />}
        {...slots({
          paper: {
            sx: {
              mt: 0.5,
              borderRadius: `${sz.radius}px`,
              border: `1px solid ${t.border.subtle}`,
              background: t.v["surface-level1"],
              // "Autocomplete Options" (1.29.1): 6px de aire en los cuatro lados
              // (antes 12 arriba y abajo y 0 / 3 a los costados).
              py: "6px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.10)", // "Autocomplete Options" del master
            },
          },
          listbox: {
            className: "aa-autocomplete-listbox",
            // 1.29.1: 6px de aire a cada lado (antes 0 a la izquierda y 3 a
            // la derecha), así el resaltado de la opción queda parejo.
            sx: { padding: "0 6px", maxHeight: 308 },
          },
        }, { listbox: "ListboxProps" })}
        // groupHeaders (1.29.0, opcional para no cambiar listas agrupadas que
        // ya existen): encabezado de grupo 12/16 SemiBold text-secondary, no
        // seleccionable, sobre sus opciones (ej. destinos por región).
        // Figma: Autocomplete · Lista (1904:5000), Has Group Headers.
        renderGroup={autocompleteProps.renderGroup ?? (groupHeaders ? (params) => (
          <li key={params.key} role="presentation">
            <Box component="div" aria-hidden sx={{ px: "10px", pt: "12px", pb: "4px", fontSize: 12, lineHeight: "16px", fontWeight: 600, letterSpacing: "0.3px", color: t.text.secondary }}>{params.group}</Box>
            <Box component="ul" role="group" aria-label={String(params.group)} sx={{ p: 0, m: 0 }}>{params.children}</Box>
          </li>
        ) : undefined)}
        renderOption={(props, option, { selected }) => {
          const { key, ...rest } = props;
          const OptIcon = getOptionIcon?.(option);
          const hasIndicator = optionIndicator !== "none";
          return (
            <Box
              component="li"
              key={key}
              {...rest}
              sx={{
                "&&": {
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  ...(wrapOptions ? { minHeight: 44, py: "10px", alignItems: "flex-start" } : { height: 44 }),
                  padding: wrapOptions ? "10px 10px" : "0 10px",
                  borderRadius: "6px",
                  color: hasIndicator ? t.v["button-outline-text"] : t.text.primary,
                  fontSize: 14,
                  background: "transparent",
                },
                "&&:hover": { background: t.brand.soft },
                "&&.Mui-focused": { background: t.brand.soft },
              }}
            >
              <OptionIndicator kind={optionIndicator} selected={selected} t={t} />
              {OptIcon && <OptIcon sx={{ fontSize: 18, color: hasIndicator ? t.v["button-outline-text"] : t.brand.border, flexShrink: 0 }} />}
              <Box component="span" sx={wrapOptions ? { flex: 1, lineHeight: "20px", overflowWrap: "anywhere" } : { flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {getLabel(option)}
              </Box>
            </Box>
          );
        }}
        renderInput={(params) => (
          <Box
            ref={(params.slotProps?.input ?? params.InputProps).ref}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "4px", // ícono↔texto = 4 (master 1452:859)
              boxSizing: "border-box",
              cursor: disabled ? "not-allowed" : "text",
              ...base,
              // Multi-select: los tags (Chips de valores seleccionados,
              // vía renderTags) necesitan poder apilarse en más de una
              // fila — la altura fija de una sola línea (heredada de las
              // variantes single-select) los recortaría por completo. Bug
              // real encontrado al verificar visualmente el swap a AAChip:
              // `renderInput` nunca renderizaba `startAdornment` (donde MUI
              // pone los tags cuando `multiple` está activo), así que
              // `renderTags` se calculaba pero se descartaba en silencio —
              // no es algo que este cambio haya roto, ya pasaba con el Chip
              // de MUI de antes. Se arregla acá: minHeight + wrap SOLO
              // cuando `multiple`, el single-select no cambia.
              ...(multiple ? { height: "auto", minHeight: base.height, flexWrap: "wrap", paddingTop: "8px", paddingBottom: "8px" } : {}),
              ...borderColorsBySate,
              ...stateOverride,
              // El estilo base de MUI posiciona el endAdornment con
              // position:absolute + top:calc(50% - 14px), pensado para vivir
              // dentro de un OutlinedInput estándar. Acá el contenedor es un
              // flex propio, así que hay que forzarlo a estático para que
              // quede centrado con el texto (con !important porque compite
              // con la regla propia del componente, de igual especificidad).
              "& .MuiAutocomplete-endAdornment": {
                position: "static !important",
                top: "auto !important",
                right: "auto !important",
                transform: "none !important",
                display: "flex",
                alignItems: "center",
                flexShrink: 0,
              },
              "& .MuiAutocomplete-clearIndicator": { padding: 0, marginRight: 0.5 },
              "& .MuiAutocomplete-popupIndicator": { padding: 0, marginRight: 0 },
              // WCAG 2.5.8: área de clic mínima de 24 × 24 sin agrandar el ícono
              // (12 en Small, 20 en Medium): un ::after invisible la extiende.
              "& .MuiAutocomplete-clearIndicator, & .MuiAutocomplete-popupIndicator": {
                position: "relative",
                "&::after": { content: '""', position: "absolute", inset: "min(0px, calc((100% - 24px) / 2))" },
              },
            }}
          >
            {LeadingIcon && (
              <LeadingIcon sx={{ fontSize: sz.icon, color: disabled ? t.text.disabled : t.brand.border, flexShrink: 0 }} />
            )}
            {multiple && (params.slotProps?.input ?? params.InputProps).startAdornment}
            <Box sx={{ position: "relative", flex: 1, minWidth: 0, display: "flex", alignItems: "center" }}>
              <Box
                component="input"
                {...(params.slotProps?.htmlInput ?? params.inputProps)}
                onFocus={(e) => { (params.slotProps?.htmlInput ?? params.inputProps).onFocus?.(e); setFocused(true); }}
                onBlur={(e) => { (params.slotProps?.htmlInput ?? params.inputProps).onBlur?.(e); setFocused(false); }}
                // Con el label arriba el asterisco ya está en el label.
                placeholder={placeholderText}
                // Sin label "top" no hay <label> asociado: el nombre sale del
                // label (o del texto de reposo, que ya no va en el placeholder).
                aria-label={(params.slotProps?.htmlInput ?? params.inputProps)["aria-label"] ?? (topLabel ? undefined : (label || (showRest ? restText : undefined)))}
                aria-invalid={error || undefined}
                aria-required={required || undefined}
                aria-describedby={helperText ? `${inputId}-help` : undefined}
                disabled={disabled}
                sx={{
                  width: "100%",
                  border: "none",
                  outline: "none",
                  background: "transparent",
                  font: "inherit",
                  fontSize: sz.fs,
                  lineHeight: `${sz.lh}px`,
                  color: t.text.primary,
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                  textOverflow: "ellipsis",
                  // Con valueSummary activo, el placeholder real queda mudo
                  // — lo pinta el <span> de abajo, que sí soporta ellipsis.
                  // Placeholder del master Autocomplete (1452:859): text-tertiary.
                  "&::placeholder": { color: t.text.tertiary, opacity: 1 },
                  // Sobre el fondo tintado de Hover/Active: text-secondary (contraste).
                  ".MuiAutocomplete-root:hover &::placeholder, .Mui-focused &::placeholder": { color: t.text.secondary },
                  ...(valueSummary && !focused ? { "&::placeholder": { opacity: 0 } } : {}),
                  "&:disabled": { color: t.text.disabled, "&::placeholder": { color: t.text.disabled } },
                }}
              />
              {showRest && (
                <Box component="span" aria-hidden sx={{
                  position: "absolute", inset: 0, display: "flex", alignItems: "center", pointerEvents: "none",
                  fontSize: sz.fs, lineHeight: `${sz.lh}px`, overflow: "hidden", whiteSpace: "nowrap",
                  color: disabled ? t.text.disabled : focused ? t.text.secondary : t.text.tertiary,
                  ".MuiAutocomplete-root:hover &": { color: disabled ? t.text.disabled : t.text.secondary },
                }}>
                  <Box component="span" sx={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{restText}</Box>
                  <Box component="span" sx={{ color: disabled ? t.text.disabled : t.chips.error.text, fontSize: 16, lineHeight: "24px", ml: "2px", flexShrink: 0 }}>*</Box>
                </Box>
              )}
              {valueSummary && !focused && (
                <Box
                  component="span"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    fontSize: sz.fs,
                    color: disabled ? t.text.disabled : t.text.primary,
                    pointerEvents: "none",
                  }}
                >
                  {/* El ellipsis tiene que vivir en un span de bloque propio
                      — un flex container no trunca su propio texto con "…",
                      y el hijo flex necesita minWidth:0 para poder achicarse
                      por debajo de su contenido. */}
                  <Box component="span" sx={{ display: "block", minWidth: 0, width: "100%", overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
                    {valueSummary}
                  </Box>
                </Box>
              )}
            </Box>
            {(params.slotProps?.input ?? params.InputProps).endAdornment}
          </Box>
        )}
        {...autocompleteProps}
        onChange={(e, v, reason, details) => { setHasChoice(hasInitial(v)); onChangeProp?.(e, v, reason, details); }}
        onInputChange={(e, v, reason) => { setHasText(v !== ""); onInputChangeProp?.(e, v, reason); }}
      />
      {helperText && (
        // Helper Text del DS (170:168), igual que el Text Field: sin sangría.
        <AAHelperText id={`${inputId}-help`} tone={error ? "error" : disabled ? "disabled" : "info"} size={size === "small" ? "small" : "medium"} sx={{ mt: 0.5 }}>{helperText}</AAHelperText>
      )}
    </Box>
  );
};

export const BARRIOS = [
  "Palermo", "Belgrano", "Recoleta", "San Telmo", "Caballito",
  "Villa Urquiza", "Núñez", "Colegiales", "Villa Crespo", "Almagro",
  "Flores", "Floresta", "Monserrat", "Puerto Madero", "Retiro",
  "Chacarita", "Saavedra", "Parque Patricios", "Barracas", "La Boca",
];

export const TIPOS = ["Departamento", "Casa", "PH", "Monoambiente", "Loft", "Local comercial", "Oficina"];
