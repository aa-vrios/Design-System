// Historias de Storybook. El componente vive en ./AutosaveStatus.jsx (es lo
// que exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Box, Stack } from "@mui/material";
import { figmaLinkMarkdown } from "../../figma";
import { AAAutosaveStatus } from "./AutosaveStatus";

export default {
  title: "Feedback/Autosave Status",
  component: AAAutosaveStatus,
  tags: ["autodocs"],
  excludeStories: ["AAAutosaveStatus"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1670:60")}

Estado del guardado automático de un formulario largo (role="status"). Con el mouse o el foco, el tooltip dice cuándo se guardó (\`savedAt\`, se recalcula solo). \`compact\` deja solo el ícono (mobile): el texto queda para lectores de pantalla y en el tooltip. En Error, \`onRetry\` muestra "Reintentar".`,
      },
    },
  },
  args: { status: "saved", compact: false },
  argTypes: { status: { control: "inline-radio", options: ["saved", "saving", "error", "offline"] } },
};

export const Playground = { render: (args) => <AAAutosaveStatus {...args} savedAt={new Date(Date.now() - 5 * 60000)} onRetry={() => {}} /> };

export const MasterVariants = () => (
  <Stack spacing={3}>
    {[false, true].map((compact) => (
      <Box key={String(compact)} sx={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {["saved", "saving", "error", "offline"].map((s) => <AAAutosaveStatus key={s} status={s} compact={compact} onRetry={() => {}} />)}
      </Box>
    ))}
  </Stack>
);
MasterVariants.storyName = "Master variants — Status × Compact";

export const Simulated = () => {
  const [state, setState] = useState({ status: "saved", savedAt: new Date() });
  const save = () => { setState((s) => ({ ...s, status: "saving" })); setTimeout(() => setState({ status: Math.random() < 0.3 ? "error" : "saved", savedAt: new Date() }), 1200); };
  return (
    <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
      <AAAutosaveStatus {...state} onRetry={save} />
      <button type="button" onClick={save}>Lorem ipsum</button>
    </Stack>
  );
};
Simulated.storyName = "Simulación de guardado";
