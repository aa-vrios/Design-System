// Historias de Storybook. El componente vive en ./Logo.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  ISOTYPE_FILLS,
  IsotypeSymbol,
  WordmarkPaths,
  Isotype,
  Logo,
  Logotype,
  STR,
  Variant,
} from "./Logo";

export default {
  title: "Foundation/Logo",
  tags: ["autodocs"],
  excludeStories: ["Isotype", "Logo", "Logotype"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("19:1743") } } },
};

export const AllVariants = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={5}>
      <Variant title="Isotype" description={STR.isotypeDesc}>
        <Isotype height={40} />
      </Variant>
      <Variant title="Logo" description={STR.logoDesc}>
        <Logo height={24} />
      </Variant>
      <Variant title="Logotype" description={STR.logotypeDesc}>
        <Logotype height={40} />
      </Variant>
      <Typography sx={{ fontSize: 12, color: "text.disabled" }}>{t(STR.minSize)}</Typography>
    </Stack>
  );
};
AllVariants.storyName = "Isotype / Logo / Logotype";

export const Colors = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={4}>
      <Typography sx={{ fontSize: 13, color: "text.secondary" }}>{t(STR.colorVariants)}</Typography>
      {["full", "white", "black"].map((color) => (
        <Stack key={color} direction="row" spacing={3} sx={{ alignItems: "center" }}>
          <Typography sx={{ fontSize: 12, color: "text.secondary", width: 60, textTransform: "capitalize" }}>{color}</Typography>
          <Box sx={{ p: 2.5, borderRadius: "8px", border: "1px solid", borderColor: tokens.border.subtle, background: color === "white" ? "#141414" : tokens.background.surface }}>
            <Logotype height={32} color={color} />
          </Box>
        </Stack>
      ))}
    </Stack>
  );
};

export const Orientations = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={4}>
      <Typography sx={{ fontSize: 13, color: "text.secondary" }}>{t(STR.orientations)}</Typography>
      <Stack direction="row" spacing={5} sx={{ alignItems: "flex-start" }}>
        <Stack spacing={1} sx={{ alignItems: "center" }}>
          <Box sx={{ p: 3, borderRadius: "8px", border: "1px solid", borderColor: tokens.border.subtle, background: tokens.background.surface }}>
            <Logotype height={40} orientation="horizontal" />
          </Box>
          <Typography sx={{ fontSize: 11, color: "text.disabled" }}>Horizontal</Typography>
        </Stack>
        <Stack spacing={1} sx={{ alignItems: "center" }}>
          <Box sx={{ p: 3, borderRadius: "8px", border: "1px solid", borderColor: tokens.border.subtle, background: tokens.background.surface }}>
            <Logotype height={40} orientation="vertical" />
          </Box>
          <Typography sx={{ fontSize: 11, color: "text.disabled" }}>Vertical</Typography>
        </Stack>
      </Stack>
    </Stack>
  );
};

export const Sizes = () => (
  // useFlexGap + flexWrap: sin esto, los 4 tamaños (el más grande, 64px de
  // alto, mide ~338px de ancho) sumaban más ancho que el panel disponible
  // en viewports angostos y forzaban scroll horizontal en vez de bajar de
  // línea — mismo patrón ya usado en Button/Chip/Cards para filas de ancho
  // variable.
  <Stack direction="row" spacing={4} useFlexGap sx={{ flexWrap: "wrap", alignItems: "flex-end" }}>
    {[24, 32, 48, 64].map((h) => (
      <Stack key={h} spacing={1} sx={{ alignItems: "center" }}>
        <Logotype height={h} />
        <Typography sx={{ fontSize: 11, color: "text.disabled" }}>{h}px</Typography>
      </Stack>
    ))}
  </Stack>
);
