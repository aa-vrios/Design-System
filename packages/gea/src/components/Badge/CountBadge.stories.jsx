import React from "react";
import { Stack } from "@mui/material";
import { NotificationsNone, MailOutlined, ShoppingCartOutlined } from "@mui/icons-material";
import { AACountBadge } from "./CountBadge";
import { AAIconButton } from "../IconButton/IconButton";
import { AAAvatar } from "../Avatar/Avatar";

export default { title: "Data Display/Count Badge", component: AACountBadge, tags: ["autodocs"],
  parameters: { docs: { description: { component: "Contador o punto sobre otro elemento (Badge de MUI). El AABadge del DS es la etiqueta; este es el globito de notificación. 1.29.0." } } } };

export const Contadores = () => (
  <Stack direction="row" spacing={4} sx={{ alignItems: "center", p: 2 }}>
    <AACountBadge count={3} label="3 notificaciones" overlap="circular"><AAIconButton variant="ghost" icon={NotificationsNone} aria-label="Notificaciones" /></AACountBadge>
    <AACountBadge count={120} label="120 mensajes" overlap="circular"><AAIconButton variant="ghost" icon={MailOutlined} aria-label="Mensajes" /></AACountBadge>
    <AACountBadge count={2} tone="primary" overlap="circular"><AAIconButton variant="ghost" icon={ShoppingCartOutlined} aria-label="Carrito" /></AACountBadge>
    <AACountBadge dot overlap="circular" anchor="bottom-right" label="En línea"><AAAvatar initials="MM" type="initials" /></AACountBadge>
    <AACountBadge count={0} showZero overlap="circular"><AAIconButton variant="ghost" icon={MailOutlined} aria-label="Mensajes" /></AACountBadge>
  </Stack>
);
