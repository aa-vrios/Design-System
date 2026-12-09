# Gea — Storybook y librería del design system de Alquiler Argentina

`packages/gea` del repo de demiurgo es a la vez el Storybook y el paquete npm
`@alquiler-argentina/gea`: ambos salen del mismo código. Es independiente de
la raíz (demiurgo): tiene su propio `package.json`, `package-lock.json`,
`node_modules`, tests (Vitest) y Storybook 8 + Vite. Los comandos se corren
desde esta carpeta.

- Origen: el repo `mmejiasv/aa-design-system` (GitHub, espejo en
  `aa-dev/aa-design-system`), traído acá el 2026-10-29 (SA-5522, DS 1.26.1)
  y bajado de MUI 9 para convivir con los fronts. Sincronizado con el DS
  2.0.0 en Gea 0.2.0. Funciona en MUI 5.18, 6.5, 7 y 9.
- Se importa de a un componente: `@alquiler-argentina/gea/<Carpeta>`. Las
  entradas las genera `scripts/gen-entries.mjs` desde `src/index.js` en cada
  `build:lib`; no se editan a mano.

- Componentes: `src/components/<Nombre>/<Nombre>.jsx`. Las historias
  (`<Nombre>.stories.jsx`) solo los importan y muestran.
- Entrada de la librería: `src/index.js`. Un componente nuevo se exporta acá
  con prefijo `AA` y se suma a la tabla de `AI-USAGE.md`.
- `AAProvider` (`src/lib/AAProvider.jsx`) replica el decorador global del
  Storybook (`.storybook/preview.jsx`): si cambia uno, cambia el otro.
- `AI-USAGE.md` viaja dentro del paquete: es la guía que leen las personas y
  los asistentes de IA en los proyectos de AA. Mantenela al día con props,
  nodos de Figma y el changelog.
- Colores: `tokens.v["<variable de Figma>"]` (src/figmaVars.js, generado con
  `node scripts/figma-vars.mjs` desde `tokens/*.tokens.json`). Cuando el
  master ata una capa a una variable, el componente usa ESA variable por
  nombre. Si cambian las variables en Figma: re-exportar los JSON a
  `tokens/` y correr el script.

## Flujo de un cambio desde Figma

1. Aplicar el cambio en el componente (manda el master de Figma sobre las
   variables de tamaño; copy en voseo).
2. Verificar en el Storybook (`npm run dev`), correr los tests (`npm test`,
   Vitest + Testing Library, archivos `*.test.jsx`) y que la librería
   compile (`npm run build:lib`).
3. Subir `version` en `package.json` (patch / minor / major, ver README) y
   sumar la nota al changelog de `AI-USAGE.md`. Sin versión nueva, el CI no
   publica (`publish-gea` saltea las versiones que ya están en el registry).
4. Rama `[usuario-gitlab]/[ticket]` desde `dev` y MR, como el resto de
   demiurgo. **Commits con scope `gea`** (`fix(gea): …`): el semantic-release
   de la raíz los ignora (`.releaserc`); sin el scope, un cambio de Gea
   publicaría una versión de demiurgo.
5. Al llegar a `main`: `publish-gea` publica el paquete en el registry de
   GitLab y `pages` deploya el Storybook en GitLab Pages, bajo `/gea/` (URL en Deploy → Pages).
   (El de https://aa-design-system-alpha.vercel.app sale del repo de GitHub
   original y deja de ser la referencia.)
6. No usar APIs más nuevas que MUI 5.18: apollo está en MUI 5 y gandalf en 6.
   Una API que solo existe en MUI 9 (por ejemplo `params.slotProps` en
   `renderInput` del Autocomplete) rompe en esos proyectos. Para `slotProps`
   de `input` (Checkbox/Radio), `paper` (Dialog/Drawer) o `listbox`
   (Autocomplete) usar `slots()` de `src/lib/muiCompat.js`: en MUI 5 los pasa
   por `inputProps`/`PaperProps`/`ListboxProps`, que MUI 9 ya no acepta.
   MUI 5 los ignora sin error, así que la regresión visual no siempre lo
   detecta (se pierden aria-label, aria-hidden o tabIndex).
7. Todo archivo con JSX importa `React`: el Storybook usa el runtime clásico
   y sin el import la story crashea ("React is not defined"), aunque el
   build de la librería (runtime automático) funcione.
8. MUI se importa por nombre desde el barrel (`import { Box } from
   "@mui/material"`), nunca por default desde una ruta
   (`import Box from "@mui/material/Box"`). En el SSR de apollo (Next 14 +
   MUI 5 en CommonJS) el default llega como objeto y la página responde 500
   con "Element type is invalid"; Vite y Storybook no lo detectan. Por lo
   mismo, `dist/` lleva su propio `package.json` sin `"type": "module"`
   (`vite.lib.config.js`): no sacarlo.

## Revisar cambios de Figma

1. Correr `scripts/figma-fingerprint.js` con la herramienta use_figma y
   comparar el resultado con `scripts/figma-baseline.json`: cada hash
   distinto es un componente que cambió.
2. Revisar ese componente capa por capa y variante por variante.
3. Ignorar las páginas marcadas con 🚀 (en construcción).
4. Al terminar, actualizar `figma-baseline.json` con las huellas nuevas.

## Sincronizar con el DS original

El DS de Marco sigue avanzando en MUI 9 (espejo: `aa-dev/aa-design-system`).
Para traer una versión nueva:

1. Merge de tres vías por archivo: base = el commit del DS de la última
   sincronización (`.upstream-sync`, que se actualiza en cada una), nuestra = `packages/gea`, de ellos = la
   versión nueva. Lo de `src/` se toma de ellos y se vuelven a aplicar las
   reglas 6–8 de arriba a todo `src/` (también a los componentes nuevos):
   imports de MUI por nombre, `slots()` y `import React` en cada JSX.
2. Íconos: todo lo que se importa de `@mui/icons-material` tiene que existir
   en la 5.18 (si no, se copia a `src/lib/icons`, como FreeCancellation).
3. Se queda lo nuestro: tooling (Storybook 8.6, Vite 5, Vitest 2 y jsdom 25,
   porque el CI corre en Node 18), `scripts/gen-entries.mjs`,
   `scripts/loosen-types.mjs`, `vite.lib.config.js`, el nombre del paquete
   y la regla de copy en voseo de `AI-USAGE.md`. Un módulo nuevo exportado
   fuera de `src/components/` se suma a `NAMED` en `gen-entries.mjs`.
   Los `*.browser.test.jsx` del original no corren acá (piden Vitest 5).
4. Verificar: `npm test` y regresión visual de todas las stories con MUI 9
   (referencia), 6.5 y 5.18.

