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

export const DesktopWithSummary = () => <AAStepper steps={STEPS} current={1} progress={55} summary sx={{ width: 720 }} />;
DesktopWithSummary.storyName = "Desktop con resumen";

export const Mobile = () => <AAStepper steps={STEPS} current={1} progress={55} breakpoint="mobile" sx={{ width: 358 }} />;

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

// Numbered Stepper (master 1666:141): círculo numerado, label y descripción.
const NUMBERED = [
  { label: "Lorem ipsum", description: "Lorem ipsum dolor sit amet" },
  { label: "Lorem ipsum", description: "Lorem ipsum dolor sit amet" },
  { label: "Lorem ipsum", description: "Lorem ipsum dolor sit amet" },
];

export const NumberedHorizontal = () => <AAStepper variant="numbered" steps={NUMBERED} current={1} sx={{ width: 600, maxWidth: "100%" }} />;
NumberedHorizontal.storyName = "Numerado — horizontal";
NumberedHorizontal.parameters = { docs: { description: { story: figmaLinkMarkdown("1666:141") + " `variant=\"numbered\"`: los pasos anteriores a `current` quedan completados y los siguientes pendientes. Cada paso acepta `description`." } } };

export const NumberedVertical = () => <AAStepper variant="numbered" orientation="vertical" steps={NUMBERED} current={1} sx={{ width: 320, maxWidth: "100%" }} />;
NumberedVertical.storyName = "Numerado — vertical";

export const NumberedInteractive = () => {
  const [current, setCurrent] = useState(0);
  return (
    <Stack spacing={3} sx={{ width: 600, maxWidth: "100%" }}>
      <AAStepper variant="numbered" steps={NUMBERED} current={current} />
      <Stack direction="row" spacing={1}>
        <Button variant="secondary" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>Anterior</Button>
        <Button variant="contained" disabled={current === NUMBERED.length} onClick={() => setCurrent((c) => c + 1)}>Siguiente</Button>
      </Stack>
    </Stack>
  );
};
NumberedInteractive.storyName = "Numerado — interactivo";

// Pasos clickeables (1.29.0): volver a un paso hecho, o a cualquiera con nonLinear.
export const Clickeable = () => {
  const [cur, setCur] = useState(2);
  const steps = ["Datos", "Fotos", "Precios", "Publicar"].map((label) => ({ label, description: "Lorem ipsum" }));
  return (
    <Stack spacing={4}>
      <AAStepper variant="numbered" steps={steps} current={cur} onStepClick={setCur} />
      <AAStepper variant="numbered" orientation="vertical" steps={steps} current={cur} onStepClick={setCur} nonLinear />
    </Stack>
  );
};
Clickeable.storyName = "Pasos clickeables (no lineal)";
