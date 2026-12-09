import React, { useState } from "react";
import { Box } from "@mui/material";
import { FolderOutlined, InsertChartOutlined } from "@mui/icons-material";
import { AATreeView } from "./TreeView";

export default { title: "Data Display/Tree View", component: AATreeView, tags: ["autodocs"],
  parameters: { docs: { description: { component: "Jerarquía que se abre y cierra (Tree View de MUI X). 1.29.0." } } } };

const ITEMS = [
  { id: "ventas", label: "Ventas", icon: FolderOutlined, children: [
    { id: "reservas", label: "Reservas", icon: InsertChartOutlined, count: 4 },
    { id: "conversion", label: "Conversión", icon: InsertChartOutlined, children: [{ id: "mixta", label: "Conversión mixta" }, { id: "web", label: "Conversión web" }] },
  ] },
  { id: "partners", label: "Partners", icon: FolderOutlined, children: [{ id: "altas", label: "Altas", icon: InsertChartOutlined }, { id: "bajas", label: "Bajas", icon: InsertChartOutlined }] },
  { id: "soporte", label: "Soporte", icon: InsertChartOutlined },
];
export const Catalogo = () => {
  const [sel, setSel] = useState("mixta");
  return <Box sx={{ maxWidth: 320 }}><AATreeView items={ITEMS} defaultExpanded={["ventas", "conversion"]} selected={sel} onSelect={setSel} ariaLabel="Catálogo de métricas" /></Box>;
};
Catalogo.storyName = "Catálogo de métricas";
