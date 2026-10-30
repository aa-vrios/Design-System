// Historias de Storybook. El componente vive en ./EmptyState.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Button } from "@mui/material";
import { SearchOffOutlined } from "@mui/icons-material";
import { figmaLinkMarkdown } from "../../figma";
import { AAEmptyState } from "./EmptyState";

export default {
  title: "Feedback/Empty State",
  component: AAEmptyState,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Estado vacío: ícono en círculo, título, texto y acción opcional. Inline (dentro de una card o sección) o Page (pantalla completa). " + figmaLinkMarkdown("1438:27") } } },
};

const TEXT = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.";

export const Inline = () => <AAEmptyState title="Lorem ipsum dolor" description={TEXT} action={<Button variant="contained" size="medium">Button</Button>} sx={{ width: 358 }} />;
Inline.storyName = "Inline";

export const InlineNoAction = () => <AAEmptyState title="Lorem ipsum dolor" description={TEXT} sx={{ width: 358 }} />;
InlineNoAction.storyName = "Inline sin acción";

export const Page = () => <AAEmptyState variant="page" title="Lorem ipsum dolor sit" description={TEXT} action={<Button variant="contained" size="large">Button</Button>} />;
Page.storyName = "Page";

export const CustomIcon = () => <AAEmptyState variant="page" tone="secondary" icon={SearchOffOutlined} title="Lorem ipsum dolor sit" description={TEXT} action={<Button variant="secondary" size="large">Button</Button>} />;
CustomIcon.storyName = "Ícono y tono propios";
