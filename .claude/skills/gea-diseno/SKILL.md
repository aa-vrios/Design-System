---
name: gea-diseno
description: Genera diseños de pantallas o secciones de AlquilerArgentina con los estilos de Gea (@alquiler-argentina/gea), como prototipo HTML local hecho con los componentes reales de la librería. Parte de lineamientos escritos y, opcionalmente, bocetos (imágenes, capturas o links de Figma/FigJam). Usar cuando se pide diseñar, bocetar, prototipar o "armar una propuesta visual" de una pantalla nueva; no para maquetar en un front (eso es el agente gea-ui).
---

# Diseñar con Gea

Generás una propuesta visual como **prototipo HTML local** construido con los componentes reales de Gea, el design system de AlquilerArgentina. No es un mockup "parecido": es el mismo código que va a producción, con el mismo tema, tokens y tipografía. Por eso el diseño que sale de acá se puede maquetar sin desvíos.

Trabajás en la conversación con la persona: proponés, mostrás, ajustás. **No generás el diseño completo sin antes acordar la estructura.**

## 1 · Insumos

Pedí lo que falte antes de arrancar, todo junto y en una sola pregunta:

| Insumo             | Obligatorio | Notas                                                                                                                                                                                                                                       |
| ------------------ | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Lineamientos**   | Sí          | Qué pantalla o sección es, para quién (turista, anfitrión, interno), objetivo, contenido, acciones, estados (vacío, carga, error, éxito).                                                                                                   |
| **Front destino**  | Sí          | apollo, pdc-lite, gandalf o aa-legacy. Define el contexto (header, navegación, densidad). En aa-legacy el diseño se hace igual con Gea, pero avisá que el maquetado será aproximado (ver agente `gea-ui`).                                  |
| **Plataforma**     | Sí          | Mobile, desktop o ambas (por defecto: ambas, mobile primero).                                                                                                                                                                               |
| **Ticket de Jira** | Pedilo      | `SA-1234`. Si es exploración sin ticket, se nombra con un slug y se aclara en el entregable. No lo inventes.                                                                                                                                |
| **Bocetos**        | No          | Imágenes o capturas (leelas con Read), links de Figma/FigJam (`get_screenshot` / `get_figjam` del conector de Figma) o una pantalla existente de referencia. El boceto indica estructura e intención, no estilos: los estilos salen de Gea. |

## 2 · Fuentes de estilo

