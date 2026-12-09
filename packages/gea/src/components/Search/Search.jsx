import React, { useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import { Search as SearchIcon } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AATextField } from "../TextField/TextField";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";

export const STR = {
  search: { es: "Buscar", en: "Search" },
  destination: { es: "Destino", en: "Destination" },
  stay: { es: "Estadía", en: "Dates" },
  guests: { es: "Huéspedes", en: "Guests" },
  guestsPh: { es: "2 personas", en: "2 guests" },
  summaryLabel: { es: "San Carlos de Bariloche", en: "San Carlos de Bariloche" },
  summarySub: { es: "2 Abr - 12 Abr • 2 personas", en: "Apr 2 - Apr 12 • 2 guests" },
  editSearch: { es: "Editar búsqueda", en: "Edit search" },
  searchingFor: { es: "Buscando", en: "Searching" },
  missing: { es: "Completa destino y huéspedes", en: "Fill in destination and guests" },
  states: { es: "Estados", en: "States" },
};

// ── Search bar — master 888:7036 (revisado 2026-10-15) ─────────────────
// 4 variantes: Is Disabled (No/Yes) × State (Default/Hover/Active).
// Caja 40px, padding 8/12, gap 4, radius 4, ícono search 20 brand a la
// derecha. Props de texto: Placeholder, Label y Sub label.
//   Default:  fondo background-default, borde 1px button-outline-border,
//             placeholder 12/16 Regular text-tertiary.
//   Hover:    fondo button-outline-hover.
//   Active:   fondo button-outline-hover + borde 2px; muestra el resumen
//             de la búsqueda en 2 líneas: Label 12/16 Bold + Sub label
//             10/14 Regular, ambos text-primary.
//   Disabled: sin fondo, borde button-outline-disabled-border, texto
//             text-disabled.
// Uso: con `label` se comporta como el resumen colapsado de una búsqueda ya
// hecha (un botón que reabre el formulario); sin `label` es un input real.
export const AASearchBar = ({
  placeholder,
  value,
  onChange,
  label,
  subLabel,
  onClick,
  disabled = false,
  width = 360,
  inputLabel,
}) => {
  const tx = useTextSize(); // comfortable (1.28.7): texto mínimo 14/20.
  const t = tokens;
  const { t: tr } = useLocale();
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const summary = Boolean(label);
  const active = summary || focus;
  const box = {
    width, maxWidth: "100%", height: 40, boxSizing: "border-box",
    // Borde interior en Figma: el padding resta 1 (12/8 → 11/7) y con el
    // borde de 2px resta otro.
    display: "flex", alignItems: "center", gap: "4px", px: "11px", py: "7px",
    borderRadius: "4px",
    border: disabled ? `1px solid ${t.v["button-outline-disabled-border"]}` : `${active ? 2 : 1}px solid ${t.v["button-outline-border"]}`,
    // Con el borde de 2px el contenido no debe moverse: se resta 1px de
    // padding lateral para compensar (la altura ya es fija por border-box).
    ...(active && !disabled ? { px: "10px", py: "6px" } : {}),
    background: disabled ? "transparent" : active || hover ? t.brand.soft : t.background.default,
    transition: "background-color 150ms ease",
    cursor: disabled ? "not-allowed" : summary ? "pointer" : "text",
  };
  const icon = <SearchIcon sx={{ fontSize: 20, color: t.brand.border, flexShrink: 0 }} />;
  if (summary) {
    return (
      <Box
        component="button"
        type="button"
        disabled={disabled}
        onClick={onClick}
        aria-label={`${tr(STR.editSearch)}: ${label}${subLabel ? `, ${subLabel}` : ""}`}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        sx={{ ...box, font: "inherit", textAlign: "left", "&:focus-visible": { outline: `2px solid ${t.brand.border}`, outlineOffset: "2px" } }}
      >
        <Box sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <Typography sx={{ ...tx(12, 16), fontWeight: 700, color: disabled ? t.text.disabled : t.text.primary, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {label}
          </Typography>
          {subLabel && (
            <Typography sx={{ ...tx(10, 14), fontWeight: 400, color: disabled ? t.text.disabled : t.text.primary, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {subLabel}
            </Typography>
          )}
        </Box>
        {icon}
      </Box>
    );
  }
  return (
    <Box
      component="label"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      sx={box}
    >
      <Box
        component="input"
        type="search"
        disabled={disabled}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        placeholder={placeholder ?? tr(STR.search)}
        aria-label={inputLabel ?? placeholder ?? tr(STR.search)}
        sx={{
          all: "unset", flex: 1, minWidth: 0, fontFamily: "inherit", ...tx(12, 16),
          color: disabled ? t.text.disabled : t.text.primary,
          // Sobre el fondo tintado (hover/foco) pasa a text-secondary (contraste).
          "&::placeholder": { color: disabled ? t.text.disabled : (hover || focus) ? t.text.secondary : t.text.tertiary, opacity: 1 },
          "&::-webkit-search-cancel-button": { display: "none" },
        }}
      />
      {icon}
    </Box>
  );
};

// ── New Search — master 888:7372 ───────────────────────────────────────
// 4 variantes: Status (Default/Filled) × Breakpoint (Mobile/Desktop).
// Contenedor: fondo background-default, padding 12, gap 12, radius 12.
// Grupo de campos: borde 1px border-default, radius 8, celdas pegadas
// (gap -1 → bordes colapsados), cada celda con padding 4/12 (Filled:
// 16/12/4/12, deja lugar al label flotante). Cada celda es una instancia
// real de Text Field Ghost (aquí AATextField variant="ghost"):
//   Mobile:  Destino a todo el ancho + Estadía | Huéspedes en una fila;
//            CTA Button Primary Medium a todo el ancho.
//   Desktop: los 3 campos en fila (Text Field Large) + CTA Button Primary
//            Extra Large con ícono search.
// Destino y Huéspedes son obligatorios (asterisco de chip-error-text).
// Celda de 60px de alto fijo (en todos los breakpoints). Los bordes entre
// celdas se dibujan como divisores (izquierdo/superior) en vez de bordes
// completos con margin -1: así el borde exterior redondeado del grupo no se
// corta en las esquinas.
export const Cell = ({ children, filled, dividerLeft, dividerTop, stacked }) => (
  <Box
    sx={{
      // En columna (mobile) el flex:1 con base 0 pisaba el alto de 60.
      flex: stacked ? "0 0 60px" : "1 1 0", minWidth: 0, height: 60, boxSizing: "border-box",
      borderLeft: dividerLeft ? `1px solid ${tokens.border.default}` : "none",
      borderTop: dividerTop ? `1px solid ${tokens.border.default}` : "none",
      p: filled ? "16px 12px 4px" : "4px 12px",
      display: "flex", alignItems: filled ? "flex-end" : "center",
    }}
  >
    {children}
  </Box>
);

// Search Form (Figma 888:7372; antes "New Search"): el buscador de
// alojamientos (destino, fechas y huéspedes).
export const AASearchForm = ({ breakpoint = "mobile", onSearch, defaultValues = {} }) => {
  const t = tokens;
  const { t: tr } = useLocale();
  const [values, setValues] = useState({ destination: "", stay: "", guests: "", ...defaultValues });
  const [error, setError] = useState(false);
  const desktop = breakpoint === "desktop";
  const filled = Object.values(values).some(Boolean);
  const set = (k) => (v) => { setValues((s) => ({ ...s, [k]: v })); setError(false); };
  const field = (k, label, required, placeholder) => (
    <AATextField
      variant="ghost"
      // Master: Desktop Default usa Text Field Large (52); en Filled (y en
      // Mobile siempre) baja a Medium (40) para hacer lugar al label.
      size={desktop && !filled ? "large" : "medium"}
      width="100%"
      label={label}
      placeholder={placeholder ?? label}
      required={required}
      error={error && required && !values[k]}
      trailingIcon={SearchIcon}
      value={values[k]}
      onValueChange={set(k)}
      aria-label={label}
      aria-required={required || undefined}
    />
  );
  const submit = (e) => {
    e.preventDefault();
    if (!values.destination || !values.guests) { setError(true); return; }
    onSearch?.(values);
  };
  return (
    <Box
      component="form"
      role="search"
      onSubmit={submit}
      noValidate
      sx={{
        background: t.background.default, borderRadius: "12px", p: "12px", boxSizing: "border-box",
        display: "flex", flexDirection: desktop ? "row" : "column", alignItems: desktop ? "center" : "stretch", gap: "12px",
        width: desktop ? "100%" : 360, maxWidth: "100%",
      }}
    >
      <Box
        sx={{
          flex: 1, minWidth: 0, borderRadius: "8px", background: t.background.default,
          border: `1px solid ${t.border.default}`,
          display: "flex", flexDirection: desktop ? "row" : "column",
        }}
      >
        {desktop ? (
          <>
            <Cell filled={filled}>{field("destination", tr(STR.destination), true)}</Cell>
            <Cell filled={filled} dividerLeft>{field("stay", tr(STR.stay), false)}</Cell>
            <Cell filled={filled} dividerLeft>{field("guests", tr(STR.guests), true, tr(STR.guestsPh))}</Cell>
          </>
        ) : (
          <>
            <Cell filled={filled} stacked>{field("destination", tr(STR.destination), true)}</Cell>
            <Box sx={{ display: "flex", borderTop: `1px solid ${t.border.default}` }}>
              <Cell filled={filled}>{field("stay", tr(STR.stay), false)}</Cell>
              <Cell filled={filled} dividerLeft>{field("guests", tr(STR.guests), true, tr(STR.guestsPh))}</Cell>
            </Box>
          </>
        )}
      </Box>
      <Button
        type="submit"
        variant="contained"
        color="primary"
        size={desktop ? "extraLarge" : "medium"}
        startIcon={desktop ? <SearchIcon /> : undefined}
        fullWidth={!desktop}
        sx={desktop ? { flexShrink: 0 } : undefined}
      >
        {tr(STR.search)}
      </Button>
      {error && (
        <Typography role="alert" sx={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>
          {tr(STR.missing)}
        </Typography>
      )}
    </Box>
  );
};

/**
 * @deprecated Desde la 1.28.16 se llama `AASearchForm` (mismo nombre que en
 * Figma). Este alias se mantiene para no romper proyectos.
 */
export const AANewSearch = AASearchForm;
