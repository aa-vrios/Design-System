import React from "react";
import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { figmaLinkMarkdown } from "../../figma";

// Documenta las decisiones de accesibilidad del DS AA y por qué — para que
// quien lo herede sepa qué criterio seguir en componentes nuevos y qué NO
// hace falta "arreglar" (los estados disabled de bajo contraste son
// intencionales, exceptuados por WCAG).

const Section = ({ title, children }) => (
  <Box sx={{ p: 2.5, border: "1px solid", borderColor: tokens.border.subtle, borderRadius: "8px", maxWidth: 720 }}>
    <Typography sx={{ fontSize: 16, fontWeight: 700, color: "text.primary", mb: 1.5 }}>{title}</Typography>
    {/* component="div": algunas secciones incluyen listas (<ul>), que no
        pueden ir dentro de un <p>. */}
    <Typography component="div" sx={{ fontSize: 14, color: "text.secondary", lineHeight: 1.6 }}>{children}</Typography>
  </Box>
);

const Code = ({ children }) => (
  <Box
    component="code"
    sx={{ background: "rgba(95,170,176,0.12)", px: 0.75, py: 0.1, borderRadius: "4px", fontSize: 13, fontFamily: "'SF Mono', Menlo, monospace", color: "text.primary" }}
  >
    {children}
  </Box>
);

