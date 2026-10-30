// Historias de Storybook. El componente vive en ./SelectableCard.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Box, Stack, Typography, Checkbox, Radio } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  AASelectableCard,
} from "./SelectableCard";

export default {
  title: "Inputs/Selectable Card",
  tags: ["autodocs"],
  excludeStories: ["AASelectableCard"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1025:2392")}

Opción seleccionable de tarjeta completa: toda la superficie es clickeable y el control real (checkbox o radio) sigue siendo un \`<input>\` nativo, así que funciona con teclado (Tab + Espacio) y lectores de pantalla. El foco se muestra como un anillo de 1px separado 4px de la tarjeta. Transición de fondo: 150 ms ease.`,
      },
    },
  },
};

export const AllStates = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={2}>
      {[["default", false], ["hover", false], ["focus", false], ["active", true]].map(([st, c]) => (
        <Stack key={st} spacing={0.5}>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>{st}</Typography>
          <AASelectableCard label={t(STR.sample)} forceState={st} checked={c} />
        </Stack>
      ))}
      <Stack spacing={0.5}>
        <Typography variant="caption" sx={{ color: "text.secondary" }}>error</Typography>
        <AASelectableCard label={t(STR.sample)} error errorText="Lorem ipsum dolor sit amet" id="sc-error" />
      </Stack>
      <Stack spacing={0.5}>
        <Typography variant="caption" sx={{ color: "text.secondary" }}>Is Available = No</Typography>
        <AASelectableCard label={t(STR.sample)} disabled />
      </Stack>
    </Stack>
  );
};
AllStates.storyName = "Todas las variantes: Status × Is Available";

export const Playground = ({ label, checked: initial, disabled, control }) => {
  const [checked, setChecked] = useState(initial);
  React.useEffect(() => setChecked(initial), [initial]);
  return <AASelectableCard label={label} checked={checked} onChange={setChecked} disabled={disabled} control={control} />;
};
Playground.argTypes = {
  label: { control: "text" },
  checked: { control: "boolean" },
  disabled: { control: "boolean" },
  control: { control: "inline-radio", options: ["checkbox", "radio"] },
};
Playground.args = { label: "Morem ipsum dolor sit amet, consectetur adipiscing elit.", checked: false, disabled: false, control: "checkbox" };

// Selección múltiple real: comodidades al publicar un alojamiento.
export const Amenities = () => {
  const { t } = useLocale();
  const items = t(STR.amenities);
  const [sel, setSel] = useState([0, 3]);
  return (
    <Box component="fieldset" sx={{ border: 0, p: 0, m: 0 }}>
      <Typography component="legend" sx={{ fontSize: 16, fontWeight: 700, mb: 1.5 }}>{t(STR.amenitiesTitle)}</Typography>
      <Stack spacing={1.5}>
        {items.map((label, i) => (
          <AASelectableCard
            key={label}
            label={label}
            checked={sel.includes(i)}
            disabled={i === 4}
            onChange={(c) => setSel((s) => (c ? [...s, i] : s.filter((x) => x !== i)))}
          />
        ))}
      </Stack>
      <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1 }} aria-live="polite">
        {sel.length} {t(STR.selectedCount)}
      </Typography>
    </Box>
  );
};
Amenities.storyName = "Selección múltiple (comodidades)";

// Selección única con el estilo Radio del mismo Base Component.
export const CancellationPolicy = () => {
  const { t } = useLocale();
  const [v, setV] = useState(0);
  return (
    <Box component="fieldset" sx={{ border: 0, p: 0, m: 0 }}>
      <Typography component="legend" sx={{ fontSize: 16, fontWeight: 700, mb: 1.5 }}>{t(STR.cancelTitle)}</Typography>
      <Stack spacing={1.5} role="radiogroup">
        {t(STR.cancel).map((label, i) => (
          <AASelectableCard key={label} control="radio" name="cancel" value={i} label={label} checked={v === i} onChange={() => setV(i)} />
        ))}
      </Stack>
    </Box>
  );
};
CancellationPolicy.storyName = "Selección única (radio)";

// Tarjetas de plan: título grande, superficie blanca, contenido libre y error.
export const PlanCards = () => {
  const [plan, setPlan] = React.useState(null);
  const plans = [["clasico", "Clásico", "$65.000/año"], ["destacado", "Destacado", "$130.000/año"]];
  return (
    <Box sx={{ p: 3, background: tokens.background.default, display: "flex", flexDirection: "column", gap: 2, maxWidth: 420 }}>
      {plans.map(([k, name, price]) => (
        <AASelectableCard key={k} id={`plan-${k}`} control="radio" name="plan" labelSize="large" surface width="100%"
          label={name} checked={plan === k} onChange={() => setPlan(k)}
          error={plan === null} errorText={k === "destacado" ? "Elige un plan para continuar." : undefined}>
          <Typography sx={{ fontSize: 14, fontWeight: 700, color: tokens.v["brand-primary"] }}>{price}</Typography>
        </AASelectableCard>
      ))}
    </Box>
  );
};
PlanCards.storyName = "Planes — título grande, superficie y error";
