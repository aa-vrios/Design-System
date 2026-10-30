import React from "react";
import { Switch, FormControlLabel, Stack, Typography } from "@mui/material";
import { useState } from "react";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

// "Off"/"On"/"Disabled off"/"Disabled on" estaban hardcodeados en inglés,
// nunca pasaban por useLocale() — encontrado auditando por qué el toggle
// de idioma no cambiaba todo el texto de esta página. "Small"/"Medium" en
// la fila de Sizes SÍ quedan como están: son nombres técnicos de tamaño
// (mismo criterio que en Button/Badge/Chip), no copy real.
const STR = {
  states: { es: "Estados", en: "States" },
  sizes: { es: "Tamaños", en: "Sizes" },
  off: { es: "Apagado", en: "Off" },
  on: { es: "Encendido", en: "On" },
  disabledOff: { es: "Deshabilitado (apagado)", en: "Disabled off" },
  disabledOn: { es: "Deshabilitado (encendido)", en: "Disabled on" },
};

export default {
  title: "Inputs/Switch",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("224:4662") } } },
  // Sin control de `color`: el master de Figma solo define un Switch en
  // brand teal (knob/track), sin variantes por tono — el theme
  // (MuiSwitch.styleOverrides) fuerza ese color siempre, sin importar el
  // prop `color` de MUI. Tenerlo como control acá invitaba a probar
  // color="error" y no ver ningún cambio (mismo problema que la fila
  // "Colors" que se sacó de States, reportado por Marco).
  argTypes: {
    disabled: { control: "boolean" },
    size:     { control: "select", options: ["small","medium"] },
  },
  args: { disabled: false, size: "medium" },
};

export const States = () => {
  const { t } = useLocale();
  return (
  <Stack spacing={3}>
    <div>
      <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: "block" }}>{t(STR.states)}</Typography>
      <Stack direction="row" spacing={2}>
        <FormControlLabel control={<Switch />}              label={t(STR.off)} />
        <FormControlLabel control={<Switch checked />}      label={t(STR.on)} />
        <FormControlLabel control={<Switch disabled />}     label={t(STR.disabledOff)} />
        <FormControlLabel control={<Switch disabled checked />} label={t(STR.disabledOn)} />
      </Stack>
    </div>
    <div>
      <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: "block" }}>{t(STR.sizes)}</Typography>
      <Stack direction="row" spacing={2}>
        <FormControlLabel control={<Switch checked size="small" />}  label="Small" />
        <FormControlLabel control={<Switch checked size="medium" />} label="Medium" />
      </Stack>
    </div>
  </Stack>
  );
};

export const Playground = (args) => {
  const { t } = useLocale();
  const [on, setOn] = useState(false);
  return (
    <FormControlLabel
      control={<Switch {...args} checked={on} onChange={e => setOn(e.target.checked)} />}
      label={on ? t(STR.on) : t(STR.off)}
    />
  );
};
