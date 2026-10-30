import React from "react";
import {
  Paper, Stack, Typography, Button, Box,
  Menu, MenuItem, ListItemIcon, ListItemText, Divider, Tooltip,
} from "@mui/material";
import {
  Event, ArrowForward, MoreHoriz, Verified, TimerOutlined,
  Payments, TrendingUp, TrendingDown, HelpOutlineOutlined, Schedule, ErrorOutlineOutlined,
  Visibility, EditOutlined, DownloadOutlined, CancelOutlined,
} from "@mui/icons-material";
import { useState, useEffect } from "react";
import { useTheme } from "@mui/material/styles";
import { tokens, tokensDark } from "../../theme";
import { AAIconButton } from "../IconButton/IconButton";
import { AAChip, AAStatusChip, STATUS_SPEC } from "../Chip/Chip";
import { AAAvatar, AAAvatarListItem } from "../Avatar/Avatar";
import { AABadge } from "../Badge/Badge";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

// Tokens según el modo activo del theme: las cards responden al toggle dark
export const useT = () => (useTheme().palette.mode === "dark" ? tokensDark : tokens);

export const STR = {
  expiresIn: { es: "Vence en", en: "Expires in" },
  moreOptions: { es: "Más opciones", en: "More options" },
  viewBooking: { es: "Ver reserva", en: "View booking" },
  editDates: { es: "Editar fechas", en: "Edit dates" },
  downloadReceipt: { es: "Descargar comprobante", en: "Download receipt" },
  cancelBooking: { es: "Cancelar reserva", en: "Cancel booking" },
  from: { es: "Desde:", en: "From:" },
  to: { es: "Hasta:", en: "To:" },
  viewBookingCta: { es: "Ver Reserva", en: "View Booking" },
  monthlyIncome: { es: "Ingresos del mes", en: "This month's income" },
  vsLastMonth: { es: "vs. mes anterior", en: "vs. last month" },
  pendingPayouts: { es: "Pagos pendientes", en: "Pending payouts" },
  twoBookings: { es: "2 reservas", en: "2 bookings" },
  releaseOnCheckin: { es: "Se liberan al check-in", en: "Released at check-in" },
  declinedCharges: { es: "Cobros rechazados", en: "Declined charges" },
  occupancy: { es: "Ocupación", en: "Occupancy" },
  next30Days: { es: "Próximos 30 días", en: "Next 30 days" },
  occupancyHelp: { es: "Noches reservadas sobre noches disponibles", en: "Booked nights over available nights" },
  hoursAgo: { es: "Hace 2 hs", en: "2 hours ago" },
  viewInquiry: { es: "Ver Consulta", en: "View Inquiry" },
  sampleQuestion: {
    es: "¡Hola! ¿La cabaña tiene cochera techada? Llegamos el viernes a la noche con dos autos y quería confirmar antes de reservar. ¡Gracias!",
    en: "Hi! Does the cabin have a covered garage? We're arriving Friday night with two cars and wanted to confirm before booking. Thanks!",
  },
};

// Cards — página "Cards" del Figma: Reservations Card (7 estados de solicitud,
// 4 marcas), Amount Summary Card y Questions Card. Breakpoints Desktop/Mobile.
// El Chip de solicitudes (nodo 139:2642) vive en Chip.stories.jsx —acá solo
// se consume vía AAStatusChip, para no duplicar la spec en dos archivos.

