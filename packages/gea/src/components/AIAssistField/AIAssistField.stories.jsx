// Historias de Storybook. El componente vive en ./AIAssistField.jsx (es lo
// que exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Stack } from "@mui/material";
import { figmaLinkMarkdown } from "../../figma";
import { AAAIAssistField } from "./AIAssistField";

export default {
  title: "Inputs/AI Assist Field",
  component: AAAIAssistField,
  tags: ["autodocs"],
  excludeStories: ["AAAIAssistField"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1669:1104")}

Campo de texto con ayuda de IA. \`onGenerate(version, textoActual)\` devuelve una promesa con el texto (o una lista, con \`mode="options"\`). La sugerencia aparece en un panel (Usar este texto / Otra versión / Descartar) y nunca reemplaza lo escrito hasta que la persona elige; al usar o descartar, el foco vuelve al campo. \`actionPlacement\`: "label" (link en el Field Label, con label arriba) o "field" (ícono dentro del campo, con label flotante); por defecto sale de \`labelPlacement\`. Todos los textos se pisan con \`texts\`.`,
      },
    },
  },
};

const LOREM = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const generate = async (version) => { await wait(1200); return `${LOREM} (${version})`; };
const options = async (version) => { await wait(1000); return ["Lorem ipsum", "Dolor sit amet", "Consectetur adipiscing"].map((s) => `${s} ${version}`); };
const failing = async () => { await wait(800); throw new Error("lorem"); };

export const LabelPlacement = () => (
  <Stack spacing={4} sx={{ width: 482, maxWidth: "100%" }}>
    <AAAIAssistField label="Lorem ipsum" placeholder="Lorem ipsum dolor sit amet" onGenerate={generate} />
    <AAAIAssistField label="Lorem ipsum" placeholder="Lorem ipsum dolor sit amet" onGenerate={generate} multiline breakpoint="mobile" />
  </Stack>
);
LabelPlacement.storyName = "Acción en el label";

export const FieldPlacement = () => (
  <Stack spacing={4} sx={{ width: 482, maxWidth: "100%" }}>
    <AAAIAssistField label="Lorem ipsum" labelPlacement="floating" placeholder="Lorem ipsum dolor sit amet" onGenerate={generate} />
  </Stack>
);
FieldPlacement.storyName = "Acción en el campo (label flotante)";

export const Options = () => (
  <Stack sx={{ width: 482, maxWidth: "100%" }}>
    <AAAIAssistField label="Lorem ipsum" mode="options" placeholder="Lorem ipsum" onGenerate={options} />
  </Stack>
);
Options.storyName = "Opciones en chips";

export const ErrorState = () => (
  <Stack sx={{ width: 482, maxWidth: "100%" }}>
    <AAAIAssistField label="Lorem ipsum" placeholder="Lorem ipsum" onGenerate={failing} />
  </Stack>
);
ErrorState.storyName = "Error (clic en Escribir con IA)";

// texts.note (1.28.2): aclaración entre la sugerencia y los botones.
export const WithNote = () => (
  <Stack spacing={4} sx={{ width: 482, maxWidth: "100%" }}>
    <AAAIAssistField label="Lorem ipsum" placeholder="Lorem ipsum dolor sit amet" onGenerate={generate} texts={{ note: "Revisa el texto y ajústalo: tú decides qué se publica." }} />
    <AAAIAssistField label="Lorem ipsum" mode="options" placeholder="Lorem ipsum" onGenerate={options} texts={{ note: "Revisa el texto y ajústalo: tú decides qué se publica." }} />
  </Stack>
);
WithNote.storyName = "Con nota debajo de la sugerencia";
