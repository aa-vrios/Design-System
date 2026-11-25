# Demiurgo — design system de AlquilerArgentina

Librería de componentes React compartida por los tres fronts. Se publica como paquete npm privado **`@alquiler-argentina/demiurgo`** en el registry de GitLab (proyecto `37125859`).

Sigue **Atomic Design**: átomos y moléculas reutilizables (~50 componentes en `src/componentes/`), sobre MUI 6 + Emotion.

## Dos design systems en el mismo repo

| Paquete                        | Dónde           | Para qué                                                                                         |
| ------------------------------ | --------------- | ------------------------------------------------------------------------------------------------ |
| `@alquiler-argentina/demiurgo` | raíz (`src/`)   | El DS actual de los tres fronts. Se mantiene y se corrige; no se le suman pantallas nuevas.      |
| `@alquiler-argentina/gea`      | `packages/gea/` | **El DS nuevo** (Figma AA - Design System V2-2026). Todo componente o sección nueva sale de acá. |

Gea es un paquete independiente dentro de `packages/gea`: su propio `package.json`, `node_modules`, Storybook 8 + Vite y tests con Vitest. Su contexto está en [`packages/gea/AGENTS.md`](packages/gea/AGENTS.md). Se importa de a un componente (`@alquiler-argentina/gea/EmptyState`), así que los fronts pueden sumarlo de a poco sin migrar todo. Se empieza por **gandalf**.

**Commits de Gea con scope `gea`** (`feat(gea): …`). El semantic-release de la raíz los ignora (`releaseRules` en `.releaserc`); un cambio de Gea sin ese scope publicaría una versión nueva de demiurgo. Gea se versiona a mano y lo publica el job `publish-gea`; su Storybook va a GitLab Pages (`pages`), en `/gea/` (la URL está en Deploy → Pages).

MUI: los peers de Gea aceptan MUI 5.18 a 9 (apollo puede usarlo sin migrar) y los de demiurgo MUI 6. Antes de subir el piso de MUI en cualquiera de los dos, hay que subirlo en los tres fronts.

## Rol en el ecosistema

Es el único repo del ecosistema cuyo producto es **un paquete**, no una aplicación. Sus consumidores:

| Consumidor | Cómo lo usa         |
| ---------- | ------------------- |
| `apollo`   | Sitio del turista   |
| `pdc-lite` | Panel del anfitrión |
| `gandalf`  | Wizard de alta      |

**Consecuencia práctica**: un cambio acá no se ve en ningún lado hasta que se publica una versión Y el consumidor actualiza su `package.json`. Y un breaking change impacta a los tres fronts a la vez. Es el repo donde más caro sale equivocarse y donde menos inmediato es el feedback.

Antes de crear un componente visual en cualquier front, **revisar si demiurgo ya lo tiene**. Ese es el punto del repo.

## Empezar un desarrollo

Todo trabajo nuevo arranca desde `dev` actualizada y en una rama propia:

```bash
git checkout dev && git pull
git checkout -b <usuario-gitlab>/<ticket-jira>   # ej. lmollar/SA-5223
```

El nombre de rama es **`[usuario de gitlab]/[ticket de Jira]`**, sin excepciones: es lo que permite rastrear el cambio hasta el ticket.

**Si no tenés el número de ticket, conseguilo antes de crear la rama.** Los agentes tienen que pedírselo al usuario: no inventarlo, no deducirlo del contexto ni usar un placeholder.

**Nunca pushear directo a `dev`, `staging` o `main` sin reconfirmar con el usuario.** Los agentes trabajan en la rama del ticket y suben con MR. Si el pedido parece indicar un push directo ("pasate a dev, commit y push"), frenar y preguntar nombrando la rama destino: ¿push directo o rama + MR? La confirmación vale para ese push, no para los siguientes.

## Ramas y versión: por qué `dev` parece atrasada y no lo está

**Se trabaja en `dev`.** El flujo es: `dev` → merge a `main` → `semantic-release` estampa en `main` el bump de versión y el `CHANGELOG.md` con commits `[skip ci]`.

Esos commits de release **nunca volvían solos a `dev`**. Resultado: el `package.json` de `dev` mostraba una versión vieja (2.44.4) mientras `main` publicaba 5.3.0, y eso hacía parecer que las ramas habían divergido tres majors.

**No divergieron.** `origin/dev` era ancestro directo de `origin/main`: el código de los componentes era idéntico, y la única diferencia entre ambas ramas eran dos archivos — `package.json` (la línea de versión) y `CHANGELOG.md`.

**Al 2026-08-04 el back-merge sigue pendiente en el remoto**: `origin/dev` está en **2.44.4** y `origin/main` en **5.3.0** (tag `v5.3.0`), con 86 commits de diferencia. Todos esos commits están contenidos en `origin/main` y lo único que difiere entre las dos ramas son `CHANGELOG.md` y la línea de versión de `package.json`, así que **sigue sin haber divergencia de código** — pero si clonás y mirás el `package.json` de `dev`, vas a ver una versión vieja.

