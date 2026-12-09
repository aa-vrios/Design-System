// Historias de Storybook. El componente vive en ./FloatingButton.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import { ContentCopyOutlined, PrintOutlined, ShareOutlined, SaveOutlined, EditOutlined } from "@mui/icons-material";
import { AASpeedDial } from "./SpeedDial";
import { figmaLinkMarkdown } from "../../figma";

import {
  SIZES,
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

const ACCIONES = [
  { key: "copy", icon: ContentCopyOutlined, label: "Copiar" },
  { key: "save", icon: SaveOutlined, label: "Guardar" },
  { key: "print", icon: PrintOutlined, label: "Imprimir" },
  { key: "share", icon: ShareOutlined, label: "Compartir" },
];

// Speed Dial: el Floating Button despliega acciones relacionadas.
export const SpeedDial = () => (
  <Box sx={{ position: "relative", height: 320, display: "flex", alignItems: "flex-end", justifyContent: "flex-end", p: 2 }}>
    <AASpeedDial actions={ACCIONES} ariaLabel="Acciones del documento" />
  </Box>
);
SpeedDial.storyName = "Speed Dial (acciones al abrir)";

export const SpeedDialDirecciones = () => (
  <Stack direction="row" spacing={6} sx={{ alignItems: "center", justifyContent: "center", height: 420 }}>
    {["up", "down", "left", "right"].map((d) => (
      <Stack key={d} spacing={1} sx={{ alignItems: "center" }}>
        <Typography variant="overline" sx={{ color: "text.secondary" }}>{d}</Typography>
        <AASpeedDial direction={d} size="medium" actions={ACCIONES.slice(0, 3)} ariaLabel={`Acciones (${d})`} open />
      </Stack>
    ))}
  </Stack>
);
SpeedDialDirecciones.storyName = "Speed Dial · direcciones";

export const SpeedDialEtiquetas = () => (
  <Box sx={{ height: 320, display: "flex", alignItems: "flex-end", justifyContent: "flex-end", p: 2 }}>
    <AASpeedDial actions={ACCIONES} labels="visible" openIcon={EditOutlined} ariaLabel="Acciones del documento" />
  </Box>
);
SpeedDialEtiquetas.storyName = "Speed Dial · etiquetas visibles (mobile) e ícono al abrir";

// Extended FAB: con texto.
export const Extendido = () => (
  <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
    <AAFab label="Publicar alojamiento" />
    <AAFab label="Ver mapa" variant="secondary" size="medium" icon={EditOutlined} />
    <AAFab label="Filtrar" variant="ghost" size="small" />
  </Stack>
);
Extendido.storyName = "Extendido (con texto)";
