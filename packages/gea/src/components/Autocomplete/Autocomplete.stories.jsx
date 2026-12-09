// Historias de Storybook. El componente vive en ./Autocomplete.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Box } from "@mui/material";
import { Stack } from "@mui/material";
import { Typography } from "@mui/material";
import { AAChip } from "../Chip/Chip";
import {
  HomeOutlined,
  ApartmentOutlined,
  VillaOutlined,
  CottageOutlined,
  StorefrontOutlined,
} from "@mui/icons-material";
import { useState } from "react";
import { figmaLinkMarkdown } from "../../figma";
import { AATextField } from "../TextField/TextField";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  AAAutocomplete,
  BARRIOS,
  TIPOS,
} from "./Autocomplete";

export default {
  title: "Inputs/Autocomplete",
  tags: ["autodocs"],
  excludeStories: ["AAAutocomplete"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("1452:859") } } },
};

export const AllVariants = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={5}>
      {["primary", "secondary", "tertiary", "ghost"].map((variant) => (
        <Box key={variant}>
          <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "text.secondary", mb: 1.5 }}>
            {variant}
          </Typography>
          <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: "wrap", rowGap: 4 }}>
            <Stack spacing={0.5}>
              <Typography sx={{ fontSize: 12, color: "text.disabled" }}>{t(STR.defaultHover)}</Typography>
              <AAAutocomplete variant={variant} label="Label" placeholder="Input" options={BARRIOS} />
            </Stack>
            <Stack spacing={0.5}>
              <Typography sx={{ fontSize: 12, color: "text.disabled" }}>{t(STR.error)}</Typography>
              <AAAutocomplete variant={variant} label="Label" placeholder="Input" options={BARRIOS} error helperText={t(STR.fieldRequired)} />
            </Stack>
            <Stack spacing={0.5}>
              <Typography sx={{ fontSize: 12, color: "text.disabled" }}>{t(STR.disabled)}</Typography>
              <AAAutocomplete variant={variant} label="Label" placeholder="Input" options={BARRIOS} disabled />
            </Stack>
          </Stack>
        </Box>
      ))}
    </Stack>
  );
};
AllVariants.storyName = "All variants";

// Eje Size del master (igual que Text Field): 32 / 40 / 52 / 60.
export const Sizes = () => (
  <Stack spacing={2}>
    {["small", "medium", "large", "extraLarge"].map((size) => (
      <Stack key={size} direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography sx={{ fontSize: 12, color: "text.secondary", width: 80 }}>{size}</Typography>
        {["primary", "secondary", "tertiary", "ghost"].map((variant) => (
          <AAAutocomplete key={variant} variant={variant} size={size} options={BARRIOS} sx={{ width: 220 }} />
        ))}
      </Stack>
    ))}
  </Stack>
);
Sizes.storyName = "Tamaños × variantes";

export const Playground = ({ variant, size, label, placeholder, required, error, disabled, helperText }) => (
  <AAAutocomplete
    variant={variant}
    size={size}
    label={label}
    placeholder={placeholder}
    required={required}
    error={error}
    disabled={disabled}
    helperText={helperText}
    options={BARRIOS}
  />
);
Playground.argTypes = {
  variant: { control: "select", options: ["primary", "secondary", "tertiary", "ghost"] },
  size: { control: "select", options: ["small", "medium", "large", "extraLarge"] },
  label: { control: "text" },
  placeholder: { control: "text" },
  required: { control: "boolean" },
  error: { control: "boolean" },
  disabled: { control: "boolean" },
  helperText: { control: "text" },
};
Playground.args = {
  variant: "primary",
  size: "medium",
  label: "Barrio o zona",
  placeholder: "Ej: Palermo",
  required: false,
  error: false,
  disabled: false,
  helperText: "",
};

