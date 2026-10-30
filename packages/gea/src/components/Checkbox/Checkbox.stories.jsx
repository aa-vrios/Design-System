import React from "react";
import { Checkbox, FormControlLabel, FormGroup, Stack, Typography } from "@mui/material";
import { useState } from "react";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

const STR = {
  states: { es: "Estados", en: "States" },
  sizes: { es: "Tamaños", en: "Sizes" },
  checked: { es: "Marcado", en: "Checked" },
  unchecked: { es: "Sin marcar", en: "Unchecked" },
  indeterminate: { es: "Indeterminado", en: "Indeterminate" },
  disabled: { es: "Deshabilitado", en: "Disabled" },
  disabledChecked: { es: "Deshabilitado marcado", en: "Disabled checked" },
  optionLabel: { es: "Etiqueta de opción", en: "Option label" },
};

export default {
  title: "Inputs/Checkbox",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("120:186") } } },
  // Sin control de `color`: MuiCheckbox.styleOverrides fuerza el checked
  // siempre a brand teal sin importar el prop `color` — mismo bug real ya
  // encontrado y sacado en Switch (reportado por Marco) y Radio. La fila
  // "Colors" que probaba esto se sacó de States por el mismo motivo.
  argTypes: {
    disabled: { control: "boolean" },
    size:     { control: "select", options: ["medium","large"] },
  },
  args: { disabled: false, size: "medium" },
};

export const States = () => {
  const { t } = useLocale();
  const [checked, setChecked] = useState([true, false]);

  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: "block" }}>{t(STR.states)}</Typography>
        <FormGroup row>
          <FormControlLabel control={<Checkbox checked />}           label={t(STR.checked)} />
          <FormControlLabel control={<Checkbox />}                   label={t(STR.unchecked)} />
          <FormControlLabel control={<Checkbox indeterminate />}     label={t(STR.indeterminate)} />
          <FormControlLabel control={<Checkbox disabled />}          label={t(STR.disabled)} />
          <FormControlLabel control={<Checkbox checked disabled />}  label={t(STR.disabledChecked)} />
        </FormGroup>
      </div>
      <div>
        <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: "block" }}>{t(STR.sizes)}</Typography>
        <FormGroup row>
          <FormControlLabel control={<Checkbox checked size="medium" />} label="Medium · 20" />
          <FormControlLabel control={<Checkbox checked size="large" />}  label="Large · 24" />
        </FormGroup>
      </div>
    </Stack>
  );
};

export const Playground = (args) => {
  const { t } = useLocale();
  return (
    <FormControlLabel control={<Checkbox {...args} />} label={t(STR.optionLabel)} />
  );
};
