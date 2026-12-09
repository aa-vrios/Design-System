import React from "react";
import {
  Paper,
  Stack,
  Typography,
  Button,
  Box,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from "@mui/material";
import {
  Event,
  ArrowForward,
  MoreHoriz,
  Verified,
  Visibility,
  EditOutlined,
  DownloadOutlined,
  CancelOutlined,
} from "@mui/icons-material";
import { useState } from "react";
import { AAIconButton } from "../IconButton/IconButton";
import { AAStatusChip } from "../Chip/Chip";
import { useLocale } from "../../i18n/LocaleContext";
import { useT, STR, BrandBadge, ExpiryCountdown, CheckoutBadge } from "./CardParts";
import { useComfortable } from "../../lib/Density";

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
    : { title: [14, 20], date: [12, 16], amount: [12, 16], btn: "small" } // 2.0.0: fecha 11 → 12;
  // comfortable (1.28.7): fechas y monto 14/20 como mínimo.
  const comfortable = useComfortable();
  if (comfortable) for (const k of ["date", "amount"]) ty[k] = [Math.max(ty[k][0], 14), Math.max(ty[k][1], 20)];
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
    {/* comfortable (1.28.7): con texto de 14 la fila puede bajar de línea. */}
    <Stack direction="row" sx={{ alignItems: "center", mb: 1, gap: 1 }} style={comfortable ? { flexWrap: "wrap" } : undefined}>
      {showDebugTag && <BrandBadge brand={brand} />}
      {(hasTimer ?? status === "received") && <ExpiryCountdown sx={{ ml: "auto", flexShrink: 0 }} />}
    </Stack>
    <Stack direction="row" sx={{ alignItems: "center", mb: 1.5, gap: 1 }}>
      {/* 1.29.1: Status Chip Small en mobile y Medium en desktop, como el master
          139:2589 (antes Medium en los dos y quedaba grande al lado del resto). */}
      <AAStatusChip status={status} size={desktop ? "medium" : "small"} />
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
          size={desktop ? "medium" : "small"} tone="brand" variant="ghost" icon={MoreHoriz} aria-label={tr(STR.moreOptions)}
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
