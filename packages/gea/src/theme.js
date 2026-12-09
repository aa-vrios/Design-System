import { createTheme } from "@mui/material/styles";
import { tokensDark } from "./tokensDark";
import { figmaVarsLight, figmaVarsDark } from "./figmaVars";

// Tokens del Figma "AA — Design System V2-2026" (TWzG4DJssyGQBPeNoDak7J).
// Grupos de color "con nombre" (brand, text, chips…) que usan los
// componentes. Desde 1.9.0 salen de las variables del Figma en vez de hex
// fijos: así un cambio de escala (ej. la Primary nueva con 500 = #5BA6AC)
// entra solo al regenerar figmaVars.js. Light y dark usan cada uno sus
// propios valores (desde 2026-10-21 también en los tonos de feedback).
const FEEDBACK = ["error", "warning", "success", "info"];
const CHIP_TONES = ["primary", "secondary", "success", "error", "warning", "info", "violet", "teal", "maroon"];
const fromVars = (V, F = V) => ({
  brand: {
    main: V["brand-primary"], hover: V["brand-primary-hover"], active: V["brand-primary-active"],
    deep: V["button-primary-active"], light: V["brand-primary-subtle"],
    softHover: V["background-soft-hover-primary"], soft: V["button-ghost-hover"],
    border: V["action-primary"], softDefault: V["background-soft-default-primary"], outline: V["button-outline-border"],
  },
  // Par "tint": contenido brand sobre fondo brand-subtle (avatares, barras).
  tint: { bg: V["brand-primary-subtle"], fg: V["action-primary"], hoverBg: V["background-soft-hover-primary"], pressedBg: V["background-soft-active-primary"], disabledFg: V["text-disabled"] },
  text: { primary: V["text-primary"], secondary: V["text-secondary"], tertiary: V["text-tertiary"], disabled: V["text-disabled"], inverse: V["text-inverse"] },
  background: { default: V["background-default"], subtle: V["background-subtle"], surface: V["background-surface"] },
  // border-strong se borró del Figma (sin uso): queda el gris de text-tertiary.
  border: { default: V["border-default"], subtle: V["border-subtle"], strong: V["text-tertiary"], focus: V["border-focus"] },
  action: { disabledBg: V["action-disabled-bg"], disabledText: V["action-disabled-text"], disabledBorder: V["button-outline-disabled-border"] },
  ...Object.fromEntries(FEEDBACK.map((x) => [x, {
    main: F[`icon-${x}`], hover: F[`button-primary-${x}-hover`], active: F[`button-primary-${x}-active`],
    border: F[`chip-${x}-outline-border-hover`], soft: F[`button-ghost-${x}-hover`],
    ghostHover: F[`button-ghost-${x}-hover`], ghostActive: F[`button-ghost-${x}-active`],
    btnMain: V[`button-primary-${x}-bg`], btnHover: V[`button-primary-${x}-hover`], btnActive: V[`button-primary-${x}-active`],
    btnGhostHover: V[`button-ghost-${x}-hover`], btnGhostActive: V[`button-ghost-${x}-active`], btnText: V["text-inverse"],
    ...(x === "error" && { alertBg: V["alert-error-bg"], alertBorder: V["alert-error-border"], alertText: V["alert-error-text"] }),
  }])),
  // Resumen por tono de las variables Chip/* (estándar de tonos del
  // 2026-10-21): bg = Filled Soft, border/text = Outline, softBg = Outline
  // Soft. Chip, Badge y Dot leen la variable exacta de cada variante.
  chips: Object.fromEntries(CHIP_TONES.map((x) => [x, {
    bg: V[`chip-${x}-filled-soft-bg`], border: V[`chip-${x}-outline-border`],
    text: V[`chip-${x}-outline-text`], softBg: V[`chip-${x}-outline-soft-bg`],
  }])),
  // "Icon Semantic" del Figma (nodo 11:46). OJO: el tono "secondary" acá es
  // gris neutro (icon-secondary), no el dorado de `brandSecondary`.
  icon: {
    primary: V["icon-primary"], secondary: V["icon-secondary"], tertiary: V["icon-tertiary"],
    disabled: V["icon-disabled"], inverse: V["icon-inverse"], brand: V["icon-action-primary"],
    ...Object.fromEntries([...FEEDBACK, "teal", "violet", "maroon"].map((x) => [x, V[`icon-${x}`]])),
  },
  progress: { primary: V["progress-primary"], track: V["progress-track-primary"], border: V["button-primary-active"] },
});

// Sin variables semánticas propias en Figma (escala Secondary y gris de chip
// neutral): quedan fijos, light acá y dark en tokensDark.js.
const brandSecondary = {
  main:   "#b88e23",  // Secondary/color-secondary-600
  hover:  "#987620",  // Secondary/color-secondary-700
  active: "#725a1d",  // Secondary/color-secondary-800
  deep:   "#4f3f17",  // Secondary/color-secondary-900
  light:  "#f9f1dc",  // Secondary/color-secondary-100
  softHover: "#f2e1b5",
  soft:   "#fdfaf2",
  border: "#e1b546",  // Action/Secondary action-secondary (light)
};
const chipNeutral = { bg: "#e0e0e0", border: "#c9c9c9", text: "#595959", softBg: "#fafafacc" };

