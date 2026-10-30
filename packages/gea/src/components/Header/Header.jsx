import React from "react";
import { Stack, Typography, Button, Box, useMediaQuery } from "@mui/material";
import { Menu, Close, NotificationsNone, NotificationsActiveOutlined, Refresh, FilterList, PersonOutlineOutlined, AddHome, Add, ChevronLeft, ExpandMore } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AAIconButton } from "../IconButton/IconButton";
import { Logotype } from "../Logo/Logo";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

export const STR = {
  notifications: { es: "Notificaciones", en: "Notifications" },
  closeMenu: { es: "Cerrar menú", en: "Close menu" },
  openMenu: { es: "Abrir menú", en: "Open menu" },
  refresh: { es: "Actualizar", en: "Refresh" },
  filter: { es: "Filtrar", en: "Filter" },
  signIn: { es: "Ingresar", en: "Sign in" },
  publish: { es: "Publicar", en: "Publish" },
  bookings: { es: "Reservas", en: "Bookings" },
  mobileNew: { es: "Mobile — Design=New", en: "Mobile — Design=New" },
  mobileCurrent: { es: "Mobile — Design=Current", en: "Mobile — Design=Current" },
  desktopNew: { es: "Desktop — Design=New", en: "Desktop — Design=New" },
  desktopCurrent: { es: "Desktop — Design=Current", en: "Desktop — Design=Current" },
  mobileCommercial: { es: "Mobile — Design=Current - Commercial", en: "Mobile — Design=Current - Commercial" },
  desktopCommercial: { es: "Desktop — Design=Current - Commercial", en: "Desktop — Design=Current - Commercial" },
  goBack: { es: "Volver", en: "Go back" },
  home: { es: "Inicio", en: "Home" },
  popularDestinations: { es: "Destinos populares", en: "Popular destinations" },
  publishListing: { es: "Publicar Alojamiento", en: "Publish Listing" },
  signInLong: { es: "Iniciar Sesión", en: "Sign In" },
};

// Header — nodo 19:2981 del Figma, verificado vía API. El component set
// real tiene 2 ejes: Breakpoint (Mobile/Desktop) × Design (New/Current/
// Current - Commercial) — 6 variantes en total, no 4 (releído en la
// auditoría de capas ocultas: "Current - Commercial" no estaba cubierto):
//   Design=New:     header de marketing — logotipo completo (isotype +
//                    wordmark, SVG real, no texto suelto) + notificación +
//                    (desktop) botones CTA "Ingresar"/"Publicar".
//   Design=Current: header interno de app — menú + Title + grupo de
//                    íconos de utilidad (notif/refresh/filter).
//   Design=Current - Commercial: header de sitio público con nav real —
//                    mobile: back-chevron + logo + hamburguesa (sin
//                    notificaciones, es pre-login); desktop: hamburguesa +
//                    logo + links "Inicio"/"Destinos Populares" (con
//                    chevron) + CTAs "Publicar Alojamiento"/"Iniciar Sesión".
// Las 6 comparten: alto 64, padding 16/16/12/12, bg background.surface,
// borde inferior 1px border.default (no border.subtle, como tenía antes) —
// contenido siempre repartido con space-between (no un gap fijo).

// Logotipo AA — antes vivía acá como copia duplicada de los mismos paths de
// Logo.stories.jsx (con los mismos 2 bugs de color: trazo teal atado a
// brand.main en vez de brand.border, dorado hardcodeado sin reaccionar a
// dark mode). Se reemplaza por el `Logotype` real (nodo 19:1743 del Figma,
// lockup completo) para no mantener geometría duplicada.
export const AALogotype = ({ height = 32, color = "full" }) => <Logotype height={height} color={color} />;

