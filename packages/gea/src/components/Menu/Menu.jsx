import React from "react";
import { useState } from "react";
import { Stack, Typography, Button, Box, Drawer } from "@mui/material";
import {
  Home, HomeOutlined, Apartment, ApartmentOutlined, EventAvailable, EventAvailableOutlined,
  ChatBubble, ChatBubbleOutlineOutlined, BarChart, BarChartOutlined, CalendarMonth, CalendarMonthOutlined,
  Star, StarBorder, Payments, PaymentsOutlined, Receipt, ReceiptOutlined, Handyman, HandymanOutlined,
  Groups, GroupsOutlined, Description, DescriptionOutlined, NotificationsActive, NotificationsNone,
  Settings, SettingsOutlined, Help, HelpOutlineOutlined,
  Logout, AddHome, PersonOutlineOutlined, ExpandMore,
} from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import googleG from "../../assets/brands/google-g.svg";
import { AABadge } from "../Badge/Badge";
import { AAAvatarListItem } from "../Avatar/Avatar";
import { useLocale } from "../../i18n/LocaleContext";
import { slots } from "../../lib/muiCompat";

// Instancia real de "Icon Brands" (nodo 412:142, variante Brand=Google,
// componentId 23:1362) que el master de Menu (140:3330) nestea junto al
// avatar — antes usábamos el ícono mono de @mui/icons-material, que no es
// la marca real (Figma trae el isotipo "G" a 4 colores).
// Logo de Google de "Icon Brands" (412:142, Brand=Google): desde el
// 2026-11-18 el master usa el isotipo 2025 en degradado (el mismo SVG oficial
// de AAGoogleLogo type="g"). Va como <img> para que los ids de sus
// degradados no choquen entre instancias. Decorativo: quien lo usa pone el
// nombre accesible.
export const GoogleBrandIcon = ({ size = 20 }) => (
  <img src={googleG} width={size} height={size} alt="" aria-hidden="true" style={{ flexShrink: 0, display: "block", objectFit: "contain" }} />
);

// Menu — nodo 140:3330 del Figma, verificado vía API. 2 variantes reales
// (Breakpoint=Mobile/Desktop), cada una: Header (avatar + cuenta Google
// conectada + CTA "Publicar propiedad") + 15 ítems de navegación + 2
// botones al pie. Mobile usa el tamaño "medium" de los componentes
// reusados (avatar 40, texto 14/20, ícono 20); Desktop usa "large" (avatar
// 48, texto 16/24, ícono 24) — confirmado comparando el tamaño real de
// fuente/ícono medido en cada breakpoint contra las escalas ya verificadas
// de AAAvatarListItem/Button.
// Los 2 botones del pie NO son ambos del mismo estilo (error mío en la
// primera pasada — solo miré el fill, no el stroke): "Mi cuenta" tiene
// borde visible brand.border → Tertiary (variant="outlined"); "Cerrar
// sesión" no tiene borde → Ghost (variant="text"). Ambos comparten fill
// transparente, que es lo que me hizo pasarlos por alto la primera vez.
export const NAV = [
  { iconOutline: HomeOutlined, iconFilled: Home, label: { es: "Inicio", en: "Home" } },
  { iconOutline: ApartmentOutlined, iconFilled: Apartment, label: { es: "Mis propiedades", en: "My properties" } },
  { iconOutline: EventAvailableOutlined, iconFilled: EventAvailable, label: { es: "Reservas", en: "Bookings" } },
  { iconOutline: CalendarMonthOutlined, iconFilled: CalendarMonth, label: { es: "Calendario", en: "Calendar" } },
  { iconOutline: ChatBubbleOutlineOutlined, iconFilled: ChatBubble, label: { es: "Consultas", en: "Inquiries" } },
  { iconOutline: BarChartOutlined, iconFilled: BarChart, label: { es: "Estadísticas", en: "Statistics" } },
  { iconOutline: StarBorder, iconFilled: Star, label: { es: "Reseñas", en: "Reviews" } },
  { iconOutline: PaymentsOutlined, iconFilled: Payments, label: { es: "Pagos", en: "Payments" } },
  { iconOutline: ReceiptOutlined, iconFilled: Receipt, label: { es: "Facturación", en: "Billing" } },
  { iconOutline: HandymanOutlined, iconFilled: Handyman, label: { es: "Mantenimiento", en: "Maintenance" } },
  { iconOutline: GroupsOutlined, iconFilled: Groups, label: { es: "Equipo", en: "Team" } },
  { iconOutline: DescriptionOutlined, iconFilled: Description, label: { es: "Documentos", en: "Documents" } },
  { iconOutline: NotificationsNone, iconFilled: NotificationsActive, label: { es: "Notificaciones", en: "Notifications" } },
  { iconOutline: SettingsOutlined, iconFilled: Settings, label: { es: "Configuración", en: "Settings" } },
  { iconOutline: HelpOutlineOutlined, iconFilled: Help, label: { es: "Ayuda", en: "Help" } },
];

