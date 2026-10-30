// Historias de Storybook. El componente vive en ./Badge.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Stack, Typography } from "@mui/material";
import Star from "@mui/icons-material/Star";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  TONES,
  DISABLED_TONE,
  SIZES,
  AABadge,
} from "./Badge";

export default {
  title: "Data Display/Badge",
  tags: ["autodocs"],
  excludeStories: ["AABadge"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("16:2836") } } },
  argTypes: {
    tone: { control: "select", options: TONES },
    variant: { control: "select", options: ["solid", "primary", "secondary", "tertiary", "ghost"] },
    size: { control: "select", options: ["small", "medium", "large"] },
    disabled: { control: "boolean" },
    dot: { control: "boolean" },
  },
  args: { tone: "primary", variant: "primary", size: "medium", disabled: false, dot: false },
};

export const Examples = () => {
  const { t } = useLocale();
  return (
    <Stack direction="row" spacing={6}>
      {["solid", "primary", "secondary", "tertiary", "ghost"].map((variant) => (
        <Stack key={variant} spacing={1} sx={{ alignItems: "flex-start" }}>
          <Typography variant="overline" sx={{ color: "text.secondary" }}>{variant}</Typography>
          {TONES.map((tone) => <AABadge key={tone} tone={tone} variant={variant} />)}
          <AABadge disabled variant={variant} />
        </Stack>
      ))}
      <Stack spacing={1} sx={{ alignItems: "flex-start" }}>
        <Typography variant="overline" sx={{ color: "text.secondary" }}>{t(STR.sizes)}</Typography>
        {Object.keys(SIZES).map((size) => <AABadge key={size} size={size} />)}
      </Stack>
    </Stack>
  );
};
Examples.storyName = "Variantes (9 tonos × 4 estilos)";

// Slots "Dot" e "circle" (ícono) — ocultos en las 108 variantes del master
// de Figma pero presentes en el árbol de cada una: opciones reales del
// componente, no algo agregado a criterio propio.
export const LeadingSlots = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={3}>
      <Stack spacing={1} sx={{ alignItems: "flex-start" }}>
        <Typography variant="overline" sx={{ color: "text.secondary" }}>{t(STR.withDot)}</Typography>
        <Stack direction="row" spacing={1.5}>
          {["primary", "success", "warning", "error"].map((tone) => (
            <AABadge key={tone} tone={tone} dot>Badge</AABadge>
          ))}
        </Stack>
      </Stack>
      <Stack spacing={1} sx={{ alignItems: "flex-start" }}>
        <Typography variant="overline" sx={{ color: "text.secondary" }}>{t(STR.withIcon)}</Typography>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          {["small", "medium", "large"].map((size) => (
            <AABadge key={size} tone="warning" size={size} icon={Star}>{t(STR.featured)}</AABadge>
          ))}
        </Stack>
      </Stack>
    </Stack>
  );
};
LeadingSlots.storyName = "Slots opcionales — dot / icon";

export const Playground = ({ dot, icon, ...args }) => <AABadge {...args} dot={dot} icon={icon ? Star : undefined}>Badge</AABadge>;
Playground.argTypes = { icon: { control: "boolean", name: "icon (Star de ejemplo)" } };
Playground.args = { icon: false };
