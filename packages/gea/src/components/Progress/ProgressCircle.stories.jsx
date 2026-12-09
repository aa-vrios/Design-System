import React from "react";
import { Stack } from "@mui/material";
import { AAProgressCircle } from "./ProgressCircle";

export default { title: "Feedback/Progress Circle", component: AAProgressCircle, tags: ["autodocs"],
  parameters: { docs: { description: { component: "Avance determinado en un aro (CircularProgress de MUI). Para carga sin porcentaje, AASpinner. 1.29.0." } } } };

export const Tamanos = () => (
  <Stack direction="row" spacing={3} sx={{ alignItems: "center" }}>
    <AAProgressCircle size="small" value={30} label="Subida de fotos" />
    <AAProgressCircle size="medium" value={65} showValue label="Perfil completo" />
    <AAProgressCircle size="large" value={100} showValue tone="success" label="Publicación lista" />
    <AAProgressCircle size="large" value={15} showValue tone="error" label="Documentación" />
  </Stack>
);
Tamanos.storyName = "Tamaños y tonos";
