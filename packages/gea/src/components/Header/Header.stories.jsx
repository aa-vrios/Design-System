// Historias de Storybook. El componente vive en ./Header.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Stack, Typography, Button, Box } from "@mui/material";
import { Refresh, FilterList, PersonOutlineOutlined, AddHome } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AAIconButton } from "../IconButton/IconButton";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  AALogotype,
  Bar,
  Title,
  NotificationButton,
  MenuButton,
  NavLink,
  BackButton,
  AAHeader,
  AccountButton,
} from "./Header";

export default {
  title: "Navigation/Header",
  tags: ["autodocs"],
  excludeStories: ["AALogotype", "Bar", "MenuButton", "NotificationButton", "BackButton", "AAHeader", "AccountButton"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("19:2981") } } },
};

// Las 6 variantes del master con el componente real (AAHeader): Mobile 64px
// con botones de 40, Desktop 76px con botones de 52 y CTAs Large.
const VARIANTS = [
  ["mobile", "new", "mobileNew"], ["desktop", "new", "desktopNew"],
  ["mobile", "current", "mobileCurrent"], ["desktop", "current", "desktopCurrent"],
  ["mobile", "commercial", "mobileCommercial"], ["desktop", "commercial", "desktopCommercial"],
];
export const AllVariants = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={4}>
      {VARIANTS.map(([bp, design, key]) => (
        <Box key={key}>
          <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "text.secondary", mb: 1.5 }}>
            {STR[key] ? t(STR[key]) : `${bp} — ${design}`}
          </Typography>
          <Box sx={{ width: bp === "mobile" ? 360 : "100%", maxWidth: "100%" }}>
            <AAHeader breakpoint={bp} design={design} label="Title" />
          </Box>
        </Box>
      ))}
    </Stack>
  );
};
AllVariants.storyName = "All variants — Mobile/Desktop × New/Current/Commercial";

export const CommercialHeader = () => {
  const { t } = useLocale();
  return (
  <Stack spacing={3}>
    <Bar width={360}>
      <BackButton />
      <AALogotype height={24} />
      <MenuButton />
    </Bar>
    <Bar width="100%">
      <Stack direction="row" spacing={4} sx={{ alignItems: "center" }}>
        <MenuButton />
        <AALogotype height={24} />
        <NavLink>{t(STR.home)}</NavLink>
        <NavLink hasSubmenu>{t(STR.popularDestinations)}</NavLink>
      </Stack>
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Button variant="text" sx={{ whiteSpace: "nowrap" }}>{t(STR.publishListing)}</Button>
        <Button variant="outlined" startIcon={<PersonOutlineOutlined />} sx={{ whiteSpace: "nowrap" }}>{t(STR.signInLong)}</Button>
      </Stack>
    </Bar>
  </Stack>
  );
};
CommercialHeader.storyName = "Header — Design=Current - Commercial";

export const Mobile = () => {
  const { t } = useLocale();
  return (
  <Stack spacing={3}>
    <Bar width={360}>
      <MenuButton />
      <AALogotype height={24} />
      <NotificationButton />
    </Bar>
    <Bar width={360}>
      <Stack direction="row" spacing={2.5} sx={{ alignItems: "center" }}>
        <MenuButton />
        <Title>{t(STR.bookings)}</Title>
      </Stack>
      <Stack direction="row" sx={{ alignItems: "center" }}>
        <NotificationButton />
        <AAIconButton size="medium" tone="brand" variant="ghost" icon={Refresh} aria-label={t(STR.refresh)} />
        <AAIconButton size="medium" tone="brand" variant="ghost" icon={FilterList} aria-label={t(STR.filter)} />
      </Stack>
    </Bar>
  </Stack>
  );
};
Mobile.storyName = "Header mobile (New + Current)";

export const Desktop = () => {
  const { t } = useLocale();
  return (
  <Stack spacing={3}>
    <Bar width="100%">
      <AALogotype height={24} />
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <NotificationButton />
        <Button variant="secondary" startIcon={<PersonOutlineOutlined />}>{t(STR.signIn)}</Button>
        <Button variant="contained" startIcon={<AddHome />}>{t(STR.publish)}</Button>
      </Stack>
    </Bar>
    <Bar width="100%">
      <Stack direction="row" spacing={2.5} sx={{ alignItems: "center" }}>
        <MenuButton />
        <Title>{t(STR.bookings)}</Title>
      </Stack>
      <Stack direction="row" sx={{ alignItems: "center" }}>
        <NotificationButton />
        <AAIconButton size="medium" tone="brand" variant="ghost" icon={Refresh} aria-label={t(STR.refresh)} />
      </Stack>
    </Bar>
  </Stack>
  );
};
Desktop.storyName = "Header desktop (New + Current)";

