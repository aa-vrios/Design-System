import React from "react";
import Tooltip from "@mui/material/Tooltip";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Info as InfoIcon, Help as HelpIcon, Star as StarIcon } from "@mui/icons-material";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

const STR = {
  livingArea: { es: "Superficie habitable del inmueble", en: "Property's livable area" },
  additionalInfo: { es: "Información adicional", en: "Additional information" },
  coveredArea: { es: "Superficie cubierta", en: "Covered area" },
  livingAreaLong: { es: "Superficie habitable del inmueble, sin contar terrazas ni balcones", en: "Property's livable area, not counting terraces or balconies" },
  requiredGuarantee: { es: "Garantía requerida", en: "Required guarantee" },
  guaranteeOptions: { es: "Puedes presentar garantía de propietario, seguros de caución o garantía bancaria", en: "You can provide a landlord guarantee, surety insurance, or a bank guarantee" },
  saveToFavorites: { es: "Guardar en favoritos", en: "Save to favorites" },
  verifiedProperty: { es: "Esta es una propiedad verificada por AA", en: "This property is verified by AA" },
  expensesIncluded: { es: "Expensas incluidas", en: "Fees included" },
  expensesDetail: { es: "Gas, agua y electricidad de partes comunes", en: "Gas, water, and electricity for common areas" },
  expenses: { es: "Expensas", en: "Fees" },
  hoverMe: { es: "Pasa el mouse", en: "Hover me" },
};

export default {
  title: "Feedback/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("498:2844") } } },
  argTypes: {
    title:     { control: "text" },
    placement: { control: "select", options: ["top","bottom","left","right","top-start","top-end","bottom-start","bottom-end"] },
    arrow:     { control: "boolean" },
  },
  args: { title: "Superficie habitable del inmueble", placement: "top", arrow: true },
};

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
