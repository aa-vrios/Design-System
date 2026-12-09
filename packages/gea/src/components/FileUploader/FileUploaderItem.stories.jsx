// Historias de Storybook. El componente vive en ./FileUploaderItem.jsx (es lo
// que exporta la librería @alquiler-argentina/gea).
import React, { useEffect, useState } from "react";
import { PHOTOS } from "../../assets/photos";
import { Box, Stack } from "@mui/material";
import { figmaLinkMarkdown } from "../../figma";
import { AAFileUploaderItem } from "./FileUploaderItem";

export default {
  title: "Inputs/File Uploader Item",
  component: AAFileUploaderItem,
  tags: ["autodocs"],
  excludeStories: ["AAFileUploaderItem"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1662:159")}

Un archivo subido con el File Uploader: vista previa (foto o ícono de documento), nombre, estado y acciones. Uploading muestra la Progress Bar y Cancelar; Uploaded, el tamaño, Subir de nuevo y Borrar; Error, el motivo, Reintentar y Borrar. El estado se anuncia con aria-live. Ocupa el ancho del contenedor (\`width\` para fijarlo).`,
      },
    },
  },
  args: { name: "lorem-ipsum-dolor.pdf", type: "document", status: "uploaded", size: 2516582, progress: 40, width: 360 },
  argTypes: {
    type: { control: "inline-radio", options: ["image", "document"] },
    status: { control: "inline-radio", options: ["uploading", "uploaded", "error"] },
    progress: { control: { type: "range", min: 0, max: 100, step: 1 } },
  },
};

export const Playground = {};

// Las 6 variantes del master (Type × State).
export const MasterVariants = () => (
  <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 360px))", gap: 3 }}>
    {["image", "document"].map((type) => ["uploading", "uploaded", "error"].map((status) => (
      <AAFileUploaderItem key={`${type}-${status}`} name={type === "image" ? "cabana-del-bosque.jpg" : "lorem-ipsum-dolor.pdf"} type={type} src={type === "image" && status !== "error" ? PHOTOS[0].src : undefined} alt={PHOTOS[0].alt} status={status} progress={40} size={2516582} />
    )))}
  </Box>
);
MasterVariants.storyName = "Master variants — Type × State";

// Con foto (Type=Image): la miniatura reemplaza el relleno del preview.
export const WithPhoto = () => (
  <Stack spacing={1.5} sx={{ width: 360, maxWidth: "100%" }}>
    <AAFileUploaderItem name="living-comedor.jpg" type="image" src={PHOTOS[1].src} alt={PHOTOS[1].alt} status="uploading" progress={65} />
    <AAFileUploaderItem name="living-comedor.jpg" type="image" src={PHOTOS[1].src} alt={PHOTOS[1].alt} size={1843200} />
  </Stack>
);
WithPhoto.storyName = "Con foto";

// Lista simulada: el progreso avanza solo y se puede cancelar, reintentar o borrar.
export const UploadList = () => {
  const [items, setItems] = useState([
    { id: 1, name: "lorem-ipsum-dolor-sit-amet-consectetur.pdf", type: "document", status: "uploading", progress: 10, size: 3250585 },
    { id: 2, name: "living-comedor.jpg", type: "image", src: PHOTOS[1].src, status: "uploaded", progress: 100, size: 845000 },
    { id: 3, name: "dolor-sit.jpg", type: "image", status: "error", progress: 0, size: 0 },
  ]);
  useEffect(() => {
    const timer = setInterval(() => setItems((s) => s.map((it) => (it.status !== "uploading" ? it
      : it.progress >= 100 ? { ...it, status: "uploaded" } : { ...it, progress: it.progress + 10 }))), 600);
    return () => clearInterval(timer);
  }, []);
  const set = (id, patch) => setItems((s) => s.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  const restart = (id) => set(id, { status: "uploading", progress: 0 });
  return (
    <Stack component="ul" spacing={1.5} sx={{ listStyle: "none", p: 0, m: 0, width: 360, maxWidth: "100%" }}>
      {items.map((it) => (
        <li key={it.id}>
          <AAFileUploaderItem
            {...it}
            onCancel={() => setItems((s) => s.filter((x) => x.id !== it.id))}
            onReplace={() => restart(it.id)}
            onRetry={() => restart(it.id)}
            onRemove={() => setItems((s) => s.filter((x) => x.id !== it.id))}
          />
        </li>
      ))}
    </Stack>
  );
};
UploadList.storyName = "Lista de subidas (interactiva)";
