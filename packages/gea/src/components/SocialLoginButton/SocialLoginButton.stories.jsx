// Historias de Storybook. El componente vive en ./SocialLoginButton.jsx (es
// lo que exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Stack, Box } from "@mui/material";
import { AASocialLoginButton } from "./SocialLoginButton";

export default {
  title: "Actions/Social Login Button",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Botón de inicio de sesión con Google (o Facebook, `provider=\"facebook\"`) según su guía de marca: fondo, borde y texto fijos en claro y oscuro, y el logo a color. Tamaños Medium (40) y Large (52)." } } },
};

export const Sizes = () => (
  <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
    <AASocialLoginButton size="medium" onClick={() => {}} />
    <AASocialLoginButton size="large" onClick={() => {}} />
  </Stack>
);
Sizes.storyName = "Tamaños";

export const FullWidth = () => (
  <Box sx={{ width: 328 }}>
    <AASocialLoginButton fullWidth size="large" onClick={() => {}} />
  </Box>
);
FullWidth.storyName = "Ancho completo (mobile)";

// provider="facebook" (1.28.8): colores de marca de Meta.
export const Facebook = () => (
  <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
    <AASocialLoginButton provider="facebook" size="medium" onClick={() => {}} />
    <AASocialLoginButton provider="facebook" size="large" onClick={() => {}} />
  </Stack>
);
