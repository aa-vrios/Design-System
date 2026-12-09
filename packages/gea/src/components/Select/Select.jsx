import React from "react";
import { Stack, Typography, Checkbox, Radio, Box } from "@mui/material";
import {
  Tune,
  ChevronRight,
} from "@mui/icons-material";
import { useState, useRef, useEffect } from "react";
import { varTokens as tokens } from "../../theme";
import { AABadge } from "../Badge/Badge";
import { useTextSize } from "../../lib/Density";
import { slots } from "../../lib/muiCompat";

export const STR = {
  newBadge: { es: "Nuevo", en: "New" },
  download: { es: "Descargar", en: "Download" },
  viewListing: { es: "Ver publicación", en: "View listing" },
  edit: { es: "Editar", en: "Edit" },
  duplicate: { es: "Duplicar", en: "Duplicate" },
  share: { es: "Compartir", en: "Share" },
  archive: { es: "Archivar", en: "Archive" },
  delete: { es: "Eliminar", en: "Delete" },
  mediumPy: { es: "Medium · py 12", en: "Medium · py 12" },
  largePy: { es: "Large · py 16", en: "Large · py 16" },
  withSubmenu: { es: "Con submenú", en: "With submenu" },
  title: { es: "Title", en: "Title" },
  viewBooking: { es: "Ver reserva", en: "View booking" },
  editDates: { es: "Editar fechas", en: "Edit dates" },
  downloadReceipt: { es: "Descargar comprobante", en: "Download receipt" },
  cancelBooking: { es: "Cancelar reserva", en: "Cancel booking" },
  bookingOptions: { es: "Opciones de la reserva", en: "Booking options" },
  propertyType: { es: "Tipo de propiedad", en: "Property type" },
  house: { es: "Casa", en: "House" },
  apartment: { es: "Departamento", en: "Apartment" },
  cabin: { es: "Cabaña", en: "Cabin" },
  selectDates: { es: "Elige las fechas", en: "Pick the dates" },
  confirmDates: { es: "Confirmar", en: "Confirm" },
  openDatePicker: { es: "Elegir fechas", en: "Pick dates" },
};

// Select / "Menu Option" — verificado vía API contra las 20 variantes reales
// del master (Size Medium/Large × State Default/Hover/Active/Error/Error
// Hover × Has Submenu Sí/No, nodo 149:10392 y su bloque compartido "Menu
// Option"). Dos correcciones sobre la versión anterior:
//   1. El color de texto/ícono NO es un teal fijo — es una escalera por
//      estado: Default=brand.border, Hover=brand.main, Active=brand.deep
//      (mismo patrón "más oscuro cuanto más interactuado" que ya usan
//      Autocomplete/Menu). Antes usaba `tokens.tint.fg` estático siempre, y
//      en una pasada posterior confundí brand.hover (#54979d, pensado para
//      el fill de botones sólidos) con brand.main (#5faab0, el real acá) —
//      re-verificado leyendo el fill del vector en el nodo 140:4996 (State=
//      Hover) directo de la API.
//   2. El tono error usa error.hover (#9c1b1b) en AMBOS Error y Error Hover
//      — no error.main (#b71c1c), que no aparece en ningún estado real.
// padding X 24, padding Y 12 Medium / 16 Large, gap 4 entre ícono y label.
// Slot "Has Submenu" (chevron a la derecha) — oculto por defecto, visto al
// inspeccionar el árbol de la variante Has Submenu=Yes (mismo patrón de
// slot oculto ya visto en Badge/Chip/Header/Avatar/Menu).

// Teclado de menú (patrón ARIA "menu"): ↑/↓ entre ítems, Inicio/Fin al
// primero/último, Escape cierra. Los ítems son [role^="menuitem"].
export const menuKeyDown = (onClose) => (e) => {
  const items = [...e.currentTarget.querySelectorAll('[role^="menuitem"]:not([aria-disabled="true"])')];
  if (!items.length) return;
  const i = items.indexOf(document.activeElement);
  const go = (n) => { e.preventDefault(); items[(n + items.length) % items.length].focus(); };
  if (e.key === "ArrowDown") go(i + 1);
  else if (e.key === "ArrowUp") go(i < 0 ? items.length - 1 : i - 1);
  else if (e.key === "Home") go(0);
  else if (e.key === "End") go(items.length - 1);
  else if (e.key === "Escape" && onClose) { e.preventDefault(); onClose(); }
};

