// Historias de Storybook. El componente vive en ./Dot.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Stack, Typography, Box } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  TONES,
  toneColor,
  Dot,
} from "./Dot";

export default {
  title: "Data Display/Dot",
  tags: ["autodocs"],
  excludeStories: ["Dot"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("24:1244") } } },
  argTypes: {
    size: { control: "select", options: ["small", "medium"] },
    tone: { control: "select", options: TONES },
    style: { control: "select", options: ["full", "soft", "outlineSoft", "outline"] },
  },
  args: { size: "medium", tone: "primary", style: "full" },
};

// Grilla tono × (estilo, tamaño): cada tono en su columna de 64px con el
// nombre arriba — antes los nombres iban en una fila aparte de 20px de
// ancho y se superponían entre sí.
export const AllTones = () => {
  const { t } = useLocale();
  const rows = ["full", "soft", "outlineSoft", "outline"].flatMap((st) => [[st, "medium"], [st, "small"]]);
  const cell = { display: "flex", alignItems: "center", justifyContent: "center", height: 28 };
  return (
    <Stack spacing={1}>
      <Box sx={{ display: "grid", gridTemplateColumns: `96px repeat(${TONES.length}, 64px)`, alignItems: "center" }}>
        <Box />
        {TONES.map((tone) => (
          <Typography key={tone} variant="caption" sx={{ color: "text.secondary", fontSize: 10, textAlign: "center" }}>{tone}</Typography>
        ))}
        {rows.map(([style, size]) => (
          <React.Fragment key={style + size}>
            <Typography variant="caption" sx={{ color: "text.secondary", textTransform: "capitalize" }}>
              {style} · {size === "medium" ? "8px" : "4px"}
            </Typography>
            {TONES.map((tone) => (
              <Box key={tone} sx={cell}><Dot size={size} tone={tone} style={style} /></Box>
            ))}
          </React.Fragment>
        ))}
      </Box>
      <Typography variant="caption" sx={{ color: "text.disabled" }}>{t(STR.styles)}</Typography>
    </Stack>
  );
};
AllTones.storyName = "Todos los tonos";

export const Playground = (args) => <Dot {...args} />;

export const ConTexto = () => {
  const { locale } = useLocale();
  return (
    <Stack spacing={1.5}>
      {STR.labels[locale].map(([tone, label]) => (
        <Stack key={tone} direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Dot tone={tone} />
          <Typography variant="body2">{label}</Typography>
        </Stack>
      ))}
    </Stack>
  );
};
ConTexto.storyName = "Con etiqueta";
