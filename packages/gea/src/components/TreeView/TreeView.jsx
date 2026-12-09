import React, { useRef, useState } from "react";
import { Box } from "@mui/material";
import { ChevronRight } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useTextSize } from "../../lib/Density";

// Tree View (1.29.0, Tree View de MUI X): jerarquía que se abre y cierra
// (catálogo de métricas, carpetas, regiones › localidades).
//   items: [{ id, label, icon, count, children }], expanded / onExpandedChange
//   (ids abiertos; sin control, `defaultExpanded`), selected / onSelect(id),
//   ariaLabel. Fila: alto 36, sangría 24 por nivel, flecha 20 que gira,
//   ícono 20 icon-secondary, texto 14/20; seleccionada: fondo
//   brand-primary-subtle, texto button-outline-text SemiBold.
// Accesible (patrón WAI-ARIA tree): role="tree" / "treeitem" con
// aria-level, aria-expanded y aria-selected; un solo punto de Tab; ↑/↓ se
// mueven, → abre o entra, ← cierra o sube al padre, Inicio/Fin, Enter o
// Espacio seleccionan.
export const AATreeView = ({ items = [], expanded: expandedProp, defaultExpanded = [], onExpandedChange, selected, onSelect, ariaLabel, sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const [inner, setInner] = useState(new Set(defaultExpanded));
  const expanded = expandedProp ? new Set(expandedProp) : inner;
  const setExpanded = (s) => { if (!expandedProp) setInner(s); onExpandedChange?.([...s]); };
  const [focusId, setFocusId] = useState(null);
  const refs = useRef({});
  // Lista visible en orden, con nivel y padre.
  const visible = [];
  const walk = (list, level, parent) => list.forEach((it) => { visible.push({ it, level, parent }); if (it.children?.length && expanded.has(it.id)) walk(it.children, level + 1, it.id); });
  walk(items, 1, null);
  const current = focusId && visible.some((x) => x.it.id === focusId) ? focusId : selected && visible.some((x) => x.it.id === selected) ? selected : visible[0]?.it.id;
  const focus = (id) => { setFocusId(id); refs.current[id]?.focus(); };
  const toggle = (id, open) => { const s = new Set(expanded); const isOpen = s.has(id); if (open ?? !isOpen) s.add(id); else s.delete(id); setExpanded(s); };
  const onKey = (e, x) => {
    const i = visible.findIndex((y) => y.it.id === x.it.id);
    const kids = x.it.children?.length > 0;
    const k = e.key;
    if (k === "ArrowDown" && i < visible.length - 1) focus(visible[i + 1].it.id);
    else if (k === "ArrowUp" && i > 0) focus(visible[i - 1].it.id);
    else if (k === "ArrowRight") { if (kids && !expanded.has(x.it.id)) toggle(x.it.id, true); else if (kids) focus(x.it.children[0].id); }
    else if (k === "ArrowLeft") { if (kids && expanded.has(x.it.id)) toggle(x.it.id, false); else if (x.parent) focus(x.parent); }
    else if (k === "Home") focus(visible[0].it.id);
    else if (k === "End") focus(visible[visible.length - 1].it.id);
    else if (k === "Enter" || k === " ") { onSelect?.(x.it.id); if (kids && k === "Enter") toggle(x.it.id); }
    else return;
    e.preventDefault();
  };
  const render = (list, level) => list.map((it) => {
    const kids = it.children?.length > 0;
    const open = kids && expanded.has(it.id);
    const sel = it.id === selected;
    const Icon = it.icon;
    const x = visible.find((y) => y.it.id === it.id) ?? { it, level, parent: null };
    return (
      <Box component="li" key={it.id} role="treeitem" aria-level={level} aria-expanded={kids ? open : undefined} aria-selected={sel}
        tabIndex={it.id === current ? 0 : -1} ref={(el) => { refs.current[it.id] = el; }}
        onKeyDown={(e) => { e.stopPropagation(); onKey(e, x); }} onFocus={(e) => { if (e.target === e.currentTarget) setFocusId(it.id); }}
        onClick={(e) => { e.stopPropagation(); setFocusId(it.id); onSelect?.(it.id); if (kids) toggle(it.id); }}
        sx={{ listStyle: "none", outline: "none", "&:focus-visible > div": { boxShadow: `inset 0 0 0 2px ${v["border-focus"]}` } }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: "6px", minHeight: 36, pl: `${(level - 1) * 24 + 4}px`, pr: "12px", // pr 12: mismo aire que el chevron a la izquierda (4 + ~7 del glifo)
           borderRadius: "6px", cursor: "pointer",
          background: sel ? v["brand-primary-subtle"] : "transparent", color: sel ? v["button-outline-text"] : v["text-primary"], ...tx(14, 20), fontWeight: sel ? 600 : 400,
          "&:hover": { background: sel ? v["brand-primary-subtle"] : v["button-ghost-hover"] } }}>
          <ChevronRight aria-hidden sx={{ fontSize: 20, color: v["icon-secondary"], visibility: kids ? "visible" : "hidden", transition: "transform .15s", transform: open ? "rotate(90deg)" : "none", "@media (prefers-reduced-motion: reduce)": { transition: "none" } }} />
          {Icon && <Icon aria-hidden sx={{ fontSize: 20, color: sel ? v["brand-primary"] : v["icon-secondary"] }} />}
          <Box component="span" sx={{ flex: 1, minWidth: 0 }}>{it.label}</Box>
          {it.count != null && <Box component="span" sx={{ ...tx(12, 16), color: v["text-secondary"], fontVariantNumeric: "tabular-nums" }}>{it.count}</Box>}
        </Box>
        {open && <Box component="ul" role="group" sx={{ m: 0, p: 0 }}>{render(it.children, level + 1)}</Box>}
      </Box>
    );
  });
  return <Box component="ul" role="tree" aria-label={ariaLabel} sx={[{ m: 0, p: 0 }, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}>{render(items, 1)}</Box>;
};
