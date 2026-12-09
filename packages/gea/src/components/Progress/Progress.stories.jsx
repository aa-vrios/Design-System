// Historias de Storybook. El componente vive en ./Progress.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Box } from "@mui/material";
import { Stack } from "@mui/material";
import { Typography } from "@mui/material";
import { useState, useEffect } from "react";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  TONES,
  AAProgressBar,
} from "./Progress";

export default {
  title: "Feedback/Progress Bar",
  component: AAProgressBar,
  tags: ["autodocs"],
  excludeStories: /^AA/,
  parameters: { docs: { description: { component: figmaLinkMarkdown("454:454") } } },
  argTypes: {
    value:      { control: { type: "range", min: 0, max: 100, step: 10 } },
    tone:       { control: "select", options: Object.keys(TONES) },
    breakpoint: { control: "inline-radio", options: ["mobile", "desktop"] },
    layout:     { control: "inline-radio", options: ["left", "center", "right"] },
  },
  args: { value: 60, tone: "brand", breakpoint: "mobile", layout: "left" },
};

export const Estados = () => (
  <Stack spacing={2.5}>
    {Object.keys(TONES).map((tone) => (
      <Box key={tone}>
        <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 0.5, textTransform: "capitalize" }}>
          {tone}
        </Typography>
        <AAProgressBar value={60} tone={tone} />
      </Box>
    ))}
  </Stack>
);
Estados.storyName = "Estados (Brand / Success / Warning / Error / Disabled)";

export const Layouts = () => (
  <Stack spacing={2.5}>
    {["left", "center", "right"].map((layout) => (
      <Box key={layout}>
        <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 0.5, textTransform: "capitalize" }}>{layout}</Typography>
        <AAProgressBar value={50} layout={layout} />
      </Box>
    ))}
  </Stack>
);
Layouts.storyName = "Layout (Left / Center / Right)";

export const Playground = (args) => <AAProgressBar {...args} />;

export const Breakpoints = () => (
  <Stack spacing={2.5}>
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 0.5 }}>Mobile · 296px</Typography>
      <AAProgressBar value={60} breakpoint="mobile" />
    </Box>
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 0.5 }}>Desktop · 482px</Typography>
      <AAProgressBar value={60} breakpoint="desktop" />
    </Box>
  </Stack>
);

export const Progresion = () => (
  <Stack spacing={1.5}>
    {[0, 10, 30, 50, 70, 90, 100].map((v) => (
      <Box key={v} sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <AAProgressBar value={v} />
        <Typography variant="caption" sx={{ width: 36 }}>{v}%</Typography>
      </Box>
    ))}
  </Stack>
);
Progresion.storyName = "Progresión 0–100%";

export const PerfilDelHost = () => {
  const { locale, t } = useLocale();
  const steps = STR.steps[locale];
  const pct = Math.round((steps.filter((s) => s.done).length / steps.length) * 100);
  return (
    <Box sx={{ maxWidth: 340, p: 2, border: `1px solid ${tokens.border.subtle}`, borderRadius: "8px" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>{t(STR.completeProfile)}</Typography>
        <Typography variant="body2" sx={{ color: tokens.brand.deep }} fontWeight={700}>{pct}%</Typography>
      </Box>
      <AAProgressBar value={pct} tone={pct === 100 ? "success" : "brand"} />
      <Stack spacing={0.5} sx={{ mt: 2 }}>
        {steps.map((s) => (
          <Box key={s.label} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: s.done ? tokens.chips.success.text : tokens.action.disabledBg }} />
            <Typography variant="caption" sx={{ color: s.done ? "text.primary" : "text.secondary" }}>{s.label}</Typography>
          </Box>
        ))}
      </Stack>
    </Box>
  );
};
PerfilDelHost.storyName = "Ejemplo: perfil del host";

export const Animado = () => {
  const { t } = useLocale();
  const [val, setVal] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setVal((v) => (v >= 100 ? 0 : v + 2)), 80);
    return () => clearInterval(t);
  }, []);
  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5, width: 296 }}>
        <Typography variant="caption" sx={{ color: "text.secondary" }}>{t(STR.uploadingPhotos)}</Typography>
        <Typography variant="caption" sx={{ fontWeight: 700 }}>{val}%</Typography>
      </Box>
      <AAProgressBar value={val} />
    </Box>
  );
};

// Buffer e indeterminado (1.29.0, LinearProgress de MUI).
export const BufferEIndeterminado = () => (
  <Stack spacing={3}>
    <AAProgressBar label="Subiendo video" value={35} buffer={60} breakpoint="desktop" />
    <AAProgressBar label="Cargando resultados" indeterminate breakpoint="desktop" />
  </Stack>
);
BufferEIndeterminado.storyName = "Buffer e indeterminado";