export const OptionRow = ({
  label = "Label", icon: Icon = Tune, tone = "brand", size = "medium",
  state, withCheckbox, withRadio, checked, hasSubmenu = false, onClick,
  // Booleanos del master "Base Component _ Menu Option" (140:1750),
  // ocultos por default: Has Badge, Has Trailing Icon, Has Divider.
  badge, trailingIcon: TrailingIcon, hasDivider = false,
}) => {
  const tx = useTextSize(); // comfortable (1.28.7): texto mínimo 14/20.
  const [hover, setHover] = useState(false);
  const isError = tone === "error" || state === "error" || state === "errorHover";
  const isActive = state === "active";
  // `state` fuerza un estado puntual para las stories de demo; sin `state`
  // explícito, el hover real del mouse maneja la fila (mismo patrón que
  // MenuItem en Menu.stories.jsx).
  const isHover = state ? state === "hover" || state === "errorHover" : hover;
  // Variables del master 140:1750 por estado (texto e ícono / fondo).
  const v = tokens.v;
  // Contraste (1.28.11): el texto en brand-primary daba 2.8:1; ahora va en
  // button-outline-text (7.5:1 o más) y el ícono sigue en el tono de marca
  // (3:1 alcanza para íconos).
  const iconColor = isError ? v["alert-error-text"]
    : isActive ? v["brand-primary-active"]
    : isHover ? v["brand-primary-hover"]
    : v["brand-primary"];
  const color = isError ? v["alert-error-text"] : v["button-outline-text"];
  const bg = isError ? (isHover ? v["alert-error-bg"] : "transparent")
    : isActive ? v["button-ghost-active"]
    : isHover ? v["button-ghost-hover"]
    : "transparent";
  // Fila con checkbox/radio: el control YA es foco-able y operable por
  // teclado por sí solo (Checkbox/Radio de MUI) — envolverla en <button>
  // metería un elemento interactivo dentro de otro (HTML inválido), así que
  // se deja como div, el click en la fila es un atajo de mouse extra, no la
  // única forma de operarla. Fila simple (ícono, sin checkbox/radio): antes
  // era un div onClick sin acceso de teclado — pasa a <button> real.
  // Ítem de menú: role menuitem / menuitemcheckbox / menuitemradio (con
  // aria-checked). El checkbox/radio de adentro es solo visual: el estado lo
  // anuncia el ítem. Enter y Espacio lo activan; el foco lo mueve el menú.
  const role = withCheckbox ? "menuitemcheckbox" : withRadio ? "menuitemradio" : "menuitem";
  const visualOnly = { tabIndex: -1, ...slots({ input: { tabIndex: -1, "aria-hidden": true } }, { input: "inputProps" }) };
  return (
    <Stack
      component="div"
      role={role}
      tabIndex={-1}
      aria-checked={withCheckbox || withRadio ? Boolean(checked) : undefined}
      aria-haspopup={hasSubmenu ? "menu" : undefined}
      direction="row"
      onClick={onClick}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick?.(e); } }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      sx={{
        alignItems: "center",
        width: "100%",
        border: "none",
        textAlign: "left",
        font: "inherit",
        gap: "4px",
        px: "24px",
        py: size === "large" ? "16px" : "12px",
        cursor: "pointer",
        background: bg,
        transition: "background 0.15s",
        position: "relative",
        outline: "none",
        "&:focus-visible": { boxShadow: `inset 0 0 0 2px ${tokens.v["button-outline-border"]}` },
        // "Line 1" del master: divisor inferior border-default con 14px de
        // margen a cada lado (154 de 182).
        ...(hasDivider && { "&::after": { content: '""', position: "absolute", left: 14, right: 14, bottom: 0, borderBottom: `1px solid ${tokens.border.default}` } }),
      }}
    >
      {withCheckbox ? (
        <Checkbox size="small" checked={checked} {...visualOnly} sx={{ p: 0, mr: "4px", pointerEvents: "none" }} />
      ) : withRadio ? (
        <Radio size="small" checked={checked} {...visualOnly} sx={{ p: 0, mr: "4px", pointerEvents: "none" }} />
      ) : (
        <Icon sx={{ fontSize: 20, color: iconColor, flexShrink: 0 }} />
      )}
      {/* Label: 12/20 SemiBold (antes 14/500, no coincidía con el master). */}
      <Typography sx={{ ...tx(12, 20), fontWeight: 600, color, flexGrow: badge ? 0 : 1 }}>{label}</Typography>
      {badge && <Box sx={{ flexGrow: 1, display: "flex" }}><AABadge size="small" tone={isError ? "error" : "primary"} variant="primary">{badge}</AABadge></Box>}
      {TrailingIcon && <TrailingIcon sx={{ fontSize: 20, color: iconColor, flexShrink: 0, ml: "12px" }} />}
      {hasSubmenu && <ChevronRight sx={{ fontSize: 18, color, flexShrink: 0 }} />}
    </Stack>
  );
};

