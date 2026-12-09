// Historias de Storybook. El componente vive en ./FileUploader.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { InsertDriveFileOutlined, DeleteOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AAIconButton } from "../IconButton/IconButton";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  AAFileUploader,
} from "./FileUploader";

export default {
  title: "Inputs/File Uploader",
  tags: ["autodocs"],
  excludeStories: ["AAFileUploader"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("995:7323")}

Zona para subir archivos por clic o arrastrando. Es un botón accesible (Enter/Espacio abren el selector nativo) y el estado Hover también se activa al arrastrar un archivo encima. Transición de fondo: 150 ms ease.`,
      },
    },
  },
};

export const AllStates = () => (
  <Stack spacing={2}>
    <AAFileUploader />
    <AAFileUploader forceState="hover" />
    <AAFileUploader disabled />
  </Stack>
);
AllStates.storyName = "All variants — Default / Hover / Disabled";

// Flujo real: fotos de un alojamiento, con validación de formato y lista.
export const PropertyPhotos = () => {
  const { t } = useLocale();
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");
  const add = (list) => {
    const ok = list.filter((f) => /jpe?g$/i.test(f.type) || /\.jpe?g$/i.test(f.name));
    const bad = list.filter((f) => !ok.includes(f));
    setError(bad.length ? `${bad.map((f) => f.name).join(", ")} ${t(STR.rejected)}` : "");
    setFiles((s) => [...s, ...ok]);
  };
  return (
    <Stack spacing={1.5} sx={{ width: 360, maxWidth: "100%" }}>
      <AAFileUploader onFiles={add} accept="image/jpeg,.jpg,.jpeg" />
      {error && <Typography role="alert" sx={{ fontSize: 12, color: tokens.error.main }}>{error}</Typography>}
      {files.length > 0 && (
        <>
          <Typography variant="caption" aria-live="polite" sx={{ color: "text.secondary" }}>{files.length} {t(STR.uploaded)}</Typography>
          <Stack component="ul" spacing={1} sx={{ listStyle: "none", p: 0, m: 0 }}>
            {files.map((f, i) => (
              <Stack component="li" key={`${f.name}-${i}`} direction="row" sx={{ alignItems: "center", gap: 1, p: 1, border: `1px solid ${tokens.border.subtle}`, borderRadius: "8px" }}>
                <InsertDriveFileOutlined sx={{ fontSize: 20, color: tokens.brand.border }} />
                <Typography sx={{ fontSize: 12, flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</Typography>
                <AAIconButton size="small" variant="ghost" icon={DeleteOutlined} aria-label={`${t(STR.remove)} ${f.name}`} onClick={() => setFiles((s) => s.filter((_, j) => j !== i))} />
              </Stack>
            ))}
          </Stack>
        </>
      )}
    </Stack>
  );
};
PropertyPhotos.storyName = "Fotos del alojamiento (con validación)";

// Procesando archivos: spinner en lugar del ícono y la zona bloqueada.
export const Loading = () => <AAFileUploader loading width="100%" aria-label="Fotos de la tipología Cabaña" />;
Loading.storyName = "Cargando (loading)";

export const WithError = () => (
  <AAFileUploader id="fotos" error errorText="Faltan 4 fotos: sube al menos 6." width="100%" />
);
WithError.storyName = "Con error";

// Compacto (1.28.1): una fila de 64 para cuando ya hay archivos arriba (el
// Photo Album lo usa solo cuando tiene fotos).
export const Compact = () => (
  <Stack spacing={2} sx={{ width: 720, maxWidth: "100%" }}>
    <AAFileUploader variant="compact" width="100%" />
    <Box sx={{ width: 343 }}><AAFileUploader variant="compact" width="100%" /></Box>
    <AAFileUploader variant="compact" width="100%" loading />
    <AAFileUploader variant="compact" width="100%" error errorText="Faltan 4 fotos: sube al menos 6." id="compact-error" />
  </Stack>
);
Compact.storyName = "Compacto";