export const BasicSearch = () => {
  const { t } = useLocale();
  return <AAAutocomplete variant="primary" label={t(STR.neighborhoodOrArea)} placeholder={t(STR.egPalermo)} options={BARRIOS} />;
};
BasicSearch.storyName = "Basic search";

export const MultiSelect = () => {
  const { t } = useLocale();
  const [value, setValue] = useState([]);
  return (
    <Stack spacing={1}>
      <AAAutocomplete
        variant="secondary"
        label={t(STR.neighborhoodsOfInterest)}
        placeholder={value.length ? "" : t(STR.selectOneOrMore)}
        options={BARRIOS}
        multiple
        value={value}
        onChange={(_, v) => setValue(v)}
        // MUI v9 renombró `renderTags` a `renderValue` (misma firma real,
        // solo cambió el nombre) — bug real encontrado acá: con `renderTags`
        // el prop nunca se reconocía y el Autocomplete caía en su propio
        // Chip default (gris, sizeMedium), silenciosamente, tanto antes
        // como después de este cambio a AAChip. No era un problema del
        // Chip en sí, era el nombre de prop equivocado para esta versión.
        renderValue={(val, getItemProps) =>
          val.map((option, index) => {
            // AAChip real (Chip.stories.jsx) en vez de un MUI Chip suelto.
            const { key, ...itemProps } = getItemProps({ index });
            return <AAChip key={key ?? option} tone="primary" size="small" label={option} {...itemProps} />;
          })
        }
        sx={{ width: 400 }}
      />
      {value.length > 0 && (
        <Typography variant="caption" sx={{ color: "text.secondary" }}>
          {value.length} {value.length > 1 ? t(STR.neighborhoodsSelected) : t(STR.neighborhoodSelected)} {value.length > 1 ? t(STR.selectedPlural) : t(STR.selected)}
        </Typography>
      )}
    </Stack>
  );
};
MultiSelect.storyName = "Multi-select";

export const WithGroups = () => {
  const { t } = useLocale();
  const options = [
    ...TIPOS.map((tp) => ({ group: t(STR.propertyTypeGroup), label: tp })),
    ...BARRIOS.slice(0, 8).map((b) => ({ group: t(STR.neighborhoodGroup), label: b })),
  ];
  return (
    <AAAutocomplete
      variant="primary"
      label={t(STR.searchByTypeOrArea)}
      placeholder={t(STR.typeToSearch)}
      options={options}
      groupBy={(o) => o.group}
      getOptionLabel={(o) => o.label}
      sx={{ width: 360 }}
    />
  );
};
WithGroups.storyName = "With groups";

const TIPO_ICONS = {
  Departamento: ApartmentOutlined,
  Casa: HomeOutlined,
  PH: CottageOutlined,
  Monoambiente: ApartmentOutlined,
  Loft: VillaOutlined,
  "Local comercial": StorefrontOutlined,
  Oficina: ApartmentOutlined,
};

export const WithIcons = () => {
  const { t } = useLocale();
  return (
    <AAAutocomplete
      variant="primary"
      label={t(STR.propertyType)}
      placeholder={t(STR.chooseType)}
      options={TIPOS}
      getOptionIcon={(option) => TIPO_ICONS[option]}
      sx={{ width: 320 }}
    />
  );
};
WithIcons.storyName = "With icons (por opción)";

export const WithCheckboxes = () => {
  const { t } = useLocale();
  const [value, setValue] = useState([]);
  return (
    <Stack spacing={1}>
      <AAAutocomplete
        variant="primary"
        label={t(STR.neighborhoodsOfInterest)}
        placeholder={t(STR.selectOneOrMore)}
        // Sin chips: las opciones elegidas se listan separadas por coma
        // adentro del campo, y el input las corta con "…" si no entran.
        // (`renderValue`, no `renderTags` — ver nota en MultiSelect más
        // arriba; acá importa doblemente: con el nombre viejo, el fix de
        // renderizar startAdornment en multi-select haría aparecer los
        // Chips default de MUI superpuestos con este texto resumen.)
        valueSummary={value.length ? value.join(", ") : undefined}
        options={BARRIOS}
        multiple
        disableCloseOnSelect
        value={value}
        onChange={(_, v) => setValue(v)}
        optionIndicator="checkbox"
        renderValue={() => null}
        sx={{ width: 400 }}
      />
    </Stack>
  );
};
WithCheckboxes.storyName = "With checkboxes (multi-select)";

