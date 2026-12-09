// Historias de Storybook. El componente vive en ./Illustration.jsx (es lo
// que exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Box, Stack, Typography, Button } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { AAIllustration, ILLUSTRATION_NAMES } from "./Illustration";
import { ILLUSTRATION_SCENES } from "./illustrationArt";

export default {
  title: "Foundation/Illustration",
  component: AAIllustration,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          figmaLinkMarkdown("1943:1642") +
          "\n\nEscenas de Humaaans (Pablo Stanley, CC0 1.0), recoloreadas con las variables `illustration-*`: el color principal sigue a `brand-primary` y cambian con el modo claro u oscuro. Son decorativas por defecto; pasa `title` si la imagen aporta información.",
      },
    },
  },
  argTypes: {
    name: { control: "select", options: ILLUSTRATION_NAMES },
    size: { control: { type: "number", min: 80, max: 740, step: 20 } },
    title: { control: "text" },
  },
  args: { name: "success", size: 320 },
};

export const Default = {};

// Todas las escenas con su uso sugerido.
export const AllScenes = () => (
  <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 3 }}>
    {ILLUSTRATION_NAMES.map((n) => (
      <Stack key={n} spacing={1} alignItems="center">
        <AAIllustration name={n} size={220} />
        <Typography variant="body2" sx={{ color: tokens.text.primary, fontWeight: 600 }}>{n}</Typography>
        <Typography variant="caption" sx={{ color: tokens.text.secondary }}>{ILLUSTRATION_SCENES[n].title}</Typography>
      </Stack>
    ))}
  </Box>
);

// Ejemplo de uso en un estado vacío de página.
export const InEmptyPage = () => (
  <Stack spacing={2} alignItems="center" sx={{ textAlign: "center", maxWidth: 400, mx: "auto", py: 4 }}>
    <AAIllustration name="empty" size={240} />
    <Typography variant="h5" component="h2" sx={{ color: tokens.text.primary }}>No encontramos alojamientos</Typography>
    <Typography variant="body2" sx={{ color: tokens.text.secondary }}>Prueba con otras fechas o quita algunos filtros.</Typography>
    <Button variant="contained">Quitar filtros</Button>
  </Stack>
);