// Barra contenedora — compartida por los 4 (alto 64, padding 16/16/12/12,
// bg surface, borde inferior border.default, contenido space-between).
// Alto: 64 mobile / 76 desktop (master 2026-10-17).
// `brand`: barra de marca del Design=New (inverse-brand-surface, Primary 600
// fijo en los dos modos), sin borde inferior.
export const Bar = ({ children, width = "100%", desktop = false, sticky = false, component = "div", brand = false }) => (
  <Stack
    component={component}
    direction="row"
    sx={{
      alignItems: "center",
      justifyContent: "space-between",
      gap: 2,
      width,
      ...(sticky && { position: "sticky", top: 0, zIndex: "appBar" }),
      height: desktop ? 76 : 64,
      px: 2,
      py: 1.5,
      // Master 19:2981: fondo background-default (no surface).
      background: brand ? tokens.v["inverse-brand-surface"] : tokens.background.default,
      borderBottom: brand ? "none" : `1px solid ${tokens.border.default}`,
      boxSizing: "border-box",
    }}
  >
    {children}
  </Stack>
);

// Título — solo en Design=Current, fs14/fw700/lh20/ls0.2 en brand.main
// (antes era fs16/fw600 — no correspondía con el master).
// Master: 12 Bold, action-primary (#5EADB4 = brand.border).
// Desktop: 16/24 Bold (nuevo en el master 2026-10-17).
export const Title = ({ children = "Title", desktop = false }) => (
  <Typography sx={{ fontSize: desktop ? 16 : 12, fontWeight: 700, lineHeight: desktop ? "24px" : "20px", letterSpacing: 0.2, color: tokens.v["button-outline-text"] }}>
    {children}
  </Typography>
);

// Botón de campana — master "Icon Button - Notifications" tiene una
// variante "Has Notifications" (No/Sí) que no se ve en el header por
// defecto: con Sí, el ícono cambia a notifications_active y aparece un dot
// rojo (error.main, 8×8) pegado a la esquina inferior derecha del botón.
// Revisión 2026-10-17 (master 19:2611/19:2612): los botones del Header
// tienen Breakpoint — Mobile = Icon Button Ghost Medium (40, ícono 20),
// Desktop = Large (52, ícono 24). El punto de "Has Notifications" es un Dot
// Medium Error (8px, icon-error) en 22,22 / 28,28.
const HB = (breakpoint) => (breakpoint === "desktop" ? { size: "large", px: 52, dot: 16 } : { size: "medium", px: 40, dot: 10 });

export const NotificationButton = ({ hasNotifications = false, breakpoint = "mobile", ...props }) => {
  const { t } = useLocale();
  const b = HB(breakpoint);
  return (
    <Box sx={{ position: "relative", width: b.px, height: b.px, flexShrink: 0 }}>
      <AAIconButton
        size={b.size}
        tone="brand"
        variant="ghost"
        icon={hasNotifications ? NotificationsActiveOutlined : NotificationsNone}
        aria-label={t(STR.notifications)}
        {...props}
      />
      {hasNotifications && (
        <Box
          sx={{
            position: "absolute", right: b.dot, bottom: b.dot,
            width: 8, height: 8, borderRadius: "50%",
            background: tokens.v["icon-error"],
            pointerEvents: "none",
          }}
        />
      )}
    </Box>
  );
};

// Botón de menú — "Icon Button - Menu" (nodo 19:2607/19:2608 del Header)
// tiene 2 estados: Is Open=No (ícono menu) / Is Open=Yes (ícono close) — es
// el botón que el menú full-screen mobile usa para abrirse/cerrarse.
export const MenuButton = ({ isOpen = false, breakpoint = "mobile", ...props }) => {
  const { t } = useLocale();
  return (
    <AAIconButton
      size={HB(breakpoint).size}
      tone="brand"
      variant="ghost"
      icon={isOpen ? Close : Menu}
      aria-label={isOpen ? t(STR.closeMenu) : t(STR.openMenu)}
      {...props}
    />
  );
};

// Link de nav — solo en Design=Current - Commercial (desktop). "Destinos
// Populares" lleva un chevron_more (submenú); "Inicio" no.
// Link de nav de Design=Current - Commercial (desktop): en el master son
// instancias de Button Medium Ghost ("Destinos Populares" con chevron como
// trailing icon), no texto negro suelto.
export const NavLink = ({ children, hasSubmenu = false }) => (
  <Button variant="text" color="primary" size="large" endIcon={hasSubmenu ? <ExpandMore /> : undefined}>{children}</Button>
);

// Back button — mobile de Design=Current - Commercial: mismo Icon Button
// ghost/brand que MenuButton/NotificationButton, ícono chevron_left.
export const BackButton = (props) => {
  const { t } = useLocale();
  return (
    <AAIconButton size="medium" tone="brand" variant="ghost" icon={ChevronLeft} aria-label={t(STR.goBack)} {...props} />
  );
};

