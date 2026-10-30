// Historias de Storybook. El componente vive en ./FieldLabel.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Box, Stack } from "@mui/material";
import { AutoAwesomeOutlined } from "@mui/icons-material";
import { Button } from "@mui/material";
import { AAChip } from "../Chip/Chip";
import { AATextField } from "../TextField/TextField";
import { AAFieldLabel } from "./FieldLabel";

export default {
  title: "Inputs/Field Label",
  tags: ["autodocs"],
  excludeStories: ["AAFieldLabel"],
  parameters: { docs: { description: { component: "Título de un campo o de un grupo de campos, con el mismo estilo que el label de `labelPlacement=\"top\"` (14/20 SemiBold). Admite asterisco de obligatorio, una acción a la derecha y una descripción." } } },
};

export const Variants = () => (
  <Stack spacing={4} sx={{ maxWidth: 420 }}>
    <Box role="group" aria-labelledby="g-comodidades">
      <AAFieldLabel id="g-comodidades" description="Elige las que tiene tu alojamiento.">Comodidades</AAFieldLabel>
      <Stack direction="row" spacing={1}>
        <AAChip label="Wifi" variant="outlineSoft" clickable />
        <AAChip label="Pileta" variant="outlineSoft" clickable />
      </Stack>
    </Box>
    <Box>
      <AAFieldLabel htmlFor="desc" required action={<Button variant="text" size="small" startIcon={<AutoAwesomeOutlined />}>Escribir con IA</Button>}>
        Descripción
      </AAFieldLabel>
      <AATextField id="desc" multiline rows={3} placeholder="Cuenta qué hace especial a tu alojamiento…" width="100%" />
    </Box>
  </Stack>
);
Variants.storyName = "Grupo, campo y acción";
