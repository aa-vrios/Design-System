// Historias de Storybook. El componente vive en ./Accordion.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import MuiAccordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import {
  ExpandMore, Close, HelpOutlineOutlined, HomeOutlined, AttachMoneyOutlined, DescriptionOutlined,
} from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AABadge } from "../Badge/Badge";
import { useState } from "react";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  STATUS,
  AAAccordion,
  MasterContent,
} from "./Accordion";

export default {
  title: "Data Display/Accordion",
  tags: ["autodocs"],
  excludeStories: ["AAAccordion"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("19:1082") } } },
};

// Las 10 variantes del master: estado × cerrado/abierto. "Hover" no se
// fuerza acá — es el estado real al pasar el mouse sobre un Default.
export const Master = () => (
  <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 2, alignItems: "start" }}>
    {["default", "info", "warning", "error"].map((status) => (
      <Stack key={status} spacing={2}>
        <Typography sx={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.4, color: "text.secondary" }}>
          {status === "info" ? "Highlighted (info)" : status}
        </Typography>
        <AAAccordion title="Title" badge="Badge" status={status}>
          <MasterContent />
        </AAAccordion>
        <AAAccordion title="Title" badge="Badge" status={status} defaultExpanded>
          <MasterContent />
        </AAAccordion>
      </Stack>
    ))}
  </Box>
);
Master.storyName = "All variants — Default / Highlighted / Warning / Error × closed / open";

// Breakpoint del Accordion Header: Mobile (el del master) vs Desktop.
export const Breakpoints = () => (
  <Stack spacing={2} sx={{ maxWidth: 360 }}>
    <AAAccordion title="Mobile" badge="Badge" defaultExpanded><MasterContent /></AAAccordion>
    <AAAccordion title="Desktop" badge="Badge" breakpoint="desktop" defaultExpanded><MasterContent /></AAAccordion>
  </Stack>
);
Breakpoints.storyName = "Breakpoint — Mobile / Desktop";

export const Playground = ({ title, badge, status, breakpoint, hasIcon, hasChevron, hasCleanIcon, disabled, defaultExpanded }) => (
  <Box sx={{ maxWidth: 320 }}>
    <AAAccordion
      title={title} badge={badge} status={status} breakpoint={breakpoint} hasIcon={hasIcon} hasChevron={hasChevron}
      onClean={hasCleanIcon ? () => {} : undefined} disabled={disabled} defaultExpanded={defaultExpanded}
    >
      <MasterContent />
    </AAAccordion>
  </Box>
);
Playground.argTypes = {
  title: { control: "text" },
  badge: { control: "text" },
  status: { control: "select", options: ["default", "info", "warning", "error"] },
  breakpoint: { control: "inline-radio", options: ["mobile", "desktop"] },
  hasIcon: { control: "boolean" },
  hasChevron: { control: "boolean" },
  hasCleanIcon: { control: "boolean" },
  disabled: { control: "boolean" },
  defaultExpanded: { control: "boolean" },
};
Playground.args = { title: "Title", badge: "Badge", status: "default", breakpoint: "mobile", hasIcon: true, hasChevron: true, hasCleanIcon: false, disabled: false, defaultExpanded: true };

export const FAQ = () => {
  const { locale } = useLocale();
  const items = STR.faqItems[locale];
  return (
    <Stack spacing={1} sx={{ maxWidth: 480 }}>
      {items.map((item) => (
        <AAAccordion key={item.id} title={item.q}>
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: "left" }}>{item.a}</Typography>
        </AAAccordion>
      ))}
    </Stack>
  );
};
FAQ.storyName = "FAQ accordion";

export const PropertyDetails = () => {
  const { locale, t } = useLocale();
  return (
    <Stack spacing={1} sx={{ maxWidth: 480 }}>
      <AAAccordion icon={HomeOutlined} title={t(STR.propertyFeatures)} defaultExpanded>
        <Stack spacing={0.5} sx={{ textAlign: "left", width: "100%" }}>
          {STR.features[locale].map(([k, v]) => (
            <Box key={k} sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>{k}</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>{v}</Typography>
            </Box>
          ))}
        </Stack>
      </AAAccordion>
      <AAAccordion icon={AttachMoneyOutlined} title={t(STR.costsAndFees)}>
        <Stack spacing={0.5} sx={{ textAlign: "left", width: "100%" }}>
          {STR.costs[locale].map(([k, v]) => (
            <Box key={k} sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>{k}</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>{v}</Typography>
            </Box>
          ))}
        </Stack>
      </AAAccordion>
      <AAAccordion icon={DescriptionOutlined} title={t(STR.requiredDocs)} badge={t(STR.comingSoon)} disabled />
    </Stack>
  );
};
PropertyDetails.storyName = "Property details";

// Estados semánticos en contexto: avisos dentro de una solicitud de reserva
// (warning/error) y un resumen de filtros con "Clean Icon" para limpiarlos.
export const StatusInContext = () => {
  const { t } = useLocale();
  const [filters, setFilters] = useState(true);
  return (
    <Stack spacing={1} sx={{ maxWidth: 480 }}>
      <AAAccordion status="warning" icon={DescriptionOutlined} title={t(STR.pendingDocs)} badge="1">
        <Typography variant="body2" sx={{ textAlign: "left" }}>{t(STR.pendingDocsBody)}</Typography>
      </AAAccordion>
      <AAAccordion status="error" icon={AttachMoneyOutlined} title={t(STR.rejectedPayment)} defaultExpanded>
        <Typography variant="body2" sx={{ textAlign: "left" }}>{t(STR.rejectedPaymentBody)}</Typography>
      </AAAccordion>
      {filters && (
        <AAAccordion status="info" icon={HomeOutlined} title={t(STR.newFilter)} badge="3" onClean={() => setFilters(false)}>
          <Typography variant="body2" sx={{ textAlign: "left" }}>{t(STR.filtersBody)}</Typography>
        </AAAccordion>
      )}
    </Stack>
  );
};
StatusInContext.storyName = "Status in context (warning / error / clean icon)";

// Títulos largos (ej. preguntas frecuentes): wrapTitle permite varias líneas.
export const LongTitle = () => (
  <Stack spacing={1} sx={{ maxWidth: 320 }}>
    <AAAccordion title="¿Qué pasa si mi pago no se puede procesar y ya tengo reservas confirmadas?" wrapTitle>
      <Typography variant="body2" sx={{ textAlign: "left" }}>Te avisamos por correo y puedes reintentar el pago desde el panel.</Typography>
    </AAAccordion>
    <AAAccordion title="¿Qué pasa si mi pago no se puede procesar y ya tengo reservas confirmadas?">
      <Typography variant="body2" sx={{ textAlign: "left" }}>Sin wrapTitle: una línea con puntos suspensivos (master).</Typography>
    </AAAccordion>
  </Stack>
);
LongTitle.storyName = "Título largo (wrapTitle)";
