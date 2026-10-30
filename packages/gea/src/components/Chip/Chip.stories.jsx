// Historias de Storybook. El componente vive en ./Chip.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import CheckRounded from "@mui/icons-material/CheckRounded";
import { Chip, Stack, Typography, Box, Avatar } from "@mui/material";
import {
  Home, Star,
  MoveToInbox, Check, CheckCircle, Block, FlightLand, Timer, ExpandMore,
} from "@mui/icons-material";
import FreeCancellation from "../../lib/icons/FreeCancellation";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";
import photoAndrea from "../../assets/avatars/andrea.png";

import {
  TONES,
  SIZES,
  AAChip,
  STATUS_SPEC,
  AAStatusChip,
} from "./Chip";

export default {
  title: "Data Display/Chip",
  tags: ["autodocs"],
  excludeStories: ["AAChip", "AAStatusChip", "STATUS_SPEC"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("16:1899") } } },
  argTypes: {
    tone: { control: "select", options: TONES },
    variant: { control: "select", options: ["solid", "filled", "outline", "outlineSoft", "ghost"] },
    size: { control: "select", options: ["small", "medium", "large", "xlarge"] },
    disabled: { control: "boolean" },
    dot: { control: "boolean" },
  },
  args: { tone: "primary", variant: "filled", size: "medium", disabled: false, dot: false },
};

const CHIP_STR = {
  moreFilters: { es: "Más filtros", en: "More filters" },
  sizes: { es: "Tamaños", en: "Sizes" },
  active: { es: "Activo", en: "Active" },
  pool: { es: "Piscina", en: "Pool" },
  favorite: { es: "Favorito", en: "Favorite" },
  assignedTo: { es: "Andrea Fernández", en: "Andrea Fernández" },
};

export const Variants = () => {
  const { t } = useLocale();
  return (
    <Stack direction="row" spacing={6}>
      {["solid", "filled", "outline", "outlineSoft", "ghost"].map((variant) => (
        <Stack key={variant} spacing={1.5} sx={{ alignItems: "flex-start" }}>
          <Typography variant="overline" sx={{ color: "text.secondary" }}>{variant}</Typography>
          {TONES.map((tone) => <AAChip key={tone} tone={tone} variant={variant} />)}
          <AAChip disabled variant={variant} />
        </Stack>
      ))}
      <Stack spacing={1.5} sx={{ alignItems: "flex-start" }}>
        <Typography variant="overline" sx={{ color: "text.secondary" }}>{t(CHIP_STR.sizes)}</Typography>
        {Object.keys(SIZES).map((size) => <AAChip key={size} size={size} />)}
      </Stack>
    </Stack>
  );
};
Variants.storyName = "Variantes (9 tonos × 3 estilos)";

// Slot "Dot" — oculto en las 81 variantes del master pero presente en el
// árbol de cada una: opción real del componente, alternativa al ícono.
export const WithDot = () => {
  const { t } = useLocale();
  return (
    <Stack direction="row" spacing={1.5}>
      {["primary", "success", "warning", "error"].map((tone) => (
        <AAChip key={tone} tone={tone} dot label={t(CHIP_STR.active)} />
      ))}
    </Stack>
  );
};
WithDot.storyName = "Slot opcional — dot";

// Slot "Avatar" — mismo hallazgo que Dot: oculto por defecto en el árbol
// pero nestea una instancia real de Avatar Photos (715:605), no un ícono
// genérico. Antes AAChip no exponía forma de pasar un avatar (solo `icon`).
export const WithAvatar = () => (
  <Stack direction="row" spacing={1.5}>
    {["small", "medium", "large"].map((size) => (
      <AAChip key={size} size={size} variant="outline" label={CHIP_STR.assignedTo.es} avatar={<Avatar src={photoAndrea} alt="Andrea" />} />
    ))}
  </Stack>
);
WithAvatar.storyName = "Slot opcional — avatar";