const light = fromVars(figmaVarsLight);
const tokens = {
  ...light,
  brandSecondary,
  chips: { ...light.chips, neutral: chipNeutral },
  // "Border Radius" del archivo de Semantic Tokens — antes solo tenía
  // xs/md/xl/round, faltaban sm (6) y lg (12), que sí se usan en Card
  // (radius 12) y otros componentes.
  radius: { none: 0, xs: 4, sm: 6, md: 8, lg: 12, xl: 16, round: 999 },
  // Escalas genéricas del archivo de Semantic Tokens (Spacing/Height/
  // Padding/Gap) — no ligadas a un componente puntual, para layout y
  // composición entre componentes. Antes no existían en el theme.
  spacing: { 0: 0, 4: 4, 8: 8, 12: 12, 16: 16, 20: 20, 24: 24, 32: 32, 40: 40, 48: 48, 64: 64, 80: 80, 96: 96 },
  heightScale: { xs: 24, sm: 32, md: 40, lg: 48, xl: 56 },
  paddingScale: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, "2xl": 28, "3xl": 40 },
  gapScale: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, "2xl": 32, "3xl": 40 },
  // Dimensiones exactas — reconciliadas contra el archivo de Semantic Tokens
  // (measurements) que Figma exporta aparte de los colores. Varios de estos
  // valores NO coincidían con lo que el DS venía usando (ver comentarios
  // puntuales) — se corrigen acá una sola vez, en la fuente de verdad, en
  // vez de en cada componente por separado.
  dims: {
    button:  {
      // height.S: Figma bajó button-height-sm de 32 a 28 (edición de Marco,
      // reconciliación 2026-08). icon.M/L: button-icon-md/lg subieron de
      // 18/20 a 20/24 en la misma pasada.
      // XL: 4to tamaño real (Size=Extra Large, nodo 13:240) — el DS solo
      // tenía S/M/L. Height/padX/icon vienen de button-height-xxl/
      // button-padding-x-xxl/button-icon-xxl (ya en semantic-dimensions.json
      // desde el inicio de esta reconciliación, sin usar hasta ahora). Sin
      // gap-xxl ni radius-xxl propios en el archivo — reutiliza los de L.
      height: { S: 28, M: 40, L: 52, XL: 60 }, padX: { S: 8, M: 12, L: 16, XL: 20 },
      // padY: documentado, no aplicado (mismo motivo que abajo — altura ya
      // fija y correcta). gap: sí aplicado, corrige el margin fijo de MUI.
      // radius: "Button/Radius" sigue la escala de los campos (2026-10-26):
      // button-radius-sm/md/lg/xl = alias de radius-xs/sm/md/lg (4/6/8/12),
      // igual que Text Field, Autocomplete y Quantity Stepper del mismo
      // tamaño, para que botón y campo coincidan en una fila de formulario.
      padY: { S: 8, M: 12, L: 16, XL: 20 }, gap: { S: 4, M: 8, L: 8, XL: 8 }, radius: { S: 4, M: 6, L: 8, XL: 12 },
      // font: alineado a Font Family/Size/Component/"Button S/M/L" del
      // Figma (10/12/16) — antes 13/14/16, un resabio previo a esta
      // reconciliación (no correspondía a ninguna categoría real del
      // archivo de tipografía). XL comparte el fontSize de L (16) — Figma
      // no define un paso de tipografía propio para Extra Large.
      font: { S: 12, M: 12, L: 16, XL: 16 }, icon: { S: 16, M: 20, L: 24, XL: 28 }, // 2.0.0: S 10 → 12 (piso de accesibilidad)
    },
    chip:    {
      height: { S: 28, M: 32, L: 36 }, font: { S: 12, M: 13, L: 14 },
      padX: { S: 8, M: 8, L: 10 }, padY: { S: 4, M: 6, L: 8 }, gap: { S: 4, M: 6, L: 8 },
      icon: { S: 14, M: 16, L: 18 }, radius: { S: 999, M: 999, L: 999 },
    },
    badge:   {
      // Variables Badge/* de Figma (2026-10-20). El master ata el alto a
      // badge-height-* (16/20/24), que manda sobre padY.
      height: { S: 20, M: 24, L: 28 }, font: { S: 12, M: 12, L: 14 }, // 2.0.0: piso de 12px
      padX: { S: 4, M: 8, L: 8 }, padY: { S: 4, M: 6, L: 8 }, radius: { S: 4, M: 4, L: 4 },
    },
    avatar:  {
      S: 32, M: 40, L: 48,
      // avatar-icon-* de Figma (2026-10-20). Las variables avatar-font-size-*
      // se borraron del archivo (el master no tiene variante de iniciales).
      icon: { S: 16, M: 20, L: 24 },
    },
    spinner: { XS: 12, S: 16, M: 20, L: 24, XL: 32 },
    dot:     { S: 4, M: 8 },
    // Categorías nuevas del archivo de Semantic Tokens que este DS todavía
    // no exponía en theme.js — antes vivían hardcodeadas (o ausentes) en
    // cada componente.
    accordion: { closedHeight: 56, closedHeightMobile: 52, closedHeightDesktop: 56, closedPadding: 16, closedIcon: 20, openPadding: 16, openGap: 12 },
    card:      { padding: 16, gap: 12, radius: 16 },
    buttonBar: { gap: 8, padding: 8 },
    textField: {
      // Confirmado: height/icon/gap se exponen como un eje `size` propio
      // (small/medium/large), independiente del `variant` visual (Primary/
      // Secondary/Tertiary) — ver Text Field .stories.jsx. padX/padY quedan
      // SOLO documentados acá, sin aplicar: esos paddings están atados a
      // mano al posicionamiento del label flotante por variante (medido vía
      // Playwright), no por tamaño — tocarlos arriesgaba romper esa
      // geometría ya verificada sin necesidad real.
      height: { S: 32, M: 40, L: 52, XL: 60 },
      padX: { S: 12, M: 12, L: 12 }, padY: { S: 8, M: 12, L: 16 },
      icon: { S: 16, M: 20, L: 24, XL: 24 }, gap: { S: 4, M: 4, L: 4 },
    },
    toast: { width: 280, padding: 12, gap: 12, icon: 20, radius: 8, title: 12, description: 12 },
    modal: { padding: 24, gapBody: 8, gapCta: 12, maxWidth: 580 },
    // Tab/* — 15 variables nuevas del archivo (2026-10-15). OJO: el master
    // de Tab (18:888) no las aplica todas: usa padding X 12 y gap 4 fijos;
    // solo coinciden altura (28/36/44) e ícono (16/20/24).
    tab: { height: { S: 28, M: 36, L: 44 }, padX: { S: 8, M: 12, L: 16 }, padY: { S: 12, M: 16, L: 24 }, gap: { S: 4, M: 8, L: 12 }, icon: { S: 16, M: 20, L: 24 } },
    // Escala genérica de tamaños de ícono (Foundation/Icon del archivo,
    // sin atar a un componente puntual) + stroke/padding.
    iconSize:    { xs: 12, sm: 16, md: 20, lg: 24, xl: 32 },
    iconStroke:  { default: 1.5, bold: 2 },
    iconPadding: { sm: 16, md: 20, lg: 24 },
  },
};

