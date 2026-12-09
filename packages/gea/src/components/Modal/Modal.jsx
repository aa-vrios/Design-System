import React from "react";
import { Box, Stack, Typography, Button, Dialog } from "@mui/material";
import { Close, InfoOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AAIconButton } from "../IconButton/IconButton";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { slots } from "../../lib/muiCompat";

export const STR = {
  close: { es: "Cerrar", en: "Close" },
  headerTitle: { es: "Header Title", en: "Header Title" },
  bodyTitle: { es: "Body Card Title", en: "Body Card Title" },
  lorem: {
    es: "Vorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus.",
    en: "Vorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus.",
  },
  button: { es: "Button", en: "Button" },
  open: { es: "Abrir modal", en: "Open modal" },
  cancelBooking: { es: "Cancelar reserva", en: "Cancel booking" },
  cancelTitle: { es: "¿Cancelar la reserva?", en: "Cancel this booking?" },
  cancelBody: {
    es: "Cabaña del Bosque · 12/07 al 19/07. Como faltan más de 48 h para el ingreso, recibirás el reembolso total de AR$ 840.000 en 5 a 10 días hábiles.",
    en: "Cabaña del Bosque · Jul 12–19. Since check-in is more than 48 h away, you'll get a full refund of AR$ 840,000 within 5–10 business days.",
  },
  keep: { es: "Mantener reserva", en: "Keep booking" },
  confirmCancel: { es: "Sí, cancelar", en: "Yes, cancel" },
  cancelled: { es: "Reserva cancelada", en: "Booking cancelled" },
  houseRules: { es: "Normas de la casa", en: "House rules" },
  rules: {
    es: "Check-in desde las 15:00 · Check-out hasta las 11:00 · No se permiten fiestas · Silencio de 22 a 8 h.",
    en: "Check-in from 3 pm · Check-out by 11 am · No parties · Quiet hours 10 pm–8 am.",
  },
  understood: { es: "Entendido", en: "Got it" },
};

