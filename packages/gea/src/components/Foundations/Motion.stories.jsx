import React from "react";
import { Fragment } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { figmaLinkMarkdown } from "../../figma";

// Compila los tiempos de transición/animación REALES ya presentes en el
// código de cada componente (no valores inventados a nuevo) — para que
// quien construya un componente nuevo tenga una referencia de qué timing
// usar en vez de elegir un número al azar. Extraídos grepeando
// `transition:`/`animation:`/constantes *_MS en todo src/components.

const Code = ({ children }) => (
  <Box
    component="code"
    sx={{ background: "rgba(95,170,176,0.12)", px: 0.75, py: 0.1, borderRadius: "4px", fontSize: 12, fontFamily: "'SF Mono', Menlo, monospace", color: "text.primary" }}
  >
    {children}
  </Box>
);

const ROWS = [
  { component: "Icon Button", trigger: { es: "hover / press", en: "hover / press" }, value: "150ms", props: "background-color, color, border-color", easing: "ease" },
  { component: "Floating Button", trigger: { es: "hover / press", en: "hover / press" }, value: "150ms", props: "background, box-shadow", easing: "ease" },
  { component: "Button Bar", trigger: { es: "hover / seleccionado", en: "hover / selected" }, value: "150ms", props: "background", easing: "default" },
  { component: "Menu", trigger: { es: "hover / seleccionado (ítem)", en: "hover / selected (item)" }, value: "150ms", props: "background", easing: "default" },
  { component: "Select", trigger: { es: "hover / active (fila de opción)", en: "hover / active (option row)" }, value: "150ms", props: "background", easing: "default" },
  { component: "Autocomplete", trigger: { es: "label flotante (foco)", en: "floating label (focus)" }, value: "160ms", props: "opacity, transform", easing: "ease" },
  { component: "Text Field", trigger: { es: "label flotante (foco)", en: "floating label (focus)" }, value: "160ms", props: "opacity, transform", easing: "ease" },
  { component: "Calendar", trigger: { es: "selección de día", en: "day selection" }, value: "100ms", props: "transform", easing: "default" },
  { component: "Progress Bar", trigger: { es: "cambio de valor", en: "value change" }, value: "300ms", props: "width", easing: "ease" },
  { component: "Select — Bottom Sheet", trigger: { es: "apertura (mobile)", en: "open (mobile)" }, value: "220ms", props: "transform (translateY)", easing: "ease-out" },
  { component: "Toast", trigger: { es: "entrada", en: "enter" }, value: "220ms", props: "opacity, transform", easing: "ease" },
  { component: "Toast", trigger: { es: "salida", en: "exit" }, value: "180ms", props: "opacity, transform", easing: "ease" },
  { component: "Toast", trigger: { es: "autocierre (sin CTA)", en: "auto-dismiss (no CTA)" }, value: "5000ms", props: "—", easing: "—" },
  { component: "Foundation/Icons", trigger: { es: "hover de card (mostrar acciones)", en: "card hover (show actions)" }, value: "120ms", props: "opacity", easing: "ease" },
];