const makeTheme = (t, mode) => createTheme({
  palette: {
    mode,
    primary: { main: t.brand.main, light: t.brand.light, dark: t.brand.active, contrastText: t.v["text-inverse"] },
    secondary: { main: t.brandSecondary.main, light: t.brandSecondary.light, dark: t.brandSecondary.active, contrastText: t.v["text-inverse"] },
    error:   { main: t.error.main,   dark: t.error.hover,   contrastText: t.v["text-inverse"] },
    warning: { main: t.warning.main, dark: t.warning.hover, contrastText: t.v["text-inverse"] },
    success: { main: t.success.main, dark: t.success.hover, contrastText: t.v["text-inverse"] },
    info:    { main: t.info.main,    dark: t.info.hover,    contrastText: t.v["text-inverse"] },
    // "Inverse Color" del master de Button/Icon Button (fondos oscuros).
    // Se registra como color de paleta para poder usar color="inverse".
    inverse: { main: "#ffffff", light: "#ffffff", dark: "#ffffff", contrastText: "#141414" },
    // Tono gris de Button (color="neutral"), para acciones secundarias.
    neutral: { main: t.v["button-primary-neutral-bg"], dark: t.v["button-primary-neutral-hover"], light: t.v["button-ghost-neutral-hover"], contrastText: t.v["text-inverse"] },
    background: { default: t.background.default, paper: t.background.surface },
    text: { primary: t.text.primary, secondary: t.text.secondary, disabled: t.text.disabled },
    divider: t.border.subtle,
    action: { disabledBackground: t.action.disabledBg, disabled: t.action.disabledText },
  },
  typography: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    // Escala exacta: Font Family/Size · Line Height · Letter Spacing del Figma
    button: { textTransform: "none", fontWeight: 700, fontSize: 12, lineHeight: "20px", letterSpacing: 0.2 }, // Component/Button M Bold
    h1: { fontSize: 40, lineHeight: "48px", fontWeight: 400, letterSpacing: 0 }, // Display S
    h2: { fontSize: 32, lineHeight: "40px", fontWeight: 400 },
    h3: { fontSize: 28, lineHeight: "36px", fontWeight: 400 },
    h4: { fontSize: 24, lineHeight: "32px", fontWeight: 400 },
    h5: { fontSize: 20, lineHeight: "28px", fontWeight: 600 },  // Title L
    h6: { fontSize: 18, lineHeight: "24px", fontWeight: 600 },  // Title M
    subtitle1: { fontSize: 16, lineHeight: "24px", fontWeight: 600 },                     // Subtitle L
    subtitle2: { fontSize: 14, lineHeight: "20px", fontWeight: 600, letterSpacing: 0.1 }, // Subtitle S
    body1: { fontSize: 14, lineHeight: "20px", fontWeight: 400, letterSpacing: 0.1 },   // Body M
    body2: { fontSize: 12, lineHeight: "18px", fontWeight: 400, letterSpacing: 0.2 },   // Body S
    caption: { fontSize: 12, lineHeight: "16px", fontWeight: 400, letterSpacing: 0.3 }, // Caption M
    overline: { fontSize: 12, lineHeight: "16px", fontWeight: 600, letterSpacing: 0.1, textTransform: "uppercase" }, // Overline M
  },
  shape: { borderRadius: t.radius.xs },
  components: {
    // Link de texto (revisión Gandalf 2026-10-26): no tenía override y salía
    // con el primary.main de MUI (brand 600, < 4,5:1 sobre blanco). Mismos
    // colores que el Button variant="link" primary: button-primary-hover
    // (700) en reposo y button-primary-active (800) en hover/active.
    // Siempre subrayado; foco visible con anillo brand-primary.
    // Fondo detrás de modales y drawers: variable background-scrim (negro
    // 50 % en claro, 70 % en oscuro; 2026-10-27). Los backdrops invisibles
    // (menús, popovers) no se tocan.
    MuiBackdrop: {
      variants: [{ props: { invisible: false }, style: { backgroundColor: t.v["background-scrim"] } }],
    },
    MuiLink: {
      defaultProps: { underline: "always" },
      styleOverrides: {
        root: {
          color: t.v["button-primary-hover"],
          textDecorationColor: "currentColor",
          textUnderlineOffset: "2px",
          fontWeight: 600,
          borderRadius: 2,
          transition: "color var(--motion-duration-short, 100ms) var(--motion-easing-standard, ease)",
          "&:hover, &:active": { color: t.v["button-primary-active"] },
          "&:focus-visible": { outline: `2px solid ${t.v["brand-primary"]}`, outlineOffset: "2px" },
        },
      },
    },
    MuiButton: (() => {
      // Button — master del Figma (nodo 13:240, verificado vía API): 282
      // instancias (6 variantes × 5 tonos × 3 tamaños × hasta 4 estados).
      // Las 6 variantes reales son Primary/Secondary/Soft/Tertiary/Ghost/Link
      // — el componente tenía "tinted" y un "link" subrayado inventados que
      // no correspondían a ningún valor real del archivo. Mapeo a MUI:
      //   Primary   → variant="contained" (ya era correcto)
      //   Tertiary  → variant="outlined"  (ya era correcto: borde siempre
      //               visible, el fill se llena en hover/active)
      //   Ghost     → variant="text"      (ya era correcto en fondo, faltaba
      //               que el texto se oscurezca en hover/active)
      //   Secondary → variant="secondary" (nueva)
      //   Soft      → variant="soft"      (ya existía, sin sus 3 estados)
      //   Link      → variant="link"      (reescrita: mismo fondo que Ghost,
      //               pero el texto sigue la curva main→hover→active en
      //               TODOS los tonos, no solo brand — y sin subrayado)
      // Brand tiene 4 escalones de color (main/hover/active/deep); los otros
      // 4 tonos solo tienen 3 — por eso su texto no se oscurece en Secondary/
      // Soft (no hay un 4to escalón), pero si en Link (que usa hover/active
      // directamente, no un escalón extra).
      // Sin tono "secondary": el Button real de Figma (nodo 13:240, 376
      // variantes) solo tiene 5 tonos — Brand/Error/Warning/Success/Info —
      // verificado vía API. Se había agregado "secondary" acá antes de
      // poder leer el archivo directamente, por analogía con Badge/Chip
      // (que sí lo tienen); no correspondía a este componente puntual.
      const TONES = [
        { color: "primary",   s: t.brand,   c: t.chips.primary,   isBrand: true },
        { color: "error",     s: t.error,   c: t.chips.error },
        { color: "warning",   s: t.warning, c: t.chips.warning },
        { color: "success",   s: t.success, c: t.chips.success },
        { color: "info",      s: t.info,    c: t.chips.info },
        // Neutral (2026-10-21): acciones secundarias grises ("Cancelar",
        // "Descartar"). Variables Button/Feedback/*/Neutral del Figma.
        { color: "neutral",   s: t.text,    c: t.chips.neutral },
      ];

      const BTN_PAD = { S: 8, M: 12, L: 16, XL: 16 };
      const btnSize = (k) => ({
        // En Figma el borde de 1px es interior (no suma); en CSS suma, así que
        // el padding resta 1 y todas las variantes llevan borde (Primary
        // transparente) para que el contenido quede donde dice el master.
        height: t.dims.button.height[k], padding: `0 ${BTN_PAD[k] + 3}px`, fontSize: t.dims.button.font[k],
        lineHeight: `${{ S: 18, M: 20, L: 24, XL: 24 }[k]}px`, letterSpacing: k === "S" ? 0.3 : 0.2, borderRadius: t.dims.button.radius[k],
        "&:has(.MuiButton-startIcon)": { paddingLeft: BTN_PAD[k] - 1 },
        "&:has(.MuiButton-endIcon)": { paddingRight: BTN_PAD[k] - 1 },
        "& .MuiButton-startIcon": { marginLeft: 0, marginRight: "4px" },
        "& .MuiButton-endIcon": { marginRight: 0, marginLeft: "4px" },
        "& .MuiButton-startIcon > *:nth-of-type(1), & .MuiButton-endIcon > *:nth-of-type(1)": { fontSize: t.dims.button.icon[k] },
      });
      const styleOverrides = {
        root: {
          // borderRadius sale de la categoría "Button/Radius" (t.dims.button.
          // radius, ver arriba): 6 por defecto (Medium); cada tamaño lo pisa
          // abajo con su valor (4 / 6 / 8 / 12).
          borderRadius: t.dims.button.radius.M,
          fontWeight: 700,
          transition: "background 0.18s ease, border-color 0.18s ease, color 0.18s ease",
          "&.Mui-disabled": { background: t.action.disabledBg, color: t.action.disabledText },
          // Focus (master 13:240, State=Focus): mismo fondo que Default y un
          // Focus Ring de 2px action-primary a 2px del botón (radio del botón
          // + 4). En Inverse Color el anillo es inverse-text (ver variants).
          "&.Mui-focusVisible": { outline: `2px solid ${t.v["action-primary"]}`, outlineOffset: "2px" },
        },
        // Alturas y paddings exactos: 32/40/48 · 8/12/16 · 13/14/16. El
        // padding vertical del archivo de Semantic Tokens (button-padding-
        // y-* = 8/12/16) NO se aplica encima de esto — la altura ya está
        // fija y correcta (coincide 1:1 con button-height-*), y sumar
        // padding-y a una altura ya fija dejaría muy poco alto real para el
        // texto (32px de alto - 16px de padding-y = 16px de contenido,
        // insuficiente para 13-14px de fuente con line-height normal).
        // gap: MUI trae un margin fijo (~8px) en startIcon/endIcon sin
        // importar el tamaño — el archivo real define un gap que SÍ escala
        // (button-gap-sm/md/lg = 4/8/8), corregido acá por tamaño.
        // Geometría medida en el master 13:240 (2026-10-15): el botón tiene
        // padding S8/M12/L16/XL16 y ADENTRO el "Label" suma 4px a cada lado,
        // con gap 0 entre ícono y label. Resultado: borde→texto = pad+4;
        // borde→ícono = pad; ícono→texto = 4. Antes faltaban esos 4px (los
        // botones quedaban 8px más angostos que en Figma).
        sizeSmall:  btnSize("S"),
        sizeMedium: btnSize("M"),
        sizeLarge:  btnSize("L"),
      };
      // Matriz de color reconciliada el 2026-10-15 contra el master 13:240
      // (5 tonos × 6 variantes × Default/Hover/Active + Disabled, leyendo el
      // binding real de fill/stroke/texto de cada variante Medium). Es la
      // MISMA matriz que Icon Button (IconButton.stories.jsx) más Link.
      // Diferencias corregidas respecto de la versión anterior: bordes de
      // Hover/Active de Tertiary/Secondary = button-outline-*-border (antes
      // el borde pastel del chip o el `main` del tono), Active de Soft/
      // Secondary Brand = background-soft-active-primary (#5EADB4), el
      // pastel de Error es alert-error-border (#F08080 desde 2026-10-18), Link
      // con fondo ghost-*-hover/active y texto primary-*-hover/active, y
      // deshabilitado distinto por variante.
      // Revisión 2026-10-17: cada estado apunta a la variable exacta del
      // master (t.v["…"]), no a un token equivalente en light: varias
      // variables comparten color en light y difieren en dark.
      const V = t.v;
      // Revisión 2026-10-21: la misma escalera en los 5 tonos (Brand ya no
      // usa brand-primary 500 como texto, que no contrastaba sobre los
      // fondos pastel; Error deja las variables de alerta). Pasos:
      // s50/s100/s200 fondos, b200/b300 bordes, text = 800 del tono,
      // l600/l700/l800 = texto de Link en Default/Hover/Active (desde
      // 2026-10-21 arranca en el 700 del tono: el 600 no llegaba a 4,5:1).
      const steps = (color) => {
        if (color === "neutral") return {
          s50: V["button-ghost-neutral-hover"], s100: V["button-ghost-neutral-active"], s200: V["button-neutral-soft-active"],
          b200: V["button-outline-neutral-border-subtle"], b300: V["button-outline-neutral-border"], text: V["button-outline-neutral-text"],
          l600: V["button-primary-neutral-bg"], l700: V["button-outline-neutral-text"], l800: V["button-outline-neutral-text"],
        };
        if (color === "primary") return {
          s50: V["button-ghost-hover"], s100: V["button-ghost-active"], s200: V["chip-primary-filled-soft-border"],
          b200: V["chip-primary-filled-soft-border"], b300: V["button-outline-border"], text: V["button-outline-text"],
          l600: V["button-primary-hover"], l700: V["button-primary-active"], l800: V["button-primary-active"],
        };
        const x = color;
        return {
          s50: V[`button-ghost-${x}-hover`], s100: V[`button-ghost-${x}-active`], s200: V[`chip-${x}-filled-soft-border`],
          b200: V[`chip-${x}-filled-soft-border`], b300: V[`button-outline-${x}-border`], text: V[`button-outline-${x}-text`],
          l600: V[`button-primary-${x}-hover`], l700: V[`button-primary-${x}-active`], l800: V[`button-primary-${x}-active`],
        };
      };
      const none = "1px solid transparent";
      const line = (x) => `1px solid ${x}`;
      // [default, hover, active] → { background, border, color }
      const matrix = (variant, color) => {
        const f = steps(color);
        const st = (background, border, col) => ({ background, border, color: col });
        switch (variant) {
          case "tertiary":  return [st("transparent", line(f.b200), f.text), st(f.s50, line(f.b300), f.text), st(f.s200, line(f.b300), f.text)];
          case "secondary": return [st(f.s100, none, f.text), st(f.s100, line(f.b300), f.text), st(f.s200, line(f.b300), f.text)];
          case "soft":      return [st(f.s50, none, f.text), st(f.s100, none, f.text), st(f.s200, none, f.text)];
          case "ghost":     return [st("transparent", none, f.text), st(f.s50, none, f.text), st(f.s100, none, f.text)];
          case "link":      return [st("transparent", none, f.l600), st(f.s50, none, f.l700), st(f.s100, none, f.l800)];
        }
      };
      const toSx = ([d, h, a], extra = {}) => ({
        background: d.background, border: d.border, color: d.color, ...extra.base,
        "&:hover": { background: h.background, borderColor: h.border.split(" ").pop(), color: h.color, ...extra.state },
        "&:active": { background: a.background, borderColor: a.border.split(" ").pop(), color: a.color, ...extra.state },
      });
      // Disabled por variante: Primary = action-disabled-bg, Secondary =
      // button-secondary-disabled-bg, Tertiary = borde border-default, el
      // resto transparente; texto text-disabled en todos.
      const dis = {
        secondary: { background: V["button-secondary-disabled-bg"], color: V["text-disabled"], border: none },
        tertiary:  { background: "transparent", color: t.action.disabledText, border: line(t.border.default) },
        soft:      { background: "transparent", color: t.action.disabledText, border: none },
        ghost:     { background: "transparent", color: t.action.disabledText, border: none },
        link:      { background: "transparent", color: t.action.disabledText, border: none, textDecorationColor: "currentColor" },
      };

      // OJO (bug real, MUI v9): las claves combinadas de styleOverrides
      // (`containedPrimary`, `outlinedPrimary`, `textPrimary`…) ya no se
      // aplican en v9 — Primary/Tertiary/Ghost venían usando los colores
      // por defecto de MUI (ej. hover de Primary = palette.dark #487F84 en
      // vez de button-primary-hover #54979D). Todo va por `variants`.
      const variants = [];
      for (const { color } of TONES) {
        // Primary — fill sólido, main→hover→active
        // Primary: button-primary(-tono)-bg/hover/active, texto text-inverse
        // (negro en dark). Disabled: action-disabled-bg + text-disabled.
        const pk = color === "primary" ? "button-primary" : `button-primary-${color}`;
        variants.push({ props: { variant: "contained", color }, style: { border: "1px solid transparent", background: V[`${pk}-bg`], color: V["text-inverse"], "&:hover": { background: V[`${pk}-hover`] }, "&:active": { background: V[`${pk}-active`] }, "&.Mui-disabled": { background: V["action-disabled-bg"], color: V["text-disabled"] } } });
        variants.push({ props: { variant: "outlined", color }, style: { ...toSx(matrix("tertiary", color)), "&.Mui-disabled": dis.tertiary } });
        variants.push({ props: { variant: "text", color }, style: { ...toSx(matrix("ghost", color)), "&.Mui-disabled": dis.ghost } });
        variants.push({ props: { variant: "secondary", color }, style: { ...toSx(matrix("secondary", color)), "&.Mui-disabled": dis.secondary } });
        variants.push({ props: { variant: "soft", color }, style: { ...toSx(matrix("soft", color)), "&.Mui-disabled": dis.soft } });
        // Link — altura fija 20px, subrayado ("Divider" del master) del color
        // del texto. Bug real ya conocido: ButtonBase trae ":hover {
        // text-decoration: none }" — hay que reafirmar el subrayado en los
        // estados con pseudo-clase.
        variants.push({
          props: { variant: "link", color },
          style: {
            ...toSx(matrix("link", color), { base: { textDecoration: "underline", textDecorationColor: "currentColor", textUnderlineOffset: 2, minWidth: 0 }, state: { textDecoration: "underline" } }),
            "& .MuiButton-startIcon, & .MuiButton-endIcon": { "& > *:nth-of-type(1)": { fontSize: 16 } },
            "& .MuiButton-startIcon": { marginRight: 4, marginLeft: 0 },
            "& .MuiButton-endIcon": { marginLeft: 4, marginRight: 0 },
            "&.Mui-disabled": dis.link,
          },
        });
      }
      // Inverse Color = Yes (master 13:240, solo Brand × Tertiary/Ghost/
      // Link, revisado 2026-10-20): texto brand-primary / -hover / -active,
      // fondo button-outline-hover en Hover y brand-primary-subtle en Active.
      // Ghost tiene fondo background-surface en reposo; Tertiary, borde
      // button-outline-hover. Reemplaza al texto blanco con overlay.
      // Revisión 2026-10-21 (dark mode): las variantes inverse van sobre
      // fondos oscuros en los dos modos, así que usan variables Inverse/*
      // fijas: texto blanco (inverse-text) sobre transparente y Primary 800
      // (inverse-brand-text) sobre las superficies claras.
      const inv = {
        color: V["inverse-brand-text"],
        "&:hover": { background: V["inverse-bg-hover"], color: V["inverse-brand-text"] },
        "&:active": { background: V["inverse-bg-active"], color: V["inverse-brand-text"] },
        "&.Mui-disabled": { color: V["text-disabled"], borderColor: V["border-default"] },
        "&.Mui-focusVisible": { outlineColor: V["inverse-text"] },
      };
      // Tertiary inverse: texto text-inverse; Hover blanco 10 %
      // (bg-transparent-clear-primary), Active blanco 90 %
      // (bg-transparent-clear-tertiary) con texto brand-primary.
      variants.push({ props: { variant: "outlined", color: "inverse" }, style: { ...inv, color: V["inverse-text"], background: "transparent", border: `1px solid ${V["inverse-border"]}`, "&:hover": { background: V["bg-transparent-clear-primary"], color: V["inverse-text"], borderColor: V["inverse-border"] }, "&:active": { background: V["bg-transparent-clear-tertiary"], color: V["inverse-brand-text"], borderColor: V["inverse-border"] } } });
      variants.push({ props: { variant: "text", color: "inverse" }, style: { ...inv, background: V["inverse-bg"] } });
      variants.push({ props: { variant: "link", color: "inverse" }, style: { ...inv, color: V["inverse-text"], background: "transparent", textDecoration: "underline", "&:hover": { ...inv["&:hover"], textDecoration: "underline" }, "&:active": { ...inv["&:active"], textDecoration: "underline" } } });
      // Tamaño del Link — no escala en altura como los demás (siempre 20px)
      // ni en padding, pero SÍ debe usar la misma escala de fontSize que el
      // resto de variantes (13/14/16) — antes Small tenía 14 hardcodeado
      // (copiado de Medium), 1px más grande que el resto de los botones
      // Small y, sumado al bold, se leía visiblemente más grande. El peso
      // bold en Small/Medium SÍ es intencional (verificado en su momento
      // contra Figma, Large pierde el bold) — eso no cambia acá.
      // Link (master): S 18 alto · M 20 · L/XL 24; padding 4/4/6/6; Bold en
      // todos los tamaños.
      const linkSize = (k) => ({ height: { S: 18, M: 20, L: 24, XL: 24 }[k], padding: `0 ${k === "S" || k === "M" ? 3 : 5}px`, fontSize: t.dims.button.font[k], fontWeight: 700, "&:has(.MuiButton-startIcon)": { paddingLeft: k === "S" || k === "M" ? 3 : 5 }, "&:has(.MuiButton-endIcon)": { paddingRight: k === "S" || k === "M" ? 3 : 5 } });
      variants.push({ props: { variant: "link", size: "small" },  style: linkSize("S") });
      variants.push({ props: { variant: "link", size: "medium" }, style: linkSize("M") });
      variants.push({ props: { variant: "link", size: "large" },  style: linkSize("L") });
      // size="extraLarge" — MUI solo trae small/medium/large de fábrica (las
      // 3 únicas que styleOverrides.sizeXxx reconoce); el 4to tamaño real de
      // Figma se agrega vía variants, matcheando por prop en vez de clase.
      variants.push({
        props: { size: "extraLarge" },
        style: btnSize("XL"),
      });
      variants.push({ props: { variant: "link", size: "extraLarge" }, style: linkSize("XL") });

      // disableFocusRipple: el foco es el Focus Ring del master, sin la onda de MUI.
      return { defaultProps: { disableElevation: true, disableFocusRipple: true }, styleOverrides, variants };
    })(),
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 999, fontWeight: 600, fontSize: 13, transition: "all 0.18s" },
        sizeSmall: { height: 28, fontSize: 12 },
        sizeMedium: { height: 32, fontSize: 13 },
      },
    },
    MuiTextField: {
      defaultProps: { variant: "outlined", size: "small" },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: t.radius.xs,
          background: t.background.surface,
          "& .MuiOutlinedInput-notchedOutline": { borderColor: t.border.default },
          "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: t.text.secondary },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: t.brand.main, borderWidth: 1 },
          "&.Mui-focused": { boxShadow: `0 0 0 3px ${t.brand.soft}` },
          "&.Mui-error .MuiOutlinedInput-notchedOutline": { borderColor: t.v["button-outline-error-border"] },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: { root: { fontSize: 14, "&.Mui-focused": { color: t.v["button-outline-text"] } } },
    },
    MuiFormHelperText: {
      styleOverrides: { root: { fontSize: 12, letterSpacing: 0.2, marginLeft: 2 } },
    },
    MuiSwitch: {
      styleOverrides: {
        // Toggle (nodo 224:4662), verificado vía API leyendo el binding real
        // de cada Vector — el knob marcado es Primary-900 (brand.deep), NO
        // brand.main (quedaba mucho más claro de lo real); el track marcado
        // es Primary-200 (brand.softHover), no brand.light (Primary-100,
        // un paso menos saturado). Off: knob=action.disabledText,
        // track=action.disabledBg.
        switchBase: {
          color: t.action.disabledText,
          "&.Mui-checked": { color: t.v["action-primary-active"] },
          "&.Mui-checked + .MuiSwitch-track": { backgroundColor: t.brand.softHover, opacity: 1 },
          // Hover: círculo bg-transparent-dark-primary (Base Component _
          // Circle 224:4689, State=Hover), encendido o apagado.
          "&:hover, &.Mui-checked:hover": { backgroundColor: t.v["bg-transparent-dark-primary"] },
          // Focus (Base Component _ Circle, State=Focus): el mismo círculo
          // del hover + Focus Ring de 2px action-primary pegado por fuera.
          "&.Mui-focusVisible": { backgroundColor: t.v["bg-transparent-dark-primary"], outline: `2px solid ${t.v["action-primary"]}`, outlineOffset: 0 },
        },
        track: { backgroundColor: t.action.disabledBg, opacity: 1 },
        // Sombra del knob del master (Base Component _ Circle): 0 1 1 al 25%,
        // no la elevación por defecto de MUI.
        thumb: { boxShadow: "0 1px 1px rgba(0,0,0,0.25)" },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        // Spec: 8px de alto, track brand-subtle, barra brand
        root: { borderRadius: 999, height: 8, backgroundColor: t.progress.track },
        bar:  { borderRadius: 999 },
        colorPrimary: { backgroundColor: t.progress.track },
        barColorPrimary: { backgroundColor: t.progress.primary },
      },
    },
    MuiAlert: {
      styleOverrides: { root: { borderRadius: t.radius.xs, alignItems: "center" } },
    },
    MuiTab: {
      styleOverrides: {
        // Spec Tab: 12/13/14px, activo = bg brand-subtle + texto brand
        root: {
          textTransform: "none",
          fontWeight: 500,
          fontSize: 13,
          letterSpacing: 0.2,
          minHeight: 40,
          padding: "10px 12px",
          borderRadius: t.radius.xs,
          color: t.text.secondary,
          transition: "color 0.18s, background 0.18s",
          "&:hover": { color: t.text.primary, background: t.background.subtle },
          "&.Mui-selected": { color: t.v["button-outline-text"], background: t.brand.light, fontWeight: 700 },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: { minHeight: 40 },
        // El master de Tab no tiene subrayado: el activo se marca solo con
        // el fondo brand-subtle + texto teal en bold
        indicator: { display: "none" },
      },
    },
    // Checkbox & Radio — master 120:186 (revisado 2026-10-15). El ícono usa
    // icon-action-primary (Primary-400, brand.border) en TODOS los estados
    // habilitados, marcado o no: antes el desmarcado iba en gris
    // text.secondary, que ya no coincide con el master. Hover: círculo de
    // 40px con fondo button-outline-active (brand.light). Disabled:
    // icon-disabled. El eje del set ahora se llama "Is Disabled" (antes "Is Enabled") y ya no
    // está invertido como en la versión anterior del archivo.
    MuiCheckbox: {
      // Tamaños del master (Base Component _ Checkbox & Radio Button 140:1753,
      // 2026-10-17): Medium = ícono 20 (default), Large = 24. MUI usa 24
      // para "medium", así que se reasigna.
      variants: [
        { props: { size: "small" }, style: { "& .MuiSvgIcon-root": { fontSize: 20 } } },
        { props: { size: "medium" }, style: { "& .MuiSvgIcon-root": { fontSize: 20 } } },
        { props: { size: "large" }, style: { "& .MuiSvgIcon-root": { fontSize: 24 } } },
      ],
      styleOverrides: {
        root: {
          // Área táctil 40 × 40 como el master (ícono 20 + 10 por lado; MUI trae 9 → 38).
          padding: 10,
          color: t.v["icon-action-primary"],
          "&:hover": { backgroundColor: t.v["button-outline-active"] }, // master 120:186: hover button-outline-active
          "&.Mui-checked": { color: t.v["icon-action-primary"] },
          "&.MuiCheckbox-indeterminate": { color: t.v["icon-action-primary"] },
          // Error=Yes del master 120:186 (color="error"): ícono icon-error.
          "&.MuiCheckbox-colorError, &.MuiCheckbox-colorError.Mui-checked": { color: t.v["icon-error"] },
          "&.Mui-disabled": { color: t.action.disabledText },
          // Focus (master 120:186): anillo redondo de 2px action-primary por
          // dentro del área táctil.
          "&.Mui-focusVisible": { outline: `2px solid ${t.v["action-primary"]}`, outlineOffset: "-2px" },
        },
      },
    },
    MuiRadio: {
      // Medium = ícono 20 (default). Large (24) lo resuelve AARadio: el
      // Radio de MUI no acepta size="large".
      variants: [
        { props: { size: "small" }, style: { "& .MuiSvgIcon-root": { fontSize: 20 } } },
        { props: { size: "medium" }, style: { "& .MuiSvgIcon-root": { fontSize: 20 } } },
      ],
      styleOverrides: {
        root: {
          // Área táctil 40 × 40 como el master (ícono 20 + 10 por lado; MUI trae 9 → 38).
          padding: 10,
          color: t.v["icon-action-primary"],
          "&:hover": { backgroundColor: t.v["button-outline-active"] }, // master 120:186: hover button-outline-active
          "&.Mui-checked": { color: t.v["icon-action-primary"] },
          "&.MuiRadio-colorError, &.MuiRadio-colorError.Mui-checked": { color: t.v["icon-error"] },
          "&.Mui-disabled": { color: t.action.disabledText },
          "&.Mui-focusVisible": { outline: `2px solid ${t.v["action-primary"]}`, outlineOffset: "-2px" },
        },
      },
    },
    MuiBadge: {
      styleOverrides: { badge: { fontWeight: 600, fontSize: 12, borderRadius: 4 } },
    },
    MuiAvatar: {
      styleOverrides: {
        root: { fontWeight: 600, background: t.tint.bg, color: t.v["button-outline-text"] },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        // Master del Figma: título y chevron en teal
        expandIconWrapper: { color: t.v["button-outline-text"] },
      },
    },
    MuiAccordion: {
      defaultProps: { disableGutters: true, elevation: 0 },
      styleOverrides: {
        root: {
          border: `1px solid ${t.border.subtle}`,
          borderRadius: `${t.radius.md}px !important`,
          "&:before": { display: "none" },
          "&.Mui-expanded": { borderColor: t.brand.border },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        // Tooltip (set 1589:10228: Placement × Has Arrow).
        // Master: texto 10/16 Regular, padding 6/8, radius 4, alto 28
        // (revisado 2026-10-18), borde 1px.
        // 1.28.0: variables propias Tooltip/tooltip-bg, -text y -border. En
        // claro: oscuro al 90 % con texto blanco y borde border-focus; en
        // oscuro se invierte (neutral-100 con texto neutral-900 y borde
        // neutral-300), para que se despegue del fondo oscuro.
        tooltip: { backgroundColor: t.v["tooltip-bg"], color: t.v["tooltip-text"], fontSize: 12, lineHeight: "16px", fontWeight: 400, borderRadius: t.radius.xs, padding: "5px 7px", border: `1px solid ${t.v["tooltip-border"]}` }, // 6/8 del master con borde interior
        // Flecha (Has Arrow=Yes, revisado 2026-11-06): triángulo de 10 × 7
        // (7 × 10 en Left/Right), mismo relleno que el tooltip y SIN borde,
        // pegado por fuera del borde: el borde del tooltip sigue entero
        // debajo de la flecha. MUI dibuja un cuadrado girado de 45° (5 de
        // alto visible) que tapa 1px del borde; acá se recorta con
        // clip-path y se corre 1px más afuera (margen −8 = 7 + borde).
        arrow: { color: t.v["tooltip-bg"], "&::before": { transform: "none" } },
        popper: {
          '&[data-popper-placement*="top"] .MuiTooltip-arrow': { width: 10, height: 7, marginBottom: -8, "&::before": { clipPath: "polygon(0 0, 100% 0, 50% 100%)" } },
          '&[data-popper-placement*="bottom"] .MuiTooltip-arrow': { width: 10, height: 7, marginTop: -8, "&::before": { clipPath: "polygon(50% 0, 100% 100%, 0 100%)" } },
          '&[data-popper-placement*="left"] .MuiTooltip-arrow': { width: 7, height: 10, marginInlineEnd: -8, "&::before": { clipPath: "polygon(0 0, 100% 50%, 0 100%)" } },
          '&[data-popper-placement*="right"] .MuiTooltip-arrow': { width: 7, height: 10, marginInlineStart: -8, "&::before": { clipPath: "polygon(100% 0, 100% 100%, 0 50%)" } },
        },
      },
    },
    MuiPaper:     { styleOverrides: { root: { borderRadius: t.radius.md } } },
    // El Paper del Dialog recibe el foco al abrir: MUI 9 ya trae outline 0,
    // MUI 6/7 no y el navegador dibuja su anillo de foco alrededor del modal.
    MuiDialog:    { styleOverrides: { paper: { outline: 0 } } },
    // 1.29.1: los desplegables (Menu y listas de Select de MUI) dejan 6px de
    // aire en los cuatro lados y la opción resaltada queda con radio 6, como el
    // Context Menu y el Autocomplete del DS.
    MuiMenu:      { styleOverrides: { list: { padding: 6 } } },
    MuiMenuItem:  { styleOverrides: { root: { borderRadius: 6 } } },
    // card-radius de las variables dice 12, pero todos los masters de Card
    // (Amount Summary, Questions, Reservations, Review) usan 8: manda el master.
    MuiCard:      { styleOverrides: { root: { borderRadius: t.radius.md, border: `1px solid ${t.border.subtle}` } } },
    MuiInputBase: { styleOverrides: { root: { fontSize: 14 } } },
  },
});

