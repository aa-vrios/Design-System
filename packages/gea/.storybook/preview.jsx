import React, { useEffect } from "react";
import { ThemeProvider, CssBaseline, GlobalStyles } from "@mui/material";
import { themes } from "@storybook/theming";
import { aaTheme, aaThemeDark, tokensDark, tokenCssVars, motionGlobalStyles } from "../src/theme";
import { CodeInspector } from "./CodeInspector";
import { usePrefersDarkMode } from "./usePrefersDarkMode";
import { LocaleProvider } from "../src/i18n/LocaleContext";
import { stateIconStyles } from "../src/lib/StateIcon";
import { DensityProvider, comfortableTheme } from "../src/lib/Density";

// Mismo bug que ya se había resuelto en el Storybook de INVAP: la pestaña
// "Docs" (autodocs) es una superficie de Storybook aparte del Canvas de
// cada story — sin fijar `docs.theme` renderiza siempre con el tema claro
// por defecto (fondo blanco), aunque el Canvas y el resto de la UI ya estén
// en dark. `parameters` se evalúa una sola vez al cargar el módulo (no es
// reactivo al toggle Light/Dark/Auto en vivo — misma limitación ya
// documentada en manager.js para el sidebar), así que se resuelve una vez
// acá con la misma lógica: URL persistida > preferencia del SO > light.
function resolveInitialDocsTheme() {
  if (typeof window === "undefined") return themes.dark;
  const params = new URLSearchParams(window.location.search);
  const pair = (params.get("globals") || "").split(";").find((kv) => kv.startsWith("theme:"));
  const mode = pair ? pair.split(":")[1] : "auto";
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? true;
  const dark = mode === "dark" || (mode === "auto" && prefersDark);
  return dark ? themes.dark : themes.light;
}

// Toggle Light/Dark/Auto en la toolbar — Auto sigue la preferencia del
// sistema (prefers-color-scheme) y es el default: quien abre el storybook
// por primera vez ve el modo que ya tiene configurado en su SO, no un
// light forzado.
// Toggle de idioma — mismo patrón que el Storybook de INVAP: cada story lee
// el idioma activo vía useLocale() (src/i18n/LocaleContext.jsx).
export const globalTypes = {
  theme: {
    description: "Modo de color del Design System",
    defaultValue: "auto",
    toolbar: {
      title: "Tema",
      icon: "mirror",
      items: [
        { value: "auto", title: "🖥️ Auto" },
        { value: "light", title: "☀️ Light" },
        { value: "dark", title: "🌙 Dark" },
      ],
      dynamicTitle: true,
    },
  },
  // Densidad (1.28.5): igual que <AAProvider density>.
  density: {
    description: "Densidad (comfortable: personas mayores)",
    defaultValue: "default",
    toolbar: {
      title: "Densidad",
      icon: "accessibility",
      items: [
        { value: "default", title: "Default" },
        { value: "comfortable", title: "Comfortable" },
      ],
      dynamicTitle: true,
    },
  },
  locale: {
    name: "Locale",
    description: "Idioma / Language",
    defaultValue: "es",
    toolbar: {
      icon: "globe",
      items: [
        { value: "es", title: "Español", right: "ES" },
        { value: "en", title: "English", right: "EN" },
      ],
      dynamicTitle: true,
    },
  },
};

export const decorators = [
  (Story, context) => {
    const prefersDark = usePrefersDarkMode();
    const mode = context.globals.theme ?? "auto";
    const dark = mode === "dark" || (mode === "auto" && prefersDark);
    const locale = context.globals.locale ?? "es";
    const density = context.globals.density ?? "default";
    const base = dark ? aaThemeDark : aaTheme;
    // Los componentes de MUI que usan Popper (Autocomplete, Select, Menu,
    // Tooltip, Dialog) se portean a document.body por defecto — fuera del
    // <div> de abajo que trae las CSS vars de varTokens inline. Sin esto,
    // cualquier story portalada pierde brand/text/border y cae a negro.
    // Seteándolas también en :root, cualquier portal (que sigue siendo
    // descendiente de <html>) las hereda igual, sin tener que forzar
    // `container` component por component.
    useEffect(() => {
      const vars = tokenCssVars(dark ? "dark" : "light");
      const root = document.documentElement;
      Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
    }, [dark]);
    return (
      <ThemeProvider theme={density === "comfortable" ? comfortableTheme(base) : base}>
        <CssBaseline />
        <GlobalStyles styles={motionGlobalStyles} />
        <GlobalStyles styles={stateIconStyles} />
        <DensityProvider density={density}>
        <LocaleProvider locale={locale}>
          <div
            style={{
              ...tokenCssVars(dark ? "dark" : "light"),
              padding: "clamp(12px, 3vw, 32px)",
              // Antes minHeight:"100vh" fijo — cada story quedaba con un
              // colchón de espacio vacío enorme debajo sin importar cuánto
              // contenido real tuviera. El contenedor ahora se ajusta al
              // contenido interno.
              minHeight: "auto",
              background: dark ? tokensDark.background.default : "#ffffff",
              maxWidth: "100%",
              overflowX: "auto",
              colorScheme: dark ? "dark" : "light",
            }}
          >
            <CodeInspector>
              <Story />
            </CodeInspector>
          </div>
        </LocaleProvider>
        </DensityProvider>
      </ThemeProvider>
    );
  },
];

export const parameters = {
  docs: { theme: resolveInitialDocsTheme() },
  backgrounds: { disable: true },
  layout: "padded",
  // Orden de categorías en el sidebar — Foundation primero (tokens/íconos/
  // tipografía/accesibilidad son la base que el resto de los componentes
  // consume, tiene sentido verla antes). El resto de las categorías no
  // listadas cae después, en orden alfabético (comportamiento default).
  options: {
    storySort: {
      order: ["Foundation", "Actions", "Data Display", "Feedback", "Inputs", "Navigation"],
    },
  },
  // El bloque "Show code" queda COLAPSADO por defecto (default de
  // Storybook) — antes se forzaba abierto, pero ahora cada story además
  // trae su propio panel de HTML/CSS real (ver withCodeInspector abajo),
  // que también arranca colapsado. Dos paneles abiertos de una sería
  // demasiado ruido visual.
  a11y: {
    // axe-core corre en cada story y muestra violaciones en su propio panel
    // — "todo" (no "error") para que junte hallazgos sin romper el build,
    // ya que esto es documentación viva, no un gate de CI.
    test: "todo",
  },
};
