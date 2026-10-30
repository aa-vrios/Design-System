import { AARadio } from "../../lib/AARadio";
import React from "react";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { useState } from "react";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

const STR = {
  option: { es: "Opción", en: "Option" },
  optionA: { es: "Opción A", en: "Option A" },
  optionB: { es: "Opción B", en: "Option B" },
  propertyType: { es: "Tipo de propiedad", en: "Property type" },
  types: {
    es: ["Departamento", "Casa", "PH", "Monoambiente", "Local comercial"],
    en: ["Apartment", "House", "Duplex", "Studio", "Commercial space"],
  },
  states: { es: "Estados", en: "States" },
  sizes: { es: "Tamaños", en: "Sizes" },
  default: { es: "Default", en: "Default" },
  selected: { es: "Seleccionado", en: "Selected" },
  disabled: { es: "Deshabilitado", en: "Disabled" },
  disabledSelected: { es: "Deshabilitado seleccionado", en: "Disabled selected" },
};

export default {
  title: "Inputs/Radio Button",
  component: Radio,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("120:186") } } },
  // Sin control de `color`: MuiRadio.styleOverrides fuerza el checked
  // siempre a brand teal sin importar el prop `color` — mismo bug real ya
  // encontrado y sacado en Switch (reportado por Marco) y Checkbox. La fila
  // "Colors" que probaba esto se sacó de States por el mismo motivo.
  argTypes: {
    size:     { control: "select", options: ["medium", "large"] },
    disabled: { control: "boolean" },
  },
  args: { size: "medium" },
};

export const States = () => {
  const { t } = useLocale();
  return (
  <Stack spacing={3}>
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.4 }}>{t(STR.states)}</Typography>
      <Stack direction="row" spacing={2}>
        <FormControlLabel control={<Radio defaultChecked={false} />} label={t(STR.default)} />
        <FormControlLabel control={<Radio defaultChecked />} label={t(STR.selected)} />
        <FormControlLabel control={<Radio disabled />} label={t(STR.disabled)} />
        <FormControlLabel control={<Radio disabled defaultChecked />} label={t(STR.disabledSelected)} />
      </Stack>
    </Box>
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.4 }}>{t(STR.sizes)}</Typography>
      <Stack direction="row" spacing={2}>
        <FormControlLabel control={<Radio size="medium" defaultChecked />} label="Medium · 20" />
        <FormControlLabel control={<AARadio size="large" defaultChecked />} label="Large · 24" />
      </Stack>
    </Box>
  </Stack>
  );
};

export const Playground = (args) => {
  const { t } = useLocale();
  return (
    <FormControl>
      <FormLabel>{t(STR.option)}</FormLabel>
      <RadioGroup defaultValue="a">
        <FormControlLabel value="a" control={<AARadio {...args} />} label={t(STR.optionA)} />
        <FormControlLabel value="b" control={<AARadio {...args} />} label={t(STR.optionB)} />
      </RadioGroup>
    </FormControl>
  );
};

const PropertyTypeInner = () => {
  const { locale, t } = useLocale();
  const types = STR.types[locale];
  const [val, setVal] = useState(types[0].toLowerCase().replace(/ /g, "-"));
  return (
    <FormControl>
      <FormLabel sx={{ fontWeight: 600, mb: 1 }}>{t(STR.propertyType)}</FormLabel>
      <RadioGroup value={val} onChange={(e) => setVal(e.target.value)}>
        {types.map((type) => (
          <FormControlLabel
            key={type}
            value={type.toLowerCase().replace(/ /g, "-")}
            control={<Radio />}
            label={type}
          />
        ))}
      </RadioGroup>
    </FormControl>
  );
};
export const PropertyType = () => {
  const { locale } = useLocale();
  return <PropertyTypeInner key={locale} />;
};
PropertyType.storyName = "Property type selector";
