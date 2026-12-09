import React, { useState } from "react";
import { Box } from "@mui/material";
import { ChevronRight } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useComfortable } from "../../lib/Density";

export const STR = {
  nav: { es: "Ruta de navegación", en: "Breadcrumb" },
  expand: { es: "Mostrar la ruta completa", en: "Show full path" },
};

// Breadcrumb — página "Breadcrumb" del Figma (set 1470:9092, migas
// 1470:57; 2026-10-27).
//   Miga (link): button-primary-hover; hover button-primary-active con
//   subrayado; foco con anillo brand-primary de 2 y radius-xs.
//   Miga actual: text-primary SemiBold, no es link (aria-current="page").
//   Separador: chevron_right en icon-tertiary (14 Small, 16 Medium).
//   Small: Label/Small 12/16 y gap 4. Medium: Label/Large 14/20 y gap 8.
//   Ícono opcional por miga (ej. casa en "Inicio"), mismo color que el texto.
//   Colapsado: primera miga, "…" y las dos últimas. El "…" es un botón que
//   despliega la ruta completa.
// items: [{ label, href, to, onClick, icon }]; la última es la página actual.
// Con linkComponent (ej. Link de react-router) y `to`, la miga navega sin
// recargar, igual que AAFooter.
// collapsed: true | false | "auto" (colapsa con más de maxItems migas).
const V = tokens.v;
const SIZES = {
  small: { fs: 12, lh: "16px", icon: 14, gap: "4px" },
  medium: { fs: 14, lh: "20px", icon: 16, gap: "8px" },
};

export const AABreadcrumb = ({
  items = [],
  size = "medium",
  collapsed = "auto",
  maxItems = 4,
  linkComponent = "a",
  "aria-label": ariaLabel,
  sx,
}) => {
  const { t } = useLocale();
  // comfortable (1.28.7): Small pasa a 14/20 (como Medium).
  const comfortable = useComfortable();
  const s0 = SIZES[size] ?? SIZES.medium;
  const s = comfortable ? { ...s0, fs: Math.max(s0.fs, 14), lh: "20px" } : s0;
  const [expanded, setExpanded] = useState(false);
  const shouldCollapse = !expanded && items.length > 3 && (collapsed === true || (collapsed === "auto" && items.length > maxItems));
  const visible = shouldCollapse ? [items[0], { ellipsis: true }, ...items.slice(-2)] : items;
  const linkSx = {
    display: "inline-flex", alignItems: "center", gap: "4px", color: V["button-primary-hover"], textDecoration: "none",
    borderRadius: "4px", font: "inherit", background: "none", border: 0, p: 0, cursor: "pointer",
    transition: "color var(--motion-duration-short, 100ms) var(--motion-easing-standard, ease)",
    "&:hover": { color: V["button-primary-active"], textDecoration: "underline", textUnderlineOffset: "2px" },
    "&:focus-visible": { outline: `2px solid ${V["brand-primary"]}`, outlineOffset: "2px" },
  };
  return (
    <Box component="nav" aria-label={ariaLabel ?? t(STR.nav)} sx={[{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: s.fs, lineHeight: s.lh, letterSpacing: "0.1px" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box component="ol" sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexWrap: "wrap", alignItems: "center", gap: s.gap }}>
        {visible.map((it, i) => {
          const last = i === visible.length - 1;
          const Icon = it.icon;
          const content = (<>{Icon && <Icon aria-hidden sx={{ fontSize: s.icon }} />}{it.label}</>);
          return (
            <Box component="li" key={i} sx={{ display: "inline-flex", alignItems: "center", gap: s.gap, minWidth: 0 }}>
              {it.ellipsis ? (
                <Box component="button" type="button" aria-label={t(STR.expand)} onClick={() => setExpanded(true)} sx={linkSx}>…</Box>
              ) : last ? (
                <Box component="span" aria-current="page" sx={{ display: "inline-flex", alignItems: "center", gap: "4px", color: V["text-primary"], fontWeight: 600 }}>{content}</Box>
              ) : it.to && linkComponent !== "a" ? (
                <Box component={linkComponent} to={it.to} onClick={it.onClick} sx={linkSx}>{content}</Box>
              ) : it.href || it.to ? (
                <Box component={it.href ? linkComponent : "a"} href={it.href ?? it.to} onClick={it.onClick} sx={linkSx}>{content}</Box>
              ) : (
                <Box component="button" type="button" onClick={it.onClick} sx={linkSx}>{content}</Box>
              )}
              {!last && <ChevronRight aria-hidden sx={{ fontSize: s.icon, color: V["icon-tertiary"] }} />}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};