export const WithRadioButtons = () => {
  const { t } = useLocale();
  const [value, setValue] = useState(null);
  return (
    <AAAutocomplete
      variant="primary"
      label={t(STR.neighborhoodOrArea)}
      placeholder={t(STR.chooseNeighborhood)}
      options={BARRIOS}
      value={value}
      onChange={(_, v) => setValue(v)}
      optionIndicator="radio"
      sx={{ width: 320 }}
    />
  );
};
WithRadioButtons.storyName = "With radio buttons (single-select)";

export const SearchWithState = () => {
  const { t } = useLocale();
  const [inputValue, setInputValue] = useState("");
  const [selected, setSelected] = useState(null);

  return (
    <AAAutocomplete
      variant="primary"
      label={t(STR.searchArea)}
      placeholder={t(STR.enterNeighborhood)}
      options={BARRIOS}
      value={selected}
      onChange={(_, v) => setSelected(v)}
      inputValue={inputValue}
      onInputChange={(_, v) => setInputValue(v)}
      helperText={selected ? `${t(STR.showingPropertiesIn)} ${selected}` : t(STR.enterNeighborhoodToSearch)}
      sx={{ width: 360 }}
    />
  );
};
SearchWithState.storyName = "With helper text";

// Opciones largas en varias líneas (ej. direcciones completas).
export const LongOptions = () => (
  <AAAutocomplete labelPlacement="top" label="Dirección" required wrapOptions sx={{ width: 320 }} open
    options={["Av. de los Lagos 1250, Villa La Angostura, Neuquén, Argentina", "Calle de los Arrayanes 34, San Carlos de Bariloche, Río Negro, Argentina"]} />
);
LongOptions.storyName = "Opciones largas (wrapOptions)";

// Opciones que son objetos sin `label` (ej. resultados de geocoding): el
// texto sale de getOptionLabel, igual en la lista y en el campo.
const PLACES = [
  { id: 1, display_name: "Av. de los Lagos 1250, Villa La Angostura, Neuquén, Argentina" },
  { id: 2, display_name: "Calle de los Arrayanes 34, San Carlos de Bariloche, Río Negro, Argentina" },
  { id: 3, display_name: "Ruta 40 km 2050, El Bolsón, Río Negro, Argentina" },
];
export const ObjectOptionsWithGetOptionLabel = () => (
  <AAAutocomplete
    labelPlacement="top"
    label="Dirección"
    wrapOptions
    freeSolo
    open
    sx={{ width: 320 }}
    options={PLACES}
    getOptionLabel={(o) => (typeof o === "string" ? o : o.display_name)}
    getOptionIcon={() => HomeOutlined}
  />
);
ObjectOptionsWithGetOptionLabel.storyName = "Opciones de objeto con getOptionLabel";

// 1.28.3: el asterisco de obligatorio es rojo, igual que en AATextField,
// para que una fila de campos se vea pareja.
export const RequiredNextToTextField = () => (
  <Stack direction="row" spacing={2} sx={{ pt: 2, flexWrap: "wrap" }}>
    <AAAutocomplete label="Tipo de alojamiento" required options={["Casa", "Departamento", "Cabaña"]} sx={{ width: 240 }} />
    <AAAutocomplete label="Provincia" required options={["Córdoba", "Mendoza"]} sx={{ width: 240 }} />
    <AATextField label="Localidad" required width={240} />
  </Stack>
);
RequiredNextToTextField.storyName = "Obligatorio junto a un Text Field";