// dims/radius no cambian entre modos: el dark hereda las dimensiones del light
// `v`: todas las variables semánticas del Figma con su nombre original
// (tokens.v["button-primary-error-bg"]). Los componentes usan `v` cuando el
// master ata una capa a una variable puntual: dos variables pueden tener el
// mismo color en light y distinto en dark (ej. brand-primary vs action-primary).
tokens.v = figmaVarsLight;
// Revisión 2026-10-21: el dark usa sus propios valores también en los
// tonos de feedback (antes copiaba los de light, que en fondos oscuros
// daban texto ilegible y fondos de error rosa claro).
const dark = fromVars(figmaVarsDark);
const darkTokens = {
  ...tokens, ...dark, v: figmaVarsDark,
  brandSecondary: tokensDark.brandSecondary,
  chips: { ...dark.chips, neutral: tokensDark.chipNeutral },
};


// ── Tokens como variables CSS ───────────────────────────────────────────────
// varTokens: misma forma que `tokens`, pero cada color es "var(--sb-...)".
// Las stories que lo usan se vuelven mode-aware automáticamente: el decorator
// del preview inyecta las variables del modo activo (light o dark).
const COLOR_GROUPS = ["brand", "brandSecondary", "tint", "text", "background", "border", "action", "error", "warning", "success", "info", "chips", "icon", "progress", "v"];

