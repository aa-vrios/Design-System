// Historias de Storybook. El componente vive en ./Slider.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  AASlider,
} from "./Slider";

export default {
  title: "Inputs/Slider",
  tags: ["autodocs"],
  excludeStories: ["AASlider"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("817:3590")}

Control deslizante. El riel reutiliza la estética de Progress Bar y la manija el "Base Component _ Circle" del master. Accesible por teclado (flechas, Re Pág/Av Pág, Inicio/Fin) con \`aria-valuetext\`. Halo de hover/foco con la caja del Circle (24 / 38 px).`,
      },
    },
  },
};

export const Layouts = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={4}>
      {["mobile", "desktop"].map((bp) => (
        <Stack key={bp} spacing={2.5}>
          <Typography variant="overline" sx={{ color: "text.secondary" }}>{bp}</Typography>
          {["left", "center", "right"].map((layout) => (
            <Stack key={layout} spacing={0.5}>
              <Typography variant="caption" color="text.secondary" sx={{ textTransform: "capitalize" }}>{layout}</Typography>
              <AASlider breakpoint={bp} layout={layout} ariaLabel={`${t(STR.value)} ${layout}`} getAriaLabel={(i) => (i ? t(STR.maxPrice) : t(STR.minPrice))} />
            </Stack>
          ))}
        </Stack>
      ))}
    </Stack>
  );
};
Layouts.storyName = "Layout × Breakpoint";

// Progress Bar arrastrable: los mismos tonos que AAProgressBar, con un valor
// (Left) o un rango (Center). Disabled usa el tono Disabled de la barra.
export const Tones = () => (
  <Stack spacing={3}>
    {["brand", "success", "warning", "error", "disabled"].map((tone) => (
      <Stack key={tone} spacing={1}>
        <Typography variant="caption" color="text.secondary" sx={{ textTransform: "capitalize" }}>{tone}</Typography>
        <AASlider tone={tone === "disabled" ? "brand" : tone} disabled={tone === "disabled"} defaultValue={60} ariaLabel={`Lorem ipsum ${tone}`} />
        <AASlider tone={tone === "disabled" ? "brand" : tone} disabled={tone === "disabled"} layout="center" defaultValue={[25, 70]} getAriaLabel={(i) => `Lorem ipsum ${tone} ${i + 1}`} />
      </Stack>
    ))}
  </Stack>
);

export const Playground = ({ breakpoint, layout, tone, disabled, step }) => (
  <AASlider key={layout} breakpoint={breakpoint} layout={layout} tone={tone} disabled={disabled} step={step} ariaLabel="Slider" getAriaLabel={(i) => `Slider ${i + 1}`} />
);
Playground.argTypes = {
  breakpoint: { control: "inline-radio", options: ["mobile", "desktop"] },
  layout: { control: "inline-radio", options: ["left", "center", "right"] },
  tone: { control: "inline-radio", options: ["brand", "success", "warning", "error"] },
  step: { control: { type: "number", min: 1, max: 50 } },
  disabled: { control: "boolean" },
};
Playground.args = { breakpoint: "mobile", layout: "left", tone: "brand", step: 10, disabled: false };

// Usos reales en los filtros de búsqueda.
export const SearchFilters = () => {
  const { t, locale } = useLocale();
  const fmt = new Intl.NumberFormat(locale === "es" ? "es-AR" : "en-US");
  const [price, setPrice] = useState([40000, 160000]);
  const [km, setKm] = useState(5);
  const [disc, setDisc] = useState(15);
  return (
    <Stack spacing={3} sx={{ width: 300, maxWidth: "100%" }}>
      <Box>
        <Typography sx={{ fontSize: 14, fontWeight: 600 }}>{t(STR.priceRange)}</Typography>
        <Typography sx={{ fontSize: 12, color: "text.secondary", mb: 1 }} aria-live="polite">AR$ {fmt.format(price[0])} – AR$ {fmt.format(price[1])}</Typography>
        <AASlider layout="center" min={0} max={300000} step={5000} value={price} onChange={setPrice}
          getAriaLabel={(i) => (i ? t(STR.maxPrice) : t(STR.minPrice))} valueText={(v) => `AR$ ${fmt.format(v)}`} />
      </Box>
      <Box>
        <Typography sx={{ fontSize: 14, fontWeight: 600 }}>{t(STR.distance)}</Typography>
        <Typography sx={{ fontSize: 12, color: "text.secondary", mb: 1 }} aria-live="polite">{km} km</Typography>
        <AASlider layout="left" min={1} max={20} value={km} onChange={setKm} ariaLabel={t(STR.distance)} valueText={(v) => `${v} km`} />
      </Box>
      <Box>
        <Typography sx={{ fontSize: 14, fontWeight: 600 }}>{t(STR.discount)}</Typography>
        <Typography sx={{ fontSize: 12, color: "text.secondary", mb: 1 }} aria-live="polite">{disc} %</Typography>
        <AASlider layout="right" min={0} max={50} step={5} value={disc} onChange={setDisc} ariaLabel={t(STR.discount)} valueText={(v) => `${v} %`} />
      </Box>
    </Stack>
  );
};
SearchFilters.storyName = "Filtros de búsqueda (rango / valor / inverso)";

// Marcas, etiqueta de valor y vertical (1.29.0, Slider de MUI).
export const MarcasYVertical = () => {
  const [v, setV] = useState(3);
  return (
    <Stack direction="row" spacing={6} sx={{ alignItems: "flex-start" }}>
      <AASlider ariaLabel="Huéspedes" min={1} max={8} step={1} value={v} onChange={setV} marks={[1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ value: n, label: String(n) }))} valueLabel="auto" breakpoint="desktop" />
      <AASlider ariaLabel="Volumen" orientation="vertical" height={160} marks defaultValue={40} step={20} />
    </Stack>
  );
};
MarcasYVertical.storyName = "Marcas, valor y vertical";
