import React, { useId } from "react";
import { Box, Button, Drawer, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AAIconButton } from "../IconButton/IconButton";
import { useLocale } from "../../i18n/LocaleContext";
import { slots } from "../../lib/muiCompat";

export const STR = {
  close: { es: "Cerrar", en: "Close" },
};

// Drawer — set 1670:398 de la página "Drawer" (1670:61), leído 2026-11-06:
// Breakpoint (Desktop 400 de ancho, alto completo, anclado a la derecha;
// Mobile ancho completo), Title, Has Footer.
//   Superficie background-surface + Shadow/Modal (0 0 10 #0000001A).
//   Header: padding 12/12/12/24, gap 8, borde inferior 1px border-subtle;
//   título Title/Small/Bold 16/24 (0.1) text-primary + Icon Button Medium
//   Ghost Brand "close".
//   Contenido: padding 24, gap 8, con scroll propio.
//   Footer opcional: padding 16/24, borde superior 1px border-subtle, Button
//   Large Primary a todo el ancho (`primaryAction`) o un nodo (`footer`).
// Basado en el Drawer de MUI (modal): foco atrapado, Escape y clic en el
// fondo cierran, el foco vuelve al disparador. El panel es role="dialog"
// con aria-labelledby al título. `anchor="bottom"` sirve como hoja inferior
// con el mismo header; para menús cortos en mobile, AABottomSheet.
export const WIDTH = { desktop: 400, mobile: "100%" };
const SHADOW_MODAL = "0 0 10px rgba(0, 0, 0, 0.1)";

export const AADrawer = ({
  open = false,
  onClose,
  title,
  children,
  footer,
  primaryAction,
  anchor = "right",
  width,
  breakpoint = "desktop",
  topOffset = 0,
  closeLabel,
  id,
  keepMounted = false,
}) => {
  const v = tokens.v;
  const { t } = useLocale();
  const uid = useId();
  const titleId = `${id ?? uid}-title`;
  const bottom = anchor === "bottom";
  const w = width ?? (bottom ? "100%" : WIDTH[breakpoint] ?? WIDTH.desktop);
  const foot = footer ?? (primaryAction && (
    <Button variant="contained" size="large" fullWidth onClick={primaryAction.onClick} disabled={primaryAction.disabled} href={primaryAction.href}>
      {primaryAction.label}
    </Button>
  ));
  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor={anchor === "left" || bottom ? anchor : "right"}
      keepMounted={keepMounted}
      sx={topOffset ? { top: topOffset } : undefined}
      {...slots({
        backdrop: { sx: topOffset ? { top: topOffset } : undefined },
        paper: {
          id,
          role: "dialog",
          "aria-modal": true,
          "aria-labelledby": title ? titleId : undefined,
          sx: {
            width: w, maxWidth: "100%", boxSizing: "border-box",
            ...(bottom ? { maxHeight: `calc(100% - ${topOffset}px)` } : { top: topOffset, height: topOffset ? `calc(100% - ${topOffset}px)` : "100%" }),
            display: "flex", flexDirection: "column",
            background: v["background-surface"], backgroundImage: "none", boxShadow: SHADOW_MODAL,
            "@media (prefers-reduced-motion: reduce)": { transition: "none !important" },
          },
        },
      }, { paper: "PaperProps" })}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: "8px", p: "12px 12px 12px 24px", borderBottom: `1px solid ${v["border-subtle"]}`, flexShrink: 0 }}>
        <Typography id={titleId} component="h2" sx={{ flex: 1, minWidth: 0, m: 0, fontSize: 16, lineHeight: "24px", fontWeight: 700, letterSpacing: "0.1px", color: v["text-primary"] }}>
          {title}
        </Typography>
        <AAIconButton size="medium" variant="ghost" tone="brand" icon={Close} aria-label={closeLabel ?? t(STR.close)} onClick={onClose} />
      </Box>
      <Box sx={{ position: "relative", flex: 1, minHeight: 0, overflowY: "auto", p: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
        {children}
      </Box>
      {foot && (
        <Box sx={{ flexShrink: 0, p: "16px 24px", borderTop: `1px solid ${v["border-subtle"]}` }}>
          {foot}
        </Box>
      )}
    </Drawer>
  );
};
