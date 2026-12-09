import React from "react";
import { useMemo, useRef, useState } from "react";
import { Box, Stack, Typography, InputBase, ToggleButtonGroup, ToggleButton, Tooltip, IconButton, Snackbar } from "@mui/material";
import { Search, Download, ContentCopy } from "@mui/icons-material";
import * as MuiIcons from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { figmaLinkMarkdown } from "../../figma";
import { AABrandIcon, AAGoogleLogo } from "../BrandIcon/BrandIcon";

// La descripción de parameters.docs no es reactiva al locale (se evalúa una
// sola vez al cargar el módulo, el toggle de idioma del toolbar no la
// vuelve a correr) — mismo límite técnico que ya aplica al link de Figma en
// el resto del DS, así que queda fija en español ahí, y el esfuerzo de
// traducción se concentra en el contenido real del canvas de cada story.
const STR = {
  searchPlaceholder: { es: "Buscar ícono (ej. home, search, calendar)", en: "Search icon (e.g. home, search, calendar)" },
  showingAll: { es: "Mostrando", en: "Showing" },
  ofTotal: { es: "de", en: "of" },
  searchToSeeMore: { es: "busca un nombre para ver más", en: "search a name to see more" },
  results: { es: "resultado", en: "result" },
  downloadSvg: { es: "Descargar SVG", en: "Download SVG" },
  copyImport: { es: "Copiar import de @mui/icons-material", en: "Copy @mui/icons-material import" },
  copied: { es: "Copiado", en: "Copied" },
  sizesDesc: {
    es: "Los 5 tamaños de Icon Semantic (nodo 11:46): tokens icon-xs a icon-xl.",
    en: "The 5 Icon Semantic sizes (node 11:46): tokens icon-xs to icon-xl.",
  },
  brandsDesc: {
    es: "Icon Brands (nodo 412:142): logos a color de las cuentas y plataformas conectadas. Se importan como AABrandIcon.",
    en: "Icon Brands (node 412:142): full-color logos of connected accounts and platforms. Imported as AABrandIcon.",
  },
  tonesDesc: {
    es: "Los 13 tonos semánticos con los que puede pintarse cualquier ícono (nodo 11:46 del Figma) — no eran variantes de icono en sí, son los tokens de color a aplicar sobre cualquiera del catálogo de arriba.",
    en: "The 13 semantic tones any icon can be painted with (Figma node 11:46) — not icon variants themselves, these are the color tokens applied to any icon from the catalog above.",
  },
};

// Icon Semantic — nodo 11:46 del Figma (COMPONENT_SET, 65 variantes: 13
// tonos × 5 tamaños), verificado vía API leyendo el binding real de cada
// Vector, no la apariencia. No documentado antes en esta página (que solo
// cubre el catálogo de Material Icons) pese a tener cobertura real en
// Figma — se agrega acá. "Primary"/"Secondary" son grises de texto (Text/
// text-primary y text-secondary), NO el teal/dorado de marca — el tono
// de marca real es "Brand" (Brand/brand-primary).
const ICON_TONES = ["primary", "secondary", "tertiary", "disabled", "inverse", "brand", "success", "error", "warning", "info", "violet", "teal", "maroon"];

// Catálogo de Google Material Icons — @mui/icons-material ya trae el set
// completo (2000+ conceptos) como componentes React reales, uno por ícono ×
// 5 estilos (sin sufijo = Filled, "Outlined", "Rounded", "Sharp", "TwoTone").
// Acá se exponen los 2 estilos pedidos, Outlined y Filled — el resto del set
// (Rounded/Sharp/TwoTone) sigue disponible en el paquete para quien lo
// necesite, no se agregan más toggles para no saturar la UI.
// Renderizar los ~2100 íconos de un estilo a la vez sin filtro sería
// pesado — igual que el propio buscador de iconos de MUI, se listan de a
// una tanda (LIMIT) hasta que se busca un nombre puntual.
const LIMIT = 96;

// Nombres terminados en estos sufijos son variantes de estilo — todo lo que
// NO termina en ninguno de los 4 es la variante "Filled" (el nombre base,
// sin sufijo, tal como lo exporta el paquete).
const STYLE_SUFFIXES = ["Outlined", "Rounded", "Sharp", "TwoTone"];
const isBaseExport = (name) => /^[A-Z]/.test(name); // filtra helpers internos si los hubiera

const ALL_NAMES = Object.keys(MuiIcons).filter(isBaseExport);
const FILLED_NAMES = ALL_NAMES.filter((n) => !STYLE_SUFFIXES.some((s) => n.endsWith(s))).sort();
const OUTLINED_NAMES = ALL_NAMES.filter((n) => n.endsWith("Outlined")).sort();

// camelCase legible: "AddHomeWork" -> "add home work" (para que la búsqueda
// matchee tanto "AddHomeWork" como "add home"), sin depender de un mapeo
// manual de 2000+ nombres a su slug real de Material Symbols.
const humanize = (name) => name.replace(/Outlined$/, "").replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase();