Para que no vuelva a pasar: después de cada release, back-mergear `main` → `dev` **y pushearlo**. Si ves un `package.json` con versión más vieja que el último tag, es esto y no una divergencia real — comprobalo con:

```bash
git merge-base --is-ancestor origin/dev origin/main && echo "dev está contenida en main"
```

## Build y publicación

```bash
npm run build   # clean → tsc → rollup
```

El build genera el directorio **`components/`**, que es lo único que se publica (`files: ["components"]`, entrypoint `./components/index.js`). El código fuente en `src/` **no** se distribuye.

`prepack` corre el build automáticamente antes de empaquetar, así que no se publica un `components/` viejo por olvido.

Versionado y publicación con **semantic-release** a partir de los mensajes de commit — de nuevo: los conventional commits no son cosmética acá, determinan si el bump es patch, minor o major, y por lo tanto si los fronts lo reciben solos o no.

## Comandos

| Comando             | Qué hace                                             |
| ------------------- | ---------------------------------------------------- |
| `npm run build`     | Build completo (lo que se publica)                   |
| `npm run storybook` | Storybook en :6006 — **la forma de desarrollar acá** |
| `npm test`          | Jest con coverage                                    |
| `npm run lint`      | ESLint con `--fix` sobre `src/`                      |
| `npm run chromatic` | Sube Storybook a Chromatic para revisión visual      |

No hay app que levantar: **el entorno de desarrollo es Storybook**. Un componente sin story es un componente que nadie va a encontrar ni revisar.

## Estructura

| Dir                                               | Contenido                                                                            |
| ------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `src/componentes/`                                | Los ~50 componentes (Accordion, Alert, Button, Calendar, Dialog, Input, LightBox, …) |
| `src/hooks/`, `src/utils/`                        | Lógica compartida                                                                    |
| `src/styles/`, `src/images/`, `IllustrationSvgs/` | Estilos y assets                                                                     |
| `src/tests/`                                      | Tests                                                                                |
| `components/`                                     | **Artefacto de build — no editar a mano**                                            |
| `packages/gea/`                                   | Gea, el design system nuevo (paquete aparte, ver arriba)                             |

## Peer dependencies

MUI 6 (`material`, `lab`, `icons-material`), Emotion (`react`, `styled`), `react` 18, `react-dom`, `date-fns`, `dayjs`, `react-input-verification-code`.

**MUI X (`x-date-pickers`, `x-date-pickers-pro`) ya no es peer dependency**: el `Calendar` usa `react-day-picker` y no se pueden pagar licencias nuevas de MUI X. No volver a sumarlo.

`styled-components` **ya no es peer dependency** (lo fue en versiones anteriores). Ojo: `pdc-lite` sigue usándolo por su cuenta, así que ahí conviven Emotion y styled-components.

**Son peers, no dependencies**: las provee el consumidor. Agregar una dependencia pesada como `dependency` en vez de `peer` duplica librerías en el bundle de los tres fronts. Pensarlo dos veces antes de sumar cualquier cosa.

## Convenciones

- **Conventional commits obligatorios** (`commitlint` + husky). Definen el número de versión — un `feat!` o un `BREAKING CHANGE` en el footer dispara un major.
- **Pre-commit** vía `lint-staged`. No usar `--no-verify`.
- Todo componente nuevo va con **story** y con test.
- Los nombres de directorio están en español (`src/componentes`), el código en inglés. Es la convención existente: seguirla, no "arreglarla".
- **Comentarios de una línea, indicativos.** El comentario marca el punto o dice _por qué_; no narra lo que el código ya dice. Nada de bloques descriptivos ni docblocks arriba de cada función: si hace falta un párrafo para explicar el código, el problema es el código. **Los agentes no escriben comentarios multilínea salvo que se los pidan explícitamente.**

## Agentes de interfaz

Los fronts (apollo, gandalf, pdc-lite, aa-legacy) tienen el agente **`gea-ui`** y la skill **`gea-diseno`** en su `.claude/`; acá también están, en `.claude/` de la raíz:

- **`gea-ui`** dentro de demiurgo trabaja sobre `packages/gea`: es el camino cuando, al maquetar en un front, se elige "respetar el diseño corrigiendo el manual y la librería en Gea", o cuando falta un componente. Sigue el flujo de [`packages/gea/AGENTS.md`](packages/gea/AGENTS.md) y no toca el demiurgo viejo.
- **`gea-diseno`** genera prototipos HTML con los componentes reales de Gea (MUI 6.5, la versión del Storybook). Desde acá conviene instalar Gea local: `.claude/skills/gea-diseno/scripts/nuevo-prototipo.sh ../prototipos-gea/<ticket>-<slug> .` (requiere `packages/gea/dist`, o sea `npm run build:lib`).

Si cambia cómo se usa Gea en los fronts (import, `AAProvider`, versión de MUI), actualizá la sección "Interfaces y Gea" del `AGENTS.md` de cada front y estos dos archivos en los cinco repos.

