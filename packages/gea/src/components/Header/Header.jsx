import React from "react";
import { Stack, Typography, Button, Box, useMediaQuery } from "@mui/material";
import { Menu, Close, NotificationsNone, NotificationsActiveOutlined, Refresh, FilterList, PersonOutlineOutlined, Add, ChevronLeft, ExpandMore } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AAIconButton } from "../IconButton/IconButton";
import { AAAvatar } from "../Avatar/Avatar";
import { Logotype } from "../Logo/Logo";
import { AAProgressBar } from "../Progress/Progress";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";

export const STR = {
  notifications: { es: "Notificaciones", en: "Notifications" },
  account: { es: "Mi cuenta", en: "My account" },
  accountOf: { es: "Cuenta de {name}", en: "{name}'s account" },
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
  publishListing: { es: "Publicar alojamiento", en: "Publish listing" },
  signInLong: { es: "Iniciar sesión", en: "Sign in" },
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
//                    logo + links "Inicio"/"Destinos populares" (con
//                    chevron) + CTAs "Publicar alojamiento"/"Iniciar sesión".
// Las 6 comparten: alto 64, padding 16/16/12/12, bg background.surface,
// borde inferior 1px border.default (no border.subtle, como tenía antes) —
// contenido siempre repartido con space-between (no un gap fijo).

// Logotipo AA — antes vivía acá como copia duplicada de los mismos paths de
// Logo.stories.jsx (con los mismos 2 bugs de color: trazo teal atado a
// brand.main en vez de brand.border, dorado hardcodeado sin reaccionar a
// dark mode). Se reemplaza por el `Logotype` real (nodo 19:1743 del Figma,
// lockup completo) para no mantener geometría duplicada.
export const AALogotype = ({ height = 32, color = "full" }) => <Logotype height={height} color={color} />;

const NARROW_NAV = "@container aa-header (max-width: 1099.98px)";
const NARROW_CTA = "@container aa-header (max-width: 999.98px)";
const SR_ONLY = { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" };

// Barra contenedora — compartida por los 4 (alto 64, padding 16/16/12/12,
// bg surface, borde inferior border.default, contenido space-between).
// Alto: 64 mobile / 76 desktop (master 2026-10-17).
// `brand`: barra de marca del Design=New (inverse-brand-surface, Primary 600
// fijo en los dos modos), sin borde inferior.
// center (desktop) va entre el primer hijo y el resto; below (mobile) es
// una segunda fila debajo, con el mismo fondo (1.28.5, slot progress).
export const Bar = ({ children, width = "100%", desktop = false, sticky = false, component = "div", brand = false, center, below, plain, gap }) => {
  const bg = brand ? tokens.v["inverse-brand-surface"] : tokens.background.default;
  const border = brand ? "none" : `1px solid ${tokens.border.default}`;
  if (below) return (
    <Box component={component} sx={{ width, background: bg, borderBottom: border, boxSizing: "border-box", ...(sticky && { position: "sticky", top: 0, zIndex: "appBar" }) }}>
      <Bar desktop={desktop} brand={brand} center={center} gap={gap} plain>{children}</Bar>
      <Box sx={{ px: 2, pb: 1.5 }}>{below}</Box>
    </Box>
  );
  return <BarRow width={width} desktop={desktop} sticky={sticky} component={component} brand={brand} center={center} plain={plain} gap={gap}>{children}</BarRow>;
};
const BarRow = ({ children, width, desktop, sticky, component, brand, center, plain = false, gap = 2 }) => (
  <Stack
    component={component}
    direction="row"
    sx={{
      alignItems: "center",
      justifyContent: "space-between",
      gap,
      width,
      ...(sticky && { position: "sticky", top: 0, zIndex: "appBar" }),
      height: desktop ? 76 : 64,
      px: 2,
      py: 1.5,
      // Master 19:2981: fondo background-default (no surface).
      background: plain ? "transparent" : brand ? tokens.v["inverse-brand-surface"] : tokens.background.default,
      borderBottom: plain || brand ? "none" : `1px solid ${tokens.border.default}`,
      boxSizing: "border-box",
      // 1.29.1: en desktop el contenido se adapta al ancho de la barra
      // (container queries de AAHeader) en vez de salirse de la caja.
      ...(desktop && { containerType: "inline-size", containerName: "aa-header" }),
    }}
  >
    {center ? (() => { const [first, ...rest] = React.Children.toArray(children); return <>{first}{center}{rest}</>; })() : children}
  </Stack>
);

// Título — solo en Design=Current, fs14/fw700/lh20/ls0.2 en brand.main
// (antes era fs16/fw600 — no correspondía con el master).
// Master: 12 Bold, action-primary (#5EADB4 = brand.border).
// Desktop: 16/24 Bold (nuevo en el master 2026-10-17).
export const Title = ({ children = "Title", desktop = false }) => {
  const tx = useTextSize(); // comfortable (1.28.7): texto mínimo 14/20.
  return (
  <Typography sx={{ ...(desktop ? tx(16, 24) : tx(12, 20)), fontWeight: 700, letterSpacing: 0.2, color: tokens.v["button-outline-text"] }}>
    {children}
  </Typography>
  );
};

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
// Botón de cuenta (1.28.13) para `actions`: sin `initials` ni `photo` es el
// Icon Button Tertiary con person_outline (invitado, "Iniciá sesión"); con
// ellos, el avatar de la persona logueada (40 en mobile, 48 en desktop) como
// botón redondo. `name` arma el nombre accesible ("Cuenta de Marco"). Pasa
// onClick, href y aria-haspopup/aria-expanded/aria-controls si abre un menú.
// Figma: capa Account del Header (Has Account) con swap a Avatar.
export const AccountButton = ({ name, initials, photo, breakpoint = "mobile", href, sx, ...props }) => {
  const { t } = useLocale();
  const b = HB(breakpoint);
  const label = name ? t(STR.accountOf).replace("{name}", name) : t(STR.account);
  if (!initials && !photo) return <AAIconButton size={b.size} tone="brand" variant="tertiary" icon={PersonOutlineOutlined} aria-label={label} href={href} sx={sx} {...props} />;
  return (
    <Box component={href ? "a" : "button"} type={href ? undefined : "button"} href={href} aria-label={label} {...props}
      sx={[{
        width: b.px, height: b.px, p: 0, border: 0, borderRadius: "50%", background: "transparent", cursor: "pointer", flexShrink: 0,
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        "&:focus-visible": { outline: `2px solid ${tokens.v["action-primary"]}`, outlineOffset: "2px" },
      }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <AAAvatar size={breakpoint === "desktop" ? "large" : "medium"} type={photo ? "image" : "initials"} initials={initials} photo={photo} alt="" />
    </Box>
  );
};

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
// populares" lleva un chevron_more (submenú); "Inicio" no.
// Link de nav de Design=Current - Commercial (desktop): en el master son
// instancias de Button Medium Ghost ("Destinos populares" con chevron como
// trailing icon), no texto negro suelto.
export const NavLink = ({ children, hasSubmenu = false }) => (
  <Button variant="text" color="primary" size="large" endIcon={hasSubmenu ? <ExpandMore /> : undefined} sx={{ whiteSpace: "nowrap", flexShrink: 0 }}>{children}</Button>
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
 * @prop {"mobile"|"desktop"|"auto"} breakpoint  "auto" cambia en 900px
 * @prop {"new"|"current"|"commercial"} design
 * @prop {boolean} sticky  queda fijo arriba al hacer scroll
 * @prop {{label: string, href?: string, to?: string, onClick?: Function, hasSubmenu?: boolean}[]} navItems  links de Commercial desktop
 * @prop {{label: string, icon?: ReactNode, href?: string, to?: string, onClick?: Function}} primaryAction · secondaryAction
 * @prop {ReactNode} destinationSearch  Commercial desktop: el buscador de destinos (un AAAutocomplete con aaDestinationOptions), 280 de ancho después de los links. Reemplaza al viejo "Destinos populares ▾"
 * @prop {ReactNode} actions  en desktop reemplaza solo el CTA principal (ej. el usuario en lugar de "Iniciar sesión"); en mobile Commercial va junto al botón de menú
 * @prop {string} logoHref · {Function} onLogoClick  el logotipo como link al inicio
 * @prop {Function} onMenu · onBack · onNotifications
 * @prop {React.ElementType} linkComponent  para links internos con `to` (react-router)
 * @prop {{label?: ReactNode, value: number, ariaLabel?: string}|ReactNode} progress  (1.28.5) "Paso 2 de 6 · Unidades" + barra de progreso en la franja del logo (desktop) o debajo del logo (mobile). Un nodo se muestra tal cual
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
  destinationSearch,
  logoHref,
  onLogoClick,
  linkComponent,
  progress,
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
  const onBrandBar = design === "new";
  const progressEl = progress && (React.isValidElement(progress) || typeof progress !== "object" ? progress : (
    <Stack spacing={0.5} sx={{ minWidth: 0, width: "100%" }}>
      {progress.label && (
        <Typography sx={{ fontSize: 14, lineHeight: "20px", fontWeight: 600, color: onBrandBar ? tokens.v["inverse-text"] : tokens.text.primary, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {progress.label}
        </Typography>
      )}
      <AAProgressBar value={progress.value ?? 0} width="100%" tone={onBrandBar ? "inverse" : "brand"} label={progress.ariaLabel ?? (typeof progress.label === "string" ? progress.label : undefined)} />
    </Stack>
  ));
  const bar = {
    desktop: !mobile, sticky, component: "header",
    ...(progressEl && (mobile ? { below: progressEl } : { center: <Box sx={{ flex: "0 1 400px", minWidth: 160, mx: "auto" }}>{progressEl}</Box> })),
  };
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
    // 1.29.1: si la barra de desktop mide menos de 1000, el CTA secundario
    // queda solo con el ícono (el texto sigue como nombre accesible).
    const narrow = variant !== "contained" && !(design === "new" && variant === "text");
    return (
      <Button variant={variant} color={color} size={btn} startIcon={x.icon} onClick={x.onClick} {...link(x)}
        sx={{ whiteSpace: "nowrap", flexShrink: 0, ...(narrow && x.icon && { [NARROW_CTA]: { minWidth: 40, px: "8px", "& .MuiButton-startIcon": { m: 0 }, "& .aa-cta-label": SR_ONLY } }) }}>
        <span className="aa-cta-label">{x.label}</span>
      </Button>
    );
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
    // 1.29.0: "Destinos populares ▾" (Destinations Menu Button, obsoleto)
    // pasa a ser el Autocomplete de destinos: `destinationSearch` (Figma:
    // Has Destination Search, 280 de ancho después de los links).
    // Compatible con lo anterior: sin `destinationSearch` sigue el link
    // "Destinos populares ▾" por defecto; con él, el link sale y va el buscador.
    const nav = navItems ?? (destinationSearch ? [{ label: t(STR.home) }] : [{ label: t(STR.home) }, { label: t(STR.popularDestinations), hasSubmenu: true }]);
    return mobile ? (
      // gap 0 como el Top Row del master (los costados ya separan): así el
      // botón de cuenta + el menú entran sin correr el logo en 360.
      <Bar {...bar} gap={0}>
        {/* Los dos costados crecen igual para que el logo quede centrado aunque
            haya `actions` (master 1.28.12: CTA izquierdo y derecho en FILL); si no entra, el logo
            se corre antes que partir los botones. */}
        <Box sx={{ flex: "1 1 0", display: "flex", alignItems: "center" }}>{hasBackIcon && <BackButton onClick={onBack} />}</Box>
        {logo}
        {/* `actions` va junto al menú, no en su lugar (usuario + menú a la vez). */}
        <Stack direction="row" sx={{ flex: "1 1 0", minWidth: "max-content", flexWrap: "nowrap", justifyContent: "flex-end", alignItems: "center", gap: 1 }}>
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
            // 1.29.1: con la barra de menos de 1100 los links de navegación se
            // ocultan (siguen en el menú) en vez de empujar los botones afuera.
            <Button key={n.label} variant="text" color="primary" size="large" endIcon={n.hasSubmenu ? <ExpandMore /> : undefined} onClick={n.onClick} {...link(n)} sx={{ whiteSpace: "nowrap", flexShrink: 0, [NARROW_NAV]: { display: "none" } }}>{n.label}</Button>
          ))}
          {destinationSearch && <Box sx={{ width: 280, flexShrink: 1, minWidth: 180 }}>{destinationSearch}</Box>}
        </Stack>
        {/* Desktop: `actions` reemplaza solo el CTA principal (ej. el
            usuario en lugar de "Iniciar sesión"); el secundario se queda. */}
        <Stack direction="row" spacing={2.5} sx={{ alignItems: "center" }}>
          {hasSecondaryAction && cta(secondaryAction, { label: t(STR.publishListing), icon: <Add /> }, "text")}
          {/* Master Desktop Commercial (2026-10-26): "Iniciar sesión" es Primary. */}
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
        {/* Master Desktop New: Tertiary inverse "Publicar alojamiento" (+) y Ghost inverse
            "Iniciar sesión". `actions` reemplaza solo el Primary. */}
        {hasSecondaryAction && cta(secondaryAction, { label: t(STR.publishListing), icon: <Add /> }, "outlined", "inverse")}
        {actions ?? (hasPrimaryAction && cta(primaryAction, { label: t(STR.signInLong), icon: <PersonOutlineOutlined /> }, "text", "inverse"))}
      </Stack>
    </Bar>
  );
};
