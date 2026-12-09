import React from "react";
import { useState } from "react";
import { Accordion, AccordionSummary, AccordionDetails, Typography, Box, Stack, Chip, InputBase } from "@mui/material";
import { ExpandMore, Search } from "@mui/icons-material";
import lightTokens from "../../../tokens/light.tokens.json";
import darkTokens from "../../../tokens/dark.tokens.json";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

const STR = {
  intro: {
    es: <>Todas las variables de color exportadas del archivo de Figma
      (<code>light.tokens.json</code> / <code>dark.tokens.json</code>) — un
      token por fila, con su valor real en cada tema. Los grupos empiezan
      colapsados; busca un nombre para expandir solo lo que matchea.</>,
    en: <>Every color variable exported from the Figma file
      (<code>light.tokens.json</code> / <code>dark.tokens.json</code>) — one
      token per row, with its real value in each theme. Groups start
      collapsed; search a name to expand only what matches.</>,
  },
  searchPlaceholder: { es: "Buscar variable (ej. brand, error, chip-success)", en: "Search variable (e.g. brand, error, chip-success)" },
};

// Foundations — reemplaza la paleta armada a mano de Colors.stories.jsx por
// las variables REALES exportadas de Figma (ds/tokens/light.tokens.json y
// dark.tokens.json, un export directo de las Variables del archivo). Se
// recorren las 12 categorías tal cual vienen del JSON (Action, Alert,
// Background, Badge, Border, Brand, Button, Chips, Surface, Text, Icon,
// Progess) — cada una puede anidar hasta 4 niveles de subgrupos antes de
// llegar a un token hoja (ej. Button > Feedback > Button Primary > Error >
// button-primary-error-bg), así que el recorrido es recursivo, no fijo a
// una profundidad.
// Solo colores: el JSON no trae tokens de tamaño/spacing (todos son
// $type:"color") — el radius/spacing del DS vive hardcodeado en theme.js,
// sin equivalente exportado de Figma, así que no se inventa acá.
// Varios tokens no traen un hex directo sino una REFERENCIA a otro token
// (ej. Icon > Base > icon-primary = "{Text.text-primary}") — hay que
// resolverla recursivamente contra la raíz del árbol (no contra la
// categoría actual, porque puede apuntar a OTRA categoría distinta).
function resolveTokenValue(root, node) {
  if (!node || typeof node !== "object" || !("$value" in node)) return null;
  const raw = node.$value;
  if (typeof raw === "string" && raw.startsWith("{") && raw.endsWith("}")) {
    const path = raw.slice(1, -1).split(".");
    let target = root;
    for (const key of path) target = target?.[key];
    return target ? resolveTokenValue(root, target) : null;
  }
  return raw; // { colorSpace, components, alpha, hex }
}

function formatColor(value) {
  if (!value?.hex) return { css: "transparent", label: "—" };
  const { hex, alpha } = value;
  if (alpha === undefined || alpha >= 1) return { css: hex, label: hex };
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  return { css: `rgba(${r},${g},${b},${alpha})`, label: `${hex} · ${Math.round(alpha * 100)}%` };
}

// Recorre un subárbol hasta encontrar hojas ($value presente) — no asume
// una profundidad fija, algunas categorías tienen tokens directos y otras
// 3-4 niveles de subgrupos antes de la hoja.
function collectLeafPaths(node, path = []) {
  if (!node || typeof node !== "object") return [];
  if ("$value" in node) return [path];
  return Object.entries(node)
    .filter(([k]) => !k.startsWith("$"))
    .flatMap(([k, v]) => collectLeafPaths(v, [...path, k]));
}

function getAt(root, path) {
  let node = root;
  for (const key of path) node = node?.[key];
  return node;
}

const CATEGORY_ORDER = ["Brand", "Action", "Text", "Background", "Surface", "Border", "Button", "Chips", "Badge", "Alert", "Icon", "Progess"];

