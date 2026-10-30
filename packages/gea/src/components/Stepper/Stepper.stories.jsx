// Historias de Storybook. El componente vive en ./Stepper.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Stack, Button } from "@mui/material";
import { figmaLinkMarkdown } from "../../figma";
import { AAStepper } from "./Stepper";

export default {
  title: "Navigation/Stepper",
  component: AAStepper,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Barra de pasos de un formulario largo: un paso por barra, con el actual parcialmente lleno. " + figmaLinkMarkdown("1432:8058") } } },
};

const STEPS = [{ label: "Lorem ipsum" }, { label: "Dolor sit amet" }, { label: "Consectetur adipiscing" }];

export const Desktop = () => <AAStepper steps={STEPS} current={1} progress={55} sx={{ width: 720 }} />;
Desktop.storyName = "Desktop";

export const DesktopWithSummary = () => <AAStepper steps={STEPS} current={1} progress={55} summary sx={{ width: 720 }} />;
DesktopWithSummary.storyName = "Desktop con resumen";

export const Mobile = () => <AAStepper steps={STEPS} current={1} progress={55} breakpoint="mobile" sx={{ width: 358 }} />;
Mobile.storyName = "Mobile";

export const MobileLongLabel = () => (
  <AAStepper breakpoint="mobile" summary current={0} progress={20} sx={{ width: 358 }}
    steps={[{ label: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor" }, ...STEPS.slice(1)]} />
);
MobileLongLabel.storyName = "Mobile con nombre largo (2 líneas)";

export const States = () => (
  <Stack spacing={4} sx={{ width: 720 }}>
    <AAStepper steps={STEPS} current={0} progress={0} />
    <AAStepper steps={STEPS} current={1} progress={50} />
    <AAStepper steps={STEPS} current={2} progress={100} />
  </Stack>
);
States.storyName = "Estados (inicio, en curso, completo)";

export const Interactive = () => {
  const [current, setCurrent] = useState(0);
  return (
    <Stack spacing={3} sx={{ width: 720 }}>
      <AAStepper steps={STEPS} current={current} progress={50} summary />
      <Stack direction="row" spacing={1}>
        <Button variant="secondary" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>Anterior</Button>
        <Button variant="contained" disabled={current === STEPS.length - 1} onClick={() => setCurrent((c) => c + 1)}>Siguiente</Button>
      </Stack>
    </Stack>
  );
};
Interactive.storyName = "Interactivo";
