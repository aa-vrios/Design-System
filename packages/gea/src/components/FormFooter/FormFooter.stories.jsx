// Historias de Storybook. El componente vive en ./FormFooter.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Box } from "@mui/material";
import { figmaLinkMarkdown } from "../../figma";
import { AAFormFooter } from "./FormFooter";

export default {
  title: "Navigation/Form Footer",
  component: AAFormFooter,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Pie fijo de formulario con Cancelar, Anterior y Siguiente, y un aviso opcional. En las historias va con position=\"static\"; en una app queda fijo abajo (default). " + figmaLinkMarkdown("1433:78") } } },
};

const noop = () => {};
const Frame = ({ w, children }) => <Box sx={{ width: w, maxWidth: "100%" }}>{children}</Box>;
const NOTICE = { title: "Lorem ipsum dolor", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." };

export const Desktop = () => <Frame w={1000}><AAFormFooter position="static" onCancel={noop} onBack={noop} onNext={noop} /></Frame>;
Desktop.storyName = "Desktop";

export const Mobile = () => <Frame w={390}><AAFormFooter position="static" breakpoint="mobile" onCancel={noop} onBack={noop} onNext={noop} /></Frame>;
Mobile.storyName = "Mobile";

export const FirstStep = () => <Frame w={1000}><AAFormFooter position="static" onCancel={noop} onNext={noop} /></Frame>;
FirstStep.storyName = "Primer paso (sin Anterior)";

export const BackDisabled = () => <Frame w={1000}><AAFormFooter position="static" onCancel={noop} onBack={noop} backDisabled onNext={noop} /></Frame>;
BackDisabled.storyName = "Anterior deshabilitado";

export const Loading = () => <Frame w={1000}><AAFormFooter position="static" onCancel={noop} onBack={noop} onNext={noop} nextLoading /></Frame>;
Loading.storyName = "Siguiente cargando";

export const ErrorNotice = () => <Frame w={1000}><AAFormFooter position="static" onCancel={noop} onBack={noop} onNext={noop} notice={{ tone: "error", ...NOTICE }} /></Frame>;
ErrorNotice.storyName = "Con aviso de error";

export const WarningNotice = () => <Frame w={390}><AAFormFooter position="static" breakpoint="mobile" onCancel={noop} onBack={noop} onNext={noop} notice={{ tone: "warning", ...NOTICE }} /></Frame>;
WarningNotice.storyName = "Mobile con aviso de advertencia";

export const CustomLabels = () => <Frame w={1000}><AAFormFooter position="static" onCancel={noop} onBack={noop} onNext={noop} nextLabel="Lorem ipsum" cancelLabel="Dolor" backLabel="Sit amet" /></Frame>;
CustomLabels.storyName = "Textos propios";

// hasNext={false}: último paso o pantalla de solo lectura, sin Siguiente.
export const WithoutNext = () => <Frame w={1000}><AAFormFooter position="static" onCancel={noop} onBack={noop} hasNext={false} /></Frame>;
WithoutNext.storyName = "Sin Siguiente (hasNext=false)";

export const Interactive = () => {
  const [loading, setLoading] = useState(false);
  return (
    <Frame w={1000}>
      <AAFormFooter position="static" onCancel={noop} onBack={noop} nextLoading={loading}
        onNext={() => { setLoading(true); setTimeout(() => setLoading(false), 1500); }} />
    </Frame>
  );
};
Interactive.storyName = "Interactivo";
