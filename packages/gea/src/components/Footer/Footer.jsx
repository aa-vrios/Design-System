import React from "react";
import { Box, Stack, Typography, Button, Link, useMediaQuery } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { Logotype } from "../Logo/Logo";
import appStoreBadge from "../../assets/brands/app-store-badge.svg";
import googlePlayBadge from "../../assets/brands/google-play-badge.svg";
import instagramIcon from "../../assets/brands/instagram.svg";
import youtubeIcon from "../../assets/brands/youtube.svg";
import linkedinIcon from "../../assets/brands/linkedin.svg";
import whatsappIcon from "../../assets/brands/whatsapp.svg";
import instagramMono from "../../assets/brands/instagram-mono.svg";
import youtubeMono from "../../assets/brands/youtube-mono.svg";
import linkedinMono from "../../assets/brands/linkedin-mono.svg";
import whatsappMono from "../../assets/brands/whatsapp-mono.svg";
import dataFiscalLogo from "../../assets/brands/data-fiscal.webp";
import caceLogo from "../../assets/brands/cace.webp";
import pdpLogo from "../../assets/brands/pdp.webp";
import { useTextSize } from "../../lib/Density";

export const STR = {
  aa: { es: "Alquiler Argentina", en: "Alquiler Argentina" },
  aaLinks: { es: ["Inicio", "Contacto", "Publica tu alojamiento", "Sobre nosotros", "Trabaja con nosotros"], en: ["Home", "Contact", "List your place", "About us", "Careers"] },
  sections: { es: "Secciones", en: "Sections" },
  sectionLinks: { es: ["Ofertas imperdibles", "Escapadas", "Cómo buscar alojamiento", "Reseñas", "Blog"], en: ["Top deals", "Getaways", "How to find a place", "Reviews", "Blog"] },
  legal: { es: "Legales", en: "Legal" },
  legalLinks: { es: ["Términos y condiciones"], en: ["Terms & conditions"] },
  // Neutro: el master dice "Seguinos" (voseo); el DS usa español neutro.
  follow: { es: "Síguenos", en: "Follow us" },
  download: { es: "Descarga la aplicación", en: "Get the app" },
  copyright: { es: "© 2026 Copyright Alquiler Argentina", en: "© 2026 Copyright Alquiler Argentina" },
  // Franja legal (Full y Minimal): links y datos de la empresa por defecto.
  // Los datos reales (razón social, CUIT, domicilio) los pasa cada proyecto.
  legalBarNav: { es: "Información legal", en: "Legal information" },
  legalBarLinks: {
    es: ["Términos y condiciones", "Política de privacidad", "Botón de arrepentimiento", "Botón de baja", "Defensa de las y los consumidores"],
    en: ["Terms and conditions", "Privacy policy", "Withdrawal button", "Cancellation button", "Consumer protection"],
  },
  companyInfo: {
    es: ["© 2026 Alquiler Argentina", "Razón social S.A.", "CUIT 30-00000000-0", "Domicilio"],
    en: ["© 2026 Alquiler Argentina", "Company name S.A.", "CUIT 30-00000000-0", "Address"],
  },
  appStore: { es: "Descargar en App Store", en: "Download on the App Store" },
  googlePlay: { es: "Disponible en Google Play", en: "Get it on Google Play" },
  dataFiscal: { es: "Data Fiscal (AFIP)", en: "Data Fiscal (AFIP)" },
  cace: { es: "Cámara Argentina de Comercio Electrónico", en: "Argentine E-commerce Chamber" },
  pdp: { es: "Dirección Nacional de Protección de Datos Personales", en: "National Directorate for Personal Data Protection" },
  newTab: { es: "(se abre en una pestaña nueva)", en: "(opens in a new tab)" },
};

