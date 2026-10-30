// Historias de Storybook. El componente vive en ./Breadcrumb.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Stack } from "@mui/material";
import { HomeOutlined } from "@mui/icons-material";
import { figmaLinkMarkdown } from "../../figma";
import { AABreadcrumb } from "./Breadcrumb";

export default {
  title: "Navigation/Breadcrumb",
  component: AABreadcrumb,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Ruta de navegación: migas que son links, separadas por chevron, y la página actual al final. Con rutas largas resume los niveles intermedios en \"…\". " + figmaLinkMarkdown("1470:9092") } } },
};

const ITEMS = [
  { label: "Lorem", href: "#", icon: HomeOutlined },
  { label: "Ipsum", href: "#" },
  { label: "Dolor", href: "#" },
  { label: "Sit amet" },
];
const LONG = [...ITEMS.slice(0, 3), { label: "Consectetur", href: "#" }, { label: "Adipiscing", href: "#" }, { label: "Sit amet" }];

export const Medium = () => <AABreadcrumb items={ITEMS} />;
Medium.storyName = "Medium";

export const Small = () => <AABreadcrumb items={ITEMS} size="small" />;
Small.storyName = "Small";

export const Collapsed = () => (
  <Stack spacing={2}>
    <AABreadcrumb items={LONG} />
    <AABreadcrumb items={LONG} size="small" />
  </Stack>
);
Collapsed.storyName = "Colapsado (rutas largas, \"…\" despliega)";

export const ForceCollapsed = () => <AABreadcrumb items={ITEMS} collapsed size="small" />;
ForceCollapsed.storyName = "Colapsado forzado (mobile)";

export const TwoLevels = () => <AABreadcrumb items={[ITEMS[0], { label: "Sit amet" }]} />;
TwoLevels.storyName = "Dos niveles";
