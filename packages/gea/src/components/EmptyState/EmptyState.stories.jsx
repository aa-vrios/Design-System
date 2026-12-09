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

export const InlineNoAction = () => <AAEmptyState title="Lorem ipsum dolor" description={TEXT} sx={{ width: 358 }} />;
InlineNoAction.storyName = "Inline sin acción";

export const Page = () => <AAEmptyState variant="page" title="Lorem ipsum dolor sit" description={TEXT} action={<Button variant="contained" size="large">Button</Button>} />;

export const CustomIcon = () => <AAEmptyState variant="page" tone="secondary" icon={SearchOffOutlined} title="Lorem ipsum dolor sit" description={TEXT} action={<Button variant="secondary" size="large">Button</Button>} />;
CustomIcon.storyName = "Ícono y tono propios";

// Tone=Success (1679:683 / 1679:746): cierre de un flujo con pasos siguientes.
const NEXT = [
  { label: "Lorem ipsum", description: "Lorem ipsum dolor sit amet" },
  { label: "Lorem ipsum", description: "Lorem ipsum dolor sit amet" },
  { label: "Lorem ipsum", description: "Lorem ipsum dolor sit amet" },
];
export const SuccessInline = () => (
  <AAEmptyState variant="success" title="Lorem ipsum dolor sit" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor."
    steps={NEXT} current={1} primaryAction={{ label: "Lorem", onClick: () => {} }} sx={{ width: 358 }} />
);
SuccessInline.storyName = "Éxito — inline con pasos";
export const SuccessPage = () => (
  <AAEmptyState variant="page" tone="success" title="Lorem ipsum dolor sit" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor."
    steps={NEXT} current={1} primaryAction={{ label: "Lorem", onClick: () => {} }} secondaryAction={{ label: "Ipsum", onClick: () => {} }} />
);
SuccessPage.storyName = "Éxito — página con dos acciones";

// Con ilustración (`illustration`): la escena de AAIllustration reemplaza al
// círculo con ícono (160 en Inline, 240 en Page). Figma: Has Illustration.
export const SuccessPageIllustration = () => (
  <AAEmptyState variant="page" tone="success" illustration="success" title="Lorem ipsum dolor sit" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor."
    steps={NEXT} current={1} primaryAction={{ label: "Lorem", onClick: () => {} }} secondaryAction={{ label: "Ipsum", onClick: () => {} }} />
);
SuccessPageIllustration.storyName = "Éxito — página con ilustración";
export const InlineIllustration = () => (
  <AAEmptyState illustration="empty" title="Lorem ipsum dolor" description={TEXT} action={<Button variant="contained" size="medium">Button</Button>} sx={{ width: 358 }} />
);
InlineIllustration.storyName = "Inline con ilustración";
