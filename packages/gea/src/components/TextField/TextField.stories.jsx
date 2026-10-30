// Historias de Storybook. El componente vive en ./TextField.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { useState } from "react";
import { Stack, Typography, Box, IconButton } from "@mui/material";
import { Close, InfoOutlined, ErrorOutlineOutlined, WarningAmberOutlined, Check, Search, Person } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  VARIANT,
  SIZES,
  LABEL_POS,
  AATextField,
} from "./TextField";

export default {
  title: "Inputs/Text Field",
  tags: ["autodocs"],
  excludeStories: ["AATextField"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("171:76") } } },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "tertiary", "ghost"] },
    size: { control: "select", options: ["small", "medium", "large", "extraLarge"] },
    error: { control: "boolean" },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
  },
  args: { variant: "primary", size: "medium", error: false, disabled: false, required: false },
};

export const AllVariants = () => {
  const { t } = useLocale();
  return (
    <Stack direction="row" spacing={4} useFlexGap sx={{ flexWrap: "wrap" }}>
      {["primary", "secondary", "tertiary", "ghost"].map((variant) => (
        <Stack key={variant} spacing={2}>
          <Typography variant="overline" sx={{ color: "text.secondary" }}>{variant}</Typography>
          <AATextField variant={variant} width={260} label="Label" placeholder={t(STR.writeMe)} />
          <AATextField variant={variant} width={260} label="Label" required placeholder={t(STR.requiredField)} />
          <AATextField variant={variant} width={260} label="Label" error placeholder={t(STR.withError)} helperText={t(STR.fieldRequired)} />
          <AATextField variant={variant} width={260} label="Label" disabled placeholder={t(STR.disabledPh)} />
        </Stack>
      ))}
    </Stack>
  );
};
AllVariants.storyName = "Variantes × estados (editables)";

export const Playground = (args) => <AATextField {...args} label="Label" placeholder="Input" helperText="" />;
Playground.storyName = "Interactivo — escribe y enfoca";

export const WithIcons = () => {
  const { t } = useLocale();
  return (
    <Stack direction="row" spacing={4}>
      <AATextField variant="primary" label={t(STR.search)} placeholder={t(STR.searchProperty)} leadingIcon={Search} width={280} />
      <AATextField variant="primary" label={t(STR.user)} placeholder={t(STR.username)} leadingIcon={Person} clearable width={280} />
    </Stack>
  );
};
WithIcons.storyName = "Con Leading Icon / Close Icon (clearable)";

export const Sizes = () => {
  const { t } = useLocale();
  return (
    <Stack direction="row" spacing={4} sx={{ alignItems: "flex-end" }}>
      {["small", "medium", "large", "extraLarge"].map((size) => (
        <Stack key={size} spacing={1}>
          <Typography variant="overline" sx={{ color: "text.secondary" }}>{size}</Typography>
          <AATextField variant="primary" size={size} width={220} placeholder={t(STR.writeMe)} />
        </Stack>
      ))}
    </Stack>
  );
};
Sizes.storyName = "Tamaños — Small 32 / Medium 40 / Large 52 / Extra Large 60";

export const WithHelperText = () => {
  const { t } = useLocale();
  return (
    <Stack direction="row" spacing={4} useFlexGap sx={{ flexWrap: "wrap" }}>
      <AATextField variant="primary" label={t(STR.email)} placeholder="tu@email.com" helperText={t(STR.emailHelp)} width={280} />
      <AATextField variant="primary" label={t(STR.email)} placeholder="tu@email.com" error helperText={t(STR.emailInvalid)} width={280} />
      <AATextField variant="primary" label={t(STR.password)} placeholder="••••••••" helperTone="warning" helperText={t(STR.weakPassword)} width={280} />
      <AATextField variant="primary" label={t(STR.user)} placeholder={t(STR.username)} helperTone="success" helperText={t(STR.available)} width={280} />
      <AATextField variant="primary" label="Lorem ipsum" placeholder="Dolor sit amet" helperTone="neutral" helperText="Lorem ipsum dolor sit amet" width={280} />
    </Stack>
  );
};
WithHelperText.storyName = "Con Helper Text (info / error / warning / success / neutral)";

// Label siempre visible encima del campo (labelPlacement="top"), como un
// formulario clásico. El default ("floating") es el del master.
export const LabelOnTop = () => (
  <Stack spacing={3} sx={{ maxWidth: 360 }}>
    <AATextField labelPlacement="top" label="Nombre del alojamiento" placeholder="Ej.: Cabañas del Lago" required width="100%" />
    <AATextField labelPlacement="top" label="Teléfono" placeholder="Código de área + número" error helperText="Ingresa un teléfono válido." helperTone="error" width="100%" />
  </Stack>
);
LabelOnTop.storyName = "Label arriba (labelPlacement=top)";

// Varias líneas (crece con el contenido) y prefijo de texto fijo.
export const MultilineAndPrefix = () => (
  <Stack spacing={3} sx={{ maxWidth: 420 }}>
    <AATextField labelPlacement="top" label="Descripción de tu alojamiento" placeholder="Cuenta qué hace especial a tu alojamiento…" multiline rows={4} maxRows={10} width="100%" />
    <AATextField labelPlacement="top" label="Enlace personalizado" prefix="alquilerargentina.com/" placeholder="cabanas-del-lago" width="100%" />
  </Stack>
);
MultilineAndPrefix.storyName = "Varias líneas y prefijo";