export const Playground = ({ hasLeadingIcon, hasTrailingIcon, isRemovable, ...args }) => (
  <AAChip
    {...args}
    icon={hasLeadingIcon ? <Home sx={{ fontSize: 16 }} /> : undefined}
    trailingIcon={hasTrailingIcon ? ExpandMore : undefined}
    onDelete={isRemovable ? () => {} : undefined}
  />
);
Playground.argTypes = {
  hasLeadingIcon: { control: "boolean" },
  hasTrailingIcon: { control: "boolean" },
  isRemovable: { control: "boolean" },
};
Playground.args = { hasLeadingIcon: false, hasTrailingIcon: false, isRemovable: false };

export const FilterChips = () => {
  const { t } = useLocale();
  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
      <AAChip icon={<Home sx={{ fontSize: 16 }} />} label="Palermo" onDelete={() => {}} />
      <AAChip tone="warning" icon={<Star sx={{ fontSize: 16 }} />} label={t(CHIP_STR.favorite)} />
      <AAChip tone="neutral" variant="outline" label={t(CHIP_STR.pool)} onDelete={() => {}} />
      <AAChip tone="neutral" variant="outline" label="WiFi" onDelete={() => {}} />
      <AAChip tone="primary" variant="outline" label={t(CHIP_STR.moreFilters)} trailingIcon={ExpandMore} />
    </Stack>
  );
};
FilterChips.storyName = "Filtros de búsqueda";

// Chips seleccionables (clickable): sin seleccionar = Outline Soft,
// seleccionado = Filled con check. Hover y pressed suben un escalón dentro
// del tono; el ✓ toma el color del texto.
export const Selectable = () => {
  const options = ["Wifi", "Pileta", "Cochera", "Mascotas", "Parrilla"];
  const [value, setValue] = useState(["Pileta"]);
  const toggle = (o) => setValue((v) => (v.includes(o) ? v.filter((x) => x !== o) : [...v, o]));
  return (
    <Box role="group" aria-label="Comodidades" sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
      {options.map((o) => {
        const on = value.includes(o);
        return (
          <AAChip key={o} label={o} tone="primary" variant={on ? "solid" : "outlineSoft"} clickable role="checkbox" aria-checked={on}
            onClick={() => toggle(o)} icon={on ? <CheckRounded /> : undefined} />
        );
      })}
    </Box>
  );
};
Selectable.storyName = "Seleccionables (clickable)";

export const SolicitudesChip = () => (
  <Stack spacing={2}>
    {["medium", "small"].map((size) => (
      <Stack key={size} direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: "wrap", alignItems: "center" }}>
        {Object.keys(STATUS_SPEC).map((status) => (
          <AAStatusChip key={status} status={status} size={size} />
        ))}
      </Stack>
    ))}
  </Stack>
);
SolicitudesChip.storyName = "Chips de solicitudes";

// Deshabilitado: no se puede tocar ni enfocar aunque tenga onClick.
export const DisabledClickable = () => {
  const [n, setN] = useState(0);
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
      <AAChip label="Activo" variant="outlineSoft" clickable onClick={() => setN((x) => x + 1)} />
      <AAChip label="Deshabilitado" variant="outlineSoft" clickable disabled onClick={() => setN((x) => x + 1)} />
      <Typography variant="caption" color="text.secondary" data-testid="clicks">Clicks: {n}</Typography>
    </Stack>
  );
};
DisabledClickable.storyName = "Deshabilitado con onClick";

// Seleccionado (solid + ✓) en los tres tamaños: ícono a 8/8/10 del borde y
// a 4 del texto, como el master 16:1899.
export const SelectedSizes = () => (
  <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
    {["small", "medium", "large"].map((size) => (
      <AAChip key={size} size={size} variant="solid" label="Wifi" clickable icon={<CheckRounded />} />
    ))}
  </Stack>
);
SelectedSizes.storyName = "Seleccionado con ícono — S / M / L";