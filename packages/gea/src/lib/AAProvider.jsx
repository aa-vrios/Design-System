import React, { useEffect, useState } from "react";
import { ThemeProvider, CssBaseline, GlobalStyles } from "@mui/material";
import { aaTheme, aaThemeDark, tokenCssVars, motionGlobalStyles } from "../theme";
import { LocaleProvider } from "../i18n/LocaleContext";
import { stateIconStyles } from "./StateIcon";

// Preferencia de color del sistema, reactiva (si el usuario cambia el modo
// del SO con mode="auto", la app lo sigue sin recargar).
const usePrefersDark = () => {
  const query = "(prefers-color-scheme: dark)";
  const [dark, setDark] = useState(() => typeof window !== "undefined" && !!window.matchMedia?.(query).matches);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mql = window.matchMedia(query);
    const onChange = (e) => setDark(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return dark;
};

/**
 * AAProvider — envuelve la app con todo lo que el DS necesita: el tema MUI de
 * Alquiler Argentina (light/dark), las variables CSS de los tokens (los
 * componentes usan `var(--sb-…)` para responder al modo) y el idioma de los
 * textos internos (aria-labels, "Buscar", etc.).
 *
 * Es el equivalente al decorador global del Storybook: lo que se ve en el
 * Storybook es exactamente lo que se ve en la app.
 *
 * @param {"light"|"dark"|"auto"} mode  "auto" sigue la preferencia del SO.
 * @param {"es"|"en"} locale
 * @param {boolean} baseline  incluye el CssBaseline de MUI (default true).
 */
export const AAProvider = ({ mode = "light", locale = "es", baseline = true, children }) => {
  const prefersDark = usePrefersDark();
  const dark = mode === "dark" || (mode === "auto" && prefersDark);
  return (
    <ThemeProvider theme={dark ? aaThemeDark : aaTheme}>
      {baseline && <CssBaseline />}
      <GlobalStyles styles={{ ":root": { ...tokenCssVars(dark ? "dark" : "light"), colorScheme: dark ? "dark" : "light" } }} />
      <GlobalStyles styles={motionGlobalStyles} />
      <GlobalStyles styles={stateIconStyles} />
      <LocaleProvider locale={locale}>{children}</LocaleProvider>
    </ThemeProvider>
  );
};