// ── Apple & Google badges — master 943:1005 ────────────────────────────
// 2 variantes Brand: App Store (120×40) y Google Play (135×40). Son los
// badges oficiales: SVG exportado tal cual del nodo de Figma (sin
// redibujar), en src/assets/brands/.
export const STORE = {
  appStore:   { src: appStoreBadge, w: 120, label: STR.appStore, href: "https://apps.apple.com/" },
  googlePlay: { src: googlePlayBadge, w: 135, label: STR.googlePlay, href: "https://play.google.com/store" },
};
export const AAStoreBadge = ({ brand = "appStore", href }) => {
  const { t } = useLocale();
  const s = STORE[brand];
  return (
    <Box
      component="a"
      href={href ?? s.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t(s.label)} ${t(STR.newTab)}`}
      sx={{ display: "inline-flex", borderRadius: "6px", "&:focus-visible": { outline: `2px solid ${tokens.brand.border}`, outlineOffset: "2px" } }}
    >
      <img src={s.src} width={s.w} height={40} alt="" />
    </Box>
  );
};

// ── Social Networks — master 943:1309 ──────────────────────────────────
// 4 redes (Instagram, LinkedIn, YouTube, WhatsApp), 40×40, todas en SVG.
// LinkedIn (In-Bug actual, azul #0A66C2) y YouTube (ícono 2024, rojo
// #FF0033, 40×27,6 a 6 del borde superior, como el master) son los
// oficiales; Instagram y WhatsApp salen de Figma.
// Style=Mono (2026-10-29): la misma silueta en un solo color, para fondos
// de marca o footers sobrios. En código `mono` pinta el SVG como máscara
// con currentColor, así que toma el color del texto que lo rodea (o `color`).
export const SOCIAL = {
  instagram: { src: instagramIcon, mono: instagramMono, label: "Instagram", href: "https://www.instagram.com/" },
  youtube:   { src: youtubeIcon, mono: youtubeMono, label: "YouTube", href: "https://www.youtube.com/" },
  linkedin:  { src: linkedinIcon, mono: linkedinMono, label: "LinkedIn", href: "https://www.linkedin.com/" },
  whatsapp:  { src: whatsappIcon, mono: whatsappMono, label: "WhatsApp", href: "https://wa.me/" },
};
export const AASocialIcon = ({ brand = "instagram", size = 40, mono = false, color = "currentColor" }) =>
  mono ? (
    <Box
      component="span"
      aria-hidden="true"
      sx={{ display: "block", width: size, height: size, flexShrink: 0, bgcolor: color, mask: `url("${SOCIAL[brand].mono}") center / contain no-repeat`, WebkitMask: `url("${SOCIAL[brand].mono}") center / contain no-repeat` }}
    />
  ) : (
    <img src={SOCIAL[brand].src} width={size} height={size} alt="" style={{ display: "block" }} />
  );

// ── Footer — master 943:1600 (revisado 2026-10-15) ─────────────────────
// 2 variantes Breakpoint: Desktop (1440) / Mobile (360).
//   Fondo background-default, borde superior border-default, padding 40,
//   gap 40 entre bloques.
//   Accesos: columnas (Desktop: fila centrada con wrap, gap 40; Mobile:
//   apiladas). Cada columna: título Input Label SemiBold 12/16 text-primary
//   + gap 12 + links = instancias de Button Medium Ghost (40 de alto,
//   texto Button M Bold brand-primary). "Síguenos" usa el mismo Button con
//   el ícono de la red (20px) como leading icon.
//   "Descarga la aplicación": badges Google Play y App Store (Desktop en
//   columna, gap 12; Mobile en fila).
//   Logos legales (Data Fiscal, CACE, PDP) a 40 de alto, centrados, gap 40.
//   Copyright: borde superior border-subtle, padding-top 20, Chip S
//   Regular 12/16 text-primary, centrado.
export const Column = ({ title, children }) => {
  const tx = useTextSize(); // comfortable (1.28.7): texto mínimo 14/20.
  return (
  <Stack component="nav" aria-label={title} sx={{ gap: "12px", alignItems: "flex-start" }}>
    <Typography component="h2" sx={{ ...tx(12, 16), fontWeight: 600, letterSpacing: "0.3px", color: tokens.text.primary }}>{title}</Typography>
    <Stack component="ul" sx={{ listStyle: "none", m: 0, p: 0, alignItems: "flex-start" }}>{children}</Stack>
  </Stack>
  );
};
export const LinkItem = ({ children, href = "#", to, onClick, icon, external, linkComponent }) => {
  const { t } = useLocale();
  // Con linkComponent (ej. Link de react-router) el ítem navega sin recargar.
  const routing = linkComponent && to ? { component: linkComponent, to } : { href };
  return (
    // display:flex en el <li>: sin esto el line-box del ítem sumaba ~10px
    // de aire entre links (50 en vez de los 40 del master).
    <Box component="li" sx={{ display: "flex" }}>
      <Button
        variant="text" color="primary" size="medium" {...routing} onClick={onClick}
        startIcon={icon}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        sx={{ fontWeight: 700, "& .MuiButton-startIcon": { mr: 0, "& > *:nth-of-type(1)": { fontSize: 20 } } }}
      >
        <Box component="span" sx={{ px: "4px" }}>{children}</Box>
        {external && <Box component="span" sx={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>{t(STR.newTab)}</Box>}
      </Button>
    </Box>
  );
};

/**
 * Logos legales (Data Fiscal y PDP; CACE opcional) para no copiar los PNG del
 * paquete. Alturas del Footer Minimal: Data Fiscal 32, PDP 24. `size`
 * "large" usa las del Footer completo (40).
 */
export const AALegalLogos = ({ dataFiscal = true, pdp = true, cace = false, size = "small", gap = 24, sx }) => {
  const { t } = useLocale();
  const L = size === "large";
  return (
    <Stack direction="row" sx={[{ gap: `${gap}px`, alignItems: "center", flexWrap: "wrap" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {dataFiscal && <img src={dataFiscalLogo} height={L ? 40 : 32} width={L ? 29 : 23} alt={t(STR.dataFiscal)} />}
      {cace && <img src={caceLogo} height={L ? 40 : 24} width={L ? 80 : 48} alt={t(STR.cace)} />}
      {pdp && <img src={pdpLogo} height={L ? 40 : 24} width={L ? 80 : 48} alt={t(STR.pdp)} />}
    </Stack>
  );
};

// Franja legal (2026-10-27): Logotype, links legales (Body/Small) y debajo los
// datos de la empresa en text-secondary (cada dato sin cortes, unidos con
// " · "). La usan el Footer Minimal y, al pie, el Footer completo.
const LegalBar = ({ desktop, links = [], companyInfo = [], linkComponent }) => {
  const tx = useTextSize();
  const { t } = useLocale();
  return (
    <>
      <Logotype height={desktop ? 32 : 24} />
      <Stack sx={{ gap: "4px", flex: desktop ? "1 1 280px" : 1, minWidth: 0, alignItems: desktop ? "flex-start" : "center" }}>
        {links.length > 0 && (
          <Box component="nav" aria-label={t(STR.legalBarNav)}>
            <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexWrap: "wrap", columnGap: "16px", rowGap: "4px", justifyContent: desktop ? "flex-start" : "center" }}>
              {links.map((l) => {
                const routing = linkComponent && l.to ? { component: linkComponent, to: l.to } : { href: l.href ?? (l.onClick ? undefined : "#"), component: l.href || !l.onClick ? "a" : "button" };
                return (
                  // display:flex: sin esto el line-box del <li> sumaba 3 px por fila (21 en vez de 18).
                  <Box component="li" key={l.label} sx={{ display: "flex" }}>
                    <Link {...routing} onClick={l.onClick} sx={{ ...tx(12, 18), letterSpacing: "0.2px", fontWeight: 400 }}>{l.label}</Link>
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}
        {companyInfo.length > 0 && (
          <Typography sx={{ ...tx(12, 18), letterSpacing: "0.2px", color: tokens.text.secondary }}>
            {companyInfo.map((d, i) => (
              <React.Fragment key={i}>{i > 0 && " · "}<Box component="span" sx={{ whiteSpace: "nowrap" }}>{d}</Box></React.Fragment>
            ))}
          </Typography>
        )}
      </Stack>
    </>
  );
};

// Footer Minimal (Figma: Footer, Variant=Minimal; 2026-10-27): footer legal
// para páginas de conversión, sin columnas, redes ni tiendas: la franja legal
// y los logos legales a la derecha. Mobile: todo en columna y centrado.
// Fondo background-default, borde superior border-subtle, padding vertical 24.
const MinimalFooter = ({ desktop, links, companyInfo, showLegalLogos = true, linkComponent }) => (
  <Box
    component="footer"
    sx={{
      width: "100%", boxSizing: "border-box", background: tokens.background.default, borderTop: `1px solid ${tokens.border.subtle}`,
      py: "24px", px: desktop ? "40px" : "16px",
      display: "flex", flexDirection: desktop ? "row" : "column", flexWrap: desktop ? "wrap" : "nowrap", alignItems: "center", gap: desktop ? "32px" : "16px", textAlign: desktop ? "left" : "center",
    }}
  >
    <LegalBar desktop={desktop} links={links} companyInfo={companyInfo} linkComponent={linkComponent} />
    {showLegalLogos && <AALegalLogos />}
  </Box>
);

/**
 * AAFooter — sin props muestra el contenido del master. En un sitio real:
 * @prop {"desktop"|"mobile"|"auto"} breakpoint  "auto" cambia en 900px
 * @prop {{title: string, links: {label: string, href?: string, to?: string, onClick?: Function, external?: boolean}[]}[]} columns
 *        reemplaza las columnas de texto (Alquiler Argentina / Secciones / Legales)
 * @prop {{brand: "instagram"|"youtube"|"linkedin"|"whatsapp", href: string}[]|false} social
 * @prop {{googlePlay?: string, appStore?: string}|false} stores  links de las tiendas
 * @prop {string} socialTitle · downloadTitle · copyright  textos (ej. voseo del proyecto)
 * @prop {boolean} showLegalLogos  Data Fiscal, CACE y PDP
 * @prop {React.ElementType} linkComponent  para links internos con `to`
 * @prop {"full"|"minimal"} variant  minimal: footer legal para conversión
 * @prop {{label: string, href?: string, to?: string, onClick?: Function}[]} links  links de la franja legal (full y minimal)
 * @prop {string[]} companyInfo  datos de la empresa (©, razón social, CUIT, domicilio), se unen con " · "
 */
export const AAFooter = ({
  breakpoint = "desktop", variant = "full", columns, social, stores, socialTitle, downloadTitle, copyright,
  showLegalLogos = true, linkComponent, links, companyInfo,
}) => {
  const tx = useTextSize();
  const { t } = useLocale();
  const wide = useMediaQuery("(min-width:900px)");
  const desktop = breakpoint === "auto" ? wide : breakpoint === "desktop";
  // Franja legal: links y datos de la empresa (por defecto los del DS; con
  // `copyright` y sin `companyInfo`, se usa el copyright como único dato).
  const legalLinks = links ?? t(STR.legalBarLinks).map((label) => ({ label }));
  const info = companyInfo ?? (copyright ? [copyright] : t(STR.companyInfo));
  if (variant === "minimal") return <MinimalFooter desktop={desktop} links={legalLinks} companyInfo={info} showLegalLogos={showLegalLogos} linkComponent={linkComponent} />;
  const cols = columns ?? [
    { title: t(STR.aa), links: t(STR.aaLinks).map((label) => ({ label })) },
    { title: t(STR.sections), links: t(STR.sectionLinks).map((label) => ({ label })) },
    { title: t(STR.legal), links: t(STR.legalLinks).map((label) => ({ label })) },
  ];
  const socials = social === false ? [] : social ?? Object.keys(SOCIAL).map((brand) => ({ brand, href: SOCIAL[brand].href }));
  const storeLinks = stores === false ? null : { googlePlay: stores?.googlePlay, appStore: stores?.appStore };
  return (
    <Box
      component="footer"
      sx={{
        width: "100%", boxSizing: "border-box",
        background: tokens.background.default, borderTop: `1px solid ${tokens.border.default}`,
        p: "40px", display: "flex", flexDirection: "column", gap: "40px",
      }}
    >
      <Box sx={{ display: "flex", flexDirection: desktop ? "row" : "column", flexWrap: "wrap", justifyContent: desktop ? "center" : "flex-start", gap: "40px" }}>
        {cols.map((c) => (
          <Column key={c.title} title={c.title}>
            {c.links.map((l) => (
              <LinkItem key={l.label} href={l.href} to={l.to} onClick={l.onClick} external={l.external} linkComponent={linkComponent}>{l.label}</LinkItem>
            ))}
          </Column>
        ))}
        {socials.length > 0 && (
          <Column title={socialTitle ?? t(STR.follow)}>
            {socials.map(({ brand, href }) => (
              <LinkItem key={brand} href={href ?? SOCIAL[brand].href} external icon={<AASocialIcon brand={brand} size={20} />}>{SOCIAL[brand].label}</LinkItem>
            ))}
          </Column>
        )}
        {storeLinks && (
          <Stack sx={{ gap: "12px" }}>
            <Typography component="h2" sx={{ ...tx(12, 16), fontWeight: 600, letterSpacing: "0.3px", color: tokens.text.primary }}>{downloadTitle ?? t(STR.download)}</Typography>
            <Stack direction={desktop ? "column" : "row"} sx={{ gap: "12px", alignItems: "flex-start" }}>
              <AAStoreBadge brand="googlePlay" href={storeLinks.googlePlay} />
              <AAStoreBadge brand="appStore" href={storeLinks.appStore} />
            </Stack>
          </Stack>
        )}
      </Box>
      {showLegalLogos && (
        <Stack direction="row" sx={{ gap: "40px", justifyContent: "center", alignItems: "center", flexWrap: "wrap" }}>
          <img src={dataFiscalLogo} height={40} width={29} alt={t(STR.dataFiscal)} />
          <img src={caceLogo} height={40} width={80} alt={t(STR.cace)} />
          <img src={pdpLogo} height={40} width={80} alt={t(STR.pdp)} />
        </Stack>
      )}
      {/* Franja legal al pie (2026-10-27): reemplaza la línea de copyright. */}
      <Box sx={{ borderTop: `1px solid ${tokens.border.subtle}`, pt: "20px", display: "flex", flexDirection: desktop ? "row" : "column", flexWrap: desktop ? "wrap" : "nowrap", alignItems: "center", gap: desktop ? "32px" : "16px", textAlign: desktop ? "left" : "center" }}>
        <LegalBar desktop={desktop} links={legalLinks} companyInfo={info} linkComponent={linkComponent} />
      </Box>
    </Box>
  );
};
