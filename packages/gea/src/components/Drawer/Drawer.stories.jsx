// Historias de Storybook. El componente vive en ./Drawer.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Button, Stack } from "@mui/material";
import { figmaLinkMarkdown } from "../../figma";
import { AAAccordion } from "../Accordion/Accordion";
import { AADrawer } from "./Drawer";

export default {
  title: "Feedback/Drawer",
  component: AADrawer,
  tags: ["autodocs"],
  excludeStories: ["AADrawer"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1670:398")}

Panel lateral para contenido de apoyo (ayuda contextual, preguntas frecuentes, filtros, detalle). Es un diálogo modal: atrapa el foco, Escape o el fondo lo cierran y el foco vuelve al disparador. Desktop: 400 de ancho a la derecha; \`breakpoint="mobile"\`: ancho completo; \`anchor\` "left" o "bottom". \`topOffset\` deja libre el header de la app. Al pie, \`primaryAction\` ({ label, onClick }) o un nodo en \`footer\`.`,
      },
    },
  },
};

const LOREM = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
const FAQ = [1, 2, 3, 4].map((n) => ({ question: `Lorem ipsum dolor sit amet ${n}?`, answer: LOREM }));

// Caso de Gandalf: botón "¿Dudas?" que abre la ayuda del paso.
export const ContextualHelp = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" aria-expanded={open} aria-controls="ayuda-drawer" aria-haspopup="dialog" onClick={() => setOpen(true)}>Lorem ipsum</Button>
      <AADrawer id="ayuda-drawer" open={open} onClose={() => setOpen(false)} title="Lorem ipsum" primaryAction={{ label: "Lorem ipsum", onClick: () => setOpen(false) }}>
        {FAQ.map((f) => (
          <AAAccordion key={f.question} title={f.question} breakpoint="desktop" wrapTitle>{f.answer}</AAAccordion>
        ))}
      </AADrawer>
    </>
  );
};
ContextualHelp.storyName = "Ayuda contextual";

export const Mobile = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" aria-expanded={open} aria-controls="drawer-mobile" onClick={() => setOpen(true)}>Lorem ipsum</Button>
      <AADrawer id="drawer-mobile" open={open} onClose={() => setOpen(false)} title="Lorem ipsum" breakpoint="mobile">
        {FAQ.map((f) => <AAAccordion key={f.question} title={f.question} wrapTitle>{f.answer}</AAAccordion>)}
      </AADrawer>
    </>
  );
};

export const WithTopOffset = () => {
  const [open, setOpen] = useState(false);
  return (
    <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
      <Button variant="secondary" aria-expanded={open} aria-controls="drawer-offset" onClick={() => setOpen(true)}>Lorem ipsum</Button>
      <AADrawer id="drawer-offset" open={open} onClose={() => setOpen(false)} title="Lorem ipsum" topOffset={72}>{LOREM}</AADrawer>
    </Stack>
  );
};
WithTopOffset.storyName = "Debajo del header de la app (topOffset)";