// "Has Notifications=Yes" (nodo 19:2610) — oculto por defecto en las 4
// variantes del master; opt-in vía la prop `hasNotifications`. Cambia el
// ícono a notifications_active y agrega el dot rojo (error.main, 8×8).
export const WithNotifications = () => {
  const { t } = useLocale();
  return (
  <Stack spacing={3}>
    <Bar width={360}>
      <MenuButton />
      <AALogotype height={24} />
      <NotificationButton hasNotifications />
    </Bar>
    <Bar width="100%">
      <AALogotype height={24} />
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <NotificationButton hasNotifications />
        <Button variant="secondary" startIcon={<PersonOutlineOutlined />}>{t(STR.signIn)}</Button>
        <Button variant="contained" startIcon={<AddHome />}>{t(STR.publish)}</Button>
      </Stack>
    </Bar>
  </Stack>
  );
};
WithNotifications.storyName = "Con notificaciones";

export const Playground = (args) => <AAHeader {...args} />;
Playground.argTypes = {
  breakpoint: { control: "inline-radio", options: ["mobile", "desktop"] },
  design: { control: "inline-radio", options: ["new", "current", "commercial"] },
  label: { control: "text" },
  hasMenu: { control: "boolean" },
  hasNotifications: { control: "boolean" },
  unreadNotifications: { control: "boolean" },
  hasPrimaryAction: { control: "boolean" },
  hasSecondaryAction: { control: "boolean" },
  hasBackIcon: { control: "boolean" },
};
Playground.args = { breakpoint: "mobile", design: "new", label: "Title", hasMenu: true, hasNotifications: true, unreadNotifications: false, hasPrimaryAction: true, hasSecondaryAction: true, hasBackIcon: false };

// Botones del Header con su Breakpoint (19:2611 / 19:2612): Mobile 40,
// Desktop 52; con notificaciones, ícono activo + punto Dot Error de 8px.
export const HeaderButtons = () => (
  <Stack spacing={2}>
    {["mobile", "desktop"].map((bp) => (
      <Stack key={bp} direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography sx={{ width: 70, fontSize: 12, color: "text.secondary" }}>{bp}</Typography>
        <NotificationButton breakpoint={bp} />
        <NotificationButton breakpoint={bp} hasNotifications />
        <MenuButton breakpoint={bp} />
        <MenuButton breakpoint={bp} isOpen />
      </Stack>
    ))}
  </Stack>
);
HeaderButtons.storyName = "Botones — Notificaciones / Menú × Breakpoint";

// Uso en un sitio real: breakpoint automático, links y acciones propias, y
// el slot `actions` con el usuario logueado en lugar de los CTAs.
export const RealSite = () => {
  const [logged, setLogged] = React.useState(false);
  return (
    <Box sx={{ height: 260, overflow: "auto", border: `1px solid ${tokens.border.subtle}` }}>
      <AAHeader
        breakpoint="auto"
        design="commercial"
        sticky
        logoHref="#"
        navItems={[{ label: "Inicio", href: "#" }, { label: "Destinos populares", hasSubmenu: true, onClick: () => {} }]}
        secondaryAction={{ label: "Publicá tu alojamiento", icon: <AddHome />, onClick: () => {} }}
        primaryAction={{ label: "Iniciá sesión", icon: <PersonOutlineOutlined />, onClick: () => setLogged(true) }}
        actions={logged ? (
          <Button variant="outlined" size="large" startIcon={<PersonOutlineOutlined />} onClick={() => setLogged(false)}>Marco</Button>
        ) : undefined}
      />
      <Box sx={{ p: 3, height: 600 }}><Typography variant="body2" color="text.secondary">Contenido (hacé scroll: el header queda fijo).</Typography></Box>
    </Box>
  );
};
RealSite.storyName = "Sitio real — auto, sticky, acciones y usuario";
// progress (1.28.5): "Paso 2 de 6 · Unidades" y la barra en la franja del
// logo; en mobile, debajo del logo.
export const WithProgress = () => (
  <Stack spacing={3}>
    {["new", "commercial"].map((design) => (
      <Stack key={design} spacing={2}>
        <AAHeader design={design} breakpoint="desktop" hasSecondaryAction={false} progress={{ label: "Paso 2 de 6 · Unidades", value: 33 }} />
        <Box sx={{ width: 375, maxWidth: "100%" }}>
          <AAHeader design={design} breakpoint="mobile" progress={{ label: "Paso 2 de 6 · Unidades", value: 33 }} />
        </Box>
      </Stack>
    ))}
  </Stack>
);
WithProgress.storyName = "Con progreso (progress)";
// actions en mobile Commercial (1.28.12, pedido de Gandalf): botón de cuenta
// (Icon Button Tertiary con person_outline) junto al menú, logo centrado.
// Figma: propiedad Has Account en Breakpoint=Mobile, Design=Current - Commercial.
export const MobileCommercialActions = () => (
  <Stack spacing={2} sx={{ width: 360, maxWidth: "100%" }}>
    <AAHeader design="commercial" breakpoint="mobile"
      actions={<AccountButton />} />
    <AAHeader design="commercial" breakpoint="mobile"
      actions={<AccountButton name="Marco" initials="MM" aria-haspopup="menu" />} />
  </Stack>
);
MobileCommercialActions.storyName = "Mobile Commercial con cuenta (invitado y logueado)";
