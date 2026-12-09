// Historias de Storybook. El componente vive en ./QuantityStepper.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { AATextField } from "../TextField/TextField";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  AAQuantityStepper,
} from "./QuantityStepper";

export default {
  title: "Inputs/Quantity Stepper",
  tags: ["autodocs"],
  excludeStories: ["AAQuantityStepper"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1014:657")}

Selector numérico con botones − / + (instancias reales de Icon Button Soft). El valor es un \`role="spinbutton"\` operable con flechas, Home y End; cada botón se deshabilita al llegar a \`min\`/\`max\`.`,
      },
    },
  },
};

export const States = () => (
  <Stack direction="row" spacing={3} sx={{ alignItems: "center" }}>
    <AAQuantityStepper defaultValue={1} />
    <AAQuantityStepper defaultValue={1} disabled />
  </Stack>
);
States.storyName = "Default / Is Disabled = Yes";

export const Playground = ({ min, max, disabled }) => <AAQuantityStepper defaultValue={1} min={min} max={max} disabled={disabled} />;
Playground.argTypes = {
  min: { control: { type: "number" } },
  max: { control: { type: "number" } },
  disabled: { control: "boolean" },
};
Playground.args = { min: 0, max: 10, disabled: false };

// Uso real: selector de huéspedes de una reserva (límites por fila, una
// fila deshabilitada y el total en vivo).
export const GuestPicker = () => {
  const { t } = useLocale();
  const rows = t(STR.rows);
  const [vals, setVals] = useState([2, 0, 0, 0]);
  const limits = [[1, 8], [0, 6], [0, 3], [0, 0]];
  return (
    <Box sx={{ width: 360, maxWidth: "100%", border: `1px solid ${tokens.border.default}`, borderRadius: "12px", p: 2 }}>
      <Typography sx={{ fontSize: 16, fontWeight: 700, mb: 1 }}>{t(STR.guests)}</Typography>
      <Stack divider={<Box sx={{ borderTop: `1px solid ${tokens.border.subtle}` }} />}>
        {rows.map(([title, sub], i) => (
          <Stack key={title} direction="row" sx={{ alignItems: "center", justifyContent: "space-between", py: 1.5 }}>
            <Box>
              <Typography sx={{ fontSize: 14, fontWeight: 600 }}>{title}</Typography>
              <Typography sx={{ fontSize: 12, color: "text.secondary" }}>{sub}</Typography>
            </Box>
            <AAQuantityStepper
              label={title}
              value={vals[i]}
              min={limits[i][0]}
              max={limits[i][1]}
              disabled={i === 3}
              onChange={(n) => setVals((v) => v.map((x, j) => (j === i ? n : x)))}
            />
          </Stack>
        ))}
      </Stack>
      <Typography variant="caption" aria-live="polite" sx={{ color: "text.secondary" }}>
        {t(STR.total)}: {vals.reduce((a, b) => a + b, 0)} · {t(STR.max)} 8
      </Typography>
    </Box>
  );
};
GuestPicker.storyName = "Selector de huéspedes";

// En un formulario: label visible (arriba o a la izquierda), obligatorio,
// error y texto de ayuda.
export const InForm = () => {
  const [rooms, setRooms] = useState(0);
  return (
    <Stack spacing={3} sx={{ maxWidth: 420 }}>
      <AAQuantityStepper id="units" label="Cantidad de unidades" showLabel labelPosition="start" fullWidth defaultValue={1} min={1} helperText="Se pide una sola vez." />
      <AAQuantityStepper id="rooms" label="Dormitorios" showLabel required value={rooms} onChange={setRooms}
        error={rooms === 0} helperText={rooms === 0 ? "Indica al menos 1 dormitorio." : undefined} />
    </Stack>
  );
};
InForm.storyName = "En formulario — label, obligatorio, error y ayuda";

// helperTone: el texto de ayuda con el tono de AATextField (neutral por default).
export const HelperTones = () => (
  <Stack spacing={3}>
    {["neutral", "info", "warning", "success"].map((tone) => (
      <AAQuantityStepper key={tone} label="Lorem ipsum" showLabel defaultValue={1} helperText="Lorem ipsum dolor sit amet." helperTone={tone} />
    ))}
  </Stack>
);
HelperTones.storyName = "Tonos del texto de ayuda (helperTone)";

// Label flotante (master "Has Input Label"): mismo label que el Text Field,
// para que los dos queden alineados en una fila de formulario.
export const FloatingLabel = () => (
  <Stack direction="row" spacing={2} sx={{ alignItems: "flex-end", pt: 2 }}>
    <AATextField label="Localidad del alojamiento" required placeholder="Ej: Villa Carlos Paz" width={280} />
    <AAQuantityStepper id="units-floating" label="Unidades" showLabel labelPosition="floating" required defaultValue={1} min={1} />
    <AAQuantityStepper id="units-floating-error" label="Unidades" showLabel labelPosition="floating" required defaultValue={0} min={0} error />
    <AAQuantityStepper id="units-floating-disabled" label="Unidades" showLabel labelPosition="floating" disabled defaultValue={1} />
  </Stack>
);
FloatingLabel.storyName = "Label flotante (junto a un Text Field)";

// Size (2026-10-26): cada tamaño mide lo mismo que el Text Field del mismo
// tamaño, para que no haya desfase en una fila de formulario.
export const Sizes = () => (
  <Stack spacing={2}>
    {["small", "medium", "large", "extraLarge"].map((size) => (
      <Stack key={size} direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <AATextField size={size} placeholder="Lorem ipsum" width={240} />
        <AAQuantityStepper size={size} defaultValue={1} />
        <Typography sx={{ fontSize: 12, color: "text.secondary" }}>{size}</Typography>
      </Stack>
    ))}
  </Stack>
);
Sizes.storyName = "Tamaños (alineados con Text Field)";

// 1.28.1: con un label flotante más largo que el stepper, el stepper se
// ensancha para que el título quede en una línea; con fullWidth ocupa todo
// el ancho y los botones quedan en los extremos.
export const LongLabelAndFullWidth = () => (
  <Stack spacing={3} sx={{ pt: 2, width: 343 }}>
    <AAQuantityStepper id="qs-long" size="small" label="Cantidad de huéspedes adultos" showLabel labelPosition="floating" />
    <AAQuantityStepper id="qs-full-floating" fullWidth label="Huéspedes" showLabel labelPosition="floating" />
    <AAQuantityStepper id="qs-full-top" fullWidth label="Huéspedes" showLabel />
  </Stack>
);
LongLabelAndFullWidth.storyName = "Label largo y ancho completo";
