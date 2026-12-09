import React from "react";
import { Box } from "@mui/material";
import { FileDownloadOutlined, PrintOutlined, ShareOutlined, ContentCopyOutlined } from "@mui/icons-material";
import { AAMenubar } from "./Menubar";

export default { title: "Navigation/Menubar", component: AAMenubar, tags: ["autodocs"],
  parameters: { docs: { description: { component: "Barra de menús de una herramienta (Menubar de MUI). 1.29.0." } } } };

export const Reporte = () => (
  <Box sx={{ minHeight: 260 }}>
    <AAMenubar ariaLabel="Reporte" menus={[
      { key: "archivo", label: "Archivo", items: [{ label: "Duplicar", icon: ContentCopyOutlined }, { label: "Compartir", icon: ShareOutlined }, { label: "Imprimir", icon: PrintOutlined }] },
      { key: "ver", label: "Ver", items: [{ label: "Tabla" }, { label: "Gráfico" }, { label: "Pantalla completa" }] },
      { key: "exportar", label: "Exportar", items: [{ label: "CSV", icon: FileDownloadOutlined }, { label: "PDF", icon: FileDownloadOutlined }] },
    ]} />
  </Box>
);