// Logos exactos del master "Badge de sincronización" (nodo 139:2671,
// paths extraídos vía API de Figma) — AA a dos tonos, terceros en gris.
export const AALogo = () => (
  <svg width="8" height="8" viewBox="0 0 8 8" fill="none" style={{ flexShrink: 0 }}>
    <path fillRule="evenodd" clipRule="evenodd" d="M2.65097 1.58731C3.08555 1.4847 3.56359 1.64594 3.80986 1.99775C3.88229 2.11502 3.95472 2.24694 4.02715 2.37887C4.43276 3.12646 4.92529 3.96199 5.34539 4.72424C5.49025 4.97343 6.54775 6.92302 6.70709 7.05494C6.96784 7.27482 7.28654 7.30414 7.59075 7.15755C7.98188 6.95233 8.14122 6.48326 7.8515 5.98487L7.14168 4.7389C6.70709 3.93268 6.1711 3.06782 5.73652 2.2616C5.56269 1.95377 4.72249 0.399967 4.53417 0.224065C4.21547 -0.0984232 3.67948 -0.0544476 3.41873 0.238723C3.33182 0.341333 2.7234 1.42606 2.62199 1.60197L2.65097 1.58731Z" fill="#5FAAB0" />
    <path fillRule="evenodd" clipRule="evenodd" d="M0 6.33661C0 6.5858 0.0144862 6.80568 0.231779 7.0109C0.564961 7.31873 1.12992 7.28941 1.39067 6.90829C1.44862 6.82034 1.50656 6.71773 1.56451 6.62978L2.07152 5.73561C2.54957 4.87076 3.11453 3.94727 3.59257 3.08241C4.02715 2.27619 2.95518 1.45532 2.28881 2.21756L0.463557 5.41312C0.347668 5.633 0 6.13139 0 6.33661Z" fill="#E1B546" />
  </svg>
);
// size/dotColor: el mismo logo sirve para "Icon Brands" a color (AABrandIcon).
export const BookingLogo = ({ color = "#a6a6a6", dotColor = color, size = 8 }) => (
  <svg width={size} height={size} viewBox="0 0 8 8" fill="none" style={{ flexShrink: 0 }}>
    <path d="M2.8006 6.45017L1.49431 6.44886V4.88691C1.49431 4.55317 1.62377 4.37948 1.90936 4.3398H2.8006C3.43619 4.3398 3.84734 4.74054 3.84734 5.38913C3.84734 6.05529 3.44659 6.44952 2.8006 6.45017ZM1.49431 2.23723V1.82609C1.49431 1.46634 1.64653 1.29524 1.98026 1.27312H2.64903C3.22216 1.27312 3.56565 1.61596 3.56565 2.1904C3.56565 2.62756 3.33015 3.13824 2.66985 3.13824H1.49431V2.23723ZM4.4686 3.79594L4.23246 3.66323L4.43868 3.48693C4.67873 3.28071 5.08077 2.81687 5.08077 2.01669C5.08077 0.791068 4.13032 0.000653265 2.65943 0.000653265H0.981023V0H0.789762C0.353897 0.0162654 0.00455312 0.370815 0 0.809286V7.76362H2.69261C4.32744 7.76362 5.38262 6.87368 5.38262 5.49517C5.38262 4.75289 5.04174 4.11861 4.4686 3.79594Z" fill={color} />
    <path d="M6.0839 6.80295C6.0839 6.2717 6.51237 5.8419 7.04027 5.8419C7.56952 5.8419 7.99999 6.2717 7.99999 6.80295C7.99999 7.33353 7.56952 7.764 7.04027 7.764C6.51237 7.764 6.0839 7.33353 6.0839 6.80295Z" fill={dotColor} />
  </svg>
);
export const AirbnbLogo = ({ color = "#a6a6a6", size = 8 }) => (
  <svg width={size} height={size * 9 / 8} viewBox="0 0 8 9" fill="none" style={{ flexShrink: 0 }}>
    <path d="M7.88693 6.11936C7.84384 6.01593 7.80074 5.90389 7.75765 5.80908C7.6887 5.65394 7.61975 5.50742 7.55942 5.36952L7.5508 5.3609C6.9561 4.06808 6.31831 2.75802 5.64604 1.4652L5.62018 1.41349C5.55123 1.2842 5.48228 1.1463 5.41333 1.0084C5.32714 0.853262 5.24096 0.689505 5.10306 0.534366C4.82725 0.189614 4.43079 0 4.00847 0C3.57753 0 3.18968 0.189614 2.90526 0.517129C2.77598 0.672267 2.68117 0.836025 2.59498 0.991163C2.52603 1.12906 2.45708 1.26697 2.38813 1.39625L2.36227 1.44796C1.69862 2.74078 1.05221 4.05084 0.457515 5.34366L0.448896 5.3609C0.388565 5.4988 0.319614 5.64532 0.250664 5.80046C0.20757 5.89527 0.164476 5.99869 0.121382 6.11074C0.00933705 6.42963 -0.0251382 6.73129 0.0179559 7.04157C0.112763 7.68798 0.543703 8.23097 1.1384 8.47229C1.36249 8.5671 1.5952 8.61019 1.83653 8.61019C1.90548 8.61019 1.99166 8.60157 2.06061 8.59296C2.34504 8.55848 2.63808 8.46367 2.9225 8.29992C3.27587 8.10168 3.612 7.81726 3.99123 7.40356C4.37046 7.81726 4.71521 8.10168 5.05996 8.29992C5.34438 8.46367 5.63742 8.55848 5.92184 8.59296C5.99079 8.60157 6.07698 8.61019 6.14593 8.61019C6.38726 8.61019 6.62859 8.5671 6.84406 8.47229C7.44737 8.23097 7.86969 7.67936 7.9645 7.04157C8.03345 6.73991 7.99898 6.43825 7.88693 6.11936ZM3.99985 6.56754C3.53443 5.98146 3.23277 5.42985 3.12935 4.96444C3.08625 4.7662 3.07763 4.59383 3.10349 4.43869C3.12073 4.30079 3.17244 4.18012 3.24139 4.0767C3.40515 3.84399 3.68095 3.69747 3.99985 3.69747C4.31874 3.69747 4.60316 3.83537 4.7583 4.0767C4.82725 4.18012 4.87897 4.30079 4.8962 4.43869C4.92206 4.59383 4.91344 4.77482 4.87035 4.96444C4.76692 5.42123 4.46526 5.97284 3.99985 6.56754ZM7.43875 6.97262C7.37842 7.4208 7.07676 7.80864 6.65444 7.98102C6.44759 8.06721 6.2235 8.09307 5.99941 8.06721C5.78394 8.04135 5.56847 7.9724 5.34438 7.84312C5.03411 7.67074 4.72383 7.40356 4.36184 7.0071C4.93068 6.30897 5.27543 5.67118 5.40471 5.10234C5.46505 4.83515 5.47366 4.59383 5.44781 4.36974C5.41333 4.15427 5.33576 3.95604 5.2151 3.78366C4.94792 3.39581 4.49974 3.17172 3.99985 3.17172C3.49996 3.17172 3.05178 3.40443 2.7846 3.78366C2.66393 3.95604 2.58636 4.15427 2.55189 4.36974C2.51741 4.59383 2.52603 4.84377 2.59498 5.10234C2.72426 5.67118 3.07763 6.31759 3.63786 7.01571C3.28449 7.41218 2.96559 7.67936 2.65531 7.85174C2.43122 7.98102 2.21575 8.04997 2.00028 8.07583C1.76757 8.10168 1.54349 8.06721 1.34525 7.98964C0.922931 7.81726 0.621273 7.42942 0.560941 6.98124C0.535085 6.76577 0.552322 6.5503 0.63851 6.30897C0.664367 6.22278 0.707461 6.13659 0.750555 6.03317C0.810887 5.89527 0.879837 5.74875 0.948788 5.60223L0.957407 5.58499C1.5521 4.30079 2.1899 2.99073 2.85355 1.71514L2.8794 1.66343C2.94835 1.53415 3.0173 1.39625 3.08625 1.26697C3.1552 1.12906 3.23277 0.999782 3.32758 0.887738C3.50858 0.680886 3.7499 0.568842 4.01709 0.568842C4.28427 0.568842 4.5256 0.680886 4.70659 0.887738C4.8014 0.999782 4.87897 1.12906 4.94792 1.26697C5.01687 1.39625 5.08582 1.53415 5.15477 1.66343L5.18062 1.71514C5.83565 2.99935 6.47345 4.30941 7.06814 5.59361V5.60223C7.1371 5.74013 7.19743 5.89527 7.26638 6.03317C7.30947 6.13659 7.35257 6.22278 7.37842 6.30897C7.44737 6.53306 7.47323 6.74853 7.43875 6.97262Z" fill={color} />
  </svg>
);
// Placeholder de sincronización sin plataforma real (anillo genérico) —
// 4ta variante real del master "Badge de sincronización" (Brand=Dev),
// faltaba por completo (el DS solo cubría AA/Booking/Airbnb, 3 de 4).
export const DevLogo = ({ color = "#a6a6a6" }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" style={{ flexShrink: 0 }}>
    <path fillRule="evenodd" clipRule="evenodd" d="M5 0C2.235 0 0 2.235 0 5C0 7.765 2.235 10 5 10C7.765 10 10 7.765 10 5C10 2.235 7.765 0 5 0ZM5 9C2.79 9 1 7.21 1 5C1 2.79 2.79 1 5 1C7.21 1 9 2.79 9 5C9 7.21 7.21 9 5 9Z" fill={color} />
  </svg>
);

