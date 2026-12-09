import React from "react";
import { Accordion as MuiAccordion } from "@mui/material";
import { AccordionSummary } from "@mui/material";
import { AccordionDetails } from "@mui/material";
import { Typography } from "@mui/material";
import { Stack } from "@mui/material";
import { Box } from "@mui/material";
import {
  ExpandMore,
  Close,
  HelpOutlineOutlined,
} from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AABadge } from "../Badge/Badge";
import { useState } from "react";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";

export const STR = {
  faqItems: {
    es: [
      { id: "p1", q: "¿Qué garantías acepta Alquiler Argentina?", a: "Aceptamos garantía de propietario, seguro de caución y garantía bancaria. También contamos con la opción de un mes adicional de depósito." },
      { id: "p2", q: "¿Cómo funciona la reserva de una propiedad?", a: "Completas tu perfil, seleccionas la propiedad y envías una solicitud. El propietario tiene 24hs para aceptar. Una vez aceptada, se te envía el contrato para firmar digitalmente." },
      { id: "p3", q: "¿Puedo cancelar mi reserva?", a: "Sí. Hasta 48hs antes de la fecha de inicio puedes cancelar sin cargo. Pasado ese período aplican las condiciones del propietario." },
      { id: "p4", q: "¿Cómo se realiza el pago?", a: "Los pagos se procesan de forma segura dentro de la plataforma. Aceptamos tarjeta de crédito, débito y transferencia bancaria." },
    ],
    en: [
      { id: "p1", q: "What guarantees does Alquiler Argentina accept?", a: "We accept landlord guarantees, surety insurance, and bank guarantees. We also offer the option of an extra month's deposit." },
      { id: "p2", q: "How does booking a property work?", a: "Complete your profile, select the property, and send a request. The owner has 24 hours to accept. Once accepted, you'll receive the contract to sign digitally." },
      { id: "p3", q: "Can I cancel my booking?", a: "Yes. You can cancel free of charge up to 48 hours before the start date. After that period, the owner's terms apply." },
      { id: "p4", q: "How is payment made?", a: "Payments are processed securely within the platform. We accept credit card, debit card, and bank transfer." },
    ],
  },
  propertyFeatures: { es: "Características del inmueble", en: "Property features" },
  costsAndFees: { es: "Costos y expensas", en: "Costs & fees" },
  requiredDocs: { es: "Documentación requerida", en: "Required documents" },
  comingSoon: { es: "Próximamente", en: "Coming soon" },
  clean: { es: "Limpiar", en: "Clear" },
  pendingDocs: { es: "Documentación pendiente", en: "Pending documents" },
  pendingDocsBody: { es: "Falta subir el recibo de sueldo para completar la solicitud.", en: "Upload your payslip to complete the application." },
  rejectedPayment: { es: "Pago rechazado", en: "Payment declined" },
  rejectedPaymentBody: { es: "La tarjeta fue rechazada. Prueba con otro medio de pago.", en: "Your card was declined. Try another payment method." },
  newFilter: { es: "Filtros aplicados", en: "Applied filters" },
  filtersBody: { es: "3 ambientes · Palermo · Hasta $300.000", en: "3 rooms · Palermo · Up to $300,000" },
  features: {
    es: [["Ambientes", "3"], ["Superficie cubierta", "82 m²"], ["Piso", "4to"], ["Antigüedad", "12 años"], ["Orientación", "Norte"]],
    en: [["Rooms", "3"], ["Covered area", "82 m²"], ["Floor", "4th"], ["Age", "12 years"], ["Orientation", "North"]],
  },
  costs: {
    es: [["Alquiler mensual", "$280.000"], ["Expensas", "$45.000"], ["ABL", "Incluido"]],
    en: [["Monthly rent", "$280,000"], ["HOA fees", "$45,000"], ["Property tax", "Included"]],
  },
};