const STR = {
  pageLabel: { es: "Criterios de accesibilidad del DS AA — WCAG 2.2 AA", en: "AA DS accessibility criteria — WCAG 2.2 AA" },
  muiBaseTitle: { es: "Base: componentes nativos de MUI", en: "Base: native MUI components" },
  muiBaseBody: {
    es: <>La mayoría de los controles (<Code>Button</Code>, <Code>Checkbox</Code>, <Code>Radio</Code>, <Code>Switch</Code>,{" "}
      <Code>Select</Code>, <Code>Autocomplete</Code>, <Code>Tooltip</Code>) son componentes reales de MUI con solo el
      theme y estilos propios encima — heredan gratis el trabajo de accesibilidad de MUI: roles ARIA correctos, manejo
      de foco, navegación por teclado y anuncio de estado en lectores de pantalla. Los componentes 100% custom del DS
      (Icon Button, Floating Button, Button Bar, Menu, Calendar, Toast) son los que necesitan la verificación manual
      de abajo.</>,
    en: <>Most controls (<Code>Button</Code>, <Code>Checkbox</Code>, <Code>Radio</Code>, <Code>Switch</Code>,{" "}
      <Code>Select</Code>, <Code>Autocomplete</Code>, <Code>Tooltip</Code>) are real MUI components with just the
      theme and our own styles on top — they inherit MUI's accessibility work for free: correct ARIA roles, focus
      management, keyboard navigation, and screen-reader state announcements. The DS's 100% custom components (Icon
      Button, Floating Button, Button Bar, Menu, Calendar, Toast) are the ones that needed the manual verification
      below.</>,
  },
  nativeFirstTitle: { es: "Elemento nativo antes que ARIA a mano", en: "Native element before hand-rolled ARIA" },
  nativeFirstBody: {
    es: <>Varios controles custom (ítems del Button Bar, ítems del Menu lateral, filas del Select/Context Menu, celdas de
      día del Calendar) originalmente eran <Code>&lt;div onClick&gt;</Code> — clickeables con mouse pero invisibles
      para teclado: sin <Code>Tab</Code> no había forma de llegar, sin <Code>Enter</Code>/<Code>Espacio</Code> forma
      de activarlos. Se corrigieron a <Code>&lt;button&gt;</Code> real (o <Code>component="button"</Code> en los que
      usan <Code>Stack</Code>) — resuelve foco, rol y activación por teclado sin tener que reconstruir{" "}
      <Code>tabIndex</Code>/<Code>onKeyDown</Code>/<Code>role="button"</Code> a mano. Es la primera regla de ARIA:
      preferir el elemento HTML nativo con la semántica correcta antes que simularla.</>,
    en: <>Several custom controls (Button Bar items, side Menu items, Select/Context Menu rows, Calendar day cells)
      were originally a <Code>&lt;div onClick&gt;</Code> — clickable with a mouse but invisible to the keyboard: no{" "}
      <Code>Tab</Code> to reach them, no <Code>Enter</Code>/<Code>Space</Code> to activate them. They were fixed to a
      real <Code>&lt;button&gt;</Code> (or <Code>component="button"</Code> for the ones built on <Code>Stack</Code>)
      — that resolves focus, role, and keyboard activation without hand-building{" "}
      <Code>tabIndex</Code>/<Code>onKeyDown</Code>/<Code>role="button"</Code>. It's the first rule of ARIA: prefer
      the native HTML element with the correct semantics before simulating one.</>,
  },
  accessibleNamesTitle: { es: "Nombres accesibles en controles de solo ícono", en: "Accessible names on icon-only controls" },
  accessibleNamesBody: {
    es: <>Todo control que muestra solo un ícono (sin texto visible) lleva <Code>aria-label</Code> describiendo la acción
      — un tooltip visual no alcanza, un lector de pantalla no lo anuncia como nombre del control. Se encontraron y
      corrigieron dos casos sin envoltorio de botón real: el ícono de cerrar del <Code>Toast</Code> y el ícono de
      limpiar del <Code>Text Field</Code> — ambos eran un <Code>&lt;Close onClick&gt;</Code> suelto, sin foco, sin
      nombre accesible y con un área clickeable de 13-16px (por debajo del mínimo). Pasaron a{" "}
      <Code>IconButton</Code> real con <Code>aria-label</Code> explícito.</>,
    en: <>Every control that shows only an icon (no visible text) carries an <Code>aria-label</Code> describing the
      action — a visual tooltip isn't enough, a screen reader won't announce it as the control's name. Two cases
      without a real button wrapper were found and fixed: the <Code>Toast</Code> close icon and the{" "}
      <Code>Text Field</Code> clear icon — both were a bare <Code>&lt;Close onClick&gt;</Code>, with no focus, no
      accessible name, and a 13-16px clickable area (below the minimum). They became real{" "}
      <Code>IconButton</Code>s with an explicit <Code>aria-label</Code>.</>,
  },
  targetSizeTitle: { es: "Tamaño mínimo de objetivo (WCAG 2.5.8)", en: "Minimum target size (WCAG 2.5.8)" },
  targetSizeBody: {
    es: <>Todo target clickeable mide al menos 24×24px reales. El Icon Button custom del DS ya cumple en sus 3 tamaños
      (32/40/48px). Los íconos sueltos con <Code>onClick</Code> que no cumplían (cerrar del Toast, limpiar del Text
      Field) se envolvieron en <Code>IconButton</Code> con padding invisible que agranda el área táctil sin cambiar
      el tamaño visual del glyph.</>,
    en: <>Every clickable target measures at least a real 24×24px. The DS's custom Icon Button already meets this in
      its 3 sizes (32/40/48px). The loose icons with <Code>onClick</Code> that didn't (Toast close, Text Field clear)
      were wrapped in an <Code>IconButton</Code> with invisible padding that enlarges the tap area without changing
      the glyph's visual size.</>,
  },
  contrastTitle: { es: "Contraste de color", en: "Color contrast" },
  contrastBody: {
    // Valores medidos con axe-core (WCAG 2.2 AA) el 2026-10-15. Son
    // propiedades de la paleta del Figma, no bugs del código: corregirlos
    // es una decisión de diseño pendiente.
    es: <>Medición con axe-core (WCAG 2.2 AA, 4.5:1 para texto normal) sobre la paleta actual del Figma:
      <ul>
        <li>Teal de marca <Code>#5EADB4</Code> como texto sobre blanco: <b>2.6:1</b> — no pasa (títulos de Accordion/Modal, links Ghost, pestañas).</li>
        <li>Texto blanco sobre <Code>#5FAAB0</Code> (Button Primary, Badge Filled): <b>2.7:1</b> — no pasa.</li>
        <li>Warning <Code>#C75000</Code> sobre <Code>#FFF4E5</Code>: <b>4.2:1</b> — pasa solo para texto grande (18px+ o 14px bold).</li>
        <li>Error, success e info sobre su fondo soft: pasan 4.5:1.</li>
      </ul>
      Se mantienen fieles al Figma. El primer paso que pasa 4.5:1 es Primary-800 <Code>#487F84</Code> (4.5:1, tanto
      como texto sobre blanco como de fondo con texto blanco) y, para warning, Orange-700 <Code>#A94401</Code> (5.5:1). La única excepción intencional son los estados <Code>disabled</Code>: WCAG exceptúa el
      texto de controles inactivos de los requisitos de contraste.</>,
    en: <>Measured with axe-core (WCAG 2.2 AA, 4.5:1 for normal text) on the current Figma palette:
      <ul>
        <li>Brand teal <Code>#5EADB4</Code> as text on white: <b>2.6:1</b> — fails (Accordion/Modal titles, Ghost links, tabs).</li>
        <li>White text on <Code>#5FAAB0</Code> (Primary Button, Filled Badge): <b>2.7:1</b> — fails.</li>
        <li>Warning <Code>#C75000</Code> on <Code>#FFF4E5</Code>: <b>4.2:1</b> — passes for large text only (18px+ or 14px bold).</li>
        <li>Error, success and info on their soft background: pass 4.5:1.</li>
      </ul>
      They stay faithful to Figma. The first step that clears 4.5:1 is Primary-800 <Code>#487F84</Code> (4.5:1, both as
      text on white and as a background behind white text) and, for warning, Orange-700 <Code>#A94401</Code> (5.5:1). The only intentional exception is <Code>disabled</Code> states: WCAG exempts text in
      inactive controls from contrast requirements.</>,
  },
  colorModeTitle: { es: "Modo de color Light / Dark / Auto", en: "Light / Dark / Auto color mode" },
  colorModeBody: {
    es: <>El toolbar del Storybook trae un selector de tema con "Auto" como default — sigue{" "}
      <Code>prefers-color-scheme</Code> del sistema operativo, así que quien abre el Storybook por primera vez ve el
      modo que ya tiene configurado, no un light forzado. Todos los componentes leen sus colores de{" "}
      <Code>varTokens</Code>/<Code>theme.js</Code>, reactivos al modo activo.</>,
    en: <>The Storybook toolbar has a theme selector with "Auto" as the default — it follows the OS's{" "}
      <Code>prefers-color-scheme</Code>, so whoever opens the Storybook for the first time sees the mode they already
      have configured, not a forced light mode. Every component reads its colors from{" "}
      <Code>varTokens</Code>/<Code>theme.js</Code>, reactive to the active mode.</>,
  },
  a11yAddonTitle: { es: "Addon de accesibilidad", en: "Accessibility addon" },
  a11yAddonBody: {
    es: <>Este Storybook corre <Code>@storybook/addon-a11y</Code> (axe-core) — el panel "Accessibility" abajo de cada
      story lista violaciones automáticas en vivo. No reemplaza revisión manual (axe detecta ~57% de los problemas de
      WCAG), pero atrapa regresiones de contraste/ARIA/landmarks antes de que lleguen a producción.</>,
    en: <>This Storybook runs <Code>@storybook/addon-a11y</Code> (axe-core) — the "Accessibility" panel below each
      story lists automatic violations live. It doesn't replace manual review (axe catches ~57% of WCAG issues), but
      it catches contrast/ARIA/landmark regressions before they reach production.</>,
  },
  keyboardIntro: {
    es: "Navega con el teclado (Tab) hasta este botón y actívalo con Enter o Espacio — no solo con click de mouse.",
    en: "Tab through with the keyboard to this button and activate it with Enter or Space — not just a mouse click.",
  },
  activated: { es: "Activado", en: "Activated" },
  time: { es: "vez", en: "time" },
  times: { es: "veces", en: "times" },
};

