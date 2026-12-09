import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Box, Button } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";

export const STR = {
  more: { es: (n) => (n == null ? "Ver más" : `Ver ${n} más`), en: (n) => (n == null ? "See more" : `See ${n} more`) },
};

// AAScrollArea (1.28.5, pedido de Gandalf: accesibilidad para personas
// mayores). Caja con scroll interno que avisa que hay más contenido:
//   · degradé arriba y abajo (fadeSize, default 24) cuando hay contenido
//     oculto de ese lado, del color del fondo (fadeColor, default
//     background-surface);
//   · opcional, debajo de la caja, un Button Link "Ver N más" (moreLabel:
//     true usa el texto por defecto; o un texto, o (n) => texto). N son los
//     elementos de itemSelector que no se ven enteros abajo; sin
//     itemSelector dice "Ver más". Al tocarlo baja casi una caja.
// innerProps va al elemento que scrollea (ej. role="list" cuando los hijos
// son listitems). Lo usan AAPhotoAlbum y AADescriptionList con maxHeight.
export const AAScrollArea = ({
  children,
  maxHeight,
  fadeColor,
  fadeSize = 24,
  itemSelector,
  moreLabel,
  innerProps = {},
  sx,
  id,
}) => {
  const v = tokens.v;
  const { t } = useLocale();
  const ref = useRef(null);
  const [edge, setEdge] = useState({ top: false, bottom: false, hidden: 0 });
  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const top = el.scrollTop > 1;
    const bottom = el.scrollTop + el.clientHeight < el.scrollHeight - 1;
    let hidden = 0;
    if (itemSelector && bottom) {
      const limit = el.getBoundingClientRect().bottom + 1;
      el.querySelectorAll(itemSelector).forEach((n) => { if (n.getBoundingClientRect().bottom > limit) hidden += 1; });
    }
    setEdge((p) => (p.top === top && p.bottom === bottom && p.hidden === hidden ? p : { top, bottom, hidden }));
  }, [itemSelector]);
  useLayoutEffect(update);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    el.addEventListener("scroll", update, { passive: true });
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    ro?.observe(el);
    Array.from(el.children).forEach((c) => ro?.observe(c));
    return () => { el.removeEventListener("scroll", update); ro?.disconnect(); };
  }, [update]);
  const color = fadeColor ?? v["background-surface"];
  const fade = (dir, on) => ({
    position: "absolute", left: 0, right: 0, [dir]: 0, height: fadeSize, pointerEvents: "none", zIndex: 1,
    background: `linear-gradient(to ${dir === "top" ? "bottom" : "top"}, ${color}, transparent)`,
    opacity: on ? 1 : 0, transition: "opacity 150ms ease",
    "@media (prefers-reduced-motion: reduce)": { transition: "none" },
  });
  const more = () => {
    const el = ref.current;
    if (!el) return;
    const reduced = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (el.scrollBy) el.scrollBy({ top: el.clientHeight * 0.8, behavior: reduced ? "auto" : "smooth" });
    else el.scrollTop += el.clientHeight * 0.8;
  };
  const label = moreLabel === true || moreLabel === undefined ? t(STR.more) : moreLabel;
  const text = typeof label === "function" ? label(itemSelector ? edge.hidden : null) : label;
  const { sx: innerSx, ...innerRest } = innerProps;
  return (
    <Box id={id} sx={[{ display: "flex", flexDirection: "column", gap: "8px", minWidth: 0 }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box sx={{ position: "relative", minHeight: 0 }}>
        <Box aria-hidden data-fade="top" data-visible={edge.top} sx={fade("top", edge.top)} />
        <Box ref={ref} {...innerRest}
          sx={[{ maxHeight, overflowY: maxHeight ? "auto" : "visible" }, ...(Array.isArray(innerSx) ? innerSx : [innerSx])]}>
          {children}
        </Box>
        <Box aria-hidden data-fade="bottom" data-visible={edge.bottom} sx={fade("bottom", edge.bottom)} />
      </Box>
      {moreLabel && edge.bottom && (!itemSelector || edge.hidden > 0) && (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Button variant="link" size="small" onClick={more}>{text}</Button>
        </Box>
      )}
    </Box>
  );
};
