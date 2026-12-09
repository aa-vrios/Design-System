import React from "react";
import { Tooltip } from "@mui/material";
import { Button } from "@mui/material";
import { IconButton } from "@mui/material";
import { Box } from "@mui/material";
import { Stack } from "@mui/material";
import { Typography } from "@mui/material";
import { Info as InfoIcon, Help as HelpIcon, Star as StarIcon } from "@mui/icons-material";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

// Historias con lorem ipsum, nunca copy real (el contenido va como prop en
// cada proyecto). Solo las indicaciones de uso ("Pasa el mouse") se traducen.
const LOREM = (s) => ({ es: s, en: s });
const STR = {
  livingArea: LOREM("Lorem ipsum dolor sit amet"),
  additionalInfo: LOREM("Lorem ipsum dolor"),
  coveredArea: LOREM("Lorem ipsum"),
  livingAreaLong: LOREM("Lorem ipsum dolor sit amet, consectetur adipiscing elit"),
  requiredGuarantee: LOREM("Dolor sit amet"),
  guaranteeOptions: LOREM("Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor"),
  saveToFavorites: LOREM("Lorem ipsum"),
  verifiedProperty: LOREM("Lorem ipsum dolor sit amet"),
  expensesIncluded: LOREM("Lorem ipsum dolor"),
  expensesDetail: LOREM("Consectetur adipiscing elit, sed do eiusmod"),
  expenses: LOREM("Lorem ipsum"),
  hoverMe: { es: "Pasa el mouse", en: "Hover me" },
};

export default {
  title: "Feedback/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("1589:10228") } } },
  argTypes: {
    title:     { control: "text" },
    placement: { control: "select", options: ["top","bottom","left","right","top-start","top-end","bottom-start","bottom-end"] },
    arrow:     { control: "boolean" },
  },
  args: { title: "Lorem ipsum dolor sit amet", placement: "top", arrow: true },
};

// Las 9 variantes del set Tooltip (1589:10228), abiertas y fijas:
// Placement=Top sin flecha (el default del master) y los 8 placements con
// flecha. La flecha mide 10 × 7, sin borde, pegada por fuera del borde.
const MASTER_VARIANTS = [
  { label: "Top (sin flecha)", placement: "top", arrow: false },
  { label: "Top", placement: "top", arrow: true },
  { label: "Top Start", placement: "top-start", arrow: true },
  { label: "Top End", placement: "top-end", arrow: true },
  { label: "Bottom", placement: "bottom", arrow: true },
  { label: "Bottom Start", placement: "bottom-start", arrow: true },
  { label: "Bottom End", placement: "bottom-end", arrow: true },
  { label: "Left", placement: "left", arrow: true },
  { label: "Right", placement: "right", arrow: true },
];

export const MasterVariants = () => (
  <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, 220px)", justifyContent: "center", rowGap: 6, columnGap: 2, py: 6, px: 2, maxWidth: 740 }}>
    {MASTER_VARIANTS.map(({ label, placement, arrow }) => (
      <Box key={label} sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: 96 }}>
        <Tooltip title="Lorem ipsum dolor sit amet" placement={placement} arrow={arrow} open slotProps={{ popper: { disablePortal: true } }}>
          <Button size="small" variant="outlined" sx={{ minWidth: 0 }}>{label}</Button>
        </Tooltip>
      </Box>
    ))}
  </Box>
);
MasterVariants.storyName = "Master variants";

export const Placements = () => {
  const { t } = useLocale();
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 2, p: 4 }}>
      {["top-start","top","top-end","left","","right","bottom-start","bottom","bottom-end"].map((p, i) =>
        p ? (
          <Box key={p} sx={{ display: "flex", justifyContent: "center" }}>
            <Tooltip title={t(STR.additionalInfo)} placement={p} arrow>
              <Button size="small" variant="outlined">{p}</Button>
            </Tooltip>
          </Box>
        ) : (
          <Box key={i} />
        )
      )}
    </Box>
  );
};

export const Playground = ({ placement, arrow }) => {
  const { t } = useLocale();
  return (
    <Box sx={{ display: "flex", justifyContent: "center", p: 6 }}>
      <Tooltip title={t(STR.livingArea)} placement={placement} arrow={arrow}>
        <Button variant="outlined">{t(STR.hoverMe)}</Button>
      </Tooltip>
    </Box>
  );
};

export const WithIcons = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={3}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Typography variant="body2">{t(STR.coveredArea)}</Typography>
        <Tooltip title={t(STR.livingAreaLong)} arrow placement="right">
          <InfoIcon sx={{ fontSize: 16, color: "text.secondary", cursor: "help" }} />
        </Tooltip>
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Typography variant="body2">{t(STR.requiredGuarantee)}</Typography>
        <Tooltip title={t(STR.guaranteeOptions)} arrow placement="right">
          <HelpIcon sx={{ fontSize: 16, color: "text.secondary", cursor: "help" }} />
        </Tooltip>
      </Box>
      <Box sx={{ display: "flex", gap: 1 }}>
        {/* aria-label además del Tooltip: el Tooltip solo agrega
            aria-describedby al abrirse, el NOMBRE accesible del botón (vacío,
            sin esto, porque es solo ícono) sigue haciendo falta aparte. */}
        <Tooltip title={t(STR.saveToFavorites)} arrow>
          <IconButton color="warning" aria-label={t(STR.saveToFavorites)}><StarIcon /></IconButton>
        </Tooltip>
        <Tooltip title={t(STR.verifiedProperty)} arrow>
          <IconButton color="primary" aria-label={t(STR.verifiedProperty)}><InfoIcon /></IconButton>
        </Tooltip>
      </Box>
    </Stack>
  );
};
WithIcons.storyName = "With icons";

export const RichContent = () => {
  const { t } = useLocale();
  return (
    <Box sx={{ display: "flex", gap: 3, justifyContent: "center", p: 4 }}>
      <Tooltip
        title={
          <Box sx={{ p: 0.5 }}>
            <Typography variant="caption" sx={{ display: "block", fontWeight: 700 }}>{t(STR.expensesIncluded)}</Typography>
            <Typography variant="caption" color="inherit">{t(STR.expensesDetail)}</Typography>
          </Box>
        }
        arrow
        placement="bottom"
      >
        <Button variant="contained">{t(STR.expenses)}</Button>
      </Tooltip>
    </Box>
  );
};
RichContent.storyName = "Rich content tooltip";
