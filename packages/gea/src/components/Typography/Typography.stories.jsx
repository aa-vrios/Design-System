import React from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import { ContentCopy, OpenInNew } from "@mui/icons-material";
import { useState } from "react";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

const FONT_STR = {
  singleFamily: {
    es: "Única familia tipográfica del DS — 4 pesos (Light 300, Regular 400, SemiBold 600, Bold 700), 192 estilos de texto derivados de esta escala.",
    en: "The DS's only typeface — 4 weights (Light 300, Regular 400, SemiBold 600, Bold 700), 192 text styles derived from this scale.",
  },
  downloadOnGoogleFonts: { es: "Descargar en Google Fonts", en: "Download on Google Fonts" },
  copied: { es: "Copiado", en: "Copied" },
  copy: { es: "Copy", en: "Copy" },
};

// URLs estables y públicas de Google Fonts — no son un endpoint interno del
// proyecto, son la API pública documentada de Google Fonts para esta
// tipografía puntual (mismo patrón para cualquier fuente del catálogo).
const GOOGLE_FONTS_SPECIMEN = "https://fonts.google.com/specimen/Plus+Jakarta+Sans";
const GOOGLE_FONTS_CSS_URL = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap";
const CSS_IMPORT_SNIPPET = `@import url('${GOOGLE_FONTS_CSS_URL}');\n\nbody { font-family: 'Plus Jakarta Sans', sans-serif; }`;
const HTML_LINK_SNIPPET = `<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="${GOOGLE_FONTS_CSS_URL}" rel="stylesheet">`;

// Escala tipográfica — fuente de verdad: las variables de la colección
// "Primary Sizes" del Figma (Font Family/Size · Line Height · Letter
// Spacing), por decisión de Marco (2026-10-15). 48 pasos, cada uno con 4
// pesos (Light 300 / Regular 400 / SemiBold 600 / Bold 700) = 192 estilos.
// `styleMismatch`: el estilo de texto de Figma con ese nombre NO coincide
// con su variable — hay que corregirlo en Figma (ver story "Diferencias").
const SCALE = [
  { group: "Display", label: "Display XL", size: 64, lh: 72, ls: -1 },
  { group: "Display", label: "Display L", size: 56, lh: 62, ls: -0.5 },
  { group: "Display", label: "Display M", size: 48, lh: 56, ls: -0.25 },
  { group: "Display", label: "Display S", size: 40, lh: 48, ls: 0 },
  { group: "Heading", label: "H1", size: 36, lh: 44, ls: 0 },
  { group: "Heading", label: "H2", size: 32, lh: 40, ls: 0 },
  { group: "Heading", label: "H3", size: 28, lh: 36, ls: 0 },
  { group: "Heading", label: "H4", size: 24, lh: 32, ls: 0 },
  { group: "Heading", label: "H5", size: 20, lh: 28, ls: 0 },
  { group: "Heading", label: "H6", size: 18, lh: 24, ls: 0 },
  { group: "Title", label: "Title L", size: 20, lh: 28, ls: 0 },
  { group: "Title", label: "Title M", size: 18, lh: 24, ls: 0 },
  { group: "Title", label: "Title S", size: 16, lh: 24, ls: 0.1 },
  { group: "Subtitle", label: "Subtitle L", size: 16, lh: 24, ls: 0 },
  { group: "Subtitle", label: "Subtitle M", size: 15, lh: 22, ls: 0 },
  { group: "Subtitle", label: "Subtitle S", size: 14, lh: 20, ls: 0.1 },
  { group: "Body", label: "Body L", size: 16, lh: 24, ls: 0 },
  { group: "Body", label: "Body M", size: 14, lh: 20, ls: 0.1 },
  { group: "Body", label: "Body S", size: 12, lh: 18, ls: 0.2 },
  { group: "Label", label: "Label L", size: 14, lh: 20, ls: 0.2 },
  { group: "Label", label: "Label M", size: 13, lh: 18, ls: 0.2 },
  { group: "Label", label: "Label S", size: 12, lh: 16, ls: 0.3 },
  { group: "Caption", label: "Caption L", size: 13, lh: 18, ls: 0.2 },
  { group: "Caption", label: "Caption M", size: 12, lh: 16, ls: 0.3 },
  { group: "Caption", label: "Caption S", size: 11, lh: 14, ls: 0.3 },
  { group: "Input", label: "Input Label", size: 12, lh: 16, ls: 0.3 },
  { group: "Input", label: "Input Placeholder", size: 16, lh: 20, ls: 0.1 },
  { group: "Input", label: "Helper Text", size: 12, lh: 16, ls: 0.2 },
  { group: "Input", label: "Tooltip Text", size: 10, lh: 16, ls: 0.3 },
  { group: "Overline", label: "Overline L", size: 12, lh: 16, ls: 0.1 },
  { group: "Overline", label: "Overline M", size: 11, lh: 16, ls: 0.1 },
  { group: "Overline", label: "Overline S", size: 10, lh: 14, ls: 0.1 },
  { group: "Component", label: "Badge L", size: 12, lh: 16, ls: 0.1 },
  { group: "Component", label: "Badge M", size: 10, lh: 14, ls: 0.1 },
  { group: "Component", label: "Badge S", size: 8, lh: 12, ls: 0.1 },
  { group: "Component", label: "Button L", size: 16, lh: 24, ls: 0.2 },
  { group: "Component", label: "Button M", size: 12, lh: 20, ls: 0.2 },
  { group: "Component", label: "Button S", size: 10, lh: 18, ls: 0.3 },
  { group: "Component", label: "Chip L", size: 14, lh: 20, ls: 0.2 },
  { group: "Component", label: "Chip M", size: 13, lh: 18, ls: 0.2 },
  { group: "Component", label: "Chip S", size: 12, lh: 16, ls: 0.3 },
  { group: "Component", label: "Tab L", size: 16, lh: 20, ls: 0.2 },
  { group: "Component", label: "Tab M", size: 14, lh: 16, ls: 0.2 },
  { group: "Component", label: "Tab S", size: 12, lh: 12, ls: 0.3 },
  { group: "Component", label: "Table Header", size: 12, lh: 16, ls: 0.4 },
  { group: "Component", label: "Table Cell", size: 12, lh: 18, ls: 0.2 },
  { group: "Component", label: "Navigation Label", size: 14, lh: 20, ls: 0.2 },
  { group: "Component", label: "Breadcrumb", size: 12, lh: 18, ls: 0.2 },
  { group: "Time", label: "Time Label S", size: 11, lh: 14, ls: 0.3 },
  { group: "Time", label: "Time Label M", size: 13, lh: 18, ls: 0.2 },
];