// Accordion — master del Figma (nodo 19:1082, revisado 2026-10-15): 10
// variantes (Closed Sí/No × Default/Hover/Highlighted/Warning/Error). Header
// = "Base Component _ Accordion Header" (19:1172) con 4 booleanos reales:
// Has Icon, Has Badge, Has Clean Icon (oculto por default) y Has Chevron.
//   Default:     bg=background-default,        border=border-default,    acento=button-outline-text
//   Hover:       bg=background-subtle,         border=border-default,    acento=button-outline-text (solo Default tiene hover)
//   Highlighted: bg=button-ghost-info-hover,   border=chip-info-border,  acento=chip-info-text
//   Warning:     bg=button-ghost-warning-hover,border=chip-warning-border,acento=chip-warning-text
//   Error:       bg=button-ghost-error-hover,  border=chip-error-border, acento=chip-error-text
// Título: estilo Component/Tab/Medium/Bold (14/16, ls 0.2). Íconos leading
// y chevron 16px dentro de una caja de 20; gap del bloque ícono+título 4px.
// El Badge toma el tono del estado (Badge Medium, Filled Soft).
// El contenido expandido tiene su propio patrón: ícono 20 + Title M Bold +
// Caption M Light, ambos en texto primario.
export const STATUS = (t) => ({
  default: { accent: t.v["button-outline-text"], bg: t.background.default, hoverBg: t.background.subtle, border: t.border.default, badgeTone: "primary" },
  info:    { accent: t.chips.info.text,    bg: t.v["button-ghost-info-hover"],    border: t.chips.info.border,    badgeTone: "info" },
  warning: { accent: t.chips.warning.text, bg: t.v["button-ghost-warning-hover"], border: t.chips.warning.border, badgeTone: "warning" },
  error:   { accent: t.chips.error.text,   bg: t.v["button-ghost-error-hover"],   border: t.chips.error.border,   badgeTone: "error" },
});