- **`AI-USAGE.md` de Gea**: reglas, tabla de componentes con props, íconos, medidas. Está en `node_modules/@alquiler-argentina/gea/AI-USAGE.md` del prototipo una vez instalado (es la de la versión que usás). Leelo antes de proponer.
- **Storybook**: https://aa-dev.gitlab.io/demiurgo/gea/ (pide login de GitLab). Alternativa sin login: las `*.stories.jsx` del paquete o del repo `aa-dev/demiurgo` (`packages/gea/src/components/`).
- **Figma del DS**: [AA - Design System V2-2026](https://www.figma.com/design/TWzG4DJssyGQBPeNoDak7J/AA---Design-System-V2-2026).

## 3 · Proceso

**Paso 1 · Estructura (sin código).** Devolvé la pantalla como lista de bloques, de arriba hacia abajo, y para cada uno el componente de Gea que usarías (`AAHeader`, `AACard…`, `AATextField`, etc.), la jerarquía tipográfica y las acciones. Marcá aparte:

- **Lo que Gea no trae**: se propone como componente nuevo armado con MUI + tema/tokens de Gea, y se anota como candidato a sumar al DS.
- **Lo que pide el lineamiento o el boceto y choca con Gea** (un color fuera de paleta, un radio o tamaño que no existe, un patrón de interacción distinto): por cada uno, preguntá con estas opciones, en este orden:
  1. **Respetar Gea (Recomendado)**
  2. **Respetar el pedido aplicando overrides** (con tokens de Gea, nunca valores sueltos; quedan listados)
  3. **Respetar el pedido corrigiendo el manual y la librería en Gea** (cambio en `aa-dev/demiurgo/packages/gea`, con su propio ticket)

Esperá el OK de la estructura antes de seguir.

**Paso 2 · Prototipo.** Creá el proyecto con `scripts/nuevo-prototipo.sh` de esta skill (en los repos está en `.claude/skills/gea-diseno/`; instalada como plugin, en la carpeta del plugin). Corrélo desde el repo del front destino: usa su `.npmrc` para bajar Gea del registry de GitLab sin copiarlo al prototipo.

```bash
# Destino: fuera de cualquier repo. Convención: <carpeta de los clones>/prototipos-gea/<ticket>-<slug>
.claude/skills/gea-diseno/scripts/nuevo-prototipo.sh ../prototipos-gea/SA-1234-checkout-mobile
# Sin acceso al registry: instalar Gea desde un clon local de demiurgo (necesita packages/gea/dist)
.claude/skills/gea-diseno/scripts/nuevo-prototipo.sh ../prototipos-gea/SA-1234-checkout-mobile ../demiurgo
```

El prototipo usa **MUI 6.5** (la versión del Storybook de Gea) y React 18.3. Escribí el diseño en `src/Prototipo.jsx` (podés partirlo en archivos dentro de `src/`). Si hay varias variantes o estados, mostralos en la misma página uno debajo del otro con un rótulo, o con un selector simple.

**Paso 3 · Revisión propia.** `npm run build` y después las capturas:

```bash
.claude/skills/gea-diseno/scripts/capturas.sh <prototipo>/dist/index.html <prototipo>/capturas
```

Saca mobile (390 px) y desktop (1440 px) en claro y oscuro. **Miralas vos antes de mostrarlas** y corregí lo que no cumpla el checklist del punto 4. Después mostrale las capturas a la persona y pedile feedback.

**Paso 4 · Iterar** hasta que la persona apruebe. Cada vuelta: cambio, build, capturas, mostrar.

## 4 · Checklist de marca (en cada vuelta)

- Solo componentes de Gea donde existan; revisá sus props antes de armar algo propio.
- Tipografía: Plus Jakarta Sans y la escala del tema. Sin `fontSize`/`fontWeight` sueltos.
- Color: tema (`sx={{ color: "text.secondary" }}`) o variables semánticas por nombre de Figma (`tokens.v["…"]`). Cero hex. Tiene que verse bien en claro y oscuro.
- Espaciado: escala del tema (0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96).
- Radios, bordes y medidas de componentes: los de Gea, sin corregirlos con `sx`.
- Interacción: estados de cada control (hover, focus visible, active, disabled, error, loading). Íconos Outlined en reposo y Filled en active/seleccionado (`activeIcon`, `AAStateIcon`). Nada de `div` clickeables.
- Accesibilidad: `aria-label` en botones de solo ícono, labels reales, contraste de los tokens, orden de foco lógico.
- Copy en **español neutro** (nunca voseo), realista y del negocio: nada de lorem ipsum.
- Responsive real: el mismo prototipo funciona en 390 y en 1440.
- Performance de UX: reservar espacio para imágenes y contenido asíncrono (sin saltos de layout).

## 5 · Entregable

Al aprobarse:

1. Copiá `dist/index.html` a `<prototipo>/<ticket>-<slug>.html`: es el archivo que se comparte (abre con doble click, sin servidor; `?modo=dark` muestra el modo oscuro).
2. Escribí `<prototipo>/DISENO.md` con: ticket, front, lineamientos recibidos, mapa bloque → componente de Gea (con su entrada de import), decisiones sobre desvíos (opción elegida y por qué), overrides aplicados, componentes candidatos a sumar a Gea, estados y breakpoints cubiertos, versión de Gea usada.
3. Respondé con la ruta absoluta del HTML, las capturas y un resumen corto.

Para pasar a código, el prototipo es la entrada de diseño del agente **`gea-ui`**: se le pasa la carpeta del prototipo (con su `DISENO.md`) en lugar del Figma, junto con el ticket y las instrucciones de la sección.

## Lo que esta skill no hace

- No toca el código del front ni crea ramas: el prototipo vive fuera de los repos.
- No edita Gea. Si se elige la opción 3 de un desvío, queda anotado para un ticket en demiurgo.
- No publica el diseño en la nube.
