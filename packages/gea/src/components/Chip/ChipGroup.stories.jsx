// Historias de Storybook. El componente vive en ./ChipGroup.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Stack } from "@mui/material";
import { figmaLinkMarkdown } from "../../figma";
import { AAChipGroup } from "./ChipGroup";

export default {
  title: "Inputs/Chip Group",
  component: AAChipGroup,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Grupo de chips para elegir una opción (radio) o varias (checkbox). Sin elegir: Outline Soft; elegido: Filled con check. En selección única se navega con flechas. " + figmaLinkMarkdown("1438:8931") } } },
};

const OPTIONS = [{ value: "a", label: "Lorem" }, { value: "b", label: "Ipsum dolor" }, { value: "c", label: "Sit amet" }, { value: "d", label: "Consectetur" }];

export const Single = () => {
  const [v, setV] = useState("b");
  return <AAChipGroup aria-label="Lorem ipsum" options={OPTIONS} value={v} onChange={setV} />;
};
Single.storyName = "Selección única";

export const Multiple = () => {
  const [v, setV] = useState(["a", "c"]);
  return <AAChipGroup multiple aria-label="Lorem ipsum" options={OPTIONS} value={v} onChange={setV} />;
};
Multiple.storyName = "Selección múltiple";

export const Sizes = () => (
  <Stack spacing={2}>
    {["small", "medium", "large", "xlarge"].map((size) => <AAChipGroup key={size} size={size} aria-label={size} options={OPTIONS} value="b" onChange={() => {}} />)}
  </Stack>
);
Sizes.storyName = "Tamaños (Small, Medium, Large, XL)";

export const WithError = () => {
  const [v, setV] = useState([]);
  return <AAChipGroup multiple aria-label="Lorem ipsum" options={OPTIONS} value={v} onChange={setV} error={v.length === 0} errorText="Lorem ipsum dolor sit amet" />;
};
WithError.storyName = "Con error";

export const WithDisabled = () => <AAChipGroup aria-label="Lorem ipsum" options={[...OPTIONS.slice(0, 3), { value: "d", label: "Consectetur", disabled: true }]} value="a" onChange={() => {}} />;
WithDisabled.storyName = "Con una opción deshabilitada";