export const STR = {
  connected: { es: "Conectado", en: "Connected" },
  disconnected: { es: "Desconectado", en: "Disconnected" },
  publishProperty: { es: "Publicar propiedad", en: "Publish property" },
  myAccount: { es: "Mi cuenta", en: "My account" },
  signOut: { es: "Cerrar sesión", en: "Sign out" },
  defaultHover: { es: "Default (hover para ver)", en: "Default (hover to see)" },
  selected: { es: "Seleccionado", en: "Selected" },
};

// Escalas por breakpoint (nodo 140:3330: mobile fs14/lh20/ícono20/pad
// 24·12, desktop fs16/lh24/ícono24/pad 24·16) — mismo patrón de "peso
// igual, solo cambia color" que Cards/Autocomplete: el label NO se pone
// bold al seleccionar (sigue 600), solo cambia de color/fondo.
export const ITEM_SCALE = {
  mobile:  { icon: 20, fs: 14, lh: 20, py: 1.5 },
  desktop: { icon: 24, fs: 16, lh: 24, py: 2 },
};

// Ítem de navegación. Colores = Menu Option (140:1750): texto/ícono
// texto e ícono button-outline-text (800) en todos los estados — antes
// brand-primary 500 → 600 → 700, sin contraste suficiente; fondo
// button-ghost-hover / button-ghost-active. Con `href`/`to` es un link real
// (aria-current="page" si está seleccionado); con `children`, un grupo que
// se despliega con chevron.
export const MenuItem = ({
  iconOutline: IconOutline, iconFilled: IconFilled, icon, label, selected, onClick, size = "mobile",
  href, to, linkComponent, badge, nested = false, expandable = false, expanded = false,
}) => {
  const { t } = useLocale();
  const [hover, setHover] = useState(false);
  const s = ITEM_SCALE[size];
  const V = tokens.v;
  const Icon = icon ?? (selected ? IconFilled ?? IconOutline : IconOutline);
  const itemColor = V["button-outline-text"];
  const text = typeof label === "object" && label !== null && !React.isValidElement(label) ? t(label) : label;
  const routing = linkComponent && to ? { component: linkComponent, to } : href ? { component: "a", href } : { component: "button", type: "button" };
  return (
    <Stack
      {...routing}
      direction="row"
      spacing={2}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      aria-current={selected && !expandable ? "page" : undefined}
      aria-expanded={expandable ? expanded : undefined}
      sx={{
        alignItems: "center",
        // 1.29.1: como los desplegables, 6px de aire a cada lado y el
        // resaltado con radio 6; el texto queda en el mismo lugar (6 + 18).
        width: "calc(100% - 12px)",
        mx: "6px",
        borderRadius: "6px",
        boxSizing: "border-box",
        border: "none",
        textAlign: "left",
        textDecoration: "none",
        font: "inherit",
        pl: nested ? "34px" : "18px",
        pr: "18px",
        py: s.py,
        cursor: "pointer",
        background: selected && !expandable ? V["button-ghost-active"] : hover ? V["button-ghost-hover"] : "transparent",
        transition: "background 0.15s",
        // Focus (master 140:1750): fondo de reposo + anillo de 2px action-primary por dentro.
        "&:focus-visible": { outline: `2px solid ${V["action-primary"]}`, outlineOffset: "-2px" },
      }}
    >
      {Icon && <Icon sx={{ fontSize: s.icon, color: itemColor, flexShrink: 0 }} />}
      <Typography component="span" sx={{ flex: 1, fontSize: s.fs, lineHeight: `${s.lh}px`, fontWeight: 600, letterSpacing: 0.2, color: itemColor }}>
        {text}
      </Typography>
      {/* 1.29.1: Badge Small en mobile y Medium en desktop (Menu Option Medium / Large del master). */}
      {badge && <AABadge tone="primary" size={size === "desktop" ? "medium" : "small"}>{badge}</AABadge>}
      {expandable && <ExpandMore sx={{ fontSize: s.icon, color: itemColor, transform: expanded ? "rotate(180deg)" : "none", transition: "transform 0.15s" }} />}
    </Stack>
  );
};

