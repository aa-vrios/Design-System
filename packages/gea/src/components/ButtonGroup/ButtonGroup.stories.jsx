import React, { useState } from "react";
import { Button, Stack } from "@mui/material";
import { ViewListOutlined, GridViewOutlined, MapOutlined, FormatBoldOutlined, FormatItalicOutlined, FormatUnderlinedOutlined } from "@mui/icons-material";
import { AAButtonGroup, AAToggleButtonGroup } from "./ButtonGroup";

export default { title: "Actions/Button Group", component: AAButtonGroup, tags: ["autodocs"],
  parameters: { docs: { description: { component: "Botones relacionados en una pieza (ButtonGroup de MUI) y botones que se prenden y apagan (ToggleButtonGroup). 1.29.0." } } } };

export const Grupos = () => (
  <Stack spacing={3} sx={{ alignItems: "flex-start" }}>
    <AAButtonGroup ariaLabel="Navegar el calendario"><Button>Anterior</Button><Button>Hoy</Button><Button>Siguiente</Button></AAButtonGroup>
    <AAButtonGroup variant="contained" ariaLabel="Acciones"><Button>Guardar</Button><Button>Duplicar</Button><Button>Archivar</Button></AAButtonGroup>
    <AAButtonGroup orientation="vertical" ariaLabel="Ordenar"><Button>Más nuevos</Button><Button>Precio</Button><Button>Puntaje</Button></AAButtonGroup>
  </Stack>
);

export const Toggle = () => {
  const [view, setView] = useState("list");
  const [fmt, setFmt] = useState(["bold"]);
  return (
    <Stack spacing={3} sx={{ alignItems: "flex-start" }}>
      <AAToggleButtonGroup ariaLabel="Vista de resultados" value={view} onChange={(v) => v && setView(v)}
        options={[{ value: "list", label: "Lista", icon: ViewListOutlined }, { value: "grid", label: "Grilla", icon: GridViewOutlined }, { value: "map", label: "Mapa", icon: MapOutlined }]} />
      <AAToggleButtonGroup ariaLabel="Formato del texto" exclusive={false} size="small" value={fmt} onChange={setFmt}
        options={[{ value: "bold", label: "Negrita", icon: FormatBoldOutlined }, { value: "italic", label: "Cursiva", icon: FormatItalicOutlined }, { value: "underline", label: "Subrayado", icon: FormatUnderlinedOutlined }]} />
      <AAToggleButtonGroup ariaLabel="Vista" value={view} onChange={(v) => v && setView(v)}
        options={[{ value: "list", label: "Lista", icon: ViewListOutlined, showLabel: true }, { value: "map", label: "Mapa", icon: MapOutlined, showLabel: true }]} />
    </Stack>
  );
};
Toggle.storyName = "Toggle (íconos)";
