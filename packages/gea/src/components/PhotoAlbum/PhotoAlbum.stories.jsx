// Historias de Storybook. El componente vive en ./PhotoAlbum.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Stack } from "@mui/material";
import { figmaLinkMarkdown } from "../../figma";
import { AAPhotoAlbum } from "./PhotoAlbum";
import { PHOTOS } from "../../assets/photos";

export default {
  title: "Inputs/Photo Album",
  component: AAPhotoAlbum,
  tags: ["autodocs"],
  excludeStories: ["AAPhotoAlbum"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1667:408")}

Álbum de fotos: título con la cantidad, grilla de Photo Thumbnail y File Uploader al pie. Con \`photos\` y los callbacks arma la grilla solo (o pasá tus thumbnails como \`children\`). \`onReorder(from, to)\` activa el reorden arrastrando (drag nativo) y con Mover antes / Mover después; el cambio se anuncia ("Foto movida a la posición 3 de 6"). Para varios álbumes (general + uno por tipología), \`tabs\` recibe las props de \`AATabs\` ({ items, value, onChange }) y el contenido queda como su tabpanel.`,
      },
    },
  },
};

const seed = () => [
  { id: 1, src: PHOTOS[0].src, alt: PHOTOS[0].alt, cover: true },
  { id: 2, src: PHOTOS[1].src, alt: PHOTOS[1].alt },
  { id: 3, src: PHOTOS[3].src, alt: PHOTOS[3].alt, warning: true, warningText: "La foto es vertical: se verá recortada" },
  { id: 4, src: PHOTOS[2].src, alt: PHOTOS[2].alt },
  { id: 5, alt: "Amet", loading: true },
  { id: 6, alt: "Consectetur", error: true },
];

const useAlbum = () => {
  const [photos, setPhotos] = useState(seed);
  return {
    photos,
    count: photos.length,
    onReorder: (from, to) => setPhotos((s) => { const next = [...s]; const [m] = next.splice(from, 1); next.splice(to, 0, m); return next; }),
    onRemove: (p) => setPhotos((s) => s.filter((x) => x.id !== p.id)),
    onSetCover: (p) => setPhotos((s) => s.map((x) => ({ ...x, cover: x.id === p.id }))),
    onSelectChange: (p, checked) => setPhotos((s) => s.map((x) => (x.id === p.id ? { ...x, selected: checked } : x))),
    uploaderProps: { onFiles: (files) => setPhotos((s) => [...s, ...files.map((f, i) => ({ id: `${f.name}-${Date.now()}-${i}`, alt: f.name, src: URL.createObjectURL(f) }))]) },
  };
};

export const Desktop = () => <AAPhotoAlbum title="Lorem ipsum" width={720} {...useAlbum()} />;
export const Mobile = () => <AAPhotoAlbum title="Lorem ipsum" width={343} breakpoint="mobile" {...useAlbum()} />;

export const ErrorState = () => (
  <Stack spacing={3}>
    <AAPhotoAlbum title="Lorem ipsum" width={720} photos={[]} error errorText="Lorem ipsum dolor sit amet" />
    <AAPhotoAlbum title="Lorem ipsum" width={343} breakpoint="mobile" photos={[]} error errorText="Lorem ipsum dolor sit amet" />
  </Stack>
);

// Varios álbumes con AATabs: uno general y uno por tipología.
export const WithTabs = () => {
  const [tab, setTab] = useState("a");
  const album = useAlbum();
  const items = [{ value: "a", label: "Lorem" }, { value: "b", label: "Ipsum" }, { value: "c", label: "Dolor" }];
  return (
    <AAPhotoAlbum
      title="Lorem ipsum"
      width={720}
      tabs={{ items, value: tab, onChange: setTab, ariaLabel: "Lorem ipsum" }}
      {...album}
      photos={tab === "a" ? album.photos : []}
    />
  );
};
WithTabs.storyName = "Con tabs (varios álbumes)";

export const InternalScroll = () => <AAPhotoAlbum title="Lorem ipsum" width={720} maxHeight={200} {...useAlbum()} />;
ErrorState.storyName = "Error";
InternalScroll.storyName = "Con scroll interno (maxHeight)";

// coverLayout="featured" (1.28.4): la portada destacada en 2 × 2. Con "Usar
// como portada" o al reordenar, la nueva portada toma ese lugar.
export const FeaturedCover = () => (
  <Stack spacing={4}>
    <AAPhotoAlbum title="Lorem ipsum" width={720} coverLayout="featured" {...useAlbum()} />
    <AAPhotoAlbum title="Lorem ipsum" width={343} breakpoint="mobile" coverLayout="featured" {...useAlbum()} />
  </Stack>
);
FeaturedCover.storyName = "Portada destacada (coverLayout)";
