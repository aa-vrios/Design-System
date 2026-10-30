// Historias de Storybook. El componente vive en ./Spinner.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { useState, useEffect } from "react";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  SIZES,
  BRAND,
  AASpinner,
} from "./Spinner";

export default {
  title: "Feedback/Spinner",
  component: AASpinner,
  tags: ["autodocs"],
  excludeStories: /^AA/,
  parameters: { docs: { description: { component: figmaLinkMarkdown("364:2058") } } },
  argTypes: {
    size:  { control: "inline-radio", options: Object.keys(SIZES) },
    count: { control: "number" },
  },
  args: { size: "md", count: null },
};

export const Tamanos = () => (
  <Stack direction="row" spacing={3} sx={{ alignItems: "flex-end" }}>
    {Object.entries(SIZES).map(([k, px]) => (
      <Box key={k} sx={{ textAlign: "center" }}>
        <AASpinner size={k} />
        <Typography variant="caption" sx={{ display: "block", mt: 1 }}>{k.toUpperCase()} · {px}px</Typography>
      </Box>
    ))}
  </Stack>
);
Tamanos.storyName = "Tamaños (12 / 16 / 20 / 24 / 32)";

export const Playground = (args) => <AASpinner {...args} />;

export const ConContador = () => {
  const { t } = useLocale();
  const [val, setVal] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setVal((v) => (v >= 100 ? 0 : v + 5)), 200);
    return () => clearInterval(t);
  }, []);
  return (
    <Stack direction="row" spacing={4} sx={{ alignItems: "flex-end" }}>
      <Box sx={{ textAlign: "center" }}>
        <AASpinner size="lg" count={val} />
        <Typography variant="caption" sx={{ display: "block", mt: 1 }}>{t(STR.lWithCount)}</Typography>
      </Box>
      <Box sx={{ textAlign: "center" }}>
        <AASpinner size="xl" count={val} />
        <Typography variant="caption" sx={{ display: "block", mt: 1 }}>{t(STR.xlWithCount)}</Typography>
      </Box>
    </Stack>
  );
};
ConContador.storyName = "Con contador (hasCount)";

export const EnContexto = () => {
  const { t } = useLocale();
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!loading) return;
    const t = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(t);
  }, [loading]);
  return (
    <Stack spacing={2} sx={{ maxWidth: 300 }}>
      <Button variant="contained" disabled={loading} onClick={() => setLoading(true)} startIcon={loading ? <AASpinner size="sm" /> : null}>
        {loading ? t(STR.publishing) : t(STR.publishListing)}
      </Button>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 2, border: `1px solid ${tokens.border.subtle}`, borderRadius: "8px" }}>
        <AASpinner size="md" />
        <Typography variant="body2" sx={{ color: "text.secondary" }}>{t(STR.loadingBookings)}</Typography>
      </Box>
    </Stack>
  );
};
EnContexto.storyName = "En contexto";
