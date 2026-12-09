import React from "react";
import { useState } from "react";
import {
  Home, HomeOutlined, Search, SearchOutlined, Favorite, FavoriteBorder,
  Notifications, NotificationsNone, Person, PersonOutlineOutlined,
} from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useComfortable } from "../../lib/Density";

// Button Bar — specs exactas del master (20:1736): barra 328px rounded-999
// con caps de 12px; ítem px:8 py:12, icono 24px, label 9px/12lh regular
// (Badge S); seleccionado = bloque teal, label bold blanco; estados
// Default/Hover/Active/Disabled.
// Regla del sistema: los íconos van outline por defecto y cambian a su
// versión filled solo cuando el ítem está seleccionado/activo.
export const NAV = [
  { iconOutline: HomeOutlined, iconFilled: Home, label: { es: "Inicio", en: "Home" } },
  { iconOutline: SearchOutlined, iconFilled: Search, label: { es: "Buscar", en: "Search" } },
  { iconOutline: FavoriteBorder, iconFilled: Favorite, label: { es: "Favoritos", en: "Favorites" } },
  { iconOutline: NotificationsNone, iconFilled: Notifications, label: { es: "Alertas", en: "Alerts" } },
  { iconOutline: PersonOutlineOutlined, iconFilled: Person, label: { es: "Perfil", en: "Profile" } },
];

export const STR = {
  noSelection: { es: "Sin selección", en: "No selection" },
  selectedHome: { es: "Seleccionado (Inicio) — hover y pressed en el resto", en: "Selected (Home) — hover and pressed on the rest" },
  disabledItem: { es: "Con ítem deshabilitado (Alertas)", en: "With disabled item (Alerts)" },
  mobileBottomBar: { es: "Bottom bar en viewport mobile (360px)", en: "Bottom bar on mobile viewport (360px)" },
};

export const Item = ({ iconOutline: IconOutline, iconFilled: IconFilled, label, selected, disabled, onClick, isFirst, isLast }) => {
  const Icon = selected ? IconFilled : IconOutline;
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);
  const comfortable = useComfortable();
  // bg: selected/pressed usan brand.border (#5eadb4, Action/Primary), no
  // brand.main (#5faab0, el fill de un botón sólido) — verificado vía API
  // contra Icon Button with Label (nodo 20:849, State=Active). disabled
  // usaba tint.bg (el mismo fondo que el estado Default) — debería ser
  // action.disabledBg, un gris neutro, no el tinte teal de reposo.
  // Variables del master 20:849 (revisión 2026-10-17): fondo
  // background-soft-default/hover/active-primary, texto action-primary /
  // action-primary-hover y text-inverse cuando está seleccionado.
  const V = tokens.v;
  // Revisión 2026-10-21 (contraste): seleccionado = fondo sólido
  // button-primary-bg con text-inverse (antes soft-active 300 con blanco,
  // 1,7:1); el texto del resto pasa al 800 (button-outline-text).
  const bg = selected || pressed
    ? V["button-primary-bg"]
    : disabled
    ? V["action-disabled-bg"]
    : hover
    ? V["background-soft-hover-primary"]
    : V["background-soft-default-primary"];
  const color = selected || pressed ? V["text-inverse"] : disabled ? V["text-disabled"] : V["button-outline-text"];
  // Antes era un <div onClick> — clickeable con mouse pero invisible para
  // teclado (sin Tab no había forma de llegar acá, y sin Enter/Espacio no
  // había forma de activarlo). Un <button> nativo resuelve foco, rol y
  // activación por teclado gratis, sin tener que armar tabIndex/onKeyDown/
  // role="button" a mano — "usá el elemento nativo si existe" es la primera
  // regla de ARIA.
  // comfortable (1.28.7): etiquetas 14/20 (la barra crece 4 de alto). Para
  // que "Calendario" entre en 328, cada ítem toma el ancho de su etiqueta
  // (flex auto) y el padding lateral baja a 4 (8 en las puntas).
  return (
    <button
      type="button"
      disabled={disabled}
      aria-current={selected ? "page" : undefined}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      style={{
        flex: comfortable ? "1 1 auto" : 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        // Padding extra en el borde exterior de los ítems de punta — el
        // fill sigue tocando el borde curvo real (sin hueco), pero el
        // ícono/label del extremo tienen más aire respecto a esa curva.
        paddingTop: 12,
        paddingBottom: 12,
        paddingLeft: comfortable ? (isFirst ? 8 : 4) : isFirst ? 12 : 8,
        paddingRight: comfortable ? (isLast ? 8 : 4) : isLast ? 12 : 8,
        border: "none",
        background: bg,
        color,
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "background 0.15s",
        userSelect: "none",
        font: "inherit",
      }}
    >
      <Icon sx={{ fontSize: 24 }} />
      <span
        style={{
          fontSize: comfortable ? 14 : 12, // master Icon Button with Label: 12/16 (antes 8/12)
          lineHeight: comfortable ? "20px" : "16px",
          letterSpacing: comfortable ? 0 : 0.1,
          whiteSpace: comfortable ? "nowrap" : undefined,
          fontWeight: selected ? 700 : 400,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
        }}
      >
        {label}
      </span>
    </button>
  );
};

/**
 * AAButtonBar — barra de navegación inferior (Button Bar 20:1816). Sin props
 * muestra los 5 ítems del master. En una app real:
 * @prop {{key?: string, label: string, icon: Component, iconSelected?: Component, onClick?: Function, disabled?: boolean}[]} items
 * @prop {string|number} value · defaultValue  key (o índice) del ítem activo
 * @prop {(key, item) => void} onChange
 * @prop {number|string} width  328 por defecto; "100%" para ocupar el ancho
 */
export const AAButtonBar = ({ width = 328, defaultSelected = 0, disabledItems = [], items, value, defaultValue, onChange, "aria-label": ariaLabel }) => {
  const { t } = useLocale();
  const list = items
    ? items.map((it, i) => ({ key: it.key ?? i, label: it.label, iconOutline: it.icon, iconFilled: it.iconSelected ?? it.icon, disabled: it.disabled, onClick: it.onClick, raw: it }))
    : NAV.map((it, i) => ({ key: i, label: t(it.label), iconOutline: it.iconOutline, iconFilled: it.iconFilled, disabled: disabledItems.includes(i), raw: it }));
  const [inner, setInner] = useState(defaultValue ?? (items ? list[0]?.key : defaultSelected));
  const selected = value !== undefined ? value : inner;
  // Sin padding ni fondo propio en el contenedor: los ítems llenan el 100%
  // y el overflow:hidden recorta la esquina del extremo con la curva de la
  // píldora. Los tokens button-bar-gap/padding describen otra variante, no
  // construida en este DS (se mantiene el diseño edge-to-edge del master).
  return (
    <nav aria-label={ariaLabel} style={{ width, display: "flex", borderRadius: 999, overflow: "hidden" }}>
      {list.map((item, i) => (
        <Item
          key={item.key}
          iconOutline={item.iconOutline}
          iconFilled={item.iconFilled}
          label={item.label}
          selected={selected === item.key}
          disabled={item.disabled}
          onClick={() => { if (value === undefined) setInner(item.key); onChange?.(item.key, item.raw); item.onClick?.(); }}
          isFirst={i === 0}
          isLast={i === list.length - 1}
        />
      ))}
    </nav>
  );
};