// AAHeader — el master como componente controlado por props (los 6
// booleanos/textos de 19:2981, revisado 2026-10-15). Mapeo real de cada
// booleano por variante, leído de componentPropertyReferences:
//   Has Menu            → botón de menú (Mobile New)
//   Has Notifications   → campana (New, Mobile Commercial) y el grupo de
//                         íconos de utilidad de Mobile Current
//   Label               → título (Design=Current)
//   Has Back Icon       → chevron de volver (Mobile Commercial, OCULTO por
//                         default en el master)
//   Has Secondary/Primary Action → CTAs de Desktop New y Commercial (en
//                         Commercial el master ata los dos botones a "Has
//                         Secondary Action"; acá cada uno usa el suyo)
// `unreadNotifications` es el estado "Has Notifications=Yes" del botón de
// campana (ícono activo + punto rojo), distinto del booleano de visibilidad.
/**
 * AAHeader — el master 19:2981 como componente. Sin props muestra el
 * contenido del master; en un sitio real:
 * @param {"mobile"|"desktop"|"auto"} breakpoint  "auto" cambia en 900px
 * @param {"new"|"current"|"commercial"} design
 * @param {boolean} sticky  queda fijo arriba al hacer scroll
 * @param {{label: string, href?: string, to?: string, onClick?: Function, hasSubmenu?: boolean}[]} navItems  links de Commercial desktop
 * @param {{label: string, icon?: ReactNode, href?: string, to?: string, onClick?: Function}} primaryAction · secondaryAction
 * @param {ReactNode} actions  en desktop reemplaza solo el CTA principal (ej. el usuario en lugar de "Iniciar Sesión"); en mobile Commercial va junto al botón de menú
 * @param {string} logoHref · {Function} onLogoClick  el logotipo como link al inicio
 * @param {Function} onMenu · onBack · onNotifications
 * @param {React.ElementType} linkComponent  para links internos con `to` (react-router)
 */