// Ancho verificado del master: 264 (Desktop Context Menu) — antes 200,
// eyeballado antes de tener el nodo exacto.
// Master Context Menu Desktop (149:10392): radius 8, padding vertical 12,
// borde border-subtle, sombra 0 1 4 rgba(0,0,0,.10).
// Es un menú ARIA real: role="menu", teclado con menuKeyDown, `onClose` con
// Escape y `autoFocus` (foco al primer ítem al abrirse, ej. en un Popover).
export const Card = ({ children, width = 264, onClose, autoFocus = false, "aria-label": ariaLabel }) => {
  const ref = useRef(null);
  useEffect(() => {
    if (autoFocus) ref.current?.querySelector('[role^="menuitem"]:not([aria-disabled="true"])')?.focus();
  }, [autoFocus]);
  return (
    <Box
      ref={ref}
      role="menu"
      aria-label={ariaLabel}
      tabIndex={0}
      onFocus={(e) => { if (e.target === e.currentTarget) e.currentTarget.querySelector('[role^="menuitem"]:not([aria-disabled="true"])')?.focus(); }}
      onKeyDown={menuKeyDown(onClose)}
      // 1.29.1: 6px de aire en los cuatro lados (antes 12 arriba y abajo y 0 a
      // los costados); las opciones quedan con radio 6 y el
      // texto en el mismo lugar (6 + 18 = 24). El divisor sigue a 14 del borde.
      sx={{ width, boxSizing: "border-box", background: tokens.background.surface, borderRadius: "8px", border: `1px solid ${tokens.border.subtle}`, padding: "6px", boxShadow: "0 1px 4px rgba(0,0,0,0.10)", outline: "none",
        "& > [role^='menuitem']": { borderRadius: "6px", paddingLeft: "18px", paddingRight: "18px" },
        "& > [role^='menuitem']::after": { left: "8px", right: "8px" } }}
    >
      {children}
    </Box>
  );
};

// Overlay del bottom sheet mobile — token "Background/Transparent/
// bg-transparent-dark-secondary". El endpoint de variables de Figma seguía
// devolviendo 403 (falta el scope file_variables:read), pero el valor real
// está en el export de tokens que pasaste (dark.tokens.json/light.tokens.
// json — es el mismo en ambos modos): #141414 al 80% de opacidad, no 50%
// como lo había aproximado antes.
export const SCRIM = "rgba(20, 20, 20, 0.8)";

// `menu`: el contenido son OptionRow → se comporta como menú ARIA (teclado
// y Escape). Sin `menu` (ej. un calendario) es un diálogo con contenido libre.
// Contenido libre = componente "Bottom Sheet" de Figma (1958:772, página
// Context Menu), con el slot Content: padding 8/24/12 y gap 16. Opcionales
// (2026-12, no cambian el default):
//   `padded`: aplica ese padding y gap al contenido (formularios, texto).
//   `fixed`: cubre la ventana (position fixed, z-index de modal) en vez del
//     contenedor posicionado más cercano. Para usarla a nivel de página.
// Siempre: si el contenido no entra, la hoja deja 24 px libres arriba y el
// contenido hace scroll (el handle y el título quedan fijos).
export const BottomSheetModal = ({ open, onClose, title, children, menu = false, padded = false, fixed = false }) => {
  const sheetRef = useRef(null);
  useEffect(() => {
    if (open) (sheetRef.current?.querySelector('[role^="menuitem"]') ?? sheetRef.current)?.focus();
  }, [open]);
  if (!open) return null;
  return (
    <Box
      onClick={onClose}
      sx={{
        position: fixed ? "fixed" : "absolute", inset: 0, zIndex: fixed ? 1300 : 20,
        background: SCRIM,
        display: "flex", alignItems: "flex-end", justifyContent: "center",
      }}
    >
      <Box
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); onClose?.(); } }}
        sx={{
          outline: "none",
          width: "100%",
          background: tokens.background.surface,
          borderRadius: "16px 16px 0 0",
          border: `1px solid ${tokens.border.subtle}`,
          borderBottom: "none",
          padding: "16px 0 12px",
          maxHeight: "calc(100% - 24px)",
          boxSizing: "border-box",
          display: "flex", flexDirection: "column",
          animation: "aa-sheet-up 0.22s ease-out",
          "@media (prefers-reduced-motion: reduce)": { animation: "none" },
        }}
      >
        <div style={{ width: 70, height: 6, borderRadius: 3, background: tokens.v["button-outline-disabled-border"], margin: "0 auto 16px", flexShrink: 0 }} />
        {title && <Typography sx={{ fontSize: 16, lineHeight: "24px", fontWeight: 700, px: "24px", py: "12px", flexShrink: 0 }}>{title}</Typography>}
        <Box data-aa-sheet-content="" sx={{ minHeight: 0, overflowY: "auto", ...(padded && { p: "8px 24px 12px", display: "flex", flexDirection: "column", gap: "16px" }) }}>
          {menu ? <div role="menu" aria-label={title} tabIndex={-1} onKeyDown={menuKeyDown(onClose)}>{children}</div> : children}
        </Box>
      </Box>
      <style>{"@keyframes aa-sheet-up{from{transform:translateY(100%)}to{transform:translateY(0)}}"}</style>
    </Box>
  );
};
