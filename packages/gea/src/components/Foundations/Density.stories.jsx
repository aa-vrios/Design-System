// Densidad (1.28.5): <AAProvider density="comfortable"> para personas
// mayores. Esta historia muestra los mismos componentes en las dos
// densidades, lado a lado (también se puede cambiar toda la vista con
// "Densidad" en la barra de arriba).
import React, { useState } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import { EditOutlined } from "@mui/icons-material";
import { AAProvider } from "../../lib/AAProvider";
import { AATextField, AAHelperText } from "../TextField/TextField";
import { AAAutocomplete } from "../Autocomplete/Autocomplete";
import { AAQuantityStepper } from "../QuantityStepper/QuantityStepper";
import { AABadge } from "../Badge/Badge";
import { AAChip } from "../Chip/Chip";
import { AAChipGroup } from "../Chip/ChipGroup";
import { AAIconButton } from "../IconButton/IconButton";
import { AATabs } from "../Tab/Tab";
import { AADescriptionList } from "../DescriptionList/DescriptionList";
import { AAListItem } from "../ListItem/ListItem";

export default {
  title: "Foundation/Density",
  parameters: {
    docs: {
      description: {
        component: "`<AAProvider density=\"comfortable\">` (1.28.5), pensado para personas mayores: texto mínimo 14 (helper text, Input Label flotante, badges, chips Small, caption) y de lectura 16 (Body, opciones de Chip Group, valores de Description List); botones de 48 de alto como mínimo (Link e Icon Button conservan su tamaño y suman un área táctil invisible de 48 × 48); Text Field, Autocomplete y Quantity Stepper de 56 en desktop / 48 en mobile. `useAADensity()` devuelve la densidad activa. Sin la prop no cambia nada.",
      },
    },
  },
};

const Sample = () => {
  const [chips, setChips] = useState("a");
  const [tab, setTab] = useState("a");
  const [qty, setQty] = useState(2);
  return (
    <Stack spacing={2.5} sx={{ width: 340 }}>
      <AATextField label="Nombre del alojamiento" placeholder="Ej. Cabañas del Lago" helperText="Lo ven los huéspedes" width="100%" />
      <AAAutocomplete label="Ciudad" options={["Córdoba", "Villa Carlos Paz", "Mendoza"]} sx={{ width: "100%" }} />
      <AAQuantityStepper label="Huéspedes" showLabel labelPosition="floating" value={qty} onChange={setQty} />
      <AAHelperText tone="warning">Revisa la dirección</AAHelperText>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap" }}>
        <AABadge size="small">Nuevo</AABadge>
        <AAChip size="small" label="Wifi" />
        <AAIconButton size="small" variant="tertiary" icon={EditOutlined} aria-label="Editar" />
        <Button variant="link" size="small">Editar</Button>
        <Button variant="contained" size="small">Guardar</Button>
      </Stack>
      <AAChipGroup aria-label="Tipo" value={chips} onChange={setChips} options={[{ value: "a", label: "Casa" }, { value: "b", label: "Depto" }]} />
      <AATabs value={tab} onChange={setTab} size="small" items={[{ value: "a", label: "Fotos" }, { value: "b", label: "Datos" }]} />
      <Typography variant="caption">Caption: texto secundario</Typography>
      <AADescriptionList aria-label="Datos" columns={1} items={[{ key: "a", title: "Ciudad", value: "Córdoba", onClick: () => {} }, { key: "b", title: "CUIT", value: "", status: "incomplete", onClick: () => {} }]} />
      <AAListItem title="Unidad 1" summary="2 ambientes · 4 huéspedes" status="incomplete" onAction={() => {}} onRemove={() => {}} breakpoint="mobile" />
    </Stack>
  );
};

export const SideBySide = () => (
  <Box sx={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "flex-start" }}>
    <Stack spacing={2} data-density="default"><Typography variant="subtitle2">default</Typography><AAProvider baseline={false}><Sample /></AAProvider></Stack>
    <Stack spacing={2}><Typography variant="subtitle2">comfortable</Typography><AAProvider baseline={false} density="comfortable"><Sample /></AAProvider></Stack>
  </Box>
);
SideBySide.storyName = "Default vs Comfortable";
