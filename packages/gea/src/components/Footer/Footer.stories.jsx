// Historias de Storybook. El componente vive en ./Footer.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Box, Stack, Typography, Button } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";
import appStoreBadge from "../../assets/brands/app-store-badge.svg";
import googlePlayBadge from "../../assets/brands/google-play-badge.svg";
import instagramIcon from "../../assets/brands/instagram.svg";
import youtubeIcon from "../../assets/brands/youtube.svg";
import linkedinIcon from "../../assets/brands/linkedin.svg";
import whatsappIcon from "../../assets/brands/whatsapp.svg";
import dataFiscalLogo from "../../assets/brands/data-fiscal.png";
import caceLogo from "../../assets/brands/cace.png";
import pdpLogo from "../../assets/brands/pdp.png";

import {
  STR,
  STORE,
  AAStoreBadge,
  SOCIAL,
  AASocialIcon,
  Column,
  LinkItem,
  AAFooter,
  AALegalLogos,
} from "./Footer";

export default {
  title: "Navigation/Footer",
  tags: ["autodocs"],
  excludeStories: ["AAFooter", "AAStoreBadge", "AASocialIcon", "AALegalLogos"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `${figmaLinkMarkdown("943:1600")} · [Apple & Google badges →](https://www.figma.com/design/TWzG4DJssyGQBPeNoDak7J/AA---Design-System-V2-2026?node-id=943-1005&m=dev) · [Social Networks →](https://www.figma.com/design/TWzG4DJssyGQBPeNoDak7J/AA---Design-System-V2-2026?node-id=943-1309&m=dev)

Pie de página del sitio: \`<footer>\` con una \`<nav>\` por columna. Los links son Button Ghost Medium reales; los enlaces externos (redes, tiendas) abren en una pestaña nueva y lo anuncian a lectores de pantalla. Los badges de tienda y los íconos de redes son los assets originales exportados de Figma.`,
      },
    },
  },
};

export const Desktop = () => <AAFooter breakpoint="desktop" />;
export const Mobile = () => <Box sx={{ width: 360, maxWidth: "100%" }}><AAFooter breakpoint="mobile" /></Box>;

// Contenido propio: columnas, redes, tiendas y textos por props (ej. el
// voseo de un proyecto). Sin props se ve el contenido del master.
export const CustomContent = () => (
  <AAFooter
    breakpoint="auto"
    columns={[
      { title: "Alquiler Argentina", links: [{ label: "Inicio", href: "/" }, { label: "Publicá tu alojamiento", href: "/publicar" }] },
      { title: "Ayuda", links: [{ label: "Preguntas frecuentes", href: "/ayuda" }, { label: "Escribinos", href: "mailto:hola@alquilerargentina.com" }] },
    ]}
    social={[{ brand: "instagram", href: "https://instagram.com/alquilerargentina" }, { brand: "whatsapp", href: "https://wa.me/5491100000000" }]}
    socialTitle="Seguinos"
    downloadTitle="Descargá la app"
    showLegalLogos={false}
    copyright="© 2026 Alquiler Argentina"
  />
);
CustomContent.storyName = "Contenido propio (props)";

export const StoreBadges = () => (
  <Stack direction="row" spacing={2} sx={{ p: 3 }}>
    <AAStoreBadge brand="appStore" />
    <AAStoreBadge brand="googlePlay" />
  </Stack>
);
StoreBadges.storyName = "Apple & Google badges";

export const SocialNetworks = () => (
  <Stack direction="row" spacing={2} sx={{ p: 3 }}>
    {Object.keys(SOCIAL).map((b) => (
      <Stack key={b} spacing={0.5} sx={{ alignItems: "center" }}>
        <AASocialIcon brand={b} />
        <Typography variant="caption" sx={{ color: "text.secondary" }}>{SOCIAL[b].label}</Typography>
      </Stack>
    ))}
  </Stack>
);
SocialNetworks.storyName = "Social Networks";

// Style=Mono: un solo color que hereda currentColor (o `color`).
export const SocialNetworksMono = () => (
  <Stack spacing={2} sx={{ p: 3 }}>
    <Stack direction="row" spacing={2} sx={{ color: "text.primary" }}>
      {Object.keys(SOCIAL).map((b) => <AASocialIcon key={b} brand={b} mono />)}
    </Stack>
    <Stack direction="row" spacing={2} sx={{ p: 2, borderRadius: "12px", bgcolor: tokens.v["inverse-brand-surface"], color: tokens.v["inverse-text"], width: "fit-content" }}>
      {Object.keys(SOCIAL).map((b) => <AASocialIcon key={b} brand={b} mono />)}
    </Stack>
  </Stack>
);
SocialNetworksMono.storyName = "Social Networks · Mono";

const MIN_LINKS = ["Términos y condiciones", "Política de privacidad", "Botón de arrepentimiento", "Botón de baja", "Defensa de las y los consumidores"].map((label) => ({ label, href: "#" }));
const MIN_INFO = ["© 2026 Alquiler Argentina", "Razón social S.A.", "CUIT 30-00000000-0", "Domicilio"];
export const MinimalDesktop = () => <AAFooter variant="minimal" breakpoint="desktop" links={MIN_LINKS} companyInfo={MIN_INFO} />;
MinimalDesktop.storyName = "Minimal · Desktop";
export const MinimalMobile = () => <Box sx={{ width: 390 }}><AAFooter variant="minimal" breakpoint="mobile" links={MIN_LINKS} companyInfo={MIN_INFO} /></Box>;
MinimalMobile.storyName = "Minimal · Mobile";
export const LegalLogos = () => <AALegalLogos />;
LegalLogos.storyName = "AALegalLogos";