// Modal — página "Modal" del Figma (master 985:411, revisado 2026-10-15):
// 2 variantes Breakpoint (Desktop 578 / Mobile 360). Booleanos: Show
// Header, Has Header Title, Has CTA, Has Secondary CTA; textos Body Title
// y Body Text; "Instance" = slot intercambiable para el cuerpo.
//   Contenedor: background-surface, borde 1px border-subtle, radius 8,
//     sombra 0 0 10 rgba(0,0,0,.10).
//   Header (64): padding 12/12/0/24 · ícono 24 + título 20/28 Bold
//     brand-primary (gap 8) · cerrar = Icon Button Large (52) Brand Ghost.
//   Body: padding 24, gap 8 · título 20/28 Bold brand-primary · texto
//     14/18 Regular text-primary.
//   CTA: padding 24, gap 12.
//     Desktop: en fila, alineado a la derecha, Button Large Primary +
//     Secondary. Mobile: en columna, Button Medium a todo el ancho.
// Nota: las variables Modal/* (padding 32, gap 24, max-width 640) no
// coinciden con el master (padding 24) — se respeta el master.
// Se monta sobre el Dialog de MUI: trampa de foco, cierre con Escape y
// clic fuera, aria-modal y aria-labelledby/-describedby.
export const AAModalCard = ({
  breakpoint = "desktop",
  icon: Icon = InfoOutlined,
  headerTitle,
  showHeader = true,
  hasHeaderTitle = true,
  bodyTitle,
  children,
  hasCta = true,
  primaryLabel,
  hasSecondaryCta = true,
  secondaryLabel,
  onPrimary,
  onSecondary,
  onClose,
  primaryColor = "primary",
  // secondaryColor (1.28.5): "primary" (default), "neutral" o "error", para
  // una acción destructiva como "Descartar lo cargado".
  secondaryColor = "primary",
  titleId,
  bodyId,
  // maxHeight: con contenido largo, el cuerpo hace scroll y el header y los
  // botones quedan fijos. width: ancho propio (default 578 / 360).
  maxHeight,
  width,
}) => {
  const tx = useTextSize(); // comfortable (1.28.7): texto mínimo 14/20.
  const t = tokens;
  const { t: tr } = useLocale();
  const desktop = breakpoint === "desktop";
  return (
    <Box
      sx={{
        // Master revisado por Marco (2026-10-27): Desktop 578, borde solo
        // arriba (1 px border-subtle) y CTA con padding 24 en los 4 lados.
        width: width ?? (desktop ? 578 : 360), maxWidth: "100%", maxHeight, boxSizing: "border-box",
        background: t.background.surface, borderTop: `1px solid ${t.border.subtle}`, borderRadius: "8px",
        boxShadow: "0 0 10px rgba(0,0,0,0.10)", display: "flex", flexDirection: "column",
      }}
    >
      {showHeader && (
        <Stack direction="row" sx={{ flexShrink: 0, height: 64, boxSizing: "border-box", p: "12px 12px 0 24px", alignItems: "center", justifyContent: "space-between" }}>
          <Stack direction="row" sx={{ alignItems: "center", gap: "8px", minWidth: 0 }}>
            {hasHeaderTitle && (
              <>
                <Icon sx={{ fontSize: 24, color: t.v["button-outline-text"] }} />
                <Typography id={titleId} component="h2" sx={{ fontSize: 20, lineHeight: "28px", fontWeight: 700, color: t.v["button-outline-text"] }}>
                  {headerTitle ?? tr(STR.headerTitle)}
                </Typography>
              </>
            )}
          </Stack>
          {onClose !== null && <AAIconButton size="large" variant="ghost" icon={Close} onClick={onClose} aria-label={tr(STR.close)} />}
        </Stack>
      )}
      <Stack sx={{ p: "24px", gap: "8px", ...(maxHeight && { position: "relative", flex: 1, minHeight: 0, overflowY: "auto" }) }}>
        {bodyTitle !== null && (
          <Typography component={showHeader && hasHeaderTitle ? "h3" : "h2"} id={showHeader && hasHeaderTitle ? undefined : titleId} sx={{ fontSize: 20, lineHeight: "28px", fontWeight: 700, color: t.v["button-outline-text"] }}>
            {bodyTitle ?? tr(STR.bodyTitle)}
          </Typography>
        )}
        <Box id={bodyId} sx={{ ...tx(12, 18), letterSpacing: "0.2px", color: t.text.primary }}>
          {children ?? tr(STR.lorem)}
        </Box>
      </Stack>
      {hasCta && (
        <Box
          sx={{
            p: "24px", display: "flex", gap: "12px", flexShrink: 0,
            flexDirection: desktop ? "row" : "column", justifyContent: "flex-end",
            // 1.29.1: en una caja angosta los botones pasan a otra línea en
            // vez de partir el texto en dos.
            ...(desktop && { flexWrap: "wrap", "& > .MuiButton-root": { whiteSpace: "nowrap" } }),
          }}
        >
          <Button variant="contained" color={primaryColor} size={desktop ? "large" : "medium"} fullWidth={!desktop} onClick={onPrimary}>
            {primaryLabel ?? tr(STR.button)}
          </Button>
          {hasSecondaryCta && (
            <Button variant="secondary" color={secondaryColor} size={desktop ? "large" : "medium"} fullWidth={!desktop} onClick={onSecondary ?? onClose}>
              {secondaryLabel ?? tr(STR.button)}
            </Button>
          )}
        </Box>
      )}
    </Box>
  );
};

// Modal real: la tarjeta de arriba dentro de un Dialog accesible.
// scroll="paper" (default): la tarjeta no supera el alto de la pantalla y
// solo el cuerpo hace scroll. scroll="body": crece libre y scrollea la página.
export const AAModal = ({ open, onClose, breakpoint = "desktop", scroll = "paper", ...cardProps }) => {
  const titleId = React.useId();
  const bodyId = React.useId();
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby={titleId}
      aria-describedby={bodyId}
      scroll={scroll}
      {...slots({ paper: { sx: { background: "transparent", boxShadow: "none", m: 2, maxWidth: "calc(100% - 32px)", overflow: "visible", ...(scroll === "paper" && { maxHeight: "calc(100dvh - 32px)" }) } } }, { paper: "PaperProps" })}
    >
      <AAModalCard breakpoint={breakpoint} onClose={onClose} titleId={titleId} bodyId={bodyId} maxHeight={scroll === "paper" ? "calc(100dvh - 32px)" : undefined} {...cardProps} />
    </Dialog>
  );
};