export default {
  title: "Foundation/Accessibility",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: figmaLinkMarkdown() } } },
};

export const Guidelines = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={2.5}>
      <Typography sx={{ fontSize: 12, color: "text.secondary", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700 }}>
        {t(STR.pageLabel)}
      </Typography>

      <Section title={t(STR.muiBaseTitle)}>{t(STR.muiBaseBody)}</Section>
      <Section title={t(STR.nativeFirstTitle)}>{t(STR.nativeFirstBody)}</Section>
      <Section title={t(STR.accessibleNamesTitle)}>{t(STR.accessibleNamesBody)}</Section>
      <Section title={t(STR.targetSizeTitle)}>{t(STR.targetSizeBody)}</Section>
      <Section title={t(STR.contrastTitle)}>{t(STR.contrastBody)}</Section>
      <Section title={t(STR.colorModeTitle)}>{t(STR.colorModeBody)}</Section>
      <Section title={t(STR.a11yAddonTitle)}>{t(STR.a11yAddonBody)}</Section>
    </Stack>
  );
};

export const KeyboardDemo = () => {
  const { t } = useLocale();
  const [count, setCount] = useState(0);
  return (
    <Stack spacing={2}>
      <Typography sx={{ fontSize: 13, color: "text.secondary" }}>
        {t(STR.keyboardIntro)}
      </Typography>
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        style={{
          alignSelf: "flex-start",
          padding: "10px 20px",
          borderRadius: 8,
          border: "none",
          background: tokens.brand.main,
          color: "#fff",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 600,
          fontSize: 14,
          cursor: "pointer",
        }}
      >
        {t(STR.activated)} {count} {count === 1 ? t(STR.time) : t(STR.times)}
      </button>
    </Stack>
  );
};
KeyboardDemo.storyName = "Focus ring (prueba con Tab)";
