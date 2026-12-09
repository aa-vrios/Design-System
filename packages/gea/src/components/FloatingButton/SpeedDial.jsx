import React, { useEffect, useId, useRef, useState } from "react";
import { Box, Tooltip } from "@mui/material";
import { Add } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { AAFab, SHADOW } from "./FloatingButton";
import { useTextSize } from "../../lib/Density";

export const STR = {
  open: { es: "Abrir acciones", en: "Open actions" },
  close: { es: "Cerrar acciones", en: "Close actions" },
};

// Speed Dial (1.29.0, equivalente a SpeedDial de MUI): Floating
// Button que, al abrirse, despliega de 2 a 6 acciones relacionadas como
// Floating Buttons chicos (Small Secondary, 40), cada una con su etiqueta en
// un Tooltip (o siempre visible con `labels="visible"`, mejor en mobile).
//   actions: [{ key, icon, label, onClick, disabled? }]
//   direction: "up" (default) | "down" | "left" | "right"
//   icon (default +) y openIcon (default ×; si no se pasa, el + gira 45°).
//   trigger: "click" (default) | "hover" (abre también al pasar el mouse
//   y con el foco; el clic sigue funcionando para touch).
//   open / onOpenChange: modo controlado. size y variant del botón
//   principal (los de AAFab). Gap entre botones 8, entre el principal y la
//   primera acción 12. Aparecen con escala + opacidad escalonadas 30 ms
//   (sin animación con prefers-reduced-motion).
// Accesible (patrón de MUI y WAI-ARIA menu button): el principal tiene
// aria-expanded y aria-controls; las acciones son un role="menu" con
// role="menuitem" y su etiqueta como nombre. Flechas (en el eje de la
// dirección) y Home/End recorren las acciones, Escape cierra y vuelve al
// principal, Tab sale y cierra.
export const AASpeedDial = ({
  actions = [], direction = "up", icon = Add, openIcon, labels = "tooltip", trigger = "click",
  open: openProp, onOpenChange, size = "large", variant = "primary", ariaLabel, hidden = false, sx,
}) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const id = useId();
  const [inner, setInner] = useState(false);
  const open = openProp ?? inner;
  const setOpen = (o) => { if (openProp === undefined) setInner(o); onOpenChange?.(o); };
  const root = useRef(null);
  const main = useRef(null);
  const items = useRef([]);
  const vertical = direction === "up" || direction === "down";
  const reverse = direction === "up" || direction === "left";
  const tipPlacement = vertical ? "left" : "top";
  // Cerrar al hacer clic afuera.
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (root.current && !root.current.contains(e.target)) setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  });
  const focusAt = (i) => {
    const list = items.current.filter((el) => el && !el.disabled);
    if (!list.length) return;
    list[(i + list.length) % list.length].focus();
  };
  const onKeyDown = (e) => {
    if (e.key === "Escape" && open) { e.stopPropagation(); setOpen(false); main.current?.focus(); return; }
    const next = { up: "ArrowUp", down: "ArrowDown", left: "ArrowLeft", right: "ArrowRight" }[direction];
    const prev = { up: "ArrowDown", down: "ArrowUp", left: "ArrowRight", right: "ArrowLeft" }[direction];
    const list = items.current.filter((el) => el && !el.disabled);
    const cur = list.indexOf(document.activeElement);
    if (e.key === next) { e.preventDefault(); if (!open) setOpen(true); if (cur === -1) requestAnimationFrame(() => focusAt(0)); else focusAt(cur + 1); }
    else if (e.key === prev && cur !== -1) { e.preventDefault(); if (cur === 0) main.current?.focus(); else focusAt(cur - 1); }
    else if (e.key === "Home" && cur !== -1) { e.preventDefault(); focusAt(0); }
    else if (e.key === "End" && cur !== -1) { e.preventDefault(); focusAt(list.length - 1); }
  };
  const hoverProps = trigger === "hover" ? {
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false),
  } : {};
  const MainIcon = open && openIcon ? openIcon : icon;
  const rotate = open && !openIcon && icon === Add;
  if (hidden) return null;
  return (
    <Box ref={root} onKeyDown={onKeyDown} {...hoverProps}
      onBlur={(e) => { if (open && root.current && !root.current.contains(e.relatedTarget)) setOpen(false); }}
      sx={[{ position: "relative", display: "inline-flex", flexDirection: vertical ? (reverse ? "column-reverse" : "column") : (reverse ? "row-reverse" : "row"), alignItems: "center", gap: "12px", pointerEvents: "auto" }, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}>
      <AAFab ref={main} size={size} variant={variant} icon={MainIcon} aria-label={ariaLabel ?? t(open ? STR.close : STR.open)}
        aria-expanded={open} aria-haspopup="menu" aria-controls={`${id}-actions`}
        onClick={() => setOpen(!open)}
        style={{ transition: "background 0.15s ease, box-shadow 0.15s ease", ...(rotate ? { transform: "rotate(45deg)" } : {}) }} />
      <Box id={`${id}-actions`} role="menu" aria-orientation={vertical ? "vertical" : "horizontal"} aria-label={ariaLabel}
        sx={{ display: "flex", flexDirection: vertical ? (reverse ? "column-reverse" : "column") : (reverse ? "row-reverse" : "row"), alignItems: "center", gap: "8px", pointerEvents: open ? "auto" : "none", visibility: open ? "visible" : "hidden", transition: open ? "none" : "visibility 0s linear 0.2s" }}>
        {actions.map((a, i) => {
          const btn = (
            <AAFab ref={(el) => { items.current[i] = el; }} size="small" variant="secondary" icon={a.icon} aria-label={a.label} role="menuitem"
              disabled={a.disabled} tabIndex={open ? 0 : -1}
              onClick={(e) => { a.onClick?.(e); setOpen(false); main.current?.focus(); }} />
          );
          // Fondo de superficie y sombra: las acciones flotan sobre el contenido.
          const chip = (inner) => <Box sx={{ display: "flex", borderRadius: "50%", background: v["background-surface"], boxShadow: SHADOW }}>{inner}</Box>;
          const anim = {
            transform: open ? "scale(1)" : "scale(0.4)", opacity: open ? 1 : 0,
            transition: `transform 0.16s ease ${open ? i * 30 : 0}ms, opacity 0.16s ease ${open ? i * 30 : 0}ms`,
            "@media (prefers-reduced-motion: reduce)": { transition: "none" },
          };
          return labels === "visible" ? (
            <Box key={a.key ?? i} sx={{ position: "relative", display: "flex", alignItems: "center", ...anim }}>
              <Box aria-hidden sx={{ position: "absolute", right: "calc(100% + 12px)", whiteSpace: "nowrap", px: "8px", py: "4px", borderRadius: "4px", ...tx(12, 16), fontWeight: 600, background: v["background-surface"], color: v["text-primary"], boxShadow: SHADOW }}>{a.label}</Box>
              {chip(btn)}
            </Box>
          ) : (
            <Box key={a.key ?? i} sx={anim}>
              {chip(<Tooltip title={a.label} placement={tipPlacement} open={open ? undefined : false}>{btn}</Tooltip>)}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};