// Cada marca tiene su logo + su propio tono: AA usa el tono brand (teal),
// las plataformas de terceros usan un gris neutro — así lo define el master
// "Badge de sincronización" (nodo 139:2671, verificado vía API de Figma).
// Es un Badge chico (16px), no el Large que tenía antes. 4 marcas reales
// (Brand=Alquiler Argentina/Booking/Airbnb/Dev) — "Dev" faltaba.
export const BRAND_LOGOS = {
  "Alquiler Argentina": AALogo,
  "Booking": BookingLogo,
  "Airbnb": AirbnbLogo,
  "Dev": DevLogo,
};
export const BrandBadge = ({ brand = "Alquiler Argentina" }) => {
  const t = useT();
  const isAA = brand === "Alquiler Argentina";
  // Booking/Airbnb: background-default + borde
  // action-disabled-bg. Dev: sin fondo ni borde (master 139:2671).
  const isDev = brand === "Dev";
  const bg = isAA ? t.chips.primary.softBg : isDev ? "transparent" : t.v["background-default"];
  const border = isAA ? t.chips.primary.border : isDev ? "transparent" : t.v["action-disabled-bg"];
  const color = isAA ? t.chips.primary.text : t.text.disabled;
  const Logo = BRAND_LOGOS[brand];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 2,
        height: 16,
        minWidth: 0,
        maxWidth: "100%",
        padding: "0 3px", // borde interior en Figma (no suma): padding del master -1
        borderRadius: 4,
        background: bg,
        border: `1px solid ${border}`,
        color,
        fontSize: 8, // master Badge de sincronización: 8/12 SemiBold
        lineHeight: "12px",
        fontWeight: 600,
        letterSpacing: 0.1,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      {Logo && (isAA ? <Logo /> : <Logo color={color} />)}
      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{brand}</span>
    </span>
  );
};