// Colores de la CROMA de la página (labels, bordes, separadores) van con
// referencias de tema MUI ("text.primary", "divider", etc.), no hex fijo —
// esta página reacciona al toggle Light/Dark global del storybook igual que
// cualquier otro componente (el toggle no cambia qué swatches se muestran,
// siempre se ven Light Y Dark juntos, pero si la propia página no se adapta
// el texto queda casi invisible contra el fondo oscuro cuando el toggle
// está en Dark — bug real, encontrado al verificar con el toggle en dark).
const Swatch = ({ value }) => {
  const c = formatColor(value);
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center", width: 190, flexShrink: 0 }}>
      <Box sx={{ width: 28, height: 28, borderRadius: "6px", background: c.css, border: "1px solid", borderColor: "divider", flexShrink: 0, backgroundImage: c.css === "transparent" ? "linear-gradient(45deg, #888 25%, transparent 25%), linear-gradient(-45deg, #888 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #888 75%), linear-gradient(-45deg, transparent 75%, #888 75%)" : undefined, backgroundSize: c.css === "transparent" ? "8px 8px" : undefined, backgroundPosition: c.css === "transparent" ? "0 0, 0 4px, 4px -4px, -4px 0" : undefined, opacity: c.css === "transparent" ? 0.3 : 1 }} />
      <Typography sx={{ fontSize: 12, fontFamily: "'SF Mono', Menlo, monospace", color: "text.secondary" }}>{c.label}</Typography>
    </Stack>
  );
};

const TokenRow = ({ label, lightVal, darkVal }) => (
  <Stack direction="row" spacing={2} sx={{ alignItems: "center", py: 1, borderBottom: "1px solid", borderColor: "divider" }}>
    <Typography sx={{ width: 260, fontSize: 12, fontFamily: "'SF Mono', Menlo, monospace", color: "text.primary", flexShrink: 0, overflowWrap: "anywhere" }}>
      {label}
    </Typography>
    <Swatch value={lightVal} />
    <Swatch value={darkVal} />
  </Stack>
);

const CategorySection = ({ name, filter }) => {
  const leafPaths = collectLeafPaths(lightTokens[name]);
  const rows = leafPaths
    .map((path) => {
      const lightNode = getAt(lightTokens[name], path);
      const darkNode = getAt(darkTokens[name], path);
      return {
        label: path.join(" / "),
        lightVal: resolveTokenValue(lightTokens, lightNode),
        darkVal: resolveTokenValue(darkTokens, darkNode),
      };
    })
    .filter((r) => !filter || r.label.toLowerCase().includes(filter));

  if (filter && rows.length === 0) return null;

  return (
    <Accordion disableGutters defaultExpanded={Boolean(filter)} sx={{ "&:before": { display: "none" }, border: "1px solid", borderColor: "divider", borderRadius: "8px !important", mb: 1, overflow: "hidden" }}>
      <AccordionSummary expandIcon={<ExpandMore />}>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{name}</Typography>
          <Chip label={rows.length} size="small" sx={{ height: 20, fontSize: 12 }} />
        </Stack>
      </AccordionSummary>
      <AccordionDetails sx={{ pt: 0 }}>
        <Stack direction="row" spacing={2} sx={{ mb: 0.5 }}>
          <Box sx={{ width: 260 }} />
          <Typography sx={{ width: 190, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "text.disabled" }}>Light</Typography>
          <Typography sx={{ width: 190, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "text.disabled" }}>Dark</Typography>
        </Stack>
        {rows.map((r) => <TokenRow key={r.label} {...r} />)}
      </AccordionDetails>
    </Accordion>
  );
};

export default {
  title: "Foundation/Design Tokens",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: figmaLinkMarkdown() } } },
};

export const AllVariables = () => {
  const { t } = useLocale();
  const [query, setQuery] = useState("");
  const filter = query.trim().toLowerCase();
  return (
    <Box>
      <Typography sx={{ fontSize: 13, color: "text.secondary", mb: 2, maxWidth: 640 }}>
        {t(STR.intro)}
      </Typography>
      <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: "center", mb: 2, px: 1.5, height: 40, width: 320, border: "1px solid", borderColor: "divider", borderRadius: "8px" }}
      >
        <Search sx={{ fontSize: 18, color: "text.disabled" }} />
        <InputBase
          placeholder={t(STR.searchPlaceholder)}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          sx={{ fontSize: 13, flex: 1 }}
        />
      </Stack>
      {CATEGORY_ORDER.filter((name) => lightTokens[name]).map((name) => (
        // key incluye el filtro: MUI Accordion solo respeta defaultExpanded
        // en el mount inicial, no cuando cambia el prop — al tipear en el
        // buscador remonta la sección con la nueva key, así el
        // auto-expand se vuelve a evaluar en cada búsqueda.
        <CategorySection key={`${name}-${filter}`} name={name} filter={filter} />
      ))}
    </Box>
  );
};
AllVariables.storyName = "Todas las variables (light/dark)";