const defaultNav = () => NAV.map((n, i) => ({ key: String(i), label: n.label, icon: n.iconOutline, iconSelected: n.iconFilled }));

/**
 * AAMenu — panel lateral (Menu 140:3330). Sin props muestra el contenido del
 * master. En una app real:
 * @prop {{key: string, label: string, icon?: Component, iconSelected?: Component, href?: string, to?: string, onClick?: Function, badge?: string, children?: Array}[]} navItems
 * @prop {string} value · defaultValue  `key` del ítem seleccionado
 * @prop {(key: string, item: object) => void} onSelect
 * @prop {{label: string, icon?: ReactNode, onClick?: Function, href?: string}|false} primaryAction  CTA de arriba
 * @prop {{label: string, icon?: ReactNode, variant?: string, onClick?: Function}[]|false} footerActions  botones del pie
 * @prop {string} avatarPhoto · name · email · verified · googleConnected · showGoogle
 * @prop {number|string} height  alto fijo: la lista de ítems hace scroll y el pie queda visible
 * @prop {React.ElementType} linkComponent  para ítems con `to` (react-router)
 */
export const AAMenu = ({
  size = "mobile", width, items, name = "María González", email = "maria@ejemplo.com", verified = true, googleConnected = true,
  showGoogle = true, avatarPhoto, navItems, value, defaultValue, onSelect, primaryAction, footerActions,
  onAccount, onSignOut, height, linkComponent, "aria-label": ariaLabel, sx,
  // showAccount={false} oculta el bloque de cuenta (sin sesión).
  // accountStatus reemplaza el bloque "Google Conectado" por contenido propio
  // (ej. <AABadge tone="success">3 activos</AABadge>).
  showAccount = true, accountStatus,
}) => {
  const { t } = useLocale();
  const isDesktop = size === "desktop";
  const list = (navItems ?? defaultNav()).slice(0, items ?? undefined);
  const [inner, setInner] = useState(defaultValue ?? list[0]?.key);
  const selected = value !== undefined ? value : inner;
  const [open, setOpen] = useState(() => new Set(list.filter((i) => i.children?.some((c) => c.key === selected)).map((i) => i.key)));
  const pick = (item) => { if (value === undefined) setInner(item.key); onSelect?.(item.key, item); item.onClick?.(); };
  const btnSize = isDesktop ? "large" : "medium";
  const primary = primaryAction === false ? null : primaryAction ?? { label: t(STR.publishProperty), icon: <AddHome sx={{ fontSize: 16 }} /> };
  const footer = footerActions === false ? [] : footerActions ?? [
    { label: t(STR.myAccount), icon: <PersonOutlineOutlined sx={{ fontSize: 16 }} />, variant: "outlined", onClick: onAccount },
    { label: t(STR.signOut), icon: <Logout sx={{ fontSize: 16 }} />, variant: "text", onClick: onSignOut },
  ];
  const renderItem = (item, nested = false) => {
    const isGroup = Boolean(item.children?.length);
    const isOpen = open.has(item.key);
    return (
      <React.Fragment key={item.key}>
        <MenuItem
          icon={selected === item.key && item.iconSelected ? item.iconSelected : item.icon}
          label={item.label} badge={item.badge} size={size} nested={nested}
          href={item.href} to={item.to} linkComponent={linkComponent}
          selected={selected === item.key || (isGroup && item.children.some((c) => c.key === selected))}
          expandable={isGroup} expanded={isOpen}
          onClick={() => (isGroup ? setOpen((o) => { const n = new Set(o); n.has(item.key) ? n.delete(item.key) : n.add(item.key); return n; }) : pick(item))}
        />
        {isGroup && isOpen && item.children.map((c) => renderItem(c, true))}
      </React.Fragment>
    );
  };
  return (
    <Box
      component="nav"
      aria-label={ariaLabel}
      sx={[{
        width: width ?? (isDesktop ? 360 : 340),
        height,
        display: "flex", flexDirection: "column",
        background: tokens.background.surface,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        overflow: "hidden",
        boxSizing: "border-box",
        // Solo Desktop lleva borde+radius (panel flotante); Mobile es un
        // takeover full-screen, sin card alrededor (así está en el master).
        ...(isDesktop ? { border: `1px solid ${tokens.border.subtle}`, borderRadius: "8px" } : {}),
      }, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      {showAccount && (
      // Master 140:3330 (revisión de Marco, 2026-11-18): Header, Account Action
      // y Bottom con padding 16 parejo; los botones del pie a 12.
      <Stack direction="row" sx={{ alignItems: "flex-start", justifyContent: "space-between", p: 2, flexShrink: 0 }}>
        <AAAvatarListItem layout="stacked" size={isDesktop ? "large" : "medium"} name={name} supportingText={email} verified={verified} photo={avatarPhoto} />
        {accountStatus ? <Box sx={{ flexShrink: 0 }}>{accountStatus}</Box> : showGoogle && (
          <Stack sx={{ alignItems: "center" }} spacing={0.5}>
            <Box sx={{ filter: googleConnected ? "none" : "grayscale(1)", opacity: googleConnected ? 1 : 0.5 }}>
              <GoogleBrandIcon size={isDesktop ? 24 : 20} />
            </Box>
            {googleConnected ? (
              <AABadge tone="success" size={isDesktop ? "medium" : "small"}>{t(STR.connected)}</AABadge>
            ) : (
              <AABadge tone="warning" variant="secondary" size={isDesktop ? "medium" : "small"}>{t(STR.disconnected)}</AABadge>
            )}
          </Stack>
        )}
      </Stack>
      )}

      {primary && (
        <Box sx={{ p: 2, flexShrink: 0 }}>
          <Button variant="contained" size={btnSize} fullWidth startIcon={primary.icon} onClick={primary.onClick} href={primary.href}>
            {primary.label}
          </Button>
        </Box>
      )}

      <Box sx={{ py: 2, flex: height ? 1 : undefined, minHeight: 0, overflowY: height ? "auto" : undefined }}>
        {list.map((item) => renderItem(item))}
      </Box>

      {footer.length > 0 && (
        <Box sx={{ p: 2, display: "flex", flexDirection: "column", gap: 1.5, flexShrink: 0 }}>
          {footer.map((a) => (
            <Button key={a.label} variant={a.variant ?? "text"} size={btnSize} fullWidth startIcon={a.icon} onClick={a.onClick} href={a.href}>
              {a.label}
            </Button>
          ))}
        </Box>
      )}
    </Box>
  );
};

/**
 * AAMobileMenu — el menú mobile real: AAMenu (size "mobile") dentro de un
 * Drawer accesible (foco atrapado, Escape y clic afuera cierran).
 * @prop {boolean} open · {Function} onClose
 * @prop {number} topOffset  alto del header que queda visible arriba (ej. 64)
 * @prop {"left"|"right"} anchor · {number} width  ancho máximo (default 360)
 * El resto de los props van a AAMenu (navItems, value, onSelect, showAccount…).
 */
export const AAMobileMenu = ({ open = false, onClose, topOffset = 0, anchor = "left", width = 360, ...menuProps }) => (
  <Drawer
    open={open}
    onClose={onClose}
    anchor={anchor}
    sx={{ top: topOffset }}
    {...slots({
      backdrop: { sx: { top: topOffset } },
      paper: { sx: { width: "100%", maxWidth: width, top: topOffset, height: topOffset ? `calc(100% - ${topOffset}px)` : "100%", background: tokens.background.surface, boxShadow: "none" } },
    }, { paper: "PaperProps" })}
  >
    <AAMenu size="mobile" width="100%" height="100%" {...menuProps} />
  </Drawer>
);