function downloadSvg(svgEl, filename) {
  const clone = svgEl.cloneNode(true);
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  if (!clone.getAttribute("width")) clone.setAttribute("width", "24");
  if (!clone.getAttribute("height")) clone.setAttribute("height", "24");
  clone.setAttribute("fill", "currentColor");
  const svgString = new XMLSerializer().serializeToString(clone);
  const blob = new Blob([svgString], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

const IconCard = ({ name, Icon, onCopied }) => {
  const { t } = useLocale();
  const wrapRef = useRef(null);
  const importLine = `import { ${name} } from "@mui/icons-material";`;
  const downloadLabel = t(STR.downloadSvg);
  const copyLabel = t(STR.copyImport);
  return (
    <Stack
      spacing={0.75}
      sx={{
        alignItems: "center",
        p: 1.5,
        borderRadius: "8px",
        border: "1px solid",
        borderColor: tokens.border.subtle,
        position: "relative",
        "&:hover .icon-card-actions": { opacity: 1 },
      }}
    >
      <Box ref={wrapRef} sx={{ display: "flex", alignItems: "center", justifyContent: "center", height: 32 }}>
        <Icon sx={{ fontSize: 24, color: tokens.text.primary }} />
      </Box>
      <Typography
        sx={{ fontSize: 12, color: tokens.text.tertiary, textAlign: "center", width: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
        title={name}
      >
        {humanize(name)}
      </Typography>
      <Stack
        direction="row"
        spacing={0.5}
        className="icon-card-actions"
        sx={{ position: "absolute", top: 4, right: 4, opacity: 0, transition: "opacity 0.12s ease", background: tokens.background.surface, borderRadius: "6px" }}
      >
        {/* MUI IconButton liso a propósito, no AAIconButton — mismo criterio
            documentado en Toast/TextField: glyphs de utilidad chicos sobre
            una card de 84px, no instancias del Icon Button standalone del
            DS (32/40/48px con fondo/borde por tono). */}
        <Tooltip title={downloadLabel}>
          <IconButton
            size="small"
            aria-label={downloadLabel}
            onClick={() => {
              const svgEl = wrapRef.current?.querySelector("svg");
              if (svgEl) downloadSvg(svgEl, `${name}.svg`);
            }}
          >
            <Download sx={{ fontSize: 14 }} />
          </IconButton>
        </Tooltip>
        <Tooltip title={copyLabel}>
          <IconButton
            size="small"
            aria-label={copyLabel}
            onClick={() => {
              navigator.clipboard.writeText(importLine);
              onCopied?.(name);
            }}
          >
            <ContentCopy sx={{ fontSize: 13 }} />
          </IconButton>
        </Tooltip>
      </Stack>
    </Stack>
  );
};

export default {
  title: "Foundation/Icons",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        // El link a Figma va SEGUNDO acá (no primero como en el resto del
        // DS): esta página documenta un recurso externo (Google Material
        // Icons vía @mui/icons-material), no un frame puntual del archivo —
        // el link al archivo completo es referencia secundaria, no la
        // fuente primaria del contenido de esta página.
        component:
          `Catálogo completo de [Google Material Icons](https://fonts.google.com/icons) vía \`@mui/icons-material\` — Outlined y Filled, el set que usa todo el DS. Busca por nombre, descarga el SVG suelto o copiá el import listo para pegar en el proyecto.\n\n${figmaLinkMarkdown()}`,
      },
    },
  },
};

export const SemanticTones = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={2}>
      <Typography sx={{ fontSize: 13, color: tokens.text.secondary, maxWidth: 560 }}>{t(STR.tonesDesc)}</Typography>
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))", gap: 2 }}>
        {ICON_TONES.map((tone) => (
          <Stack key={tone} spacing={1} sx={{ alignItems: "center", p: 2, borderRadius: "8px", border: "1px solid", borderColor: tokens.border.subtle, background: tone === "inverse" ? "#141414" : tokens.background.surface }}>
            <Search sx={{ fontSize: 24, color: tokens.icon[tone] }} />
            <Typography sx={{ fontSize: 12, color: tone === "inverse" ? "#ffffff" : "text.secondary", textTransform: "capitalize" }}>{tone}</Typography>
          </Stack>
        ))}
      </Box>
    </Stack>
  );
};
SemanticTones.storyName = "Tonos semánticos (13 tonos)";

