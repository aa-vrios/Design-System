// Historias de Storybook. El componente vive en ./Modal.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Stack, Typography, Button } from "@mui/material";
import { EventBusyOutlined, CheckCircleOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  AAModalCard,
  AAModal,
} from "./Modal";

export default {
  title: "Feedback/Modal",
  tags: ["autodocs"],
  excludeStories: ["AAModalCard", "AAModal"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("985:411")}

Diálogo modal. Usa el \`Dialog\` de MUI para la parte accesible (foco atrapado dentro, Escape y clic en el fondo cierran, \`aria-modal\`, título y descripción enlazados) con la tarjeta del master. El cierre es un Icon Button Ghost Large real y los CTAs son Button Primary/Secondary. Entrada/salida: fade de MUI (225/195 ms).`,
      },
    },
  },
};

export const Variants = () => (
  <Stack spacing={3} sx={{ alignItems: "flex-start" }}>
    <AAModalCard breakpoint="desktop" onClose={() => {}} />
    <AAModalCard breakpoint="mobile" onClose={() => {}} />
  </Stack>
);
Variants.storyName = "Breakpoint — Desktop / Mobile (estático)";

export const Playground = ({ breakpoint, showHeader, hasHeaderTitle, hasCta, hasSecondaryCta, headerTitle, bodyTitle }) => (
  <AAModalCard
    breakpoint={breakpoint} showHeader={showHeader} hasHeaderTitle={hasHeaderTitle}
    hasCta={hasCta} hasSecondaryCta={hasSecondaryCta} headerTitle={headerTitle} bodyTitle={bodyTitle} onClose={() => {}}
  />
);
Playground.argTypes = {
  breakpoint: { control: "inline-radio", options: ["desktop", "mobile"] },
  showHeader: { control: "boolean" },
  hasHeaderTitle: { control: "boolean" },
  hasCta: { control: "boolean" },
  hasSecondaryCta: { control: "boolean" },
  headerTitle: { control: "text" },
  bodyTitle: { control: "text" },
};
Playground.args = { breakpoint: "desktop", showHeader: true, hasHeaderTitle: true, hasCta: true, hasSecondaryCta: true, headerTitle: "Header Title", bodyTitle: "Body Card Title" };

// Flujo real: confirmación destructiva (cancelar una reserva).
export const CancelBookingFlow = () => {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  return (
    <Stack spacing={1} sx={{ alignItems: "flex-start" }}>
      <Button variant="outlined" color="error" onClick={() => setOpen(true)} disabled={done}>{t(STR.cancelBooking)}</Button>
      {done && (
        <Stack direction="row" sx={{ alignItems: "center", gap: 0.5, color: tokens.success.main }} role="status">
          <CheckCircleOutlined sx={{ fontSize: 18 }} />
          <Typography variant="body2">{t(STR.cancelled)}</Typography>
        </Stack>
      )}
      <AAModal
        open={open}
        onClose={() => setOpen(false)}
        icon={EventBusyOutlined}
        headerTitle={t(STR.cancelBooking)}
        bodyTitle={t(STR.cancelTitle)}
        primaryLabel={t(STR.confirmCancel)}
        primaryColor="error"
        secondaryLabel={t(STR.keep)}
        onPrimary={() => { setDone(true); setOpen(false); }}
      >
        {t(STR.cancelBody)}
      </AAModal>
    </Stack>
  );
};
CancelBookingFlow.storyName = "Confirmación — cancelar reserva";

// Informativo con un solo CTA (Has Secondary CTA = No), en mobile.
export const InfoMobile = () => {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="contained" onClick={() => setOpen(true)}>{t(STR.houseRules)}</Button>
      <AAModal
        open={open}
        onClose={() => setOpen(false)}
        breakpoint="mobile"
        headerTitle={t(STR.houseRules)}
        bodyTitle={null}
        hasSecondaryCta={false}
        primaryLabel={t(STR.understood)}
        onPrimary={() => setOpen(false)}
      >
        {t(STR.rules)}
      </AAModal>
    </>
  );
};
InfoMobile.storyName = "Informativo — un CTA (mobile)";

// Contenido largo: el cuerpo hace scroll y el header y los botones quedan
// fijos (scroll="paper", default). scroll="body" scrollea la página.
export const LongContent = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="contained" onClick={() => setOpen(true)}>Abrir términos</Button>
      <AAModal open={open} onClose={() => setOpen(false)} headerTitle="Términos y condiciones" bodyTitle={null} primaryLabel="Acepto" onPrimary={() => setOpen(false)} hasSecondaryCta={false}>
        {Array.from({ length: 30 }, (_, i) => <p key={i} style={{ margin: "0 0 12px" }}>Cláusula {i + 1}. El anfitrión se compromete a mantener la información de su alojamiento actualizada y a respetar las condiciones publicadas.</p>)}
      </AAModal>
    </>
  );
};
LongContent.storyName = "Contenido largo (scroll)";

// secondaryColor (1.28.5): la acción secundaria también puede ir en neutral o
// error, para algo destructivo como descartar lo cargado.
export const DestructiveSecondary = () => (
  <Stack spacing={3}>
    <AAModalCard headerTitle="Lorem ipsum" bodyTitle="¿Salir sin guardar?" primaryLabel="Seguir editando" secondaryLabel="Descartar lo cargado" secondaryColor="error" onPrimary={() => {}} onSecondary={() => {}} onClose={() => {}}>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </AAModalCard>
    <AAModalCard breakpoint="mobile" headerTitle="Lorem ipsum" bodyTitle="¿Salir sin guardar?" primaryLabel="Seguir editando" secondaryLabel="Descartar lo cargado" secondaryColor="error" onPrimary={() => {}} onSecondary={() => {}} onClose={() => {}}>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </AAModalCard>
  </Stack>
);
DestructiveSecondary.storyName = "Secundaria destructiva (secondaryColor)";
