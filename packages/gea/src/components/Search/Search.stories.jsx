// Historias de Storybook. El componente vive en ./Search.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Box, Stack, Typography, Button } from "@mui/material";
import { Search as SearchIcon } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AATextField } from "../TextField/TextField";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  AASearchBar,
  Cell,
  AANewSearch,
} from "./Search";

export default {
  title: "Inputs/Search",
  tags: ["autodocs"],
  excludeStories: ["AASearchBar", "AANewSearch"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("888:7036")} · [New search en Figma →](https://www.figma.com/design/TWzG4DJssyGQBPeNoDak7J/AA---Design-System-V2-2026?node-id=888-7372&m=dev)

**Search bar**: buscador de una línea. Con \`label\` funciona como el resumen colapsado de una búsqueda ya hecha (botón que reabre el formulario); sin \`label\` es un \`<input type="search">\` real. **New search**: formulario completo de búsqueda de alojamiento (\`role="search"\`), con validación de los campos obligatorios al enviar. Transición de fondo: 150 ms ease.`,
      },
    },
  },
};

export const SearchBarStates = () => {
  const { t } = useLocale();
  const [q, setQ] = useState("");
  return (
    <Stack spacing={2}>
      <Stack spacing={0.5}>
        <Typography variant="caption" sx={{ color: "text.secondary" }}>Default / Hover / Focus (interactivo)</Typography>
        <AASearchBar value={q} onChange={setQ} />
      </Stack>
      <Stack spacing={0.5}>
        <Typography variant="caption" sx={{ color: "text.secondary" }}>Active — resumen de búsqueda</Typography>
        <AASearchBar label={t(STR.summaryLabel)} subLabel={t(STR.summarySub)} onClick={() => {}} />
      </Stack>
      <Stack spacing={0.5}>
        <Typography variant="caption" sx={{ color: "text.secondary" }}>Is Disabled = Yes</Typography>
        <AASearchBar disabled />
      </Stack>
    </Stack>
  );
};
SearchBarStates.storyName = "Search bar — estados";

export const SearchBarPlayground = ({ placeholder, label, subLabel, disabled }) => {
  const [q, setQ] = useState("");
  return <AASearchBar placeholder={placeholder} label={label} subLabel={subLabel} disabled={disabled} value={q} onChange={setQ} onClick={() => {}} />;
};
SearchBarPlayground.storyName = "Search bar — Playground";
SearchBarPlayground.argTypes = {
  placeholder: { control: "text" },
  label: { control: "text" },
  subLabel: { control: "text" },
  disabled: { control: "boolean" },
};
SearchBarPlayground.args = { placeholder: "Buscar", label: "", subLabel: "", disabled: false };

export const NewSearchMobile = () => <AANewSearch breakpoint="mobile" />;
NewSearchMobile.storyName = "New search — Mobile";

export const NewSearchDesktop = () => (
  <Box sx={{ maxWidth: 1176 }}>
    <AANewSearch breakpoint="desktop" />
  </Box>
);
NewSearchDesktop.storyName = "New search — Desktop";

export const NewSearchFilled = () => (
  <Stack spacing={3}>
    <AANewSearch breakpoint="mobile" defaultValues={{ destination: "San Carlos de Bariloche", guests: "2 personas" }} />
    <Box sx={{ maxWidth: 1176 }}>
      <AANewSearch breakpoint="desktop" defaultValues={{ destination: "San Carlos de Bariloche", guests: "2 personas" }} />
    </Box>
  </Stack>
);
NewSearchFilled.storyName = "New search — Filled (Mobile / Desktop)";

// Flujo completo: el formulario colapsa en el Search bar (estado Active)
// al buscar, y el Search bar lo vuelve a abrir.
export const SearchFlow = () => {
  const { t } = useLocale();
  const [result, setResult] = useState(null);
  if (result) {
    return (
      <Stack spacing={1}>
        <AASearchBar
          label={result.destination}
          subLabel={[result.stay, result.guests].filter(Boolean).join(" • ")}
          onClick={() => setResult(null)}
        />
        <Typography variant="caption" aria-live="polite" sx={{ color: "text.secondary" }}>
          {t(STR.searchingFor)}: {result.destination}
        </Typography>
      </Stack>
    );
  }
  return <AANewSearch breakpoint="mobile" onSearch={setResult} />;
};
SearchFlow.storyName = "Flujo: New search → Search bar";