/* Contador vivo: la solicitud vence en 48 hs — los minutos y segundos corren */
export const ExpiryCountdown = ({ sx = {} }) => {
  const t = useT();
  const { locale, t: tr } = useLocale();
  const [left, setLeft] = useState(48 * 3600 + 32 * 60 + 45);
  useEffect(() => {
    const t = setInterval(() => setLeft((v) => (v > 0 ? v - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);
  // h también con padStart: sin esto pasa de 2 dígitos a 1 cuando baja de
  // 10 horas, cambiando el ancho del texto en pleno conteo.
  const h = String(Math.floor(left / 3600)).padStart(2, "0");
  const m = String(Math.floor((left % 3600) / 60)).padStart(2, "0");
  const s = String(left % 60).padStart(2, "0");
  // Re-verificado contra el "Badge" del contador en el master (139:2589):
  // la fila mide 16px de alto igual que la badge de marca de al lado (antes
  // la había achicado a 12px por una medición vieja) — el ícono "timer"
  // ocupa el cuadro completo de 16x16 (no 12), el texto es 10px/14px de
  // línea (no 9/12), y no hay gap explícito entre ícono y label: el label
  // arranca justo en x=16, pegado al borde del ícono.
  return (
    <Box
      component="span"
      sx={{
        display: "inline-flex", alignItems: "center",
        height: 16, lineHeight: "14px",
        fontSize: 10, fontWeight: 600, letterSpacing: 0.1,
        color: t.chips.warning.text, whiteSpace: "nowrap",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        // Ancho fijo: con h/m/s siempre en 2 dígitos el texto ya no cambia
        // de LARGO, pero sin esto seguía "temblando" 1px por segundo porque
        // en una fuente no-monoespaciada cada dígito (ej. "1" vs "8") tiene
        // un ancho levemente distinto — tabular-nums fuerza que los 10
        // dígitos midan lo mismo, y el width fijo (medido 1 vez con el
        // string más largo posible) elimina cualquier resto de jitter.
        fontVariantNumeric: "tabular-nums",
        // Ancho fijo por idioma: "Expires in" es más largo que "Vence en",
        // el mismo ancho fijo de siempre no le alcanzaba y cortaba el texto.
        width: locale === "en" ? 132 : 118,
        justifyContent: "flex-start",
        ...sx,
      }}
    >
      <TimerOutlined sx={{ fontSize: 16, flexShrink: 0 }} />
      {tr(STR.expiresIn)} {h}h {m}m {s}s
    </Box>
  );
};

// Badge "Checkout" (Frame 43, al lado derecho del Chip de solicitudes en el
// master 139:2589) — reusa el mismo componente "Badge de sincronización" en
// su variante chica: 12px de alto, solo texto en text.disabled, sin ícono
// (el slot de ícono existe en el master pero está oculto). Slot opcional,
// no se muestra por defecto.
export const CheckoutBadge = ({ sx = {} }) => {
  const t = useT();
  return (
    <Box
      component="span"
      sx={{
        display: "inline-flex", alignItems: "center",
        height: 12, lineHeight: "12px",
        fontSize: 9, fontWeight: 600, letterSpacing: 0.1,
        color: t.text.disabled, whiteSpace: "nowrap",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        ...sx,
      }}
    >
      Checkout
    </Box>
  );
};

export const ReservationsCard = ({
  status = "received",
  brand = "Alquiler Argentina",
  location = "Cabaña del Bosque · Villa La Angostura",
  from = "12/07/26",
  to = "19/07/26",
  user = "Sofía Martínez",
  amount = "AR$ 840.000",
  verified = true,
  showCheckoutBadge = false,
  // Booleanos del master 139:2589: "Has Timer" (badge de vencimiento) y
  // "Show Debug Tag" (badge de sincronización con la marca de origen).
  // Por defecto el timer solo aparece en solicitudes recibidas, que son
  // las que vencen.
  hasTimer,
  showDebugTag = true,
  // Breakpoint del master 139:2589: Mobile 309 / Desktop 248.
  breakpoint = "mobile",
  width,
  onMoreClick,
}) => {
  const t = useT();
  const { t: tr } = useLocale();
  const [menuAnchor, setMenuAnchor] = useState(null);
  // Medidas del master (2026-10-26, atadas a variables): card-padding 16,
  // card-radius 16, card-gap 12 entre filas en los dos breakpoints.
  const desktop = breakpoint === "desktop";
  const ty = desktop
    ? { title: [16, 24], date: [13, 18], amount: [13, 18], btn: "medium" }
    : { title: [14, 20], date: [11, 14], amount: [12, 16], btn: "small" };
  return (
  <Paper
    elevation={0}
    sx={{
      width: width ?? (desktop ? 248 : 309), p: "15px", border: `1px solid ${t.border.subtle}`, borderRadius: "16px",
      display: "flex", flexDirection: "column", gap: "12px", boxSizing: "border-box",
      "& > *": { mb: "0 !important" },
    }}
  >
    {/* Marca a la izquierda; el vencimiento (solo Solicitud Recibida) con gap
        auto — ml:"auto" en vez de justifyContent porque el Stack no lo aplica
        de forma confiable cuando el contenido casi llena el ancho. Mismo bug
        con alignItems como prop directo: va dentro de sx para que sí pegue. */}
    <Stack direction="row" sx={{ alignItems: "center", mb: 1, gap: 1 }}>
      {showDebugTag && <BrandBadge brand={brand} />}
      {(hasTimer ?? status === "received") && <ExpiryCountdown sx={{ ml: "auto", flexShrink: 0 }} />}
    </Stack>
    <Stack direction="row" sx={{ alignItems: "center", mb: 1.5, gap: 1 }}>
      <AAStatusChip status={status} />
      {showCheckoutBadge && <CheckoutBadge sx={{ ml: "auto", flexShrink: 0 }} />}
    </Stack>
    <Stack direction="row" sx={{ alignItems: "center", mb: 1, gap: 1 }}>
      <Typography sx={{ fontSize: ty.title[0], fontWeight: 700, lineHeight: `${ty.title[1]}px`, flexGrow: 1 }}>{location}</Typography>
      <Box sx={{ flexShrink: 0 }}>
        {/* onMoreClick es opcional: si se pasa (ej. demo de bottom sheet
            mobile en Select.stories.jsx), reemplaza el Menu anclado de
            desktop por el comportamiento que decida el consumidor — el
            comportamiento default (Menu de MUI) no cambia si no se pasa. */}
        <AAIconButton
          size="small" tone="brand" variant="ghost" icon={MoreHoriz} aria-label={tr(STR.moreOptions)}
          onClick={onMoreClick || ((e) => setMenuAnchor(e.currentTarget))}
        />
        <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}>
          <MenuItem onClick={() => setMenuAnchor(null)}>
            <ListItemIcon><Visibility fontSize="small" /></ListItemIcon>
            <ListItemText>{tr(STR.viewBooking)}</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => setMenuAnchor(null)}>
            <ListItemIcon><EditOutlined fontSize="small" /></ListItemIcon>
            <ListItemText>{tr(STR.editDates)}</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => setMenuAnchor(null)}>
            <ListItemIcon><DownloadOutlined fontSize="small" /></ListItemIcon>
            <ListItemText>{tr(STR.downloadReceipt)}</ListItemText>
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => setMenuAnchor(null)} sx={{ color: t.chips.error.text }}>
            <ListItemIcon><CancelOutlined fontSize="small" sx={{ color: t.chips.error.text }} /></ListItemIcon>
            <ListItemText>{tr(STR.cancelBooking)}</ListItemText>
          </MenuItem>
        </Menu>
      </Box>
    </Stack>
    {/* Íconos de fecha en brand.border (no text.tertiary) y labels "Desde/Hasta"
        en text.tertiary (no text.secondary) — spec exacta del nodo 139:2589.
        Label y valor son el MISMO peso (600) — la distinción es solo de
        color (tertiary vs primary), no de bold — por eso el valor va en un
        span con fontWeight explícito, no en <b> (que fuerza 700). */}
    {/* Mobile: Desde → Hasta en una fila. Desktop: dos filas, cada una con
        su ícono (calendario / flecha), como en el master. */}
    <Stack direction={desktop ? "column" : "row"} sx={{ alignItems: desktop ? "flex-start" : "center", gap: desktop ? "8px" : "4px" }}>
      <Stack direction="row" sx={{ alignItems: "center", gap: "4px" }}>
        <Event sx={{ fontSize: 16, color: t.brand.border, flexShrink: 0 }} />
        <Typography sx={{ fontSize: ty.date[0], fontWeight: 600, lineHeight: `${ty.date[1]}px`, color: t.text.tertiary, whiteSpace: "nowrap" }}>
          {tr(STR.from)} <span style={{ color: t.text.primary }}>{from}</span>
        </Typography>
      </Stack>
      <Stack direction="row" sx={{ alignItems: "center", gap: "4px" }}>
        <ArrowForward sx={{ fontSize: 16, color: t.brand.border, flexShrink: 0 }} />
        <Typography sx={{ fontSize: ty.date[0], fontWeight: 600, lineHeight: `${ty.date[1]}px`, color: t.text.tertiary, whiteSpace: "nowrap" }}>
          {tr(STR.to)} <span style={{ color: t.text.primary }}>{to}</span>
        </Typography>
      </Stack>
    </Stack>
    {/* alignItems como prop bare de Stack no aplica (bug recurrente de MUI
        Stack en este DS) — va dentro de sx, si no el ícono de verificado
        queda desalineado del nombre (cae a align-items:normal/stretch). */}
    <Stack direction="row" spacing={0.5} sx={{ alignItems: "center", mb: 0.5 }}>
      <Typography sx={{ fontSize: 14, fontWeight: 400, lineHeight: "20px", color: t.text.primary }}>{user}</Typography>
      {verified && <Verified sx={{ fontSize: 16, color: t.chips.info.text, display: "block" }} />}
    </Stack>
    <Typography sx={{ fontSize: ty.amount[0], fontWeight: 700, lineHeight: `${ty.amount[1]}px` }}>{amount}</Typography>
    {/* Spacer flexible: ancla el CTA al fondo cuando el título de la card
        vecina ocupa dos líneas y esta usa solo una (grid con alignItems stretch) */}
    <Box sx={{ flexGrow: 1, mt: "-12px" }} />
    <Button variant="outlined" size={ty.btn} fullWidth>{tr(STR.viewBookingCta)}</Button>
  </Paper>
  );
};

