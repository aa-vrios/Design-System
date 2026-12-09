// Historias de Storybook. El componente vive en ./ScrollArea.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import { AAScrollArea } from "./ScrollArea";
import { AADescriptionList } from "../DescriptionList/DescriptionList";
import { AAPhotoAlbum } from "../PhotoAlbum/PhotoAlbum";
import { photos } from "../../assets/photos";

export default {
  title: "Foundation/Scroll Area",
  component: AAScrollArea,
  tags: ["autodocs"],
  excludeStories: ["AAScrollArea"],
  parameters: {
    docs: {
      description: {
        component: "Caja con scroll interno que avisa que hay más contenido: degradé arriba y abajo cuando hay contenido oculto de ese lado y, con `moreLabel`, un \"Ver N más\" debajo (N = elementos de `itemSelector` que no se ven enteros). Lo usan `AAPhotoAlbum` y `AADescriptionList` cuando tienen `maxHeight`.",
      },
    },
  },
};

const rows = Array.from({ length: 12 }, (_, i) => i + 1);

export const Default = () => (
  <Box sx={{ width: 343, maxWidth: "100%", border: "1px solid", borderColor: "divider", borderRadius: 2, p: 2, bgcolor: "background.paper" }}>
    <AAScrollArea maxHeight={200} itemSelector="[data-item]" moreLabel>
      <Stack spacing={1}>
        {rows.map((n) => <Typography key={n} data-item>Lorem ipsum dolor {n}</Typography>)}
      </Stack>
    </AAScrollArea>
  </Box>
);

export const InComponents = () => (
  <Stack spacing={4}>
    <AAPhotoAlbum title="Lorem ipsum" width={720} maxHeight={200} moreLabel photos={photos(10).map((p, i) => ({ id: i, src: p.src, alt: p.alt, cover: i === 0 }))} hideUploader />
    <Box sx={{ width: 343, maxWidth: "100%" }}>
      <AADescriptionList aria-label="Lorem ipsum" columns={1} maxHeight={200} moreLabel items={rows.slice(0, 8).map((n) => ({ key: n, title: `Lorem ${n}`, value: "Lorem ipsum dolor", onClick: () => {} }))} />
    </Box>
  </Stack>
);
InComponents.storyName = "En Photo Album y Description List (maxHeight)";
