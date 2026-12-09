# @alquiler-argentina/gea

**Gea** es el design system de Alquiler Argentina para los proyectos nuevos:
componentes React + MUI, tema claro/oscuro y tokens sincronizados con el Figma
[AA - Design System V2-2026](https://www.figma.com/design/TWzG4DJssyGQBPeNoDak7J/AA---Design-System-V2-2026).

Vive en el repo de demiurgo (`aa-dev/demiurgo`, carpeta `packages/gea`), al
lado del design system anterior (`@alquiler-argentina/demiurgo`, en la raíz).
Los dos conviven: los proyectos suman componentes de Gea de a uno y migran a su
ritmo.

Storybook: https://aa-dev.gitlab.io/demiurgo/gea/ (GitLab Pages, pide login de GitLab). Se actualiza con cada cambio de Gea en `main`.

## Instalar en un proyecto

Se instala igual que demiurgo (mismo registry de GitLab y mismo `NPM_TOKEN`
del `.npmrc` del proyecto):

```sh
npm i @alquiler-argentina/gea
```

Peers que pone el proyecto: `react` ≥ 18, `@mui/material` y
`@mui/icons-material` (5.18+, 6.5+, 7 o 9), `@emotion/react` y `@emotion/styled`.
Se probó con regresión visual de las 297 stories en MUI 5.18, 6.5, 7.3 y 9.1:
así un proyecto en MUI 5 (apollo) o 6 (gandalf) lo suma sin cambiar su versión de MUI.

## Usar: un componente por import

Cada componente tiene su propia entrada, así el proyecto carga solo lo que usa:

```jsx
import { AAProvider } from "@alquiler-argentina/gea/Provider";
import { AAEmptyState } from "@alquiler-argentina/gea/EmptyState";
import { AAButton } from "@alquiler-argentina/gea/Button";

export default function Seccion() {
  return (
    <AAProvider mode="light" locale="es">
      <AAEmptyState title="Sin reservas" description="Cuando lleguen, las vas a ver acá." />
      <AAButton variant="contained">Continuar</AAButton>
    </AAProvider>
  );
}
```

El nombre de la entrada es la carpeta del componente en `src/components/`
(`EmptyState`, `TextField`, `Calendar`, …) más `Provider` y `theme`. La lista
completa sale de `src/index.js`; también se puede importar todo desde
`@alquiler-argentina/gea`, pero en un proyecto con mucho tráfico conviene la
entrada por componente.

`AAProvider` inyecta el tema, las variables CSS de los tokens y el idioma: los
componentes de Gea tienen que estar dentro de uno. En un proyecto que ya tiene
su propio tema (gandalf, apollo, pdc-lite), envolvé solo la sección que usa Gea
**con `baseline={false}`**:

```jsx
<AAProvider mode="light" locale="es" baseline={false}>
  <AAEmptyState variant="page" title="No hay anuncios pendientes" />
</AAProvider>
```

Sin eso, el `CssBaseline` de Gea reescribe los estilos de `body` de toda la
app mientras la sección está montada. Las variables CSS (`--sb-*`,
`--motion-*`) y las clases `.aa-*` que agrega son propias y no chocan con el
proyecto.

Costo medido: el primer componente suma ~10 KB gzip en gandalf (Vite, MUI 6) y
~12,5 KB en apollo (Next 14, MUI 5), casi todo fijo (tema y variables de
Figma); cada componente extra suma solo lo suyo (~1 KB el EmptyState).
Importar desde la entrada por componente o desde el índice da el mismo bundle
porque el paquete es ESM con `sideEffects: false`.

En Next (apollo) no hace falta configurar nada: ni `transpilePackages` ni
`modularizeImports`. En el servidor Next usa la versión CommonJS del paquete,
y los tipos de cada entrada funcionan también con `moduleResolution: "node"`.

Cargá la fuente Plus Jakarta Sans en el `index.html`:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400&display=swap" />
```

La lista completa de componentes, props y nodos de Figma está en
[AI-USAGE.md](./AI-USAGE.md).

## Que Claude use el DS en un proyecto

Agregá esta línea al `CLAUDE.md` del proyecto:

```
@node_modules/@alquiler-argentina/gea/AI-USAGE.md
```

Claude Code carga esa guía al empezar (reglas, setup y tabla de
componentes) y siempre lee la de la versión instalada.

## Desarrollar

```sh
cd packages/gea
npm ci
npm run dev        # Storybook en :6006
npm test           # Vitest
npm run build:lib  # dist/ con una entrada por componente y tipos .d.ts
```

`build:lib` genera `src/entries/` a partir de `src/index.js`
(`scripts/gen-entries.mjs`) y actualiza `exports` en `package.json`: para
sumar un componente alcanza con exportarlo en `src/index.js`.

Los tipos (`dist/types`) salen del JSX con `tsc`; todas las props quedan
opcionales hasta que los componentes tengan tipos escritos
(`scripts/loosen-types.mjs`).

Para probar un cambio en un proyecto antes de publicarlo:
`npm run build:lib && npm pack` acá, y `npm i ../ruta/alquiler-argentina-gea-<versión>.tgz`
en el proyecto.

## Publicar

Gea se versiona a mano, no con semantic-release:

1. Subí `version` en `packages/gea/package.json`: `patch` = ajustes visuales
   que no cambian props, `minor` = componentes o props nuevos, `major` =
   cambios que obligan a tocar código en los proyectos. Sumá la nota al
   changelog de `AI-USAGE.md`.
2. Commits con scope **`gea`** (`feat(gea): …`, `fix(gea): …`): así el
   semantic-release de demiurgo los ignora y no publica una versión de
   demiurgo por un cambio de Gea.
3. MR a `dev` (el job `test-gea` corre tests y build) y después a `main`.
   En `main`, `publish-gea` publica si esa versión todavía no está en el
   registry, y `pages` actualiza el Storybook.

## Sincronización automática con el DS original

Gea parte del design system de Marco, que sigue avanzando en MUI 9 en su
repo de GitHub. Ese repo se espeja solo en GitLab: `aa-dev/aa-design-system`
(rama `main`).

Una tarea programada de Claude en la nube trae los cambios **todos los martes
a las 14:00 (hora de Argentina)**:
[Gea: sincronización semanal con el DS original](https://claude.ai/code/routines/trig_01SMp4yJAbhhNZzMRYdyUV6q).

1. Lee `.upstream-sync` en `dev`: es el último commit del espejo ya
   incorporado a Gea. Si el espejo no avanzó, o si ya hay un MR de
   sincronización abierto, termina sin hacer nada.
2. Aplica **solo el diff** del espejo desde ese commit dentro de
   `packages/gea`, sin regenerar Gea. En los archivos que toca vuelve a
   aplicar las reglas de compatibilidad con MUI 5.18 de `AGENTS.md`. No toca
   el tooling propio de Gea (Storybook 8.6, Vite 5, Vitest 2,
   `gen-entries.mjs`, `vite.lib.config.js`) ni el `package.json`; si el DS
   cambió dependencias, lo avisa en el MR.
3. Corre `npm test` en MUI 6.5 y 5.18 y `npm run build:lib`, sube la versión
   de Gea, suma la entrada al changelog de `AI-USAGE.md` y actualiza
   `.upstream-sync`.
4. Abre un MR **borrador** a `dev` desde `lmollar/gea-sync-<versión del DS>`,
   asignado a `lmollar`, con los commits incluidos, los conflictos y cómo se
   resolvieron, los resultados de los tests y una sección "Para revisar a
   mano". **Nunca mergea**: el MR se revisa y se aprueba como cualquier otro.

La regresión visual no corre en la tarea, porque en la nube no hay Chrome:
revisá a mano las stories de los componentes que cambiaron, en MUI 6.5 y
5.18, comparándolas con MUI 9.

Requisitos: un token de GitLab (`api`, `read_repository`, `write_repository`
sobre los dos repos) cargado como `GITLAB_TOKEN` en el entorno "Default" de
claude.ai/code. Sin token, o sin `.upstream-sync` en `dev`, la tarea termina
avisando qué falta. Para pausarla o cambiar el horario, usá el link de arriba.

Para sincronizar a mano, los pasos están en `AGENTS.md`, sección
"Sincronizar con el DS original".