// Amount Summary Card — master 139:2553 (revisado 2026-10-15): 8 variantes
// Breakpoint (Mobile/Desktop) × Status (Default/Warning/Error/Info) y 6
// propiedades: Title, Has Currency, Amount, Has Chip, Supporting Text y
// Has Help Icon (oculto por default).
//   Mobile:  padding 16 · ícono 16 + título Badge M Bold (10/14) · monto
//            Title S (16/24) · Chip Ghost Small + texto Overline S SemiBold
//            en la MISMA fila (wrap, gap 2).
//   Desktop: padding 16 · ícono 20 + título Badge L Bold (12/16) · monto
//            Title M (18/24) · Chip Ghost Medium y texto Overline L SemiBold
//            apilados (columna, gap 2).
// Default: fondo surface-level2 + border-default, acento brand-primary.
// Warning/Error/Info: fondo = hover del botón outline del tono y borde =
// chip-*-text (el color fuerte, no el borde pastel del chip).
export const AMOUNT_STATUS = (t) => ({
  default: { bg: t.v["surface-level2"], border: t.border.default, accent: t.v["brand-primary"], chipTone: "primary" },
  warning: { bg: t.v["button-outline-warning-hover"], border: t.chips.warning.text, accent: t.chips.warning.text, chipTone: "warning" },
  error:   { bg: t.v["button-outline-error-hover"],   border: t.chips.error.text,   accent: t.chips.error.text,   chipTone: "error" },
  info:    { bg: t.v["button-outline-info-hover"],    border: t.chips.info.text,    accent: t.chips.info.text,    chipTone: "info" },
});