const toVars = (obj, path) => {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v && typeof v === "object") out[k] = toVars(v, `${path}-${k.toLowerCase()}`);
    else if (typeof v === "string") out[k] = `var(--sb${path}-${k.toLowerCase()})`;
    else out[k] = v;
  }
  return out;
};

export const varTokens = {
  ...tokens,
  ...Object.fromEntries(COLOR_GROUPS.map((g) => [g, toVars(tokens[g], `-${g}`)])),
};

// Variables CSS con los valores reales del modo pedido (para el decorator)
// Motion — colección "Tokens - Motion" del Figma (2026-10-26). Se publican
// como CSS vars (--motion-duration-*, --motion-easing-*) desde AAProvider y
// el decorador del Storybook; con prefers-reduced-motion las duraciones
// pasan a 0ms.
// 2026-10-27 (Gandalf): duraciones largas para entradas al hacer scroll
// (reveal 600), contadores (count 1200) y zoom lento de fotos (zoom 6000 =
// 20 × complex). zoom: escala de la foto al entrar (1,06 → 1).
export const MOTION = {
  duration: { short: 100, standard: 200, complex: 300, reveal: 600, count: 1200, zoom: 6000 },
  easing: { standard: "cubic-bezier(0.2, 0, 0, 1)", emphasized: "cubic-bezier(0.3, 0, 0, 1)" },
  zoom: { from: 1.06, to: 1, duration: 6000 },
};
export const motionCssVars = {
  ...Object.fromEntries(Object.entries(MOTION.duration).map(([k, v]) => [`--motion-duration-${k}`, `${v}ms`])),
  ...Object.fromEntries(Object.entries(MOTION.easing).map(([k, v]) => [`--motion-easing-${k}`, v])),
};
export const motionGlobalStyles = {
  ":root": motionCssVars,
  "@media (prefers-reduced-motion: reduce)": {
    ":root": Object.fromEntries(Object.keys(MOTION.duration).map((k) => [`--motion-duration-${k}`, "0ms"])),
  },
};

export const tokenCssVars = (mode) => {
  const src = mode === "dark" ? darkTokens : tokens;
  const out = {};
  const walk = (o, path) => {
    for (const [k, v] of Object.entries(o)) {
      if (v && typeof v === "object") walk(v, `${path}-${k.toLowerCase()}`);
      else if (typeof v === "string") out[`--sb${path}-${k.toLowerCase()}`] = v;
    }
  };
  for (const g of COLOR_GROUPS) walk(src[g], `-${g}`);
  return out;
};

export const aaTheme = makeTheme(tokens, "light");
export const aaThemeDark = makeTheme(darkTokens, "dark");
export { tokens, darkTokens as tokensDark };
