// Historias de Storybook. El componente vive en ./FloatingButton.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Stack, Typography } from "@mui/material";
import { useState } from "react";
import { Add } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  ADD_LABEL,
  SIZES,
  ICON_SIZES,
  SHADOW,
  VARIANT,
  AAFab,
} from "./FloatingButton";

export default {
  title: "Actions/Floating Button",
  tags: ["autodocs"],
  excludeStories: ["AAFab"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("36:171") } } },
  argTypes: {
    size: { control: "select", options: Object.keys(SIZES) },
    variant: { control: "select", options: ["primary", "secondary", "ghost"] },
    disabled: { control: "boolean" },
  },
  args: { size: "medium", variant: "primary", disabled: false },
};

export const Variants = () => (
  <Stack spacing={3}>
    {["primary", "secondary", "ghost"].map((v) => (
      <Stack key={v} spacing={1}>
        <Typography variant="overline" sx={{ color: "text.secondary" }}>{v}</Typography>
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          {Object.keys(SIZES).map((s) => <AAFab key={s} size={s} variant={v} />)}
          <AAFab variant={v} disabled />
        </Stack>
      </Stack>
    ))}
  </Stack>
);
Variants.storyName = "Variantes × tamaños";

export const Playground = (args) => <AAFab {...args} />;
