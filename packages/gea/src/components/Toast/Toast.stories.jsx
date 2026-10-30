// Historias de Storybook. El componente vive en ./Toast.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Stack, Typography, Button, Box, IconButton } from "@mui/material";
import { WarningAmber, ErrorOutlineOutlined, Check, InfoOutlined, HelpOutlineOutlined, Close } from "@mui/icons-material";
import { useState, useEffect, useRef } from "react";
import { varTokens as tokens } from "../../theme";
import { Isotype } from "../Logo/Logo";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  TONES,
  ToastCta,
  SIZES,
  AUTO_DISMISS_MS,
  ENTER_MS,
  EXIT_MS,
  AAToast,
} from "./Toast";

export default {
  title: "Feedback/Toast",
  tags: ["autodocs"],
  excludeStories: ["AAToast"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("313:4242") } } },
  argTypes: {
    tone: { control: "select", options: Object.keys(TONES) },
    size: { control: "select", options: ["medium", "small"] },
    ctaLabel: { control: "text" },
    primaryCtaLabel: { control: "text", description: "Primary CTA — Link junto al cierre" },
    secondaryCtaLabel: { control: "text", description: "Secondary CTA — Link debajo del cuerpo" },
    hasCloseButton: { control: "boolean" },
    children: { control: "text", description: "Cuerpo de texto — vacío = CTA al lado de la X en vez de abajo" },
  },
  args: { tone: "success", size: "medium" },
};

export const Variants = () => {
  const { t } = useLocale();
  const body = t(STR.placeholderBody);
  return (
    <Stack spacing={2.5}>
      {Object.keys(TONES).map((tone) => (
        <Stack key={tone} direction="row" spacing={2.5} sx={{ alignItems: "flex-start" }}>
          <AAToast tone={tone} size="medium">{body}</AAToast>
          <AAToast tone={tone} size="small">{body}</AAToast>
        </Stack>
      ))}
    </Stack>
  );
};
Variants.storyName = "Master: 6 tonos × 2 tamaños";

export const Playground = (args) => <AAToast {...args} />;
Playground.args = { children: "Este es un texto de marcador de posición para el toast. Reemplace este texto." };

// CTA opcional (nodo 313:4242, slot oculto "Button") — al pasar `ctaLabel`
// el toast NO se autocierra, queda esperando la acción del usuario. El CTA
// reusa el Button `variant="link"` real del DS (mismos números: alto 20,
// fs14/fw700, subrayado) en vez de un texto clickeable armado a mano.
export const WithCta = () => {
  const { t } = useLocale();
  return (
    <Stack direction="row" spacing={2.5} sx={{ alignItems: "flex-start" }}>
      <AAToast tone="error" title={t(STR.couldNotCancel)} ctaLabel={t(STR.retry)}>
        {t(STR.cancelError)}
      </AAToast>
      <AAToast tone="warning" size="small" title={t(STR.bookingRemoved)} ctaLabel={t(STR.undo)}>
        {t(STR.removedFromList)}
      </AAToast>
    </Stack>
  );
};
WithCta.storyName = "Con CTA (no se autocierra)";

// Variante del CTA sin cuerpo de texto (segundo slot oculto del master,
// al lado del botón de cerrar) — se activa sola con solo NO pasar
// `children`: el toast queda con altura mínima (una sola fila) y el CTA
// se acomoda en la fila del título en vez de ir abajo.
export const CtaWithoutBody = () => {
  const { t } = useLocale();
  return (
    <Stack direction="row" spacing={2.5} sx={{ alignItems: "flex-start" }}>
      <AAToast tone="success" title={t(STR.changesSaved)} ctaLabel={t(STR.view)} />
      <AAToast tone="info" size="small" title={t(STR.newVersion)} ctaLabel={t(STR.update)} />
    </Stack>
  );
};
CtaWithoutBody.storyName = "CTA sin cuerpo de texto (slot alternativo)";