const BEHAVIOR_STR = {
  intro: {
    es: "Timings de transición y animación reales, extraídos del código de cada componente — no valores inventados. Sirven de referencia para mantener consistencia al construir componentes nuevos.",
    en: "Real transition and animation timings, pulled straight from each component's code — not invented values. Use as a reference to stay consistent when building new components.",
  },
  component: { es: "Componente", en: "Component" },
  trigger: { es: "Disparador", en: "Trigger" },
  duration: { es: "Duración", en: "Duration" },
  properties: { es: "Propiedades", en: "Properties" },
  easing: { es: "Easing", en: "Easing" },
  behaviorTitle: { es: "Comportamientos documentados por componente", en: "Documented per-component behaviors" },
  toastBehavior: {
    es: <>El <Code>Toast</Code> sin CTA se autocierra a los 5s; con CTA (<Code>ctaLabel</Code>) el autocierre se
      desactiva por completo — cerrarlo solo le haría perder al usuario la ventana para actuar. Al hacer click en el
      CTA, corre la acción del consumidor Y cierra el toast con la misma animación de salida que la X.</>,
    en: <>A <Code>Toast</Code> without a CTA auto-dismisses after 5s; with a CTA (<Code>ctaLabel</Code>) auto-dismiss
      is disabled entirely — closing it on its own would make the user lose their window to act. Clicking the CTA
      runs the consumer's action AND closes the toast with the same exit animation as the X.</>,
  },
  textFieldBehavior: {
    es: <>El label flotante de <Code>Text Field</Code>/<Code>Autocomplete</Code> no está atado solo al foco: si ya
      hay un valor tipeado y el campo pierde el foco, el label se queda arriba en vez de desmontarse y dejar el valor
      "huérfano" sin contexto.</>,
    en: <>The floating label in <Code>Text Field</Code>/<Code>Autocomplete</Code> isn't tied only to focus: if a
      value is already typed and the field loses focus, the label stays up instead of unmounting and leaving the
      value "orphaned" without context.</>,
  },
  buttonBarBehavior: {
    es: <><Code>Button Bar</Code> ítems: el ícono cambia de outline a filled solo cuando el ítem está
      seleccionado/activo — no en hover. El label NO se pone bold al seleccionar (sigue peso 400/600 según el
      componente), la distinción es de color/fondo, no de peso tipográfico.</>,
    en: <><Code>Button Bar</Code> items: the icon switches from outline to filled only when the item is
      selected/active — not on hover. The label does NOT go bold on selection (it stays at 400/600 weight depending
      on the component), the distinction is color/background, not font weight.</>,
  },
  calendarBehavior: {
    es: <>En <Code>Calendar</Code>, las celdas de días pasados/bloqueados no tienen <Code>onClick</Code> — no son
      interactivas, a diferencia de los días seleccionables que sí lo son y responden a teclado (Enter/Espacio) desde
      la auditoría de accesibilidad.</>,
    en: <>In <Code>Calendar</Code>, past/locked day cells have no <Code>onClick</Code> — they're not interactive,
      unlike selectable days which are and respond to keyboard (Enter/Space) since the accessibility audit.</>,
  },
};

export default {
  title: "Foundation/Motion",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: figmaLinkMarkdown() } } },
};

export const TimingReference = () => {
  const { t, locale } = useLocale();
  return (
    <Box>
      <Typography sx={{ fontSize: 13, color: "text.secondary", mb: 3, maxWidth: 640 }}>
        {t(BEHAVIOR_STR.intro)}
      </Typography>
      <Box sx={{ overflowX: "auto" }}>
        <Box sx={{ display: "grid", gridTemplateColumns: "180px 220px 90px 220px 90px", gap: 1, minWidth: 780 }}>
          {[BEHAVIOR_STR.component, BEHAVIOR_STR.trigger, BEHAVIOR_STR.duration, BEHAVIOR_STR.properties, BEHAVIOR_STR.easing].map((h, i) => (
            <Typography key={i} sx={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "text.secondary", pb: 1, borderBottom: "1px solid", borderColor: tokens.border.subtle }}>
              {t(h)}
            </Typography>
          ))}
          {ROWS.map((row, i) => (
            <Fragment key={i}>
              <Typography sx={{ fontSize: 13, fontWeight: 600, py: 0.75 }}>{row.component}</Typography>
              <Typography sx={{ fontSize: 13, color: "text.secondary", py: 0.75 }}>{row.trigger[locale]}</Typography>
              <Typography sx={{ fontSize: 13, py: 0.75 }}><Code>{row.value}</Code></Typography>
              <Typography sx={{ fontSize: 12, color: "text.secondary", py: 0.75, fontFamily: "'SF Mono', Menlo, monospace" }}>{row.props}</Typography>
              <Typography sx={{ fontSize: 13, color: "text.secondary", py: 0.75 }}>{row.easing}</Typography>
            </Fragment>
          ))}
        </Box>
      </Box>
    </Box>
  );
};
TimingReference.storyName = "Timing reference";

export const Behaviors = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={2}>
      <Typography sx={{ fontSize: 12, color: "text.secondary", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700 }}>
        {t(BEHAVIOR_STR.behaviorTitle)}
      </Typography>
      {[BEHAVIOR_STR.toastBehavior, BEHAVIOR_STR.textFieldBehavior, BEHAVIOR_STR.buttonBarBehavior, BEHAVIOR_STR.calendarBehavior].map((b, i) => (
        <Box key={i} sx={{ p: 2, border: "1px solid", borderColor: tokens.border.subtle, borderRadius: "8px", maxWidth: 720, fontSize: 14, color: "text.secondary", lineHeight: 1.6 }}>
          {t(b)}
        </Box>
      ))}
    </Stack>
  );
};
