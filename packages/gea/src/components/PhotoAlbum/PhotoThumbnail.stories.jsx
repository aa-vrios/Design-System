// Historias de Storybook. El componente vive en ./PhotoThumbnail.jsx (es lo
// que exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { figmaLinkMarkdown } from "../../figma";
import { AAPhotoThumbnail } from "./PhotoThumbnail";
import { PHOTOS } from "../../assets/photos";


export default {
  title: "Inputs/Photo Thumbnail",
  component: AAPhotoThumbnail,
  tags: ["autodocs"],
  excludeStories: ["AAPhotoThumbnail"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1664:234")}

Miniatura de una foto subida, para la grilla de un Photo Album. Con hover o foco adentro (en pantallas táctiles, siempre) muestra el checkbox para seleccionar, Quitar y, en Large, Mover antes, Usar como portada, Cambiar y Mover después; en Medium esas cuatro van en el menú "Más acciones". \`actions\` elige cuáles se muestran. Es un \`role="group"\` con el \`alt\` (y "Portada") como nombre; cada acción tiene aria-label y tooltip. Con \`draggable\` se arrastra con el drag nativo de HTML5: el reorden lo maneja el álbum.`,
      },
    },
  },
  args: { src: PHOTOS[0].src, alt: PHOTOS[0].alt, size: "large", cover: false, selected: false, loading: false, error: false, disabled: false },
  argTypes: { size: { control: "inline-radio", options: ["large", "medium"] } },
};

export const Playground = {};

const STATES = [
  ["Default", { cover: true }],
  ["Hover", { forceState: "hover" }],
  ["Selected", { selected: true, cover: true }],
  ["Dragging", { forceState: "dragging", cover: true }],
  ["Uploading", { loading: true }],
  ["Error", { error: true }],
  ["Disabled", { disabled: true, cover: true }],
];

// Las 14 variantes del master (Size × State), sin foto como en Figma.
export const MasterVariants = () => (
  <Stack spacing={3}>
    {["large", "medium"].map((size) => (
      <Box key={size} sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
        {STATES.map(([name, props]) => (
          <Stack key={name} spacing={1}>
            <AAPhotoThumbnail size={size} src={PHOTOS[0].src} alt={PHOTOS[0].alt} {...props} />
            <Typography variant="caption" color="text.secondary">{size} · {name}</Typography>
          </Stack>
        ))}
      </Box>
    ))}
  </Stack>
);
MasterVariants.storyName = "Master variants — Size × State";

export const WithPhoto = () => {
  const [selected, setSelected] = useState(false);
  const [cover, setCover] = useState(true);
  return (
    <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
      <AAPhotoThumbnail src={PHOTOS[0].src} alt={PHOTOS[0].alt} cover={cover} selected={selected} onSelectChange={setSelected} onSetCover={() => setCover(true)} />
      <AAPhotoThumbnail src={PHOTOS[1].src} alt={PHOTOS[1].alt} size="medium" cover={!cover} onSetCover={() => setCover(false)} />
      <AAPhotoThumbnail src={PHOTOS[2].src} alt={PHOTOS[2].alt} error errorText="Lorem ipsum dolor sit amet" />
    </Box>
  );
};
WithPhoto.storyName = "Con foto";

// warning + warningText (1.28.5, Has Warning en Figma): avisa sin bloquear.
// Borde y círculo warning arriba a la derecha con tooltip; las acciones
// siguen (con hover, el ícono se corre a la izquierda de Quitar).
export const Warning = () => (
  <Stack spacing={3}>
    {["large", "medium"].map((size) => (
      <Box key={size} sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
        {[["Default", {}], ["Hover", { forceState: "hover" }], ["Portada", { cover: true }], ["Selected", { selected: true }]].map(([name, props]) => (
          <Stack key={name} spacing={1}>
            <AAPhotoThumbnail size={size} src={PHOTOS[4].src} alt={PHOTOS[4].alt} warning warningText="La foto es vertical: se verá recortada" {...props} />
            <Typography variant="caption" color="text.secondary">{size} · {name}</Typography>
          </Stack>
        ))}
      </Box>
    ))}
  </Stack>
);
Warning.storyName = "Advertencia (warning)";

// Solo Quitar (sin selección ni portada).
export const OnlyRemove = () => <AAPhotoThumbnail src={PHOTOS[3].src} alt={PHOTOS[3].alt} actions={["remove"]} forceState="hover" />;
OnlyRemove.storyName = "Acciones elegidas (solo Quitar)";
