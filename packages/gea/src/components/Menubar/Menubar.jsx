import React, { useRef, useState } from "react";
import { Box, ClickAwayListener, Popper } from "@mui/material";
import { ExpandMore } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useTextSize } from "../../lib/Density";
import { Card, OptionRow } from "../Select/Select";

const NoIcon = () => null;

// Menubar (1.29.0, Menubar de MUI): barra de menús de una herramienta
// (Archivo · Ver · Exportar), cada uno con su lista de acciones.
//   menus: [{ key, label, items: [{ key, label, icon, onClick, disabled,
//   divider }] }], ariaLabel. Barra: botones de 36 de alto, texto 14/20
//   button-outline-text, flecha 20; abierto: fondo button-outline-active.
//   Las listas son el Context Menu del DS (264).
// Accesible (patrón WAI-ARIA menubar): role="menubar" con menuitem que
// abren un menú; ←/→ entre menús (con uno abierto, abre el vecino), ↓ o
// Enter abre y enfoca la primera opción, Escape cierra y vuelve a la barra.
export const AAMenubar = ({ menus = [], ariaLabel, sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const refs = useRef([]);
  const [open, setOpen] = useState(null);
  const [focusI, setFocusI] = useState(0);
  const go = (i, keepOpen) => { const n = (i + menus.length) % menus.length; setFocusI(n); refs.current[n]?.focus(); if (keepOpen) setOpen(n); };
  const close = (i) => { setOpen(null); refs.current[i ?? focusI]?.focus(); };
  return (
    <ClickAwayListener onClickAway={() => setOpen(null)}>
      <Box role="menubar" aria-label={ariaLabel} sx={[{ display: "inline-flex", gap: "4px", alignItems: "center" }, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}>
        {menus.map((m, i) => (
          <Box key={m.key ?? i}>
            <Box component="button" type="button" role="menuitem" aria-haspopup="menu" aria-expanded={open === i} tabIndex={i === focusI ? 0 : -1}
              ref={(el) => { refs.current[i] = el; }}
              onClick={() => { setFocusI(i); setOpen(open === i ? null : i); }}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1, open !== null); }
                else if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1, open !== null); }
                else if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") { e.preventDefault(); setFocusI(i); setOpen(i); }
                else if (e.key === "Home") { e.preventDefault(); go(0); }
                else if (e.key === "End") { e.preventDefault(); go(menus.length - 1); }
                else if (e.key === "Escape") setOpen(null);
              }}
              sx={{ height: 36, display: "inline-flex", alignItems: "center", gap: "2px", px: "10px", border: 0, borderRadius: "6px", cursor: "pointer", fontFamily: "inherit", ...tx(14, 20), fontWeight: 600,
                color: v["button-outline-text"], background: open === i ? v["button-outline-active"] : "transparent",
                "&:hover": { background: open === i ? v["button-outline-active"] : v["button-outline-hover"] }, "&:focus-visible": { outline: `2px solid ${v["action-primary"]}`, outlineOffset: "-2px" } }}>
              {m.label}
              <ExpandMore aria-hidden sx={{ fontSize: 20, transition: "transform .15s", transform: open === i ? "rotate(180deg)" : "none" }} />
            </Box>
            <Popper open={open === i} anchorEl={refs.current[i]} placement="bottom-start" sx={{ zIndex: 1300 }} modifiers={[{ name: "offset", options: { offset: [0, 4] } }]}>
              <Box onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1, true); } else if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1, true); } }}>
                {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
                <Card autoFocus onClose={() => close(i)} aria-label={m.label}>
                  {m.items.map((it) => (
                    <OptionRow key={it.key ?? it.label} label={it.label} icon={it.icon ?? NoIcon} hasDivider={it.divider}
                      onClick={() => { if (it.disabled) return; it.onClick?.(); close(i); }} />
                  ))}
                </Card>
              </Box>
            </Popper>
          </Box>
        ))}
      </Box>
    </ClickAwayListener>
  );
};
