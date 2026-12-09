// Historias de Storybook. El componente vive en ./AmenityPicker.jsx (es lo
// que exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Stack } from "@mui/material";
import { CircleOutlined } from "@mui/icons-material";
import { figmaLinkMarkdown } from "../../figma";
import { AAAmenityPicker } from "./AmenityPicker";

export default {
  title: "Inputs/Amenity Picker",
  component: AAAmenityPicker,
  tags: ["autodocs"],
  excludeStories: ["AAAmenityPicker"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1669:2046")}

Selector de comodidades: las más elegidas como chips arriba y el resto por categoría en acordeones con el conteo ("2 elegidas" / "8 opciones"). Las opciones de cada categoría también son chips (más fáciles de tocar que los checks y con el mismo estilo que las destacadas). \`value\` es un solo array: una opción destacada que también está en una categoría queda marcada en los dos lugares. Funciona en pantalla y dentro de \`AAModal\`; \`maxHeight\` da scroll interno.`,
      },
    },
  },
};

const opts = (prefix, n) => Array.from({ length: n }, (_, i) => ({ value: `${prefix}${i + 1}`, label: `${prefix} ${i + 1}` }));
const FEATURED = [
  { value: "Lorem1", label: "Lorem" }, { value: "Ipsum2", label: "Ipsum dolor" }, { value: "Sit3", label: "Sit amet" },
  { value: "Cons4", label: "Consectetur" }, { value: "Adip5", label: "Adipiscing" }, { value: "Elit6", label: "Elit sed" },
];
const CATEGORIES = [
  { key: "a", title: "Lorem ipsum", icon: CircleOutlined, options: [FEATURED[0], FEATURED[1], ...opts("Lorem", 6)] },
  { key: "b", title: "Dolor sit amet", icon: CircleOutlined, options: opts("Dolor", 12) },
  { key: "c", title: "Consectetur", icon: CircleOutlined, options: [FEATURED[3], ...opts("Amet", 5)] },
];

const Demo = (props) => {
  const [value, setValue] = useState(["Lorem1", "Ipsum2"]);
  return <AAAmenityPicker featured={FEATURED} categories={CATEGORIES} value={value} onChange={setValue} {...props} />;
};

export const Desktop = () => <Stack sx={{ width: 482, maxWidth: "100%" }}><Demo /></Stack>;
export const Mobile = () => <Stack sx={{ width: 343, maxWidth: "100%" }}><Demo breakpoint="mobile" /></Stack>;
export const ErrorState = () => (
  <Stack spacing={4} sx={{ width: 482, maxWidth: "100%" }}>
    <AAAmenityPicker featured={FEATURED} categories={CATEGORIES} value={[]} error errorText="Lorem ipsum dolor sit amet" />
  </Stack>
);
ErrorState.storyName = "Error";
export const InternalScroll = () => <Stack sx={{ width: 482, maxWidth: "100%" }}><Demo maxHeight={260} /></Stack>;
InternalScroll.storyName = "Con scroll interno (maxHeight)";