## Subagentes y modelos

Los agentes viven en `.claude/agents/` de este repo y cada uno fija su modelo en el frontmatter:

| Agente   | Modelo                         | Para qué                                                                                                                                    |
| -------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `lector` | Haiku 5.5 (`claude-haiku-5-5`) | Leer documentos antes de desarrollar: tickets, Confluence, `~/aa/docs`, PDFs, specs. Devuelve un extracto estructurado con citas literales. |
| `gea-ui` | El de la sesión (`inherit`)    | Maquetado con Gea.                                                                                                                          |

- **Leer con `lector`, implementar con el agente principal.** Cuando hay que leer un documento para analizarlo y después desarrollar, el agente principal delega la lectura en `lector` y trabaja sobre su extracto; si un dato no está citado, vuelve a la fuente en vez de suponerlo. El código que se va a modificar lo lee el agente principal: lo necesita igual para editarlo.
- **Avisar antes de lanzar un subagente**, diciendo cuál y con qué modelo (ej.: "uso `lector` con Haiku 5.5 para leer SA-1234").
- **El usuario puede cambiar el modelo.** Si pide otro ("leelo con Sonnet"), se pasa en la invocación, que le gana al frontmatter.

## QA

Este repo no tiene flujo de testing propio: es una librería, no una app. Acá se verifica en aislamiento — Storybook (`npm run storybook`), Jest (`npm test`) y la regresión visual de Chromatic. Eso cubre que el componente se vea y se comporte como dice su story.

**La verificación funcional pasa aguas abajo**, cuando el componente se integra en `apollo`, `gandalf` o `pdc-lite`. Ahí corren los agentes de QA contra el ticket, con la app levantada. Un componente que pasa Storybook y Chromatic todavía puede romper el flujo que lo usa.

Por eso acá no van `qa-exhaustivo` ni `qa-rapido`: sus pruebas asumen una app navegable y criterios de aceptación de negocio, que en una librería no existen.

## Trampas conocidas

1. **La versión en `package.json` de `dev` puede quedar atrasada** respecto de lo publicado, porque los commits de release viven en `main` (ver arriba). No es divergencia de código: verificá antes de sacar conclusiones.
2. **`components/` es artefacto de build**, está en el repo y es fácil confundirlo con fuente. La fuente es `src/`.
3. Hay un `.tgz` empaquetado en la raíz (`alquiler-argentina-demiurgo-2.44.4.tgz`) y directorios `coverage/`, `junit.xml`, `building/` versionados o residuales. No son referencia de nada.
4. **El feedback es diferido**: probar un cambio en un consumidor real requiere publicar o usar `npm link`. No asumas que porque se ve bien en Storybook, se ve bien en apollo.

## Perímetro de cambios

- **Un breaking change acá rompe tres aplicaciones en producción.** Si un componente necesita cambiar su API, preferí agregar la variante nueva y deprecar la vieja antes que modificarla en el lugar.
- Los cambios de accesibilidad y de performance (peso del bundle, re-renders) son de alto impacto justamente porque se multiplican por tres consumidores.

## Mantener la memoria colectiva

Este archivo es memoria compartida del equipo, no documentación de una sola vez. Se actualiza **en el mismo MR** que el cambio que lo vuelve necesario.

> **`AGENTS.md` es la fuente única.** Es el formato que leen de forma nativa Codex y el resto de los agentes. El `CLAUDE.md` de la raíz es un adaptador de una línea (`Ver @AGENTS.md`), porque Claude Code descubre `CLAUDE.md` y no `AGENTS.md`. **Editá siempre `AGENTS.md`**; el puntero no se toca.

| Qué aprendiste                                                                     | Dónde va                                                                                                        |
| ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Algo de **cómo se trabaja en este repo**: comando, convención, trampa, dependencia | Editar este `AGENTS.md`                                                                                         |
| Algo de **cómo funciona el negocio o el sistema**                                  | Un MR a [aa-dev/docs](https://gitlab.com/aa-dev/docs), no acá — acá se apunta, no se copia                      |
| Una **discrepancia** entre las docs y el código                                    | El código manda. Abrí issue en [aa-dev/docs](https://gitlab.com/aa-dev/docs) con archivo y línea como evidencia |
| Algo que solo te sirve a vos o a tu máquina                                        | No va acá                                                                                                       |

Regla práctica: **si te costó más de quince minutos descubrirlo y no estaba escrito, escribilo.** Y ninguna corrección muere en un chat.

## Docs relacionadas

Documentación funcional: **https://docs.alquilerargentina.com/** — repo [aa-dev/docs](https://gitlab.com/aa-dev/docs).

- [Ecosistema completo](https://docs.alquilerargentina.com/arquitectura-ecosistema/)

---

_Verificado contra `origin/dev@64a6a9a` el 2026-08-04. Si el repo avanzó bastante desde ese commit, tomá lo de acá como probable y no como seguro: contrastá con el código y actualizá lo que encuentres vencido._
