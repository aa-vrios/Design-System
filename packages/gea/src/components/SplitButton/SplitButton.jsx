import React, { useId, useRef, useState } from "react";
import { Box, Button, ClickAwayListener, Popper } from "@mui/material";
import { ExpandMore } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { Card, OptionRow } from "../Select/Select";

export const STR = { more: { es: "Más opciones", en: "More options" } };

// Split Button (1.29.0, "Split button" de MUI con ButtonGroup): la
// acción principal y, pegado, un botón con flecha que abre las variantes de
// esa acción (ej. "Publicar" / "Guardar borrador" / "Programar").
//   options: [{ key, label, disabled? }], value (key mostrada en el
//   botón), onSelect(key) al elegir en el menú (no ejecuta: cambia la
//   acción), onClick(key) al tocar el principal. variant: "contained" |
//   "outlined" (los del Button del DS), size, disabled, menuLabel.
//   Las dos mitades comparten radio por fuera (0 por dentro) y las separa
//   un divisor de 1px (en contained, text-inverse al 40 %). El menú es el
//   Context Menu del DS (264, mismo teclado) alineado a la derecha.
// Accesible: el botón de flecha tiene nombre propio ("Más opciones"),
// aria-haspopup="menu" y aria-expanded; Escape cierra y vuelve a la flecha.
export const AASplitButton = ({ options = [], value, onSelect, onClick, variant = "contained", size = "medium", disabled = false, menuLabel, sx }) => {
  const { t } = useLocale();
  const v = tokens.v;
  const id = useId();
  const anchor = useRef(null);
  const arrow = useRef(null);
  const [open, setOpen] = useState(false);
  const current = options.find((o) => o.key === value) ?? options[0];
  const close = () => { setOpen(false); arrow.current?.focus(); };
  const divider = variant === "contained" ? `color-mix(in srgb, ${v["text-inverse"]} 40%, transparent)` : v["button-outline-border"];
  return (
    <Box ref={anchor} role="group" sx={[{ display: "inline-flex", alignItems: "stretch" }, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}>
      <Button variant={variant} size={size} disabled={disabled || current?.disabled} onClick={() => onClick?.(current?.key)}
        sx={{ borderTopRightRadius: 0, borderBottomRightRadius: 0, ...(variant === "outlined" ? { borderRight: 0 } : { borderRight: `1px solid ${divider}` }) }}>
        {current?.label}
      </Button>
      <Button ref={arrow} variant={variant} size={size} disabled={disabled} aria-label={menuLabel ?? t(STR.more)}
        aria-haspopup="menu" aria-expanded={open} aria-controls={open ? `${id}-menu` : undefined}
        onClick={() => setOpen((o) => !o)}
        sx={{ minWidth: 0, px: "8px", borderTopLeftRadius: 0, borderBottomLeftRadius: 0, ...(variant === "outlined" ? { borderLeft: `1px solid ${divider}` } : {}) }}>
        <ExpandMore aria-hidden sx={{ fontSize: 20, transition: "transform .15s", transform: open ? "rotate(180deg)" : "none" }} />
      </Button>
      <Popper open={open} anchorEl={anchor.current} placement="bottom-end" sx={{ zIndex: 1300 }} modifiers={[{ name: "offset", options: { offset: [0, 4] } }]}>
        <ClickAwayListener onClickAway={(e) => { if (!arrow.current?.contains(e.target)) setOpen(false); }}>
          <Box id={`${id}-menu`}>
            {/* autoFocus del menú (no del DOM): al abrirlo, el foco va al primer
                ítem, como pide el patrón ARIA de menú. */}
            {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
            <Card autoFocus onClose={close} aria-label={menuLabel ?? t(STR.more)}>
              {options.map((o) => (
                <OptionRow key={o.key} label={o.label} withRadio checked={o.key === current?.key}
                  onClick={() => { if (o.disabled) return; onSelect?.(o.key); close(); }} />
              ))}
            </Card>
          </Box>
        </ClickAwayListener>
      </Popper>
    </Box>
  );
};