export const AmountSummaryCard = ({
  breakpoint = "mobile",
  status = "default",
  icon: Icon = Payments,
  title,
  hasCurrency = true,
  currency = "AR$",
  amount = "3.600.000",
  hasChip = true,
  chipIcon: ChipIcon = TrendingUp,
  chipLabel = "+12,4%",
  supportingText,
  helpText,
  width,
}) => {
  const t = useT();
  const { t: tr } = useLocale();
  const s = AMOUNT_STATUS(t)[status] || AMOUNT_STATUS(t).default;
  const desktop = breakpoint === "desktop";
  const iconPx = desktop ? 20 : 16;
  return (
    <Paper
      elevation={0}
      sx={{
        // Con un ancho propio ("100%" en una grilla) no se fija mínimo: dos
        // cards por fila tienen que entrar en 320 px.
        width, minWidth: width ? 0 : 195, boxSizing: "border-box",
        p: "15px", display: "flex", flexDirection: "column", gap: "4px", // borde interior en Figma (no suma): padding del master -1
        background: s.bg, border: `1px solid ${s.border}`, borderRadius: "16px", // card-radius
      }}
    >
      <Stack direction="row" sx={{ alignItems: "center", gap: "4px", width: "100%" }}>
        <Stack direction="row" sx={{ alignItems: "center", gap: "4px", flex: 1, minWidth: 0 }}>
          <Icon sx={{ fontSize: iconPx, color: s.accent }} />
          <Typography
            sx={{
              fontWeight: 700, color: s.accent, letterSpacing: "0.1px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              fontSize: desktop ? 12 : 10, lineHeight: desktop ? "16px" : "14px",
            }}
          >
            {title ?? tr(STR.monthlyIncome)}
          </Typography>
        </Stack>
        {helpText && (
          <Tooltip title={helpText} arrow>
            {/* El foco va en un span (los SVG de MUI son aria-hidden). */}
            <Box
              component="span"
              tabIndex={0}
              role="img"
              aria-label={helpText}
              sx={{ display: "inline-flex", cursor: "help", borderRadius: "50%", "&:focus-visible": { outline: `2px solid ${s.accent}` } }}
            >
              <HelpOutlineOutlined sx={{ fontSize: iconPx, color: t.text.secondary }} />
            </Box>
          </Tooltip>
        )}
      </Stack>
      <Stack
        direction="row"
        sx={{
          // En cards angostas (dos por fila en 320 px) la moneda y el monto
          // pasan a dos líneas en vez de salirse del borde.
          alignItems: "center", columnGap: "4px", flexWrap: "wrap", color: t.text.primary,
          fontSize: desktop ? 18 : 16, lineHeight: "24px", letterSpacing: desktop ? 0 : "0.1px",
        }}
      >
        {hasCurrency && <Box component="span" sx={{ fontWeight: 400, whiteSpace: "nowrap" }}>{currency}</Box>}
        <Box component="span" sx={{ fontWeight: 600, whiteSpace: "nowrap" }}>{amount}</Box>
      </Stack>
      {hasChip && (
        <Box
          sx={desktop
            ? { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "2px" }
            : { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2px" }}
        >
          {/* Chip Ghost real del DS (AAChip), sin el padding exterior: en el
              master el ícono arranca al ras del borde del contenido. */}
          <AAChip
            tone={s.chipTone}
            variant="ghost"
            size={desktop ? "medium" : "small"}
            icon={<ChipIcon sx={{ fontSize: desktop ? 16 : 14 }} />}
            label={chipLabel}
            sx={{
              height: desktop ? 20 : 16, border: "none",
              fontSize: desktop ? 13 : 12, letterSpacing: desktop ? "0.2px" : "0.3px",
              "& .MuiChip-label": { padding: "0 4px" },
              "& .MuiChip-icon": { color: s.accent, margin: 0 },
            }}
          />
          <Typography
            sx={{
              fontWeight: 600, color: t.text.primary, letterSpacing: "0.1px", whiteSpace: "nowrap",
              fontSize: desktop ? 12 : 10, lineHeight: desktop ? "16px" : "14px",
            }}
          >
            {supportingText ?? tr(STR.vsLastMonth)}
          </Typography>
        </Box>
      )}
    </Paper>
  );
};

// Questions Card — master 139:2574 (2026-10-26): Mobile/Desktop 296 de
// ancho, card-padding 16, card-radius 16; gap 12 en Mobile y 20 en Desktop
// (bloque superior 4 / 8, encabezado 8 / 12). Header = instancia real de "Avatar
// List Item" (Model 1, Small, verificado) + Badge Small Outline Primary
// (antes un Chip); cuerpo 14/18 Regular text-primary; CTA Button Tertiary
// (Small en Mobile, Medium en Desktop). Desktop: Avatar List Item y Badge
// Medium, cuerpo 15/20.
export const QuestionsCard = ({ breakpoint = "mobile", width = 296, content }) => {
  const t = useT();
  const { t: tr } = useLocale();
  const desktop = breakpoint === "desktop";
  return (
  <Paper elevation={0} sx={{ width, boxSizing: "border-box", p: "15px", border: `1px solid ${t.border.subtle}`, borderRadius: "16px", display: "flex", flexDirection: "column", gap: desktop ? "20px" : "12px" }}>
    <Stack sx={{ gap: desktop ? "8px" : "4px" }}>
      <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "flex-start", gap: desktop ? "12px" : "8px" }}>
        <AAAvatarListItem name="Martín Rodríguez" supportingText="martin.rodriguez@gmail.com" size={desktop ? "medium" : "small"} layout="stacked" verified weight="semibold" />
        <AABadge size={desktop ? "medium" : "small"} variant="tertiary" tone="primary">{tr(STR.hoursAgo)}</AABadge>
      </Stack>
      <Typography sx={{ fontSize: desktop ? 14 : 12, lineHeight: desktop ? "20px" : "18px", letterSpacing: desktop ? "0.1px" : "0.2px", color: t.text.primary }}>
        {content ?? tr(STR.sampleQuestion)}
      </Typography>
    </Stack>
    <Button variant="outlined" size={desktop ? "medium" : "small"} fullWidth>{tr(STR.viewInquiry)}</Button>
  </Paper>
  );
};