export const Catalog = () => {
  const { t } = useLocale();
  const [query, setQuery] = useState("");
  const [style, setStyle] = useState("outlined");
  const [copiedName, setCopiedName] = useState(null);

  const names = style === "outlined" ? OUTLINED_NAMES : FILLED_NAMES;
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return names.slice(0, LIMIT);
    return names.filter((n) => humanize(n).includes(q) || n.toLowerCase().includes(q)).slice(0, LIMIT);
  }, [names, query]);

  const total = names.length;
  const showingNote = query.trim()
    ? `${filtered.length} ${t(STR.results)}${filtered.length === 1 ? "" : "s"} ${t(STR.ofTotal)} ${total}`
    : `${t(STR.showingAll)} ${Math.min(LIMIT, total)} ${t(STR.ofTotal)} ${total} — ${t(STR.searchToSeeMore)}`;

  return (
    <Box>
      <Stack direction="row" spacing={2} sx={{ mb: 2, flexWrap: "wrap", alignItems: "center" }}>
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "center", px: 1.5, height: 40, width: 320, border: "1px solid", borderColor: tokens.border.subtle, borderRadius: "8px" }}
        >
          <Search sx={{ fontSize: 18, color: tokens.text.disabled }} />
          <InputBase
            placeholder={t(STR.searchPlaceholder)}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            sx={{ fontSize: 13, flex: 1 }}
          />
        </Stack>
        <ToggleButtonGroup size="small" exclusive value={style} onChange={(_, v) => v && setStyle(v)}>
          <ToggleButton value="outlined">Outlined</ToggleButton>
          <ToggleButton value="filled">Filled</ToggleButton>
        </ToggleButtonGroup>
      </Stack>
      <Typography sx={{ fontSize: 12, color: tokens.text.tertiary, mb: 1.5 }}>{showingNote}</Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(84px, 1fr))",
          gap: 1,
        }}
      >
        {filtered.map((name) => (
          <IconCard key={name} name={name} Icon={MuiIcons[name]} onCopied={setCopiedName} />
        ))}
      </Box>
      <Snackbar
        open={Boolean(copiedName)}
        autoHideDuration={1800}
        onClose={() => setCopiedName(null)}
        message={copiedName ? `${t(STR.copied)}: import { ${copiedName} } from "@mui/icons-material";` : ""}
      />
    </Box>
  );
};
Catalog.storyName = "Material Icons catalog";

// Tamaños del master Icon Semantic: Extra Small 12 · Small 16 · Medium 20
// (default) · Large 24 · Extra Large 32.
const ICON_SIZES = [["Extra Small", "xs", 12], ["Small", "sm", 16], ["Medium (default)", "md", 20], ["Large", "lg", 24], ["Extra Large", "xl", 32]];
export const Sizes = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={2}>
      <Typography sx={{ fontSize: 13, color: tokens.text.secondary, maxWidth: 560 }}>{t(STR.sizesDesc)}</Typography>
      <Stack direction="row" sx={{ gap: 3, alignItems: "flex-end", flexWrap: "wrap" }}>
        {ICON_SIZES.map(([name, key, px]) => (
          <Stack key={key} spacing={1} sx={{ alignItems: "center" }}>
            <Search sx={{ fontSize: px, color: tokens.icon.primary }} />
            <Typography sx={{ fontSize: 12, color: "text.secondary", textAlign: "center" }}>{name}<br />icon-{key} · {px}px</Typography>
          </Stack>
        ))}
      </Stack>
    </Stack>
  );
};
Sizes.storyName = "Tamaños (5)";

export const BrandIcons = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={2}>
      <Typography sx={{ fontSize: 13, color: tokens.text.secondary, maxWidth: 560 }}>{t(STR.brandsDesc)}</Typography>
      {[12, 24].map((size) => (
        <Stack key={size} direction="row" sx={{ gap: 3, alignItems: "center" }}>
          {["google", "airbnb", "facebook", "booking"].map((brand) => (
            <Stack key={brand} direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <AABrandIcon brand={brand} size={size} />
              <Typography sx={{ fontSize: 12, color: "text.secondary" }}>{brand} · {size}px</Typography>
            </Stack>
          ))}
        </Stack>
      ))}
    </Stack>
  );
};
BrandIcons.storyName = "Icon Brands — Google / Booking / Airbnb";

export const GoogleLogo = () => (
  <Stack direction="row" spacing={3} sx={{ alignItems: "center" }}>
    <Box sx={{ p: 3, borderRadius: "12px", background: tokens.v["background-default"] }}><AAGoogleLogo /></Box>
    <Box sx={{ p: 3, borderRadius: "12px", background: tokens.v["inverse-brand-surface"] }}><AAGoogleLogo color="white" /></Box>
    <Box sx={{ p: 3, borderRadius: "12px", background: tokens.v["background-default"] }}><AAGoogleLogo height={20} /></Box>
    <Box sx={{ p: 3, borderRadius: "12px", background: tokens.v["background-default"] }}><AAGoogleLogo type="g" /></Box>
    <Box sx={{ p: 3, borderRadius: "12px", background: tokens.v["inverse-brand-surface"] }}><AAGoogleLogo type="g" color="white" /></Box>
  </Stack>
);
GoogleLogo.storyName = "Google Logo (Logotype y G, Full Color y White)";