// Los dos slots de CTA del master a la vez (Primary en la fila del título,
// Secondary debajo del cuerpo) y la variante sin botón de cierre (Has Close
// Button = No): con CTA el toast no se autocierra, así que sin X el usuario
// lo descarta con una de las dos acciones.
export const BothCtas = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={2}>
      <AAToast tone="info" title={t(STR.newMessageTitle)} primaryCtaLabel={t(STR.view)} secondaryCtaLabel={t(STR.replyLater)}>
        {t(STR.newMessageBody)}
      </AAToast>
      <AAToast tone="warning" title={t(STR.bookingRemoved)} hasCloseButton={false} primaryCtaLabel={t(STR.undo)} secondaryCtaLabel={t(STR.understood)}>
        {t(STR.bookingRemovedBody)}
      </AAToast>
    </Stack>
  );
};
BothCtas.storyName = "Primary + Secondary CTA / sin botón de cierre";

// Demo funcional pedida: dispara toasts reales (cola apilada, esquina
// inferior derecha). Sin CTA → temporizador real de 5s que llama a
// onClose solo. Con CTA → se queda hasta que el usuario haga click en el
// botón de acción o en la X — nunca hay un timer corriendo en ese caso.
export const LiveDemo = () => {
  const { locale, t } = useLocale();
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);

  const addToast = (tone, withCta) => {
    const id = idRef.current++;
    const preset = STR.presets[locale][tone];
    setToasts((prev) => [
      ...prev,
      {
        id, tone,
        title: preset.title,
        body: preset.body,
        ctaLabel: withCta ? t(STR.undo) : undefined,
      },
    ]);
  };
  const removeToast = (id) => setToasts((prev) => prev.filter((tst) => tst.id !== id));

  return (
    <Box>
      <Typography sx={{ fontSize: 13, color: "text.secondary", mb: 1.5, maxWidth: 480 }}>
        {t(STR.liveDemoIntro)}
      </Typography>
      <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: "wrap", mb: 2 }}>
        {Object.keys(TONES).map((tone) => (
          <Button key={tone} variant="outlined" size="small" onClick={() => addToast(tone, false)}>
            {tone} {t(STR.autoSuffix)}
          </Button>
        ))}
        <Button variant="contained" size="small" color="warning" onClick={() => addToast("warning", true)}>
          {t(STR.withCtaNoAutoClose)}
        </Button>
      </Stack>
      <Box
        sx={{
          position: "fixed", bottom: 24, right: 24, zIndex: 1300,
          display: "flex", flexDirection: "column-reverse", gap: 1.5,
        }}
      >
        {/* Sin Fade acá: AAToast ya anima su propia entrada/salida — el
            padre solo tiene que sacarlo de la lista cuando onClose dispara
            (lo que ya pasa DESPUÉS de que la animación de salida terminó). */}
        {toasts.map((tst) => (
          <AAToast
            key={tst.id}
            tone={tst.tone}
            title={tst.title}
            ctaLabel={tst.ctaLabel}
            onClose={() => removeToast(tst.id)}
          >
            {tst.body}
          </AAToast>
        ))}
      </Box>
    </Box>
  );
};
LiveDemo.storyName = "Demo en vivo — autocierre vs. CTA persistente";

// Aviso dentro de una pantalla: persistente (autoDismissMs={null}), ícono
// propio, título en varias líneas y ancho del contenedor.
export const InPageNotice = () => {
  const [open, setOpen] = useState(true);
  return open ? (
    <Box sx={{ maxWidth: 480 }}>
      <AAToast tone="neutral" title="Te faltan 8 fotos para aparecer en Google Vacation Rentals" wrapTitle width="100%"
        icon={<InfoOutlined />} autoDismissMs={null} onClose={() => setOpen(false)}>
        Con 8 fotos o más, tu alojamiento también se puede mostrar en Google.
      </AAToast>
    </Box>
  ) : (
    <Button size="small" onClick={() => setOpen(true)}>Mostrar de nuevo</Button>
  );
};
InPageNotice.storyName = "Aviso en pantalla — persistente, ícono propio, título largo";

