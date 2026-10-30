// Historias de Storybook. El componente vive en ./Divider.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Stack } from "@mui/material";
import { figmaLinkMarkdown } from "../../figma";
import { AADivider } from "./Divider";

export default {
  title: "Foundation/Divider",
  component: AADivider,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Línea divisoria, sola o con un texto en el medio. " + figmaLinkMarkdown("1438:37") } } },
};

export const Plain = () => <Stack sx={{ width: 358 }}><AADivider /></Stack>;
Plain.storyName = "Sin texto";

export const WithLabel = () => <Stack sx={{ width: 358 }}><AADivider label="Lorem" /></Stack>;
WithLabel.storyName = "Con texto";

export const DefaultTone = () => <Stack spacing={3} sx={{ width: 358 }}><AADivider tone="default" /><AADivider tone="default" label="Lorem" /></Stack>;
DefaultTone.storyName = "Tono default (border-default)";
