import React, { useState } from "react";
import { Box, Tooltip } from "@mui/material";
import { ExpandMore, MenuOpen, Menu as MenuIcon } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { sxList } from "./chartParts";

export const STR = {
  nav: { es: "Navegación", en: "Navigation" },
  collapse: { es: "Contraer menú", en: "Collapse menu" },
  expand: { es: "Expandir menú", en: "Expand menu" },
};

/*
 * Side Navigation (1.29.0, familia Data; relevado del menú lateral de la
 * Central de Datos): navegación de una herramienta interna con muchas
 * secciones.
 *   sections: [{ title?, items: [{ key, label, icon, href, count,
 *   children: [{ key, label, href, count }] }] }], value (key activa: si
 *   es de un hijo, el padre se abre solo), onSelect(key), linkComponent
 *   (Link del router: recibe `to` y `href`), collapsed + onCollapsedChange
 *   (solo íconos, 72 de ancho, con el nombre en un Tooltip a la derecha),
 *   width (264), header / footer (nodos arriba y abajo).
 *   Ítem: alto 40, padding 12, radio 8, ícono 20 icon-secondary, texto
 *   14/20 text-primary; activo: fondo brand-primary-subtle, texto
 *   button-outline-text SemiBold, ícono brand-primary. Títulos de sección
 *   12/16 SemiBold text-secondary en mayúsculas. Hijos con sangría de 32.
 *   Contador a la derecha (12/16 text-secondary).
 * Accesible: <nav> con listas; el activo con aria-current="page"; los
 * padres con hijos son botones con aria-expanded.
 */
export const AASideNav = ({ sections = [], value, onSelect, linkComponent, collapsed = false, onCollapsedChange, width = 264, header, footer, ariaLabel, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const parentOf = (key) => sections.flatMap((s) => s.items).find((it) => it.children?.some((c) => c.key === key))?.key;
  const [open, setOpen] = useState(() => new Set([parentOf(value)].filter(Boolean)));
  const toggle = (k) => setOpen((o) => { const n = new Set(o); if (n.has(k)) n.delete(k); else n.add(k); return n; });
  const row = (it, depth, hasKids, expanded) => {
    const active = it.key === value;
    const Icon = it.icon;
    const Comp = hasKids ? "button" : it.href ? linkComponent ?? "a" : "button";
    const props = hasKids ? { type: "button", "aria-expanded": expanded, onClick: () => (collapsed ? onCollapsedChange?.(false) : toggle(it.key)) }
      : { ...(it.href ? (linkComponent ? { to: it.href, href: it.href } : { href: it.href }) : { type: "button" }), "aria-current": active ? "page" : undefined, onClick: () => onSelect?.(it.key) };
    const el = (
      <Box component={Comp} {...props} aria-label={collapsed ? it.label : undefined}
        sx={{ display: "flex", alignItems: "center", gap: "12px", width: "100%", minHeight: 40, boxSizing: "border-box", px: "12px", pl: collapsed ? "12px" : `${12 + depth * 32}px`, border: 0, borderRadius: "8px", textDecoration: "none", textAlign: "left", cursor: "pointer", fontFamily: "inherit",
          justifyContent: collapsed ? "center" : "flex-start",
          background: active ? v["brand-primary-subtle"] : "transparent", color: active ? v["button-outline-text"] : v["text-primary"], ...tx(14, 20), fontWeight: active ? 600 : 400,
          "&:hover": { background: active ? v["brand-primary-subtle"] : v["button-ghost-hover"] }, "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "-2px" } }}>
        {Icon && <Icon aria-hidden sx={{ fontSize: 20, color: active ? v["brand-primary"] : v["icon-secondary"], flexShrink: 0 }} />}
        {!collapsed && <Box component="span" sx={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{it.label}</Box>}
        {!collapsed && it.count != null && <Box component="span" sx={{ ...tx(12, 16), color: v["text-secondary"], fontVariantNumeric: "tabular-nums" }}>{it.count}</Box>}
        {!collapsed && hasKids && <ExpandMore aria-hidden sx={{ fontSize: 20, color: v["icon-secondary"], transition: "transform .15s", transform: expanded ? "rotate(180deg)" : "none" }} />}
      </Box>
    );
    return collapsed ? <Tooltip title={it.label} placement="right" describeChild={false}>{el}</Tooltip> : el;
  };
  return (
    <Box component="nav" aria-label={ariaLabel ?? t(STR.nav)}
      sx={[{ width: collapsed ? 72 : width, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", p: "12px", background: v["background-surface"], borderRight: `1px solid ${v["border-subtle"]}`, transition: "width .2s", "@media (prefers-reduced-motion: reduce)": { transition: "none" }, overflowY: "auto" }, ...sxList(sx)]}>
      {(header || onCollapsedChange) && (
        <Box sx={{ display: "flex", alignItems: "center", gap: "8px", justifyContent: collapsed ? "center" : "space-between", minHeight: 40 }}>
          {!collapsed && header}
          {onCollapsedChange && (
            <Box component="button" type="button" aria-label={t(collapsed ? STR.expand : STR.collapse)} aria-expanded={!collapsed} onClick={() => onCollapsedChange(!collapsed)}
              sx={{ width: 40, height: 40, border: 0, borderRadius: "8px", background: "transparent", color: v["icon-secondary"], cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", "&:hover": { background: v["button-ghost-hover"] }, "&:focus-visible": { outline: `2px solid ${v["border-focus"]}` } }}>
              {collapsed ? <MenuIcon sx={{ fontSize: 20 }} /> : <MenuOpen sx={{ fontSize: 20 }} />}
            </Box>
          )}
        </Box>
      )}
      {sections.map((s, i) => (
        <Box key={i} sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {s.title && !collapsed && <Box component="h2" sx={{ m: 0, px: "12px", ...tx(12, 16), fontWeight: 600, color: v["text-secondary"], textTransform: "uppercase", letterSpacing: "0.4px" }}>{s.title}</Box>}
          <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexDirection: "column", gap: "2px" }}>
            {s.items.map((it) => {
              const kids = it.children?.length > 0;
              const expanded = kids && open.has(it.key) && !collapsed;
              return (
                <li key={it.key}>
                  {row(it, 0, kids, expanded)}
                  {expanded && (
                    <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, mt: "2px", display: "flex", flexDirection: "column", gap: "2px" }}>
                      {it.children.map((c) => <li key={c.key}>{row(c, 1, false, false)}</li>)}
                    </Box>
                  )}
                </li>
              );
            })}
          </Box>
        </Box>
      ))}
      {footer && <Box sx={{ mt: "auto" }}>{footer}</Box>}
    </Box>
  );
};