// Toast flotante abajo con "Deshacer" (revisión 2026-10-26): se cierra solo
// a los 5s, pero el tiempo se pausa con el foco o el puntero encima.
export const BottomUndo = () => {
  const [open, setOpen] = useState(false);
  const [key, setKey] = useState(0);
  return (
    <Box sx={{ minHeight: 160 }}>
      <Button variant="secondary" onClick={() => { setKey((k) => k + 1); setOpen(true); }}>Lorem ipsum</Button>
      {open && (
        <AAToast key={key} placement="bottom" tone="neutral" title="Lorem ipsum dolor" actionLabel="Deshacer" onAction={() => {}} onClose={() => setOpen(false)} />
      )}
    </Box>
  );
};
BottomUndo.storyName = "Abajo con Deshacer (se cierra a los 5s)";

export const BottomMobileOffset = () => (
  <Box sx={{ minHeight: 160 }}>
    <AAToast placement="bottom" bottomOffset={96} tone="success" title="Lorem ipsum dolor" actionLabel="Deshacer" onAction={() => {}} autoDismissMs={null} />
  </Box>
);
BottomMobileOffset.storyName = "Abajo, sobre una barra inferior (bottomOffset)";
// En la página de docs van en iframe: si no, el position fixed los pega al
// borde de la página de documentación.
BottomUndo.parameters = { docs: { story: { inline: false, height: "200px" } } };
BottomMobileOffset.parameters = { docs: { story: { inline: false, height: "200px" } } };

// Toasts flotantes arriba (2026-10-27): default recomendado. Debajo del header
// sticky: 92 px en desktop (76 + 16) y 76 en mobile (64 + 12).
export const TopFloating = () => {
  const [k, setK] = useState(0);
  return (
    <Box sx={{ minHeight: 220 }}>
      <Button variant="secondary" onClick={() => setK((x) => x + 1)}>Lorem ipsum</Button>
      <AAToast key={k} placement="top" topOffset={24} tone="success" title="Lorem ipsum dolor" onClose={() => {}} />
    </Box>
  );
};
TopFloating.storyName = "Arriba (placement top) · se cierra a los 5 s";
TopFloating.parameters = { docs: { story: { inline: false, height: "240px" } } };

export const TopWithDelay = () => (
  <Box sx={{ minHeight: 220 }}>
    <AAToast placement="top" topOffset={24} enterDelay={600} tone="info" title="Lorem ipsum dolor" primaryCtaLabel="Lorem" onPrimaryCta={() => {}} onClose={() => {}} />
  </Box>
);
TopWithDelay.storyName = "Arriba con enterDelay 600 ms (con CTA: sin cierre automático y con X)";
TopWithDelay.parameters = { docs: { story: { inline: false, height: "240px" } } };

// Aviso contextual: además de la X, el proyecto lo cierra cuando la persona
// hace la acción alternativa (acá, empezar a completar el formulario).
export const ContextualDismiss = () => {
  const [open, setOpen] = useState(true);
  return (
    <Box sx={{ minHeight: 240, pt: 2 }}>
      {/* open controlado: al empezar a escribir pasa a false y el toast sale animado. */}
      <AAToast placement="top" topOffset={24} tone="info" title="Lorem ipsum dolor sit amet" primaryCtaLabel="Lorem" onPrimaryCta={() => {}} open={open} onClose={() => setOpen(false)} />
      <Box component="input" placeholder="Lorem ipsum (escribe para cerrar el aviso)" onInput={() => setOpen(false)} sx={{ mt: 10, p: 1.5, width: 320, font: "inherit" }} />
    </Box>
  );
};
ContextualDismiss.storyName = "Aviso contextual que se cierra al empezar a completar un formulario";
ContextualDismiss.parameters = { docs: { story: { inline: false, height: "260px" } } };
