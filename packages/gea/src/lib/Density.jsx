import React, { createContext, useContext } from "react";
import { createTheme, useMediaQuery } from "@mui/material";

// Densidad (1.28.5, pedido de Gandalf: accesibilidad para personas mayores).
// <AAProvider density="comfortable"> sube, en todos los componentes:
//   · texto mínimo 14 (helper text, Input Label flotante, badges, chips
//     Small, caption) y texto de lectura en 16 (Body, opciones de Chip
//     Group, valores de Description List);
//   · objetivos táctiles de 48 de alto: Button (Primary…Ghost) mide 48 o más;
//     Link e Icon Button conservan su tamaño visual y suman un área táctil
//     invisible de 48 × 48 (::before), para no romper las grillas
//     (miniaturas, barras de acciones);
//   · Text Field, Autocomplete y Quantity Stepper de 56 (desktop) / 48
//     (mobile, < 900 px);
//   · helper text en text-secondary en vez de text-tertiary.
// "default" no cambia nada. Figma: modo "Comfortable" en las variables de
// tamaño y tipografía.
export const DensityContext = createContext("default");
export const useDensity = () => useContext(DensityContext);
export const useComfortable = () => useContext(DensityContext) === "comfortable";

export const COMFORTABLE = {
  minText: 14,
  minLine: 20,
  readText: 16,
  readLine: 24,
  target: 48,
  field: { desktop: 56, mobile: 48 },
};

// Tamaño de texto según la densidad (1.28.7). En comfortable sube a 14/20
// como mínimo, o a 16/24 si `read` (texto de lectura u opción para elegir);
// en default devuelve el tamaño del master tal cual.
//   const tx = useTextSize(); sx={{ ...tx(12, 16) }}
// 2.0.0: piso de accesibilidad en todas las densidades: ningún texto por
// debajo de 12px (línea mínima 16). En default, 8/10/11 pasan a 12.
export const MIN_TEXT = 12;
export const MIN_LINE = 16;
export const textSize = (comfortable, fontSize, lineHeight, read = false) => {
  if (!comfortable) return { fontSize: Math.max(fontSize, MIN_TEXT), lineHeight: `${Math.max(lineHeight, fontSize < MIN_TEXT ? MIN_LINE : lineHeight)}px` };
  const min = read ? COMFORTABLE.readText : COMFORTABLE.minText;
  const minLine = read ? COMFORTABLE.readLine : COMFORTABLE.minLine;
  return { fontSize: Math.max(fontSize, min), lineHeight: `${Math.max(lineHeight, minLine)}px` };
};
export const useTextSize = () => {
  const comfortable = useComfortable();
  return (fontSize, lineHeight, read) => textSize(comfortable, fontSize, lineHeight, read);
};

// Alto de campo en comfortable: 56 desktop / 48 mobile. Con `breakpoint`
// explícito manda la prop; si no, el ancho de la ventana.
export const useFieldHeight = (base, breakpoint) => {
  const comfortable = useComfortable();
  const wide = useMediaQuery("(min-width:900px)", { noSsr: true });
  if (!comfortable) return base;
  const bp = breakpoint === "mobile" || breakpoint === "desktop" ? breakpoint : wide ? "desktop" : "mobile";
  return Math.max(base, COMFORTABLE.field[bp]);
};

// Área táctil invisible de 48 × 48 centrada (para Link e Icon Button).
export const HIT_AREA = {
  position: "relative",
  "&::before": {
    content: '""', position: "absolute", top: "50%", left: "50%",
    width: "max(100%, 48px)", height: "max(100%, 48px)", transform: "translate(-50%, -50%)",
  },
};

// Tema MUI en comfortable: tipografía y Button. Se arma una vez por tema base.
const cache = new WeakMap();
export const comfortableTheme = (base) => {
  if (cache.has(base)) return cache.get(base);
  const min = { fontSize: COMFORTABLE.minText, lineHeight: `${COMFORTABLE.minLine}px` };
  const theme = createTheme(base, {
    typography: {
      body1: { fontSize: COMFORTABLE.readText, lineHeight: `${COMFORTABLE.readLine}px` },
      body2: { ...min },
      caption: { ...min },
      overline: { ...min },
      button: { ...min },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            "&:not(.MuiButton-link)": { minHeight: COMFORTABLE.target },
            "&.MuiButton-sizeSmall, &.MuiButton-sizeMedium": { ...min },
            "&.MuiButton-link": HIT_AREA,
          },
        },
      },
      MuiTab: { styleOverrides: { root: { minHeight: COMFORTABLE.target } } },
      // Tooltip (1.28.7): 10/16 del master → 14/20 (padding 6/8 igual).
      MuiTooltip: { styleOverrides: { tooltip: { ...min } } },
    },
  });
  cache.set(base, theme);
  return theme;
};

export const DensityProvider = ({ density = "default", children }) => (
  <DensityContext.Provider value={density === "comfortable" ? "comfortable" : "default"}>{children}</DensityContext.Provider>
);
