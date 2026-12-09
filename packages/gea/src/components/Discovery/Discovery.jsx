import React, { useId, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { Close, FileDownloadOutlined, MailOutlined, PhoneIphone, MapOutlined, FilterAltOutlined, SwapVert, Search } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { AAIconButton } from "../IconButton/IconButton";
import { AATextField } from "../TextField/TextField";
import { AASocialLoginButton } from "../SocialLoginButton/SocialLoginButton";
import { AAStoreBadge } from "../Footer/Footer";
import { AABadge } from "../Badge/Badge";
import { AAPrice } from "../Booking/Price";
import { gridColumns } from "../../lib/layout";

export const STR = {
  close: { es: "Cerrar", en: "Close" },
  loginTitle: { es: "¡Iniciá sesión y disfrutá de beneficios!", en: "Sign in and enjoy benefits!" },
  noThanks: { es: "No quiero beneficios", en: "No thanks" },
  facebook: { es: "Ingresar con Facebook", en: "Sign in with Facebook" },
  google: { es: "Ingresar con Google", en: "Sign in with Google" },
  newsletterTitle: { es: "Inspirate para tu próxima escapada", en: "Get inspired for your next getaway" },
  newsletterText: { es: "Recibí en tu mail alojamientos exclusivos para tu siguiente viaje.", en: "Get exclusive stays for your next trip in your inbox." },
  email: { es: "Correo electrónico", en: "Email" },
  subscribe: { es: "Quiero ideas", en: "Send me ideas" },
  emailError: { es: "Ingresá un correo válido", en: "Enter a valid email" },
  subscribed: { es: "¡Listo! Te vamos a escribir pronto.", en: "Done! We'll write to you soon." },
  appTitle: { es: "Descargá la app de Alquiler Argentina", en: "Download the Alquiler Argentina app" },
  appText: { es: "Buscá y reservá alojamiento desde tu celular", en: "Search and book from your phone" },
  filter: { es: "Filtrar", en: "Filter" },
  sort: { es: "Ordenar", en: "Sort" },
  map: { es: "Mapa", en: "Map" },
  list: { es: "Ver lista", en: "List view" },
  viewMap: { es: "Ver mapa", en: "View map" },
  accommodations: { es: (n) => (n === 1 ? "1 alojamiento" : `${n.toLocaleString("es-AR")} alojamientos`), en: (n) => (n === 1 ? "1 place" : `${n.toLocaleString("en-US")} places`) },
  editSearch: { es: "Editar búsqueda", en: "Edit search" },
  results: { es: "Resultados", en: "Results" },
  before: { es: "Antes", en: "Before" },
  seeOffer: { es: "Ver oferta", en: "See offer" },
};

const sxArr = (base, sx) => [base, ...(Array.isArray(sx) ? sx : [sx])];
const focus = (v) => ({ "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "2px" } });

// Announcement Bar (1.28.8, auditoría de alquilerargentina.com): la franja
// de arriba de todo ("¡Descargá la app y llevá tu escapada en el
// bolsillo!"). Fondo background-soft-default-primary, alto 40, padding
// 0 16, ícono 20 + texto 14/20 (el `action` es un link subrayado dentro del
// texto) y cierre (Icon Button Ghost Small) a la derecha si hay `onClose`.
/**
 * @deprecated Desde la 1.29.0 el aviso de arriba es un `AAToast`
 * (`tone="brand"`, `width="100%"`, `autoDismissMs={null}`, `onClose`). Se
 * mantiene para no romper proyectos.
 */
export const AAAnnouncementBar = ({ icon: Icon = FileDownloadOutlined, children, onClose, closeLabel, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  return (
    <Box role="region" aria-label={typeof children === "string" ? children : undefined}
      sx={sxArr({ minHeight: 40, boxSizing: "border-box", px: "16px", display: "flex", alignItems: "center", gap: "12px", background: v["background-soft-default-primary"], color: v["text-primary"] }, sx)}>
      {Icon && <Icon aria-hidden sx={{ fontSize: 20, flexShrink: 0 }} />}
      <Box sx={{ flex: 1, minWidth: 0, ...tx(14, 20), "& a": { color: "inherit", textDecoration: "underline", textUnderlineOffset: "2px" } }}>{children}</Box>
      {onClose && <AAIconButton variant="ghost" size="small" icon={Close} aria-label={closeLabel ?? t(STR.close)} onClick={onClose} />}
    </Box>
  );
};

// Login Prompt: la invitación que aparece bajo "Iniciar sesión". Card de
// 360 (sombra raised, radius 16, padding 16): título 16/24 SemiBold con
// cerrar, y los botones Ingresar con Facebook / Google (AASocialLoginButton
// Medium a lo ancho) y "No quiero beneficios" (Secondary). Va en el lugar
// que decida el proyecto (popover anclado al header); en mobile conviene
// abajo, como hoja.
export const AALoginPrompt = ({ title, onFacebook, onGoogle, onDismiss, onClose, dismissLabel, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const id = useId();
  return (
    <Box role="dialog" aria-labelledby={id} sx={sxArr({ width: 360, maxWidth: "100%", boxSizing: "border-box", p: "16px", borderRadius: "16px", background: v["background-surface"], boxShadow: "0 12px 40px rgba(20,20,20,0.18)", display: "flex", flexDirection: "column", gap: "12px" }, sx)}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
        <Typography id={id} sx={{ ...tx(16, 24), fontWeight: 600, color: v["text-primary"] }}>{title ?? t(STR.loginTitle)}</Typography>
        {onClose && <AAIconButton variant="ghost" size="small" icon={Close} aria-label={t(STR.close)} onClick={onClose} />}
      </Box>
      {onFacebook && <AASocialLoginButton provider="facebook" fullWidth onClick={onFacebook}>{t(STR.facebook)}</AASocialLoginButton>}
      {onGoogle && <AASocialLoginButton provider="google" fullWidth onClick={onGoogle}>{t(STR.google)}</AASocialLoginButton>}
      {onDismiss && <Button variant="secondary" color="primary" size="medium" fullWidth onClick={onDismiss}>{dismissLabel ?? t(STR.noThanks)}</Button>}
    </Box>
  );
};

// Newsletter Card: "Inspirate para tu próxima escapada". `layout`:
//   "card" (home): borde 1px border-default, radius 16, padding 24; ícono
//   mail + título 20/28 SemiBold, texto 16/24 text-secondary y, debajo,
//   correo (AATextField Large) + botón Primary Large en una fila.
//   "inline" (entre resultados): título 16/24 SemiBold action-primary y la
//   fila de campo y botón a lo ancho.
// Valida el correo antes de llamar a onSubmit(email); `status`
// ("idle" | "loading" | "done") lo maneja el proyecto.
export const AANewsletterCard = ({ layout = "card", title, text, buttonLabel, onSubmit, status = "idle", doneText, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);
  const id = useId();
  const inline = layout === "inline";
  const submit = (e) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    setError(!ok);
    if (ok) onSubmit?.(email.trim());
  };
  return (
    <Box component="section" aria-labelledby={id} sx={sxArr({ border: `1px solid ${v["border-default"]}`, borderRadius: "16px", p: "24px", background: v["background-surface"], display: "flex", flexDirection: "column", gap: "8px" }, sx)}>
      <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
        {!inline && <MailOutlined aria-hidden sx={{ fontSize: 28, color: v["icon-action-primary"] }} />}
        <Typography id={id} component="h2" sx={{ m: 0, ...(inline ? tx(16, 24) : tx(20, 28)), fontWeight: 600, color: v[inline ? "action-primary" : "text-primary"] }}>{title ?? t(STR.newsletterTitle)}</Typography>
      </Box>
      <Typography sx={{ ...tx(inline ? 14 : 16, inline ? 20 : 24), color: v["text-secondary"] }}>{text ?? t(STR.newsletterText)}</Typography>
      {status === "done" ? (
        <Typography role="status" sx={{ ...tx(16, 24), fontWeight: 600, color: v["text-primary"], mt: "8px" }}>{doneText ?? t(STR.subscribed)}</Typography>
      ) : (
        <Box component="form" noValidate onSubmit={submit} sx={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "flex-start", mt: "8px" }}>
          <Box sx={{ flex: "1 1 240px", minWidth: 0 }}>
            <AATextField size="large" width="100%" label={t(STR.email)} placeholder={t(STR.email)} required type="email" autoComplete="email" value={email} onValueChange={setEmail}
              error={error} helperText={error ? t(STR.emailError) : undefined} helperTone="error" />
          </Box>
          <Button type="submit" variant="contained" color="primary" size="large" disabled={status === "loading"}>{buttonLabel ?? t(STR.subscribe)}</Button>
        </Box>
      )}
    </Box>
  );
};

// App Promo Card: "Descargá la app". Mismo marco que el newsletter (borde,
// radius 16, padding 24): ícono phone_iphone + título 20/28 SemiBold, texto
// 16/24 y los dos AAStoreBadge (con sus links).
export const AAAppPromoCard = ({ title, text, appStoreHref, googlePlayHref, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const id = useId();
  return (
    <Box component="section" aria-labelledby={id} sx={sxArr({ border: `1px solid ${v["border-default"]}`, borderRadius: "16px", p: "24px", background: v["background-surface"], display: "flex", flexDirection: "column", gap: "8px" }, sx)}>
      <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <PhoneIphone aria-hidden sx={{ fontSize: 28, color: v["icon-action-primary"] }} />
        <Typography id={id} component="h2" sx={{ m: 0, ...tx(20, 28), fontWeight: 600, color: v["text-primary"] }}>{title ?? t(STR.appTitle)}</Typography>
      </Box>
      <Typography sx={{ ...tx(16, 24), color: v["text-secondary"] }}>{text ?? t(STR.appText)}</Typography>
      <Box sx={{ display: "flex", gap: "12px", flexWrap: "wrap", mt: "8px" }}>
        <AAStoreBadge brand="googlePlay" href={googlePlayHref} />
        <AAStoreBadge brand="appStore" href={appStoreHref} />
      </Box>
    </Box>
  );
};

// Hero: la portada con foto de fondo, título y el buscador (children).
// Alto mínimo 420 en desktop / 360 en mobile, foto con degradé oscuro
// abajo-izquierda para el contraste del texto, título Display (48/56 Bold
// en desktop, 32/40 en mobile) y subtítulo 20/28 en text-inverse. En mobile
// el borde inferior va redondeado (radius 0 0 24 24), como la web.
export const AAHero = ({ image, imageSrcSet, imageSizes, imageAlt = "", title, subtitle, children, breakpoint = "desktop", minHeight, sx }) => {
  const v = tokens.v;
  const mobile = breakpoint === "mobile";
  return (
    <Box component="section" sx={sxArr({ position: "relative", overflow: "hidden", minHeight: minHeight ?? (mobile ? 360 : 420), borderRadius: mobile ? "0 0 24px 24px" : 0, display: "flex", alignItems: "center", background: v["background-subtle"] }, sx)}>
      {image && <Box component="img" src={image} srcSet={imageSrcSet} sizes={imageSizes ?? "100vw"} alt={imageAlt} sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />}
      <Box aria-hidden sx={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 70%, rgba(0,0,0,0) 100%)" }} />
      <Box sx={{ position: "relative", width: "100%", maxWidth: 1200, mx: "auto", px: mobile ? "16px" : "24px", py: mobile ? "24px" : "48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: mobile ? "16px" : "24px" }}>
        <Box>
          <Typography component="h1" sx={{ m: 0, fontSize: mobile ? 32 : 48, lineHeight: mobile ? "40px" : "56px", fontWeight: 700, color: v["text-inverse"] }}>{title}</Typography>
          {subtitle && <Typography sx={{ fontSize: mobile ? 16 : 20, lineHeight: mobile ? "24px" : "28px", fontWeight: 600, color: v["text-inverse"] }}>{subtitle}</Typography>}
        </Box>
        {children}
      </Box>
    </Box>
  );
};

// Destination Card: "Destinos más visitados". Foto 4:3 (radius 16) y,
// debajo, la ciudad 20/28 SemiBold y "398 alojamientos" 16/24
// text-secondary. Toda la card es un link (`href` o `to` con
// `linkComponent`), con zoom suave de la foto al hover.
export const AADestinationCard = ({ name, count, countLabel, image, imageSrcSet, imageSizes, imageAlt = "", href, to, linkComponent, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const Link = linkComponent ?? "a";
  return (
    <Box component={Link} href={href} to={to} sx={sxArr({ display: "flex", flexDirection: "column", gap: "12px", textDecoration: "none", color: "inherit", borderRadius: "16px", ...focus(v), "&:hover img": { transform: "scale(1.04)" } }, sx)}>
      <Box sx={{ borderRadius: "16px", overflow: "hidden", aspectRatio: "4 / 3", background: v["background-subtle"] }}>
        {image && <Box component="img" src={image} srcSet={imageSrcSet} sizes={imageSizes ?? "(min-width: 900px) 33vw, 100vw"} alt={imageAlt} loading="lazy" sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 300ms ease" }} />}
      </Box>
      <Box>
        <Typography component="h3" sx={{ m: 0, ...tx(20, 28), fontWeight: 600, color: v["text-primary"] }}>{name}</Typography>
        {(count !== undefined || countLabel) && <Typography sx={{ ...tx(16, 24), color: v["text-secondary"] }}>{countLabel ?? t(STR.accommodations)(count)}</Typography>}
      </Box>
    </Box>
  );
};

// Region Card: "Costa atlántica / Patagonia / Centro del país". Card con
// borde 1px border-default, radius 16, foto a la izquierda (128 de ancho;
// arriba de 120 de alto en mobile) y a la derecha el título 20/28 SemiBold
// y las ciudades como links subrayados (14/20) en una lista con wrap.
export const AARegionCard = ({ title, image, imageSrcSet, imageSizes, imageAlt = "", links = [], linkComponent, breakpoint = "desktop", sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const id = useId();
  const Link = linkComponent ?? "a";
  const mobile = breakpoint === "mobile";
  return (
    <Box component="section" aria-labelledby={id} sx={sxArr({ display: "flex", flexDirection: mobile ? "column" : "row", border: `1px solid ${v["border-default"]}`, borderRadius: "16px", overflow: "hidden", background: v["background-surface"], minHeight: mobile ? 0 : 240 }, sx)}>
      {image && <Box component="img" src={image} srcSet={imageSrcSet} sizes={imageSizes ?? "(min-width: 900px) 128px, 100vw"} alt={imageAlt} loading="lazy" sx={{ width: mobile ? "100%" : 128, height: mobile ? 120 : "auto", objectFit: "cover", flexShrink: 0, display: "block" }} />}
      <Box sx={{ p: "16px", display: "flex", flexDirection: "column", gap: "12px", minWidth: 0 }}>
        <Typography id={id} component="h3" sx={{ m: 0, ...tx(20, 28), fontWeight: 600, color: v["text-primary"] }}>{title}</Typography>
        <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexWrap: "wrap", columnGap: "16px", rowGap: "8px" }}>
          {links.map((l, i) => (
            <Box component="li" key={l.key ?? i}>
              <Box component={Link} href={l.href} to={l.to} sx={{ ...tx(14, 20), color: v["text-primary"], textDecoration: "underline", textUnderlineOffset: "2px", borderRadius: "4px", ...focus(v), "&:hover": { color: v["action-primary"] } }}>{l.label}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

// Promo Card: "Quiero viajar / Quiero publicar". Foto arriba (alto 200),
// cuerpo centrado (padding 32 24): título 32/40, texto 16/24 y el botón
// Primary Large (`action`: { label, onClick, href }). Card con sombra card y
// radius 16.
export const AAPromoCard = ({ image, imageSrcSet, imageSizes, imageAlt = "", title, text, action, sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const id = useId();
  return (
    <Box component="section" aria-labelledby={id} sx={sxArr({ borderRadius: "16px", overflow: "hidden", background: v["background-surface"], boxShadow: "0 8px 24px rgba(20,20,20,0.10)", display: "flex", flexDirection: "column" }, sx)}>
      {image && <Box component="img" src={image} srcSet={imageSrcSet} sizes={imageSizes ?? "(min-width: 900px) 50vw, 100vw"} alt={imageAlt} loading="lazy" sx={{ width: "100%", height: 200, objectFit: "cover", display: "block" }} />}
      <Box sx={{ p: "32px 24px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "16px", flex: 1 }}>
        <Typography id={id} component="h2" sx={{ m: 0, fontSize: 32, lineHeight: "40px", fontWeight: 600, color: v["text-primary"] }}>{title}</Typography>
        {text && <Typography sx={{ ...tx(16, 24), color: v["text-primary"] }}>{text}</Typography>}
        {action && <Button variant="contained" color="primary" size="large" onClick={action.onClick} href={action.href} sx={{ mt: "auto" }}>{action.label}</Button>}
      </Box>
    </Box>
  );
};

// Results Toolbar: la barra de mobile bajo el buscador: Filtrar | Ordenar |
// Mapa (o Ver lista con `mapActive`). Fondo background-soft-default-primary,
// alto 48, tres botones de texto con ícono 20 (14/20 SemiBold
// action-primary) separados por divisores. `filterCount` agrega "(3)".
export const AAResultsToolbar = ({ onFilter, onSort, onMap, mapActive = false, filterCount, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const btn = (Icon, label, onClick, pressed) => (
    <Box component="button" type="button" onClick={onClick} aria-pressed={pressed}
      sx={{ all: "unset", cursor: "pointer", flex: 1, minHeight: 48, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", ...tx(14, 20), fontWeight: 600, color: v["button-outline-text"], ...focus(v) }}>
      <Icon aria-hidden sx={{ fontSize: 20, color: v["icon-action-primary"] }} />{label}
    </Box>
  );
  const sep = <Box aria-hidden sx={{ width: "1px", alignSelf: "stretch", my: "12px", background: v["border-default"] }} />;
  return (
    <Box role="toolbar" aria-label={t(STR.results)} sx={sxArr({ display: "flex", alignItems: "center", background: v["background-soft-default-primary"] }, sx)}>
      {onFilter && btn(FilterAltOutlined, filterCount ? `${t(STR.filter)} (${filterCount})` : t(STR.filter), onFilter)}
      {onFilter && onSort && sep}
      {onSort && btn(SwapVert, t(STR.sort), onSort)}
      {onSort && onMap && sep}
      {onMap && btn(MapOutlined, mapActive ? t(STR.list) : t(STR.map), onMap)}
    </Box>
  );
};

// Map Preview: la miniatura de mapa de la columna de filtros con "Ver mapa"
// (Secondary Medium con ícono) al centro. 328 × 144, radius 16, borde 1px
// border-default; la imagen del mapa la pasa el proyecto (`image`).
export const AAMapPreview = ({ image, onClick, label, width = 328, height = 144, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  return (
    <Box sx={sxArr({ position: "relative", width, maxWidth: "100%", height, borderRadius: "16px", overflow: "hidden", border: `1px solid ${v["border-default"]}`, background: v["background-subtle"], display: "flex", alignItems: "center", justifyContent: "center" }, sx)}>
      {image && <Box component="img" src={image} alt="" aria-hidden sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />}
      <Button variant="secondary" color="primary" size="medium" startIcon={<MapOutlined />} onClick={onClick} sx={{ position: "relative", background: v["background-surface"], "&:hover": { background: v["background-surface"] } }}>
        {label ?? t(STR.viewMap)}
      </Button>
    </Box>
  );
};

// Map Marker: los marcadores del mapa de resultados. `type`:
//   "price": etiqueta con el precio ("$80.000"), 14/20 SemiBold, fondo
//   background-surface, borde 1px border-default, radius 8, sombra card y
//   un piquito abajo. Elegido o en hover (`selected`): fondo action-primary
//   y texto text-inverse.
//   "cluster": "7 alojamientos" con el mismo marco (sin piquito).
// Es un botón: el proyecto lo posiciona con su motor de mapas (Leaflet,
// Google Maps…) usando este componente como contenido del marcador.
export const AAMapMarker = ({ type = "price", label, count, selected = false, onClick, ariaLabel, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const text = type === "cluster" ? (label ?? t(STR.accommodations)(count ?? 0)) : label;
  const bg = selected ? v["action-primary"] : v["background-surface"];
  return (
    <Box component="button" type="button" onClick={onClick} aria-label={ariaLabel} aria-pressed={selected}
      sx={sxArr({
        all: "unset", cursor: "pointer", position: "relative", display: "inline-flex", alignItems: "center", px: "8px", minHeight: 28, borderRadius: "8px",
        background: bg, color: selected ? v["text-inverse"] : v["text-primary"], border: `1px solid ${selected ? v["action-primary"] : v["border-default"]}`,
        boxShadow: "0 2px 6px rgba(20,20,20,0.18)", ...tx(14, 20), fontWeight: 600, whiteSpace: "nowrap",
        transition: "background-color 120ms, color 120ms",
        "&:hover": { background: v["action-primary"], color: v["text-inverse"], borderColor: v["action-primary"] },
        ...focus(v),
        ...(type === "price" && { "&::after": { content: '""', position: "absolute", left: "50%", bottom: -6, width: 10, height: 6, transform: "translateX(-50%)", background: "inherit", clipPath: "polygon(0 0, 100% 0, 50% 100%)" } }),
      }, sx)}>
      {text}
    </Box>
  );
};

// Search Summary: el buscador resumido de mobile ("Mar del Plata, Buenos
// Aires" / "Elegir fechas • 2 personas") que abre la pantalla de búsqueda.
// Caja de 48+ con borde 1px brand-primary, radius 8, destino 14/20
// SemiBold, detalle 12/16 text-secondary y lupa 24 action-primary.
export const AASearchSummary = ({ destination, details, onClick, ariaLabel, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  return (
    <Box component="button" type="button" onClick={onClick} aria-label={ariaLabel ?? `${t(STR.editSearch)}: ${destination}${details ? `, ${details}` : ""}`}
      sx={sxArr({ all: "unset", cursor: "pointer", boxSizing: "border-box", width: "100%", minHeight: 48, p: "6px 12px", border: `1px solid ${v["brand-primary"]}`, borderRadius: "8px", background: v["background-surface"], display: "flex", alignItems: "center", gap: "12px", ...focus(v) }, sx)}>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ ...tx(14, 20), fontWeight: 600, color: v["text-primary"], overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{destination}</Box>
        {details && <Box sx={{ ...tx(12, 16), color: v["text-secondary"], overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{details}</Box>}
      </Box>
      <Search aria-hidden sx={{ fontSize: 24, color: v["action-primary"] }} />
    </Box>
  );
};

// Link Grid: "Localidades cercanas a Mar del Plata" y listas de links para
// SEO. Card con borde 1px border-default, radius 16, padding 24; título
// 20/28 SemiBold y links subrayados 16/24 en `columns` columnas (3; 2 en
// mobile). `icon` opcional delante de cada link (ej. pin).
export const AALinkGrid = ({ title, links = [], columns = 3, breakpoint = "desktop", linkComponent, icon: Icon, framed = true, sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const id = useId();
  const Link = linkComponent ?? "a";
  const cols = breakpoint === "mobile" ? Math.min(2, columns) : columns;
  return (
    <Box component="nav" aria-labelledby={title ? id : undefined} sx={sxArr({ ...(framed && { border: `1px solid ${v["border-default"]}`, borderRadius: "16px", p: "24px" }), background: framed ? v["background-surface"] : "transparent", display: "flex", flexDirection: "column", gap: "16px" }, sx)}>
      {title && <Typography id={id} component="h2" sx={{ m: 0, ...tx(20, 28), fontWeight: 600, color: v["text-primary"] }}>{title}</Typography>}
      <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gridTemplateColumns: gridColumns(cols, 140, 24), columnGap: "24px", rowGap: "12px" }}>
        {links.map((l, i) => (
          <Box component="li" key={l.key ?? i} sx={{ display: "flex", alignItems: "center", gap: "4px", minWidth: 0 }}>
            {Icon && <Icon aria-hidden sx={{ fontSize: 18, color: v["icon-secondary"] }} />}
            <Box component={Link} href={l.href} to={l.to} sx={{ ...tx(16, 24), color: v["text-primary"], textDecoration: "underline", textUnderlineOffset: "2px", borderRadius: "4px", ...focus(v), "&:hover": { color: v["action-primary"] } }}>{l.label}</Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};


// Offer Card (1.28.9, "Ofertas de último momento" de alquilerargentina.com):
// foto 16:10 arriba (radius 16 arriba), cuerpo con padding 12/16 y gap 6:
// Badge Filled Success con el descuento ("22 % OFF"), nombre 16/24
// SemiBold, ubicación 14/20 text-secondary, precio 20/28 Bold + precio
// anterior tachado (14/20 text-tertiary, anunciado como "Antes") +
// `priceCaption` ("por noche"), y la acción (Primary Medium a lo ancho).
// Card con borde 1px border-default y radius 16. `href`/`to` hacen la
// acción un link; `onClick` un botón.
export const AAOfferCard = ({ name, location, image, imageSrcSet, imageSizes, imageAlt = "", discount, price, previousPrice, priceCaption, actionLabel, href, to, linkComponent, onClick, width, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const id = useId();
  const linkProps = href || to ? { component: linkComponent ?? "a", ...(href && { href }), ...(to && { to }) } : {};
  return (
    <Box component="article" aria-labelledby={id} sx={sxArr({ width, maxWidth: "100%", boxSizing: "border-box", border: `1px solid ${v["border-default"]}`, borderRadius: "16px", overflow: "hidden", background: v["background-surface"], display: "flex", flexDirection: "column" }, sx)}>
      <Box sx={{ aspectRatio: "16 / 10", background: v["background-subtle"] }}>
        {image && <Box component="img" src={image} srcSet={imageSrcSet} sizes={imageSizes ?? "(min-width: 900px) 25vw, 100vw"} alt={imageAlt} loading="lazy" sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />}
      </Box>
      <Box sx={{ p: "12px 16px 16px", display: "flex", flexDirection: "column", gap: "6px", flex: 1 }}>
        {discount && <AABadge tone="success" variant="primary" size="medium" sx={{ alignSelf: "flex-start" }}>{discount}</AABadge>}
        <Typography id={id} component="h3" sx={{ m: 0, ...tx(16, 24), fontWeight: 600, color: v["text-primary"] }}>{name}</Typography>
        {location && <Typography sx={{ ...tx(14, 20), color: v["text-secondary"] }}>{location}</Typography>}
        <AAPrice amount={price} previous={previousPrice} caption={priceCaption} size="large" sx={{ mt: "auto" }} />
        <Button variant="contained" color="primary" size="medium" fullWidth onClick={onClick} {...linkProps} sx={{ mt: "8px" }}>{actionLabel ?? t(STR.seeOffer)}</Button>
      </Box>
    </Box>
  );
};