export const AAAccordion = ({
  icon: Icon = HelpOutlineOutlined,
  title = "Title",
  badge,
  status = "default",
  // alias histórico: highlighted === status "info" (nombre del Figma)
  highlighted = false,
  hasIcon = true,
  hasChevron = true,
  onClean,
  defaultExpanded = false,
  disabled = false,
  // Breakpoint del Accordion Header (base 19:1172). El master del Accordion
  // usa Mobile; Desktop agranda la fila a 24: título 16, ícono 24,
  // chevron 20 y badge Large.
  breakpoint = "mobile",
  // El título del master es de una línea; wrapTitle permite varias (FAQ).
  wrapTitle = false,
  children,
}) => {
  const t = tokens;
  const D = breakpoint === "desktop"
    ? { row: 24, title: 16, lh: "20px", icon: 24, glyph: 24, chevron: 20, badge: "medium" } // 2.0.0: Badge M (24) = el L viejo; el header sigue en 56
    : { row: 20, title: 14, lh: "16px", icon: 20, glyph: 16, chevron: 16, badge: "small" }; // 2.0.0: Badge S (20), texto 12; el header sigue en 52
  const { t: tr } = useLocale();
  const [hover, setHover] = useState(false);
  const s = STATUS(t)[highlighted ? "info" : status] || STATUS(t).default;
  const accent = s.accent;
  const bg = hover && s.hoverBg ? s.hoverBg : s.bg;
  const border = s.border;
  return (
    <Box sx={{ position: "relative" }}>
    {onClean && (
      // "Clean Icon" (Has Clean Icon): botón propio, hermano del summary.
      // Ícono 12px dentro de un área de 24×24 (WCAG 2.5.8), alineado con la
      // fila del título (padding 16 + fila de 20).
      <Box
        component="button"
        type="button"
        aria-label={tr(STR.clean)}
        onClick={onClean}
        sx={{
          position: "absolute", zIndex: 1, top: 15 + (D.row - 24) / 2, right: hasChevron ? 15 + D.row + 4 : 15,
          width: 24, height: 24, p: 0, border: "none", background: "transparent", borderRadius: "4px",
          display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
          "&:hover": { background: "rgba(0,0,0,0.05)" },
          "&:focus-visible": { outline: `2px solid ${accent}` },
        }}
      >
        <Close sx={{ fontSize: 12, color: accent }} />
      </Box>
    )}
    <MuiAccordion
      defaultExpanded={defaultExpanded}
      disabled={disabled}
      disableGutters
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      sx={{
        background: bg,
        border: `1px solid ${border}`,
        borderRadius: `${t.radius.md}px !important`,
        "&:before": { display: "none" },
        // El theme global (MuiAccordion styleOverrides) fuerza
        // borderColor:brand.border en ".Mui-expanded" sin importar la
        // variante — pisaba el borde azul de "highlighted" apenas se
        // expandía (bug real: el borde pasaba de chip-info-border #90CAF9 a
        // brand.border #5EADB4 al abrir el acordeón). Se repite acá el color
        // correcto por instancia para ganarle a esa regla.
        "&.Mui-expanded": { borderColor: border },
        "& .MuiAccordionSummary-root": { padding: "0 15px", minHeight: "auto" },
        // minWidth 0: sin esto el título largo desbordaba la caja en vez de
        // cortarse con "…" (el contenido flex no se achicaba).
        // Master: borde 1px INTERIOR y padding 16 → 52 (mobile) / 56 (desktop).
        // En CSS el borde suma, así que el margen compensa 1px por lado.
        "& .MuiAccordionSummary-content": { margin: "15px 0", minWidth: 0 },
        // accordion-open-gap = 12 entre header y cuerpo (no los 16 del padding)
        "& .MuiAccordionSummary-content.Mui-expanded": { margin: "15px 0 12px" },
        "& .MuiAccordionSummary-expandIconWrapper": { ml: "0px" },
      }}
    >
      <AccordionSummary
        expandIcon={hasChevron ? (
          <Box sx={{ width: D.row, height: D.row, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ExpandMore sx={{ fontSize: D.chevron, color: accent }} />
          </Box>
        ) : null}
      >
        {/* minHeight = fila del master (24 desktop / 20 mobile): sin ícono ni
            chevron el header ya no se achica (56/52 como el master). */}
        <Stack direction="row" sx={{ flex: 1, minWidth: 0, minHeight: D.row, alignItems: "center", justifyContent: "space-between" }}>
          <Stack direction="row" sx={{ flex: 1, minWidth: 0, alignItems: "center", gap: "4px" }}>
            {hasIcon && (
              <Box sx={{ width: D.icon, height: D.icon, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon sx={{ fontSize: D.glyph, color: accent }} />
              </Box>
            )}
            <Typography
              sx={{
                fontWeight: 700, fontSize: D.title, lineHeight: D.lh, letterSpacing: "0.2px", color: accent,
                minWidth: 0, ...(wrapTitle ? { overflowWrap: "anywhere" } : { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }),
              }}
            >
              {title}
            </Typography>
          </Stack>
          {badge && (
            <AABadge tone={s.badgeTone} variant="primary" size={D.badge}>
              {badge}
            </AABadge>
          )}
          {/* Espacio reservado para el Clean Icon, que se dibuja FUERA del
              summary (ver abajo) para no anidar un control dentro del
              botón del header (WCAG 4.1.2 / axe nested-interactive). */}
          {onClean && <Box sx={{ width: 24, flexShrink: 0 }} />}
        </Stack>
      </AccordionSummary>
      {children && (
        // accordion-open-padding = 16 a los lados y abajo; el gap de 12 con el
        // header lo pone el margin del summary expandido (arriba).
        <AccordionDetails sx={{ padding: "0 15px 15px", display: "flex", flexDirection: "column", gap: "12px" }}>
          {children}
        </AccordionDetails>
      )}
    </MuiAccordion>
    </Box>
  );
};

// El contenido expandido del master: ícono grande + heading bold + subtítulo
// — ambos en texto primario (no gris), tal como está en el Figma.
export const MasterContent = ({ icon: Icon = HelpOutlineOutlined, heading = "Use your content here", subtitle = "Use your content here" }) => {
  const tx = useTextSize(); // comfortable (1.28.7): texto mínimo 14/20.
  return (
  // Section=Body del Accordion Header (19:1141): padding 12, gap 4, ícono 20.
  <Stack sx={{ width: "100%", alignItems: "center", textAlign: "center", p: "12px", gap: "4px" }}>
    <Icon sx={{ fontSize: 20, color: tokens.text.primary }} />
    <Typography sx={{ fontWeight: 700, fontSize: 18, lineHeight: "24px", color: tokens.text.primary }}>{heading}</Typography>
    <Typography sx={{ fontWeight: 300, ...tx(12, 16), letterSpacing: "0.3px", color: tokens.text.primary }}>{subtitle}</Typography>
  </Stack>
  );
};
