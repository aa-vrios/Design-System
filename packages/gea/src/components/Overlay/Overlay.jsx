import React, { useId } from "react";
import { Backdrop, Box, Popover } from "@mui/material";
import { Close } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { AAIconButton } from "../IconButton/IconButton";

export const STR = {
  loading: { es: "Cargando…", en: "Loading…" },
  close: { es: "Cerrar", en: "Close" },
};
const list = (sx) => (Array.isArray(sx) ? sx : sx ? [sx] : []);

// Backdrop (1.29.0, Backdrop de MUI): capa a pantalla completa que
// bloquea la página mientras pasa algo (guardar, publicar, procesar un
// pago). Fondo background-scrim, zIndex 1300, aparece con fundido (sin
// animación con prefers-reduced-motion).
//   open, children (por defecto un Spinner con "Cargando…"), label (texto
//   que se anuncia y se ve debajo), onClick (tocar el fondo; sin onClick no
//   se cierra), invisible (sin color, solo bloquea).
// Accesible: role="status" + aria-live con el texto; la página de atrás
// queda inerte mientras está abierto (lo maneja quien lo usa con `inert`).
export const AABackdrop = ({ open = false, children, label, onClick, invisible = false, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const text = label ?? t(STR.loading);
  return (
    // MUI 5–7 marca la raíz del Backdrop con aria-hidden y escondería el
    // role="status" de adentro (MUI 9 ya no lo hace): se anula por el slot root.
    <Backdrop open={open} onClick={onClick} invisible={invisible} slotProps={{ root: { "aria-hidden": false } }}
      sx={[{ zIndex: 1300, backgroundColor: invisible ? "transparent" : v["background-scrim"], flexDirection: "column", gap: "16px", color: v["text-inverse"],
        "@media (prefers-reduced-motion: reduce)": { transition: "none !important" } }, ...list(sx)]}>
      <Box role="status" aria-live="polite" sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
        {children ?? (
          <Box aria-hidden sx={{ width: 40, height: 40, borderRadius: "50%", border: `4px solid color-mix(in srgb, ${v["text-inverse"]} 30%, transparent)`, borderTopColor: v["text-inverse"],
            animation: "aa-backdrop-spin 0.8s linear infinite", "@keyframes aa-backdrop-spin": { to: { transform: "rotate(360deg)" } }, "@media (prefers-reduced-motion: reduce)": { animation: "none" } }} />
        )}
        <Box component="span" sx={{ ...tx(16, 24), fontWeight: 600 }}>{text}</Box>
      </Box>
    </Backdrop>
  );
};

// Popover (1.29.0, Popover de MUI): contenido flotante anclado a un
// elemento (una ayuda con más texto que un Tooltip, un mini formulario, una
// tarjeta de detalle). Para listas de acciones, AAContextMenu.
//   open, anchorEl, onClose (Escape y clic afuera), title (h2 16/24
//   SemiBold; nombra el diálogo), children, width (320), placement:
//   "bottom-start" (default) | "bottom" | "bottom-end" | "top-start" |
//   "top" | "top-end", closeButton (×), footer.
//   Superficie background-surface, borde border-subtle, radio 8, padding 16,
//   sombra 0 4 16 rgba(0,0,0,.12), 8 de separación del ancla.
// Accesible: role="dialog" con el título como nombre; el foco entra al
// abrir y vuelve al ancla al cerrar (MUI).
export const AAPopover = ({ open = false, anchorEl, onClose, title, children, width = 320, placement = "bottom-start", closeButton = false, footer, ariaLabel, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const id = useId();
  const [vy, vx = "center"] = placement.split("-");
  const h = vx === "start" ? "left" : vx === "end" ? "right" : "center";
  const top = vy === "top";
  return (
    <Popover open={open} anchorEl={anchorEl} onClose={onClose}
      anchorOrigin={{ vertical: top ? "top" : "bottom", horizontal: h }} transformOrigin={{ vertical: top ? "bottom" : "top", horizontal: h }}
      slotProps={{ paper: { role: "dialog", "aria-labelledby": title ? `${id}-t` : undefined, "aria-label": title ? undefined : ariaLabel,
        sx: [{ width, maxWidth: "calc(100vw - 32px)", boxSizing: "border-box", p: "16px", mt: top ? "-8px" : "8px", borderRadius: "8px", border: `1px solid ${v["border-subtle"]}`, background: v["background-surface"], boxShadow: "0 4px 16px rgba(0,0,0,0.12)", backgroundImage: "none" }, ...list(sx)] } }}>
      {(title || closeButton) && (
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: "8px", mb: "8px" }}>
          {title && <Box component="h2" id={`${id}-t`} sx={{ m: 0, flex: 1, ...tx(16, 24), fontWeight: 600, color: v["text-primary"] }}>{title}</Box>}
          {closeButton && <AAIconButton size="small" variant="ghost" icon={Close} aria-label={t(STR.close)} onClick={onClose} />}
        </Box>
      )}
      <Box sx={{ ...tx(14, 20), color: v["text-secondary"] }}>{children}</Box>
      {footer && <Box sx={{ display: "flex", justifyContent: "flex-end", gap: "8px", mt: "16px" }}>{footer}</Box>}
    </Popover>
  );
};
