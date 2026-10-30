// Historias de Storybook. Link es el de MUI con el override del tema
// (theme.js, MuiLink).
import React from "react";
import { Link, Stack, Typography } from "@mui/material";

export default {
  title: "Actions/Link",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Link de texto del tema: button-primary-hover (700) en reposo, button-primary-active (800) en hover y active, subrayado y foco visible. Se usa `Link` de MUI (o `AALink`) dentro de la app con AAProvider." } } },
};

export const Default = () => <Link href="#">Lorem ipsum dolor</Link>;
Default.storyName = "Default";

export const InText = () => (
  <Typography sx={{ maxWidth: 420 }}>
    Lorem ipsum dolor sit amet, <Link href="#">consectetur adipiscing</Link> elit, sed do eiusmod tempor.
  </Typography>
);
InText.storyName = "Dentro de un texto";

export const AsButton = () => (
  <Stack direction="row" spacing={2}>
    <Link component="button" type="button" onClick={() => {}}>Lorem ipsum</Link>
    <Link href="#" sx={{ fontSize: 12 }}>Dolor sit amet</Link>
  </Stack>
);
AsButton.storyName = "Como botón y en tamaño chico";
