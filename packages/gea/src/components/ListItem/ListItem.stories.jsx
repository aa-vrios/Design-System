// Historias de Storybook. El componente vive en ./ListItem.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Box, Stack } from "@mui/material";
import { ContentCopyOutlined } from "@mui/icons-material";
import { figmaLinkMarkdown } from "../../figma";
import { AAModal } from "../Modal/Modal";
import { AAListItem } from "./ListItem";

export default {
  title: "Data display/List Item",
  component: AAListItem,
  tags: ["autodocs"],
  excludeStories: ["AAListItem"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1678:184")}

Fila resumida de un ítem que se edita en otro lado (normalmente en un \`AAModal\`): título, resumen, estado y acciones. \`status\`: "complete" (Editar), "incomplete" (Completar) o "error" (Corregir + \`errorText\` debajo). En una lista, envolver en \`role="list"\` y pasar \`role="listitem"\` a cada uno; con muchas filas, dar \`maxHeight\` y \`overflow: auto\` al contenedor.`,
      },
    },
  },
};

export const MasterVariants = () => (
  <Stack spacing={4}>
    {["desktop", "mobile"].map((bp) => (
      <Stack key={bp} role="list" spacing={1.5} sx={{ width: bp === "desktop" ? 720 : 343, maxWidth: "100%" }}>
        <AAListItem role="listitem" breakpoint={bp} title="Lorem ipsum" summary="Lorem · ipsum · dolor sit" status="complete" onAction={() => {}} onRemove={() => {}} />
        <AAListItem role="listitem" breakpoint={bp} title="Lorem ipsum" summary="Lorem · ipsum · dolor sit" status="incomplete" onAction={() => {}} onRemove={() => {}} />
        <AAListItem role="listitem" breakpoint={bp} title="Lorem ipsum" summary="Lorem · ipsum · dolor sit" status="error" errorText="Lorem ipsum dolor sit amet" onAction={() => {}} onRemove={() => {}} />
      </Stack>
    ))}
  </Stack>
);
MasterVariants.storyName = "Master variants — Status × Breakpoint";

// Patrón: lista con scroll interno y edición en un Modal.
export const ListWithModal = () => {
  const [items, setItems] = useState([1, 2, 3, 4, 5].map((n) => ({ id: n, title: `Lorem ipsum ${n}`, status: n % 2 ? "complete" : "incomplete" })));
  const [editing, setEditing] = useState(null);
  return (
    <>
      <Box role="list" sx={{ width: 720, maxWidth: "100%", maxHeight: 300, overflowY: "auto", display: "flex", flexDirection: "column", gap: 1.5 }}>
        {items.map((it) => (
          <AAListItem key={it.id} role="listitem" title={it.title} summary="Lorem · ipsum · dolor sit" status={it.status}
            onAction={() => setEditing(it)} onRemove={() => setItems((s) => s.filter((x) => x.id !== it.id))} />
        ))}
      </Box>
      <AAModal open={Boolean(editing)} onClose={() => setEditing(null)} headerTitle={editing?.title ?? ""} bodyTitle="Lorem ipsum"
        primaryLabel="Lorem ipsum" secondaryLabel="Dolor" onSecondary={() => setEditing(null)}
        onPrimary={() => { setItems((s) => s.map((x) => (x.id === editing.id ? { ...x, status: "complete" } : x))); setEditing(null); }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </AAModal>
    </>
  );
};
ListWithModal.storyName = "Lista con scroll y edición en Modal";

// 1.28.1: acciones extra entre la principal y Quitar (con ícono: Icon Button
// con tooltip; sin ícono: Button Tertiary).
export const ExtraActions = () => (
  <Stack spacing={1.5} sx={{ width: 720, maxWidth: "100%" }}>
    <AAListItem title="Cabaña" summary="2 ambientes · 4 huéspedes" onAction={() => {}} onRemove={() => {}}
      actions={[{ label: "Duplicar", icon: ContentCopyOutlined, onClick: () => {} }]} />
    <AAListItem title="Departamento" summary="1 ambiente · 2 huéspedes" status="incomplete" onAction={() => {}} onRemove={() => {}}
      actions={[{ label: "Duplicar", onClick: () => {} }]} />
    <Box sx={{ width: 343 }}>
      <AAListItem breakpoint="mobile" title="Cabaña" summary="2 ambientes · 4 huéspedes" onAction={() => {}} onRemove={() => {}}
        actions={[{ label: "Duplicar", icon: ContentCopyOutlined, onClick: () => {} }]} />
    </Box>
  </Stack>
);
ExtraActions.storyName = "Acciones extra (Duplicar)";

// actionSize="auto" (1.28.5): la acción con el tamaño del breakpoint (Large
// en desktop, Medium en mobile).
export const ActionSizeAuto = () => (
  <Stack spacing={2} sx={{ width: 720, maxWidth: "100%" }}>
    <AAListItem title="Lorem ipsum" summary="Lorem ipsum dolor sit amet" status="incomplete" actionSize="auto" onAction={() => {}} onRemove={() => {}} />
    <Box sx={{ width: 343, maxWidth: "100%" }}>
      <AAListItem title="Lorem ipsum" summary="Lorem ipsum dolor sit amet" status="error" errorText="Lorem ipsum" breakpoint="mobile" actionSize="auto" onAction={() => {}} onRemove={() => {}} />
    </Box>
  </Stack>
);
ActionSizeAuto.storyName = "Acción del tamaño del breakpoint (actionSize)";
