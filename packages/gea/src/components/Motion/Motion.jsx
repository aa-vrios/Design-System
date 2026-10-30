import React, { useEffect, useRef, useState } from "react";
import { Box, useMediaQuery } from "@mui/material";
import { keyframes } from "@mui/material/styles";
import { useLocale } from "../../i18n/LocaleContext";

// Motion — página "Motion" del Figma (2026-10-27). Entradas al hacer scroll,
// contadores y títulos palabra por palabra, sobre las variables de motion
// del DS (AA_MOTION / --motion-duration-*, --motion-easing-*), que ya pasan
// a 0ms con "reducir movimiento". Lo escalonado con delay se apaga además
// con la media query. Base: src/components/motion.jsx de Gandalf.

const srOnly = { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" };
const REDUCED = "@media (prefers-reduced-motion: reduce)";

export const useAAReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)", { noSsr: true });

// true cuando el elemento entra en pantalla (una sola vez).
export const useAAInView = ({ threshold = 0.15, rootMargin = "0px 0px -40px 0px" } = {}) => {
  const ref = useRef(null);
  const reduced = useAAReducedMotion();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (reduced || typeof IntersectionObserver === "undefined") { setVisible(true); return undefined; }
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold, rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced, threshold, rootMargin]);
  return [ref, visible || reduced];
};

/**
 * Entrada al aparecer en pantalla: fade + subida corta, una sola vez.
 * delay (ms) escalona hermanos; distance en px (16); duration y easing
 * aceptan valores CSS (por defecto complex y emphasized).
 */
export const AAReveal = ({
  children,
  delay = 0,
  distance = 16,
  duration = "var(--motion-duration-complex, 300ms)",
  easing = "var(--motion-easing-emphasized, cubic-bezier(0.3, 0, 0, 1))",
  component = "div",
  sx,
  ...props
}) => {
  const [ref, visible] = useAAInView();
  const d = typeof duration === "number" ? `${duration}ms` : duration;
  return (
    <Box
      ref={ref}
      component={component}
      sx={[{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : `translateY(${distance}px)`,
        transition: `opacity ${d} ${easing} ${delay}ms, transform ${d} ${easing} ${delay}ms`,
        [REDUCED]: { opacity: 1, transform: "none", transition: "none" },
      }, ...(Array.isArray(sx) ? sx : [sx])]}
      {...props}
    >
      {children}
    </Box>
  );
};

// Número dentro de un texto con formato del idioma: es usa "." de miles y
// "," decimal ("+90 mil", "$86.000", "4,9 ★"); en usa "," y ".".
const parseNumber = (text, locale) => {
  const es = locale !== "en";
  const re = es ? /(\d[\d.]*)(,\d+)?/ : /(\d[\d,]*)(\.\d+)?/;
  const m = text.match(re);
  if (!m) return null;
  const int = m[1].replace(es ? /\./g : /,/g, "");
  const decimals = m[2] ? m[2].length - 1 : 0;
  return { match: m[0], target: Number(int + (m[2] ? "." + m[2].slice(1) : "")), decimals };
};

/**
 * Cuenta desde 0 hasta el número de `value` (con ease-out) cuando entra en
 * pantalla, manteniendo el resto del texto y el formato del idioma. El valor
 * final queda para lectores de pantalla; el conteo es aria-hidden.
 */
export const AACountUp = ({ value, duration = 1200, delay = 0 }) => {
  const { locale } = useLocale();
  const reduced = useAAReducedMotion();
  const [ref, visible] = useAAInView();
  const text = String(value);
  const parsed = parseNumber(text, locale);
  const fmt = (n) => n.toLocaleString(locale === "en" ? "en-US" : "es-AR", { minimumFractionDigits: parsed?.decimals ?? 0, maximumFractionDigits: parsed?.decimals ?? 0 });
  const [shown, setShown] = useState(() => (parsed && !reduced ? fmt(0) : null));
  useEffect(() => {
    if (!parsed || reduced || !visible) return undefined;
    let raf;
    const start = performance.now() + delay;
    const step = (now) => {
      const p = Math.max(0, Math.min(1, (now - start) / duration));
      setShown(fmt(parsed.target * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [visible, reduced]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!parsed) return <span ref={ref}>{text}</span>;
  return (
    <span ref={ref}>
      <span aria-hidden>{shown === null || reduced ? text : text.replace(parsed.match, shown)}</span>
      <Box component="span" sx={srOnly}>{text}</Box>
    </span>
  );
};

const rise = keyframes`
  from { opacity: 0; transform: translateY(0.4em); }
  to { opacity: 1; transform: none; }
`;

/**
 * Texto que entra palabra por palabra (fade + subida de 0,4 em, `step` ms
 * entre palabras) al aparecer en pantalla. El texto completo queda para
 * lectores de pantalla. Va adentro del título: <h2><AAWordReveal>…</AAWordReveal></h2>.
 */
export const AAWordReveal = ({ children, delay = 0, step = 60 }) => {
  const [ref, visible] = useAAInView();
  const text = String(children);
  const words = text.split(" ");
  return (
    <span ref={ref}>
      <Box component="span" sx={srOnly}>{text}</Box>
      <span aria-hidden>
        {words.map((w, i) => (
          <Box
            key={`${w}-${i}`}
            component="span"
            sx={{
              display: "inline-block", whiteSpace: "pre",
              opacity: visible ? undefined : 0,
              animation: visible ? `${rise} var(--motion-duration-complex, 300ms) var(--motion-easing-emphasized, ease) ${delay + i * step}ms both` : "none",
              [REDUCED]: { opacity: 1, animation: "none" },
            }}
          >
            {w}{i < words.length - 1 ? " " : ""}
          </Box>
        ))}
      </span>
    </span>
  );
};

const zoomIn = keyframes`
  from { transform: scale(1.06); }
  to { transform: scale(1); }
`;

/**
 * Zoom lento de una imagen al montar (1,06 → 1 en --motion-duration-zoom).
 * Se aplica con sx: <Box component="img" sx={aaZoomSx} />. El contenedor
 * debería tener overflow: hidden.
 */
export const aaZoomSx = {
  animation: `${zoomIn} var(--motion-duration-zoom, 6000ms) var(--motion-easing-standard, ease) both`,
  [REDUCED]: { animation: "none" },
};