const WEIGHTS = [300, 400, 600, 700];

export default {
  title: "Foundation/Typography",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: figmaLinkMarkdown() } } },
};

export const TypeScale = () => (
  <Box sx={{ p: 2, display: "flex", flexDirection: "column", gap: 1.5 }}>
    <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
      Plus Jakarta Sans — Type scale
    </Typography>
    {SCALE.map((s, i) => (
      <Box key={i} sx={{ display: "flex", alignItems: "baseline", gap: 2, py: 0.5 }}>
        <Box sx={{ width: 160, flexShrink: 0 }}>
          <Typography sx={{ fontSize: 11, color: "text.secondary", fontWeight: 600, letterSpacing: 0.4, textTransform: "uppercase" }}>
            {s.label}
          </Typography>
          <Typography sx={{ fontSize: 10, color: "text.disabled" }}>
            {s.size}px / lh:{s.lh}px{s.ls ? ` / ls:${s.ls}` : ""}{s.styleMismatch ? " ⚠" : ""}
          </Typography>
        </Box>
        <Typography
          sx={{
            fontSize: s.size,
            lineHeight: `${s.lh}px`,
            fontWeight: 400,
            letterSpacing: `${s.ls}px`,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}
        >
          Aa — Encuentra tu lugar
        </Typography>
      </Box>
    ))}
  </Box>
);
TypeScale.storyName = "Type scale";

export const Weights = () => (
  <Box sx={{ p: 2 }}>
    <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>Plus Jakarta Sans — Weights</Typography>
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {WEIGHTS.map((w) => (
        <Box key={w}>
          <Typography sx={{ fontSize: 11, color: "text.secondary", mb: 0.5 }}>
            {w} — {w === 300 ? "Light" : w === 400 ? "Regular" : w === 600 ? "SemiBold" : "Bold"}
          </Typography>
          <Typography sx={{ fontSize: 32, fontWeight: w, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Encuentra tu lugar ideal
          </Typography>
        </Box>
      ))}
    </Box>
  </Box>
);

export const ComponentStyles = () => (
  <Box sx={{ p: 2, display: "flex", flexDirection: "column", gap: 2 }}>
    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Styles used in components</Typography>
    <Divider />
    {[
      // Valores de las variables de componente (Primary Sizes) + el peso
      // que usa cada componente real del DS.
      { name: "Button (Large)",     size: 16, ls: 0.2, w: 700 },
      { name: "Button (Medium)",    size: 12, ls: 0.2, w: 700 },
      { name: "Button (Small)",     size: 10, ls: 0.3, w: 700 },
      { name: "Tab",                size: 12, ls: 0.3, w: 400 },
      { name: "Chip",               size: 13, ls: 0.2, w: 600 },
      { name: "Badge",              size: 10, ls: 0.1, w: 600 },
      { name: "Table Header",       size: 12, ls: 0.4, w: 700 },
      { name: "Table Cell",         size: 12, ls: 0.2, w: 400 },
      { name: "Input Label",        size: 12, ls: 0.3, w: 400 },
      { name: "Input Placeholder",  size: 16, ls: 0.1, w: 400 },
      { name: "Helper Text",        size: 12, ls: 0.2, w: 400 },
      { name: "Tooltip",            size: 10, ls: 0.3, w: 400 },
      { name: "Breadcrumb",         size: 12, ls: 0.2, w: 400 },
      { name: "Nav Label",          size: 14, ls: 0.2, w: 600 },
    ].map((s) => (
      <Box key={s.name} sx={{ display: "flex", alignItems: "center", gap: 3 }}>
        <Typography sx={{ width: 160, fontSize: 11, color: "text.secondary", flexShrink: 0 }}>{s.name}</Typography>
        <Typography sx={{ fontSize: s.size, fontWeight: s.w, letterSpacing: s.ls, textTransform: s.upper ? "uppercase" : "none", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Booking confirmed — Departamento en Palermo
        </Typography>
      </Box>
    ))}
  </Box>
);
ComponentStyles.storyName = "Component styles";

// Estilos de texto de Figma que no coinciden con su variable: el código usa
// la variable (decisión 2026-10-15); estas diferencias hay que corregirlas
// en el archivo de Figma.
export const StyleMismatches = () => (
  <Box sx={{ p: 2, display: "flex", flexDirection: "column", gap: 1.5, maxWidth: 720 }}>
    <Typography variant="h6" sx={{ fontWeight: 700 }}>Diferencias entre estilos y variables en Figma</Typography>
    {SCALE.every((s) => !s.styleMismatch) && (
      <Typography sx={{ fontSize: 13, color: "text.secondary" }}>
        Sin diferencias: desde el 20/10/2026 todos los estilos de texto coinciden con su variable.
      </Typography>
    )}
    {SCALE.filter((s) => s.styleMismatch).map((s) => (
      <Box key={s.label} sx={{ p: 1.5, borderRadius: "8px", border: "1px solid", borderColor: "warning.main", background: "rgba(255,167,38,0.08)" }}>
        <Typography sx={{ fontSize: 13, fontWeight: 700 }}>{s.label} — variable {s.size}/{s.lh}, ls {s.ls}</Typography>
        <Typography sx={{ fontSize: 12, color: "text.secondary" }}>{s.styleMismatch}</Typography>
      </Box>
    ))}
  </Box>
);
StyleMismatches.storyName = "Diferencias estilos ↔ variables (Figma)";

const CodeBlock = ({ code, onCopy }) => {
  const { t } = useLocale();
  return (
    <Box sx={{ position: "relative" }}>
      <Box
        component="pre"
        sx={{
          m: 0, p: 2, borderRadius: "8px", background: "rgba(0,0,0,0.04)",
          fontSize: 12, fontFamily: "'SF Mono', Menlo, monospace", overflowX: "auto",
          "@media (prefers-color-scheme: dark)": { background: "rgba(255,255,255,0.06)" },
        }}
      >
        {code}
      </Box>
      <Button
        size="small"
        startIcon={<ContentCopy sx={{ fontSize: 14 }} />}
        onClick={() => { navigator.clipboard.writeText(code); onCopy(); }}
        sx={{ position: "absolute", top: 8, right: 8 }}
      >
        {t(FONT_STR.copy)}
      </Button>
    </Box>
  );
};

// Fuente y peso también son un asset descargable, igual que los íconos —
// Google Fonts es la fuente de verdad real (no un archivo .woff local en el
// repo), así que "descargar" acá es el link oficial + el snippet de CSS
// listo para pegar, que es como Google distribuye sus fuentes para web.
export const FontFamily = () => {
  const { t } = useLocale();
  const [copied, setCopied] = useState(null);
  return (
    <Box sx={{ p: 2, maxWidth: 640 }}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Plus Jakarta Sans</Typography>
      <Typography sx={{ fontSize: 13, color: "text.secondary", mb: 2 }}>
        {t(FONT_STR.singleFamily)}
      </Typography>
      <Stack direction="row" spacing={1.5} sx={{ mb: 3 }}>
        <Button
          variant="outlined"
          size="small"
          startIcon={<OpenInNew sx={{ fontSize: 14 }} />}
          href={GOOGLE_FONTS_SPECIMEN}
          target="_blank"
          rel="noreferrer"
        >
          {t(FONT_STR.downloadOnGoogleFonts)}
        </Button>
      </Stack>
      <Typography sx={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "text.secondary", mb: 1 }}>
        CSS — @import
      </Typography>
      <CodeBlock code={CSS_IMPORT_SNIPPET} onCopy={() => setCopied("css")} />
      <Typography sx={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "text.secondary", mb: 1, mt: 3 }}>
        HTML — &lt;link&gt;
      </Typography>
      <CodeBlock code={HTML_LINK_SNIPPET} onCopy={() => setCopied("html")} />
      <Snackbar
        open={Boolean(copied)}
        autoHideDuration={1800}
        onClose={() => setCopied(null)}
        message={copied ? `${t(FONT_STR.copied)} (${copied.toUpperCase()})` : ""}
      />
    </Box>
  );
};
FontFamily.storyName = "Font family (download + CSS)";
