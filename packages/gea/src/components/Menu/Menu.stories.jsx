// Historias de Storybook. El componente vive en ./Menu.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { useState } from "react";
import { Stack, Typography, Button, Box } from "@mui/material";
import {
  Home, HomeOutlined, Apartment, ApartmentOutlined, EventAvailable, EventAvailableOutlined,
  ChatBubble, ChatBubbleOutlineOutlined, BarChart, BarChartOutlined, CalendarMonth, CalendarMonthOutlined,
  Star, StarBorder, Payments, PaymentsOutlined, Receipt, ReceiptOutlined, Handyman, HandymanOutlined,
  Groups, GroupsOutlined, Description, DescriptionOutlined, NotificationsActive, NotificationsNone,
  Settings, SettingsOutlined, Help, HelpOutlineOutlined,
  Logout, AddHome, PersonOutlineOutlined,
} from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AABadge } from "../Badge/Badge";
import { AAAvatarListItem } from "../Avatar/Avatar";
import { Bar, AALogotype, MenuButton, NotificationButton } from "../Header/Header";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  GoogleBrandIcon,
  NAV,
  STR,
  ITEM_SCALE,
  MenuItem,
  AAMenu,
  AAMobileMenu,
} from "./Menu";

export default {
  title: "Navigation/Menu",
  tags: ["autodocs"],
  excludeStories: ["AAMenu", "AAMobileMenu"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("140:3330") } } },
};

export const MenuStates = () => (
  <Stack spacing={1} sx={{ width: 260, background: tokens.background.surface, borderRadius: 2, border: `1px solid ${tokens.border.subtle}`, py: 1 }}>
    <MenuItem iconOutline={HomeOutlined} iconFilled={Home} label={STR.defaultHover} selected={false} onClick={() => {}} />
    <MenuItem iconOutline={ApartmentOutlined} iconFilled={Apartment} label={STR.selected} selected onClick={() => {}} />
  </Stack>
);
MenuStates.storyName = "Estados de ítem";

export const MobileDrawer = () => <AAMenu size="mobile" />;
MobileDrawer.storyName = "Menu mobile (panel estático)";

export const DesktopSidebar = () => <AAMenu size="desktop" />;
DesktopSidebar.storyName = "Menu desktop (panel estático)";

// Header + AAMobileMenu real: el botón de menú abre el Drawer debajo del
// header (topOffset 64) y cambia a "cerrar".
export const FullScreenMobileMenu = () => {
  const [open, setOpen] = useState(false);
  return (
    <Box sx={{ width: 360, maxWidth: "100%" }}>
      <Bar width="100%">
        <MenuButton isOpen={open} onClick={() => setOpen((o) => !o)} />
        <AALogotype height={24} />
        <NotificationButton />
      </Bar>
      <AAMobileMenu open={open} onClose={() => setOpen(false)} topOffset={64} />
    </Box>
  );
};
FullScreenMobileMenu.storyName = "Menu mobile — full screen interactivo (abrir/cerrar)";

// Cuenta de Google desvinculada — badge en su versión disabled (AABadge
// `disabled`, no un tono nuevo) en vez de "Conectado" en success.
export const GoogleDisconnected = () => (
  <Stack direction="row" spacing={4} sx={{ alignItems: "flex-start" }}>
    <AAMenu size="mobile" items={4} googleConnected={false} />
    <AAMenu size="desktop" items={4} googleConnected={false} />
  </Stack>
);
GoogleDisconnected.storyName = "Cuenta de Google desconectada";

// Uso real: ítems propios con grupos desplegables, selección controlada,
// alto fijo (la lista hace scroll y el pie queda visible) y acciones propias.
export const RealPanel = () => {
  const [value, setValue] = React.useState("inicio");
  return (
    <AAMenu
      size="desktop"
      height={560}
      showGoogle={false}
      name="Marco Prueba"
      email="marco@ejemplo.com"
      value={value}
      onSelect={setValue}
      navItems={[
        { key: "inicio", label: "Inicio", icon: HomeOutlined, iconSelected: Home },
        { key: "alquileres", label: "Mis alquileres", icon: ApartmentOutlined, iconSelected: Apartment, badge: "2" },
        { key: "rendimiento", label: "Rendimiento", icon: BarChartOutlined, children: [
          { key: "performance", label: "Performance" },
          { key: "estadisticas", label: "Estadísticas" },
          { key: "asesor", label: "Asesor IA" },
        ] },
        { key: "facturacion", label: "Facturación", icon: ReceiptOutlined },
        { key: "config", label: "Configuración", icon: SettingsOutlined },
      ]}
      primaryAction={{ label: "Publicar alojamiento", icon: <AddHome sx={{ fontSize: 16 }} /> }}
      footerActions={[{ label: "Cerrar sesión", icon: <Logout sx={{ fontSize: 16 }} />, variant: "outlined" }]}
      aria-label="Panel"
    />
  );
};
RealPanel.storyName = "Panel real — ítems, grupos, selección y scroll";

// Sin sesión: sin bloque de cuenta. Con estado propio en lugar de Google.
export const AccountVariants = () => (
  <Stack direction="row" spacing={3} sx={{ alignItems: "flex-start" }}>
    <AAMenu size="desktop" items={3} showAccount={false} footerActions={false} />
    <AAMenu size="desktop" items={3} name="Marco Prueba" email="marco@ejemplo.com" accountStatus={<AABadge tone="success" size="medium">3 activos</AABadge>} footerActions={false} />
  </Stack>
);
AccountVariants.storyName = "Cuenta — oculta / estado propio";
