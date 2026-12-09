// Historias de Storybook. El componente vive en ./DescriptionList.jsx (es lo
// que exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Stack } from "@mui/material";
import { figmaLinkMarkdown } from "../../figma";
import { AADescriptionList } from "./DescriptionList";

export default {
  title: "Data display/Description List",
  component: AADescriptionList,
  tags: ["autodocs"],
  excludeStories: ["AADescriptionList"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1678:1024")}

Resumen de datos con "Editar" por fila (un \`<dl>\` real). \`items\`: [{ key, title, value, href | to | onClick, actionLabel }]; sin valor muestra "Sin completar". \`columns\`: 1, 2 o "responsive" (2 en desktop, 1 en mobile). Para links del router, \`linkComponent\` (ej. el Link de react-router) y \`to\`.`,
      },
    },
  },
};

const ITEMS = [
  { key: "a", title: "Lorem ipsum", value: "Lorem ipsum dolor sit amet, consectetur adipiscing", onClick: () => {} },
  { key: "b", title: "Dolor sit", value: "Lorem ipsum", onClick: () => {} },
  { key: "c", title: "Amet", value: "", onClick: () => {} },
  { key: "d", title: "Consectetur", value: "Lorem · ipsum · dolor", href: "#d" },
  { key: "e", title: "Adipiscing", value: "Lorem ipsum dolor", onClick: () => {} },
  { key: "f", title: "Elit", value: "Lorem", onClick: () => {} },
];

export const Desktop = () => <Stack sx={{ width: 720, maxWidth: "100%" }}><AADescriptionList aria-label="Lorem ipsum" items={ITEMS} columns={2} /></Stack>;
export const Mobile = () => <Stack sx={{ width: 343, maxWidth: "100%" }}><AADescriptionList aria-label="Lorem ipsum" items={ITEMS} columns={1} /></Stack>;
export const InternalScroll = () => <Stack sx={{ width: 343, maxWidth: "100%" }}><AADescriptionList aria-label="Lorem ipsum" items={ITEMS} columns={1} maxHeight={200} /></Stack>;
InternalScroll.storyName = "Con scroll interno (maxHeight)";

// 1.28.3: con una cantidad impar de filas en 2 columnas, la última línea
// cruza toda la card.
export const OddRows = () => <Stack sx={{ width: 720, maxWidth: "100%" }}><AADescriptionList aria-label="Lorem ipsum" items={ITEMS.slice(0, 5)} columns={2} /></Stack>;
OddRows.storyName = "2 columnas con filas impares";

// status por ítem + summary (1.28.5): lo que falta va en warning, lo que
// tiene error en error, y la acción pasa a "Completar".
export const WithStatus = () => (
  <Stack spacing={3} sx={{ width: 720, maxWidth: "100%" }}>
    <AADescriptionList
      aria-label="Lorem ipsum"
      columns={2}
      summary="Te faltan 3 datos"
      items={[
        { key: "a", title: "Lorem ipsum", value: "Lorem ipsum dolor", onClick: () => {} },
        { key: "b", title: "Dolor sit", value: "", status: "incomplete", onClick: () => {} },
        { key: "c", title: "Amet", value: "", status: "incomplete", onClick: () => {} },
        { key: "d", title: "Consectetur", value: "Lorem 123", status: "error", actionLabel: "Corregir", onClick: () => {} },
      ]}
    />
    <AADescriptionList aria-label="Lorem ipsum" columns={1} summary="Te falta 1 dato" items={[{ key: "a", title: "Lorem ipsum", value: "", status: "incomplete", onClick: () => {} }, { key: "b", title: "Dolor", value: "Lorem", onClick: () => {} }]} />
  </Stack>
);
WithStatus.storyName = "Con estado y resumen (status, summary)";
