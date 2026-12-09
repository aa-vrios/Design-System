import React, { useEffect, useId, useRef, useState } from "react";
import { Box, Button, Popper } from "@mui/material";
import { Close } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { AAIconButton } from "../IconButton/IconButton";

export const STR = {
  of: { es: (n, total) => `${n} de ${total}`, en: (n, total) => `${n} of ${total}` },
  next: { es: "Siguiente", en: "Next" },
  back: { es: "Anterior", en: "Back" },
  done: { es: "Listo", en: "Done" },
  skip: { es: "Saltar el recorrido", en: "Skip tour" },
};
const list = (sx) => (Array.isArray(sx) ? sx : sx ? [sx] : []);

/*
 * Coachmark (1.29.0; relevado del tour de bienvenida de la Central de
 * Datos): globo que señala una parte de la pantalla en un recorrido guiado.
 *   open, anchorEl, title, children (texto), step (1…), total, onNext,
 *   onBack, onClose (× y "Saltar el recorrido"; también Escape),
 *   placement ("bottom" default, "top", "left", "right" y sus -start/-end),
 *   spotlight (true: oscurece la pantalla con background-scrim salvo el
 *   elemento señalado, con 4 de margen y radio 8), width (320).
 *   Globo: fondo inverse-brand-surface, texto inverse-text, radio 12,
 *   padding 16, flecha de 8; "2 de 5" 12/16, título 16/24 SemiBold, cuerpo
 *   14/20; botones Anterior (Tertiary inverse) y Siguiente / Listo (Ghost
 *   inverse: fondo claro con texto de marca).
 * Accesible: role="dialog" con el título como nombre y el paso en la
 * descripción; al abrir, el foco va a "Siguiente"; Escape cierra.
 */
export const AACoachmark = ({ open = false, anchorEl, title, children, step = 1, total = 1, onNext, onBack, onClose, placement = "bottom", spotlight = false, width = 320, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const id = useId();
  const nextRef = useRef(null);
  const [arrow, setArrow] = useState(null);
  const [rect, setRect] = useState(null);
  const last = step >= total;
  useEffect(() => { if (open) requestAnimationFrame(() => nextRef.current?.focus()); }, [open, step]);
  useEffect(() => {
    if (!open || !spotlight || !anchorEl) return undefined;
    const upd = () => setRect(anchorEl.getBoundingClientRect());
    upd(); window.addEventListener("resize", upd); window.addEventListener("scroll", upd, true);
    return () => { window.removeEventListener("resize", upd); window.removeEventListener("scroll", upd, true); };
  }, [open, spotlight, anchorEl]);
  if (!open || !anchorEl) return null;
  const side = placement.split("-")[0];
  const arrowPos = { bottom: { top: -4 }, top: { bottom: -4 }, left: { right: -4 }, right: { left: -4 } }[side];
  return (
    <>
      {spotlight && rect && (
        <Box aria-hidden data-spotlight sx={{ position: "fixed", zIndex: 1299, left: rect.left - 4, top: rect.top - 4, width: rect.width + 8, height: rect.height + 8, borderRadius: "8px", boxShadow: `0 0 0 9999px ${v["background-scrim"]}`, pointerEvents: "none" }} />
      )}
      <Popper open anchorEl={anchorEl} placement={placement} sx={{ zIndex: 1300 }}
        modifiers={[{ name: "offset", options: { offset: [0, 12] } }, { name: "arrow", enabled: true, options: { element: arrow } }]}>
        <Box role="dialog" aria-labelledby={title ? `${id}-t` : undefined} aria-describedby={`${id}-s ${id}-b`}
          onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); onClose?.(); } }}
          sx={[{ position: "relative", width, maxWidth: "calc(100vw - 32px)", boxSizing: "border-box", p: "16px", borderRadius: "12px", background: v["inverse-brand-surface"], color: v["inverse-text"], boxShadow: "0 8px 24px rgba(20,20,20,0.24)" }, ...list(sx)]}>
          <Box ref={setArrow} aria-hidden sx={{ position: "absolute", width: 8, height: 8, background: v["inverse-brand-surface"], transform: "rotate(45deg)", ...arrowPos }} />
          <Box sx={{ display: "flex", alignItems: "center", gap: "8px", mb: "4px" }}>
            <Box component="span" id={`${id}-s`} sx={{ ...tx(12, 16), opacity: 0.85, flex: 1 }}>{t(STR.of)(step, total)}</Box>
            <AAIconButton size="small" variant="ghost" inverse icon={Close} aria-label={t(STR.skip)} onClick={onClose} />
          </Box>
          {title && <Box component="h2" id={`${id}-t`} sx={{ m: 0, ...tx(16, 24), fontWeight: 600 }}>{title}</Box>}
          <Box id={`${id}-b`} sx={{ ...tx(14, 20), mt: "4px" }}>{children}</Box>
          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: "8px", mt: "16px" }}>
            {step > 1 && <Button variant="outlined" color="inverse" size="small" onClick={onBack}>{t(STR.back)}</Button>}
            <Button ref={nextRef} variant="text" color="inverse" size="small" onClick={last ? onClose : onNext}>{t(last ? STR.done : STR.next)}</Button>
          </Box>
        </Box>
      </Popper>
    </>
  );
};
