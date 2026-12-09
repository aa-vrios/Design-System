import React from "react";
import { Box, Stack } from "@mui/material";
import { AASkeleton, AASkeletonGroup } from "./Skeleton";

export default { title: "Feedback/Skeleton", component: AASkeleton, tags: ["autodocs"],
  parameters: { docs: { description: { component: "Lugar reservado con la forma del contenido mientras carga (Skeleton de MUI). 1.29.0." } } } };

export const Variantes = () => (
  <Stack spacing={2} sx={{ maxWidth: 360 }}>
    <AASkeleton variant="text" />
    <AASkeleton variant="text" lines={3} />
    <Stack direction="row" spacing={2}><AASkeleton variant="circular" width={40} /><AASkeleton variant="rectangular" width={120} height={40} /><AASkeleton variant="rounded" width={120} height={40} /></Stack>
    <AASkeleton variant="rounded" height={160} animation="wave" />
  </Stack>
);

export const CardCargando = () => (
  <AASkeletonGroup label="Cargando alojamientos">
    <Box sx={{ display: "flex", gap: "16px", border: 1, borderColor: "divider", borderRadius: "16px", overflow: "hidden", maxWidth: 560 }}>
      <AASkeleton variant="rectangular" width={200} height={192} />
      <Box sx={{ flex: 1, p: 2 }}>
        <AASkeleton variant="text" lineHeight={24} width="70%" />
        <AASkeleton variant="text" width="40%" />
        <Box sx={{ height: 40 }} />
        <AASkeleton variant="text" lines={2} />
        <AASkeleton variant="rounded" height={40} sx={{ mt: 1 }} />
      </Box>
    </Box>
  </AASkeletonGroup>
);
CardCargando.storyName = "Card de resultados cargando";
