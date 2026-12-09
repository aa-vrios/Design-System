import React, { useCallback, useEffect, useRef, useState } from "react";
import { Box } from "@mui/material";
import { ChevronLeft, ChevronRight, PauseOutlined, PlayArrowOutlined } from "@mui/icons-material";
import { useLocale } from "../../i18n/LocaleContext";
import { AAIconButton } from "../IconButton/IconButton";
import { Dot } from "../Dot/Dot";

export const STR = {
  carousel: { es: "carrusel", en: "carousel" },
  slide: { es: "card", en: "slide" },
  of: { es: (n, total) => `${n} de ${total}`, en: (n, total) => `${n} of ${total}` },
  goTo: { es: (n) => `Ir a la card ${n}`, en: (n) => `Go to slide ${n}` },
  previous: { es: "Anterior", en: "Previous" },
  next: { es: "Siguiente", en: "Next" },
  pause: { es: "Pausar el carrusel", en: "Pause carousel" },
  play: { es: "Reanudar el carrusel", en: "Play carousel" },
};

// Carousel — página "Carousel" del Figma (set 1463:1415, puntos
// 1463:1133; 2026-10-27). Carril horizontal de cards de cualquier tipo
// (slot "Cards" en Figma; acá, los children).
//   Mobile:  ancho completo, padding 16 a los lados, gap 12, cada card de
//            itemWidth (290) para que la siguiente asome. Puntos centrados.
//   Desktop: gap 24, perView cards por vista (4). Puntos a la izquierda y
//            flechas (Icon Button Secondary) a la derecha. Si la caja es
//            angosta, muestra menos cards para que ninguna quede más
//            angosta que minItemWidth (240) (1.29.0).
//   Gap 24 entre el carril y los controles. Puntos: Dot Medium Primary,
//   Filled el activo y Outline Soft el resto, gap 8.
// Avance automático (autoPlay, cada interval ms): pasa a la siguiente card y
// vuelve al inicio al llegar al final. Se pausa con el puntero encima o el
// foco adentro, se detiene si la persona lo pausa o navega a mano, y no
// arranca con prefers-reduced-motion. Hay un botón de pausa (WCAG 2.2.2).
// El carril también se desliza a mano (scroll-snap) y los puntos siguen la
// card visible.
export const AACarousel = ({
  children,
  breakpoint = "mobile",
  itemWidth = 290,
  perView = 4,
  minItemWidth = 240,
  autoPlay = true,
  interval = 5000,
  hasPagination = true,
  hasArrows,
  "aria-label": ariaLabel,
  onChange,
  sx,
}) => {
  const { t } = useLocale();
  const mobile = breakpoint === "mobile";
  const items = React.Children.toArray(children);
  const gap = mobile ? 12 : 24;
  const [boxW, setBoxW] = useState(0);
  const fit = boxW ? Math.max(1, Math.floor((boxW + gap) / (minItemWidth + gap))) : perView;
  const view = mobile ? 1 : Math.max(1, Math.min(perView, items.length, fit));
  const pages = Math.max(1, items.length - view + 1);
  const showArrows = hasArrows ?? !mobile;

  const trackRef = useRef(null);
  useEffect(() => {
    const el = trackRef.current;
    if (!el || mobile || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(([e]) => setBoxW(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [mobile]);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mql.matches);
    const on = (e) => setReduced(e.matches);
    mql.addEventListener?.("change", on);
    return () => mql.removeEventListener?.("change", on);
  }, []);

  const goTo = useCallback((i, behavior = "smooth") => {
    const track = trackRef.current;
    const idx = ((i % pages) + pages) % pages;
    const el = track?.children[idx];
    if (track && el) track.scrollTo?.({ left: el.offsetLeft - track.firstElementChild.offsetLeft, behavior: reduced ? "auto" : behavior });
    setActive(idx);
    onChange?.(idx);
  }, [pages, reduced, onChange]);

  // Los puntos siguen al scroll manual.
  const onScroll = () => {
    const track = trackRef.current;
    if (!track || !track.children.length) return;
    const first = track.children[0];
    const step = first.offsetWidth + gap;
    const idx = Math.min(pages - 1, Math.max(0, Math.round(track.scrollLeft / step)));
    if (idx !== active) { setActive(idx); onChange?.(idx); }
  };

  const playing = autoPlay && !stopped && !reduced && pages > 1;
  useEffect(() => {
    if (!playing || hovered || focused) return;
    const id = setTimeout(() => goTo(active + 1), interval);
    return () => clearTimeout(id);
  }, [playing, hovered, focused, active, interval, goTo]);

  const manual = (i) => { setStopped(true); goTo(i); };

  return (
    <Box
      component="section"
      aria-roledescription={t(STR.carousel)}
      aria-label={ariaLabel}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}
      sx={[{ display: "flex", flexDirection: "column", gap: "24px", width: "100%", minWidth: 0 }, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      <Box
        ref={trackRef}
        onScroll={onScroll}
        onTouchStart={() => setStopped(true)}
        aria-live={playing && !hovered && !focused ? "off" : "polite"}
        sx={{
          position: "relative", display: "flex", gap: `${gap}px`, overflowX: "auto", scrollSnapType: "x mandatory",
          px: mobile ? "16px" : 0, scrollPaddingInline: mobile ? "16px" : 0,
          scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {items.map((child, i) => (
          <Box
            key={i}
            role="group"
            aria-roledescription={t(STR.slide)}
            aria-label={t(STR.of)(i + 1, items.length)}
            sx={{
              flex: mobile ? `0 0 ${itemWidth}px` : `0 0 calc((100% - ${gap * (view - 1)}px) / ${view})`,
              scrollSnapAlign: "start", minWidth: 0, display: "flex", "& > *": { flex: 1, minWidth: 0 },
            }}
          >
            {child}
          </Box>
        ))}
      </Box>
      {(hasPagination || showArrows) && pages > 1 && (
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: mobile ? "center" : "space-between", gap: "8px", px: mobile ? "16px" : 0 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
            {autoPlay && !reduced && (
              <AAIconButton
                size="small" variant="ghost" icon={playing ? PauseOutlined : PlayArrowOutlined}
                aria-label={t(playing ? STR.pause : STR.play)}
                onClick={() => setStopped(playing)}
              />
            )}
            {hasPagination && Array.from({ length: pages }, (_, i) => (
              // Botón de 24 con el Dot de 8 adentro: área táctil suficiente
              // sin agrandar el punto (gap visual 8 entre puntos).
              <Box
                key={i} component="button" type="button"
                aria-label={t(STR.goTo)(i + 1)} aria-current={i === active ? "true" : undefined}
                onClick={() => manual(i)}
                // 1.29.1: 24 × 24 (WCAG 2.5.8; antes 16 de ancho, con los puntos a 16 de distancia).
                sx={{ width: 24, height: 24, p: 0, m: 0, border: 0, background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "4px", "&:focus-visible": { outline: "2px solid", outlineColor: "primary.main", outlineOffset: "1px" } }}
              >
                <Dot size="medium" tone="primary" style={i === active ? "full" : "outlineSoft"} />
              </Box>
            ))}
          </Box>
          {showArrows && (
            <Box sx={{ display: "flex", gap: "8px" }}>
              <AAIconButton variant="secondary" icon={ChevronLeft} aria-label={t(STR.previous)} onClick={() => manual(active - 1)} />
              <AAIconButton variant="secondary" icon={ChevronRight} aria-label={t(STR.next)} onClick={() => manual(active + 1)} />
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
};