export const AAHeader = ({
  breakpoint = "mobile",
  design = "new",
  label,
  hasMenu = true,
  hasNotifications = true,
  unreadNotifications = false,
  hasPrimaryAction = true,
  hasSecondaryAction = true,
  hasBackIcon = false,
  menuOpen = false,
  onMenu,
  onBack,
  onNotifications,
  sticky = false,
  navItems,
  primaryAction,
  secondaryAction,
  actions,
  logoHref,
  onLogoClick,
  linkComponent,
  "aria-label": ariaLabel,
}) => {
  const { t } = useLocale();
  const wide = useMediaQuery("(min-width:900px)");
  const resolved = breakpoint === "auto" ? (wide ? "desktop" : "mobile") : breakpoint;
  const mobile = resolved === "mobile";
  const bp = { breakpoint: resolved };
  const logoH = mobile ? 24 : 32; // Logotype Small / Medium
  const btn = mobile ? "medium" : "large";
  const ib = HB(resolved).size;
  const link = (a) => (linkComponent && a?.to ? { component: linkComponent, to: a.to } : a?.href ? { href: a.href } : {});
  const bar = { desktop: !mobile, sticky, component: "header" };
  const logo = (
    <Box
      {...(logoHref || onLogoClick ? { component: linkComponent && logoHref ? linkComponent : "a", ...(linkComponent && logoHref ? { to: logoHref } : { href: logoHref ?? "#" }), onClick: onLogoClick, "aria-label": "Alquiler Argentina" } : {})}
      sx={{ display: "inline-flex", alignItems: "center", borderRadius: "4px", "&:focus-visible": { outline: `2px solid ${tokens.v["button-outline-border"]}`, outlineOffset: "2px" } }}
    >
      <AALogotype height={logoH} color={design === "new" ? "white" : "full"} />
    </Box>
  );
  // Design=New va sobre la barra de marca: íconos y botones inverse
  // (master 19:2981, revisión dark mode 2026-10-21).
  const onBrand = design === "new" ? { inverse: true, borderless: true } : {};
  const bell = hasNotifications && <NotificationButton hasNotifications={unreadNotifications} onClick={onNotifications} {...bp} {...onBrand} />;
  const cta = (a, fallback, variant, color) => {
    const x = a ?? fallback;
    return <Button variant={variant} color={color} size={btn} startIcon={x.icon} onClick={x.onClick} {...link(x)} sx={{ whiteSpace: "nowrap", flexShrink: 0 }}>{x.label}</Button>;
  };
  if (design === "current") {
    return (
      <Bar {...bar}>
        <Stack direction="row" spacing={2.5} sx={{ alignItems: "center", minWidth: 0 }}>
          <MenuButton isOpen={menuOpen} onClick={onMenu} {...bp} />
          <Title desktop={!mobile}>{label ?? "Title"}</Title>
        </Stack>
        {actions ?? (
          <Stack direction="row" sx={{ alignItems: "center" }}>
            {bell}
            {(!mobile || hasNotifications) && <AAIconButton size={ib} tone="brand" variant="ghost" icon={Refresh} aria-label={t(STR.refresh)} />}
            {mobile && hasNotifications && <AAIconButton size={ib} tone="brand" variant="ghost" icon={FilterList} aria-label={t(STR.filter)} />}
          </Stack>
        )}
      </Bar>
    );
  }
  if (design === "commercial") {
    const nav = navItems ?? [{ label: t(STR.home) }, { label: t(STR.popularDestinations), hasSubmenu: true }];
    return mobile ? (
      <Bar {...bar}>
        {hasBackIcon ? <BackButton onClick={onBack} /> : <Box sx={{ width: 40 }} />}
        {logo}
        {/* `actions` va junto al menú, no en su lugar (usuario + menú a la vez). */}
        <Stack direction="row" sx={{ alignItems: "center", gap: 1 }}>
          {actions}
          {hasMenu && <MenuButton isOpen={menuOpen} onClick={onMenu} {...bp} />}
        </Stack>
      </Bar>
    ) : (
      <Bar {...bar}>
        <Stack component="nav" aria-label={ariaLabel} direction="row" spacing={2.5} sx={{ alignItems: "center" }}>
          {hasMenu && <MenuButton isOpen={menuOpen} onClick={onMenu} {...bp} />}
          {logo}
          {nav.map((n) => (
            <Button key={n.label} variant="text" color="primary" size="large" endIcon={n.hasSubmenu ? <ExpandMore /> : undefined} onClick={n.onClick} {...link(n)} sx={{ whiteSpace: "nowrap", flexShrink: 0 }}>{n.label}</Button>
          ))}
        </Stack>
        {/* Desktop: `actions` reemplaza solo el CTA principal (ej. el
            usuario en lugar de "Iniciar Sesión"); el secundario se queda. */}
        <Stack direction="row" spacing={2.5} sx={{ alignItems: "center" }}>
          {hasSecondaryAction && cta(secondaryAction, { label: t(STR.publishListing), icon: <Add /> }, "text")}
          {/* Master Desktop Commercial (2026-10-26): "Iniciar Sesión" es Primary. */}
          {actions ?? (hasPrimaryAction && cta(primaryAction, { label: t(STR.signInLong), icon: <PersonOutlineOutlined /> }, "contained"))}
        </Stack>
      </Bar>
    );
  }
  // design === "new"
  return mobile ? (
    <Bar {...bar} brand>
      {hasMenu ? <MenuButton isOpen={menuOpen} onClick={onMenu} {...bp} {...onBrand} /> : <Box sx={{ width: 40 }} />}
      {logo}
      {actions ?? (bell || <Box sx={{ width: 40 }} />)}
    </Bar>
  ) : (
    <Bar {...bar} brand>
      {logo}
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        {bell}
        {/* Master Desktop New: Tertiary inverse "Publicar Alojamiento" (+) y Ghost inverse
            "Iniciar Sesión". `actions` reemplaza solo el Primary. */}
        {hasSecondaryAction && cta(secondaryAction, { label: t(STR.publishListing), icon: <Add /> }, "outlined", "inverse")}
        {actions ?? (hasPrimaryAction && cta(primaryAction, { label: t(STR.signInLong), icon: <PersonOutlineOutlined /> }, "text", "inverse"))}
      </Stack>
    </Bar>
  );
};
