// Historias de Storybook. El componente vive en ./FieldList.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Stack } from "@mui/material";
import { figmaLinkMarkdown } from "../../figma";
import { AAFieldList } from "./FieldList";

export default {
  title: "Inputs/Field List",
  component: AAFieldList,
  tags: ["autodocs"],
  excludeStories: ["AAFieldList"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1677:431")}

Varios valores del mismo dato (por ejemplo, teléfonos o correos adicionales), hasta \`max\`. \`value\` es un array de textos y \`onChange\` devuelve el array nuevo. "Agregar otro" se oculta en el máximo. Al agregar, el foco va al campo nuevo; al quitar, al anterior. \`errors\` (un texto por campo) muestra el error debajo de cada uno.`,
      },
    },
  },
};

const Demo = (props) => {
  const [value, setValue] = useState(["", ""]);
  return <AAFieldList label="Lorem ipsum" description="Lorem ipsum dolor sit amet." value={value} onChange={setValue} max={3} fieldProps={{ placeholder: "Lorem ipsum" }} {...props} />;
};

export const Desktop = () => <Stack sx={{ width: 482, maxWidth: "100%" }}><Demo /></Stack>;
export const Mobile = () => <Stack sx={{ width: 343, maxWidth: "100%" }}><Demo breakpoint="mobile" /></Stack>;
export const ErrorState = () => <Stack sx={{ width: 482, maxWidth: "100%" }}><Demo errors={[null, "Lorem ipsum dolor"]} /></Stack>;
ErrorState.storyName = "Error";

// min={0} (1.28.2): para datos opcionales arranca sin campos, solo con el
// botón; al quitar el último el foco vuelve al botón.
export const Optional = () => {
  const [value, setValue] = useState([]);
  return (
    <Stack sx={{ width: 482, maxWidth: "100%" }}>
      <AAFieldList label="Teléfonos adicionales" description="Opcional." value={value} onChange={setValue} min={0} max={3} addFirstLabel="Agregar teléfono" fieldProps={{ placeholder: "Ej: 351 555 1234" }} />
    </Stack>
  );
};
Optional.storyName = "Opcional (min 0, sin campos)";
