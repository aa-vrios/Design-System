# Design system de Alquiler Argentina — guía para Claude

Este proyecto usa `@alquiler-argentina/gea`. Toda la UI se construye con
sus componentes y su tema. Esta guía viene dentro del paquete, así que
siempre corresponde a la versión instalada.

- Storybook (referencia visual y props): https://aa-dev.gitlab.io/demiurgo/gea/ (pide login de GitLab)
- Figma: https://www.figma.com/design/TWzG4DJssyGQBPeNoDak7J/AA---Design-System-V2-2026

## Reglas

1. **Primero el DS.** Antes de escribir un componente nuevo, buscá en la tabla
   de abajo. Si existe, usalo; no copies ni reimplementes estilos.
2. **Nada de colores, radios ni tamaños sueltos.** Usá el tema
   (`sx={{ color: "primary.main" }}`, `theme.spacing`) o los tokens.
   Si el diseño de Figma indica una variable, usá esa misma por nombre:
   `varTokens.v["button-outline-border"]`, `varTokens.v["text-secondary"]`
   (las 393 variables semánticas, con el nombre exacto de Figma). Son
   variables CSS: responden solas al modo claro/oscuro. No reemplaces una
   variable por otra "que tiene el mismo color": en dark suelen diferir.
3. **Todo va dentro de `<AAProvider>`.** Inyecta el tema, las variables CSS
   de los tokens y el idioma. Sin él los componentes se ven sin estilo.
4. **Si algo no existe en el DS**, armalo con MUI + el tema y avisá al
   usuario: probablemente haya que sumarlo al DS (en el repo aa-dev/demiurgo, `packages/gea`),
   no dejarlo solo en este proyecto.
5. **Copy en voseo rioplatense**, como el resto del sitio (“Ingresá”,
   “Seleccioná una opción”). Aplica a botones, labels, placeholders,
   tooltips, aria-labels y mensajes de error.
6. **Ante una diferencia entre el código y Figma, manda el master del
   componente en Figma** (no las variables de tamaño, que a veces están
   desactualizadas). Si encontrás una, avisá: se corrige en el DS.
7. **Accesibilidad**: los botones de solo ícono (`AAIconButton`, `AAFab`)
   necesitan `aria-label`. No reemplaces un componente del DS por un `div`
   clickeable.

## Setup

```jsx
import { AAProvider } from "@alquiler-argentina/gea/Provider";

// mode: "light" | "dark" | "auto" (sigue al SO) · locale: "es" | "en"
// density: "default" | "comfortable" (personas mayores, ver abajo)
<AAProvider mode="auto" locale="es">
  <App />
</AAProvider>
```

**Densidad comfortable** (`density="comfortable"`, 1.28.5), para personas
mayores: texto mínimo 14 (helper text, Input Label flotante, badges, chips
Small, caption, botones) y de lectura 16 (Body, opciones de Chip Group,
valores de Description List); Button (Primary…Ghost) de 48 de alto como
mínimo; Link e Icon Button conservan su tamaño visual y suman un área
táctil invisible de 48 × 48; Tabs y opciones de Chip Group de 48; Text
Field, Autocomplete y Quantity Stepper de 56 en desktop y 48 en mobile
(< 900 px). Desde 1.28.7 ningún texto visible del DS queda por debajo de
14: también Toast, tooltip, Autosave Status, descripciones de Field Label
y Field List, helper de File Uploader, Amount Summary Card, Button Bar,
email de Menu y Avatar List Item, Table, Pagination, Calendar, Stepper,
Footer y el resto (un test recorre todas las historias en comfortable y
falla con un texto de menos de 14). El label de Selectable Card va en 16,
como las opciones de Chip Group. Sin la prop no cambia nada.
`useAADensity()` devuelve la densidad activa (para componentes propios del
proyecto). En Figma: modo
"Comfortable" en las colecciones Primary Sizes y Tokens - Semantic Sizes.

TypeScript: el paquete trae sus tipos (`dist/types`), así que el editor
autocompleta props y opciones (`size`, `tone`, `variant`…) sin configurar
nada. Con TS, el proyecto necesita `@types/react` 18.

Fuente: Plus Jakarta Sans (el proyecto la carga en el `<head>`):

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400&display=swap" />
```

## Íconos: Outlined en reposo, Filled activo

Regla del DS: los íconos van **Outlined** en reposo y en hover, y **Filled**
cuando el control está presionado (Active) o seleccionado (tab activa, toggle
encendido, ítem de navegación actual). No se rellenan en hover.
- `AAIconButton`, `AAFab`, `AAChip`: prop `activeIcon` (la versión Filled, ej.
  `icon={FavoriteBorderOutlined} activeIcon={Favorite}`). AAIconButton acepta
  `selected` para toggles (aria-pressed).
- `AATabs`: `activeIcon` en cada ítem.
- `AAButton` y cualquier otro control: `startIcon={<AAStateIcon icon={HomeOutlined} activeIcon={Home} />}`.
  El cambio lo hace el CSS de AAProvider con :active, aria-pressed,
  aria-selected, aria-checked o aria-current.
- Figma: Button, Icon Button, Chip y Floating Button tienen "Active Icon"
  (o "Active Leading/Trailing Icon"): al cambiar el ícono de una instancia,
  elegir también su versión Filled en esa propiedad.

## Componentes

Cada uno se importa desde su propia entrada, que es la carpeta del componente
en `src/components/`: `import { AAEmptyState } from "@alquiler-argentina/gea/EmptyState"`,
`import { AAButton } from "@alquiler-argentina/gea/Button"`. Preferí la entrada
por componente a `@alquiler-argentina/gea` (el índice completo): el proyecto
carga solo lo que usa. Ojo, la entrada es la carpeta y no siempre coincide
con el nombre: `AARating` sale de `gea/Feedback`, `AAChipGroup` de `gea/Chip`,
`AAReservationsCard` de `gea/Cards`. Ante la duda, buscá el nombre en
`src/index.js` del paquete: la carpeta está en la ruta del `from`. No uses APIs de MUI más nuevas que la 5.18: los
proyectos de AA están en MUI 5 (apollo) y 6 (gandalf). El nodo es el master
en Figma (`?node-id=` con `-` en vez de `:`).

| Componente | Figma | Uso / props clave |
|---|---|---|
| `AAButton` | 13:240 | `Button` de MUI con el tema. `variant`: `contained` (Primary), `secondary`, `soft`, `outlined` (Tertiary), `text` (Ghost), `link`. `color`: primary, error, warning, success, info, neutral (gris, para acciones secundarias como "Cancelar" o "Descartar"), inverse. `size`: small, medium, large, extraLarge. Link sin subrayado ("Has Line" = No): `sx={{ textDecoration: "none" }}` |
| `AAIconButton` | 14:655 | `icon`, `size`, `tone` (brand…), `variant`, `inverse`, `aria-label`, `aria-busy` (botón que muestra un Spinner como ícono mientras trabaja), `aria-haspopup` + `aria-expanded` + `aria-controls` (botón que abre un menú o panel, ej. la cuenta en el header mobile) |
| `AAFab` | 36:171 | Botón flotante. `icon`, `size`, `variant`, `onClick`, `aria-label`. Con `label` es el FAB extendido (píldora con texto; Figma: FAB Extended 1864:763) y el texto visible es el nombre. Acepta `ref` |
| `AASpeedDial` | 1863:859 | FAB que despliega de 2 a 6 acciones relacionadas (SpeedDial de MUI): `actions` ([{key, icon, label, onClick, disabled}]), `direction` ("up", "down", "left", "right"), `labels` ("tooltip" o "visible", mejor en mobile), `icon` / `openIcon` (sin `openIcon`, el + gira a ×), `trigger` ("click" o "hover"), `open` + `onOpenChange`, `size`, `variant`, `ariaLabel`. Es un menú: flechas, Inicio, Fin y Escape |
| `AAButtonGroup` | 1873:842 | Botones relacionados en una pieza (ButtonGroup de MUI): children = `AAButton`, `variant` ("outlined", "contained"), `size`, `orientation`, `fullWidth`, `disabled`, `ariaLabel` |
| `AAToggleButtonGroup` | 1873:863 | Botones de ícono que se prenden y apagan (ToggleButtonGroup de MUI; vista lista / grilla / mapa): `options` ([{value, label, icon, disabled, showLabel}]), `value`, `onChange`, `exclusive` (true; false = varios), `size` ("small" 32, "medium" 40), `ariaLabel`. Para opciones de texto, `AASegmentedControl` |
| `AAMenubar` | 1879:711 | Barra de menús de una herramienta (Archivo · Ver · Exportar): `menus` ([{key, label, items: [{label, icon, onClick, disabled, divider}]}]), `ariaLabel`. Patrón WAI-ARIA menubar |
| `AATransferList` | 1878:378 | Pasar elementos de una lista a otra: `options` ([{value, label}]), `value` (los de la derecha), `onChange`, `titles`, `height` (280) |
| `AATimePicker` | 1879:2039 | Elegir un horario de una lista: `value` ("HH:MM"), `onChange`, `min`, `max`, `step` (30), `label`, `placeholder`, `isDisabled(time)`, `disabled`, `width` (200), `format`. `timeOptions(min, max, step)` |
| `AASplitButton` | 1864:792 | Acción principal + flecha con sus variantes (Split button de MUI): `options` ([{key, label, disabled}]), `value`, `onSelect(key)` (cambia la acción), `onClick(key)` (la ejecuta), `variant` ("contained", "outlined"), `size`, `disabled`, `menuLabel` |
| `AAButtonBar` | 20:1736 | Barra inferior: `items` [{key, label, icon, iconSelected, onClick, disabled}], `value`/`defaultValue`, `onChange`, `width` ("100%"), `aria-label` |
| `AACheckbox` / `AARadio` / `AASwitch` | 120:186 · 224:4662 | MUI con el tema. Checkbox/Radio: `color="error"` = Error=Yes (ícono icon-error), `size="medium"` = 20px (default), `size="large"` = 24px, como el master |
| `AATooltip` | 1589:10228 | `Tooltip` de MUI con el tema. `placement` (top, top-start, top-end, bottom, bottom-start, bottom-end, left, right = Placement del master), `arrow` (Has Arrow; por defecto sin flecha, como el master). La flecha mide 10 × 7, sin borde y pegada por fuera del borde del tooltip; apunta al centro del ancla. **Diferencia intencional con Figma:** en Top/Bottom Start y End el master dibuja la flecha a 8px del borde del tooltip; en código apunta al centro del ancla (lo correcto para el uso real, y forzarlo rompería los `slotProps.popper` de cada proyecto). Colores con las variables `Tooltip/tooltip-bg`, `-text` y `-border`: en claro, oscuro al 90 % con texto blanco; en oscuro se invierte (neutral-100 con texto neutral-900) |
| `AATextField` | 171:76 | `variant`, `size`, `label`, `labelPlacement` ("floating" = master, "top" = label siempre visible arriba), `placeholder`, `required`, `error`, `helperText`, floating: en reposo y vacío el placeholder es el label (con asterisco si es required); con foco o valor el label sube y adentro queda `placeholder` (el ejemplo) sin repetir el asterisco. `onFocus`/`onBlur`/`onChange` propios se encadenan con los del componente (no hace falta escuchar el foco en un contenedor). `helperTone` (info, error, warning, success, neutral: ícono en icon-tertiary y texto text-secondary, para ayudas que no son un estado; con `disabled` el helper pasa solo a tono disabled), `leadingIcon`, `width`, `multiline` + `rows`/`maxRows` (textarea que crece; sin `rows` arranca con el alto del master: 60 / 64 / 72 / 72 según tamaño), `prefix` (texto fijo antes del valor), `endAdornment`. El label flotante corta el borde de verdad (hueco transparente): funciona sobre cualquier fondo, no hace falta elegir nada (en Figma, el Input Label tiene la variante Background) |
| `AAAIAssistField` | 1669:1104 | Text Field con ayuda de IA. Props de `AATextField` + `onGenerate(version, textoActual)` → Promise<string \| string[]>, `mode` ("text" o "options": chips para elegir), `onAccept`, `actionLabel`, `actionPlacement` ("label": link en el Field Label, mide 18 y no agranda el bloque; "field": Icon Button dentro del campo con tooltip; por defecto sale de `labelPlacement`), `texts` ({ action, loadingAction, loading, suggestionTitle, optionsTitle, use, another, moreOptions, discard, error, note }; `note` es una aclaración opcional entre la sugerencia y los botones, sin default: ej. "Revisa el texto y ajústalo: tú decides qué se publica."), `breakpoint` (desktop = large, mobile = medium). Nunca reemplaza lo escrito hasta que la persona elige; el foco vuelve al campo al usar o descartar; panel con aria-live |
| `AAAmenityPicker` | 1669:2046 | Comodidades: las más elegidas en chips arriba y el resto por categoría en acordeones con "2 elegidas" / "8 opciones". `featured` ([{value, label}]), `categories` ([{key, title, icon, options, defaultExpanded}]), `value` (array único: una destacada que también está en una categoría queda sincronizada), `onChange`, `featuredLabel`, `badgeText(count, total)`, `breakpoint` (mobile: chips XL 44), `size`, `error` + `errorText`, `maxHeight`, `disabled`, `aria-label`. Las opciones de cada categoría también son chips (más fáciles de tocar que checks) |
| `AAFieldList` | 1677:431 | Varios valores del mismo dato (teléfonos, correos). `label`, `description`, `value` (string[]), `onChange(nuevoArray)`, `max` (oculta "Agregar otro"), `min` (default 1; con `min={0}` y `value` vacío no hay campos, solo el botón, y al quitar el último el foco vuelve a él), `addLabel`, `addFirstLabel` (texto del botón sin campos, ej. "Agregar teléfono"), `removeLabel(index)`, `fieldProps` (props de cada AATextField, ej. `placeholder`), `errors` (string[] por campo), `breakpoint` (desktop: campo large + quitar medium; mobile: medium + small), `size`, `required`. Foco: al agregar va al campo nuevo; al quitar, al anterior |
| `AAAutocomplete` | 1452:859 (lista: Autocomplete · Lista 1904:5000, con Indicator y Has Group Headers; múltiple: Autocomplete · Múltiple 1904:5001; indicador: _Option Indicator 1904:4158) | Igual que TextField (incluye `labelPlacement` y el placeholder que hace de label; el Input Label también queda arriba con una opción elegida). `onChange`/`onInputChange` propios se encadenan + `options`, `optionIndicator`, `getOptionIcon`, `wrapOptions` (opciones en varias líneas). Respeta `getOptionLabel` en la lista, el campo y los tags: con opciones que son objetos sin `label` (ej. `display_name` de un geocoding) pasá `getOptionLabel` y no agregues `label` a mano. `attachedBottom` deja las esquinas de abajo rectas para pegarle debajo `AALocationMap variant="field" attached` (campo de dirección con mapa, misma caja; Figma: Attached Bottom=Yes). Con `groupBy`, `groupHeaders` muestra el nombre del grupo como encabezado (ej. destinos por región con `aaDestinationOptions`). Con `attachedBottom` no uses `helperText` (cortaría la caja): el aviso va en `errorText` del mapa |
| `AASearchBar` / `AASearchForm` | 888:7036 · 888:7372 | Barra de búsqueda / buscador de alojamientos (`breakpoint`, `onSearch`, `defaultValues`). `AANewSearch` es el nombre viejo de `AASearchForm` (sigue andando, obsoleto) |
| `AASelectableCard` | 1025:2392 | `label`, `labelSize` ("large" = 16/24 Bold, ej. planes), `checked` (fondo `button-outline-hover` + borde `brand-primary`), `onChange`, `control` (checkbox/radio), `surface` (fondo blanco con borde), `error` + `errorText` (fondo `alert-error-bg` y borde de error), `id`, `width` (default 360, el del master: en mobile pasá `"100%"`), `children` (contenido libre). Radio de 16. Para elegir uno entre varios, `control="radio"` con el mismo `name` dentro de un contenedor `role="radiogroup"` |
| `AAChipGroup` | 1438:8931 | Elegir una o varias opciones con chips (sin elegir: Outline Soft; elegido: Filled con check). `options` ([{value, label, disabled}]), `value` (string, o array con `multiple`), `onChange`, `multiple`, `size` (small, medium, large, xlarge = 44 de alto para mobile), `tone`, `error` + `errorText`, `disabled`, `aria-label`/`aria-labelledby`. Único = radiogroup con flechas; múltiple = group de checkbox. Opcionales: `variant` de las opciones sin elegir (default outlineSoft) y `selectedStyle` ("check" default; "active" = la misma variante en su State Active, sin tilde, como el Amenity Picker). No armar filtros o selecciones con AAChip suelto. Figma: los chips (Option 1–4) están expuestos; el elegido se marca cambiando su Variant a Filled desde la instancia del grupo |
| `AAHelperText` | 170:168 | Texto de ayuda suelto (debajo de un grupo propio): `tone` (info, error, warning, success, neutral, disabled), `size` (medium 12/16, small 10/14; el Text Field y el Autocomplete Small usan small solos), `children`, `id` (para `aria-describedby`) |
| `AAQuantityStepper` | 1014:657 | `size` (small/medium/large/extraLarge, default large: mismo alto que AATextField del mismo tamaño, 32/40/52/60; usar el mismo `size` que los campos de la fila), `value`/`defaultValue`, `onChange`, `min`, `max`, `label`, `showLabel`, `helperTone` (neutral default; info, warning, success como AATextField), `labelPosition` ("top"/"start"/"floating": label flotante sobre el borde, como Text Field, para alinearlo en una fila con Text Fields), `required`, `error`, `helperText`, `id`, `fullWidth` (ocupa el ancho; los botones van a los extremos). Con label flotante mide al menos lo que su label, que queda en una línea. En el mínimo (value === min) el "−" pasa a Icon Button Soft deshabilitado (Figma: Min Reached=Yes). Con `labelPosition="floating"` el borde se corta de verdad, sobre cualquier fondo |
| `AASlider` | 817:3590 (marcas: Slider · Marcas 1874:1666; vertical: Slider · Vertical 1903:1360) | Progress Bar arrastrable: un valor (`layout` "left"/"right", ej. volumen) o un rango con dos manijas (`layout="center"`, `value` [min, max]). `value`/`defaultValue`, `onChange`, `min`, `max`, `step`, `breakpoint`, `tone` (brand, success, warning, error: mismos colores que `AAProgressBar`), `disabled`, `ariaLabel` (un valor) o `getAriaLabel(i)` (rango), `valueText`, `marks` (true o [{value, label}]; con `step={null}` solo se eligen marcas), `valueLabel` ("auto", "on": globo con el valor), `orientation="vertical"` + `height`. En Figma: Slider · Marcas 1874:1666. La manija mantiene el color de acción en todos los tonos. En Figma: Progress Bar y Circle anidados expuestos (tono en Progress Bar → State; estado de la manija en Circle → State) |
| `AAFileUploader` | 995:7323 | `accept`, `multiple`, `onFiles`, `title`, `helper` (`null` lo oculta), `loading`, `error`, `errorText`, `width`, `aria-label`, `id`, `variant` ("default" o "compact": fila de 64 con ícono a la izquierda, para cuando ya hay archivos arriba) |
| `AAFileUploaderItem` | 1662:159 | Un archivo subido, debajo del File Uploader. `name` (o `file`: toma nombre, tamaño, tipo y vista previa del `File`), `type` ("image", "document"; sin `type` se infiere del `file`), `src`/`previewSrc` (foto en Image) y `alt`, `status` ("uploading", "uploaded", "error"), `progress` (0-100), `size` (bytes, se muestra "2,4 MB") o `sizeLabel`, `errorText` (default "No se pudo subir el archivo"), `onCancel`, `onReplace`, `onRetry`, `onRemove`, `labels` ({ cancel, replace, retry, remove, progress }: texto o `(name) => texto`; defaults "Cancelar subida de {name}"…), `width` (default 100 %), `role` ("listitem" si no va dentro de un `<li>`). El meta se anuncia con aria-live. `aaFormatFileSize(bytes, locale)` exportado aparte |
| `AAPhotoThumbnail` | 1664:234 | Miniatura de una foto en un álbum. `src`, `alt`, `size` ("large" 160 desktop, "medium" 96 mobile; o `breakpoint`), `cover` + `coverLabel` (badge "Portada"), `featured` (portada destacada: 332 / 200 con borde brand-primary de 2; lo usa el álbum con `coverLayout="featured"`), `selected` + `onSelectChange`, `onRemove`, `onReplace`, `onMoveBefore`/`onMoveAfter` (+ `canMoveBefore`/`canMoveAfter`), `onSetCover`, `actions` (cuáles mostrar: select, remove, moveBefore, setCover, replace, moveAfter), `labels` (aria-labels y tooltips), `loading`, `error` + `errorText`, `warning` + `warningText` (advertencia que no bloquea: borde warning y círculo con ícono arriba a la derecha, con tooltip; default "Revisa esta foto"; Figma: Has Warning), `disabled`, `draggable` + `dragging` y los `onDrag*` (drag nativo; el reorden lo hace el álbum). Acciones con hover o foco adentro (en táctil, siempre); en Medium van en "Más acciones". `role="group"` con el alt como nombre |
| `AAPhotoAlbum` | 1667:408 | Álbum: título + badge con la cantidad, grilla de `AAPhotoThumbnail` (gap 12 desktop / 8 mobile: 3 por fila) y `AAFileUploader` al pie. `title`, `count`/`countLabel`, `photos` ([{id, src, alt, cover, selected, loading, error, errorText, warning, warningText, disabled, props}]) o `children`, `onReorder(from, to)` (arrastrar y Mover antes/después; anuncia "Foto movida a la posición 3 de 6"), `onRemove`/`onReplace`/`onSetCover(photo, i)`, `onSelectChange(photo, checked, i)`, `thumbnailProps`, `coverLayout` ("default"; "featured": la portada va primera y ocupa 2 × 2 celdas, Large 332 / Medium 200, con borde brand-primary de 2; al cambiar la portada, la nueva toma ese lugar), `tabs` (props de `AATabs`: varios álbumes), `uploaderProps`, `hideUploader` (con fotos el uploader sale compacto; `uploaderProps.variant` lo fuerza), `error` + `errorText` (default "Sube al menos 1 foto"), `maxHeight`, `breakpoint`, `width` |
| `AAAvailabilityCalendar` | 143:7905 | Disponibilidad del mes: `month`, `today`, `getDayStatus(date)` → day/free/busy/locked, `value`/`onChange`, `breakpoint` (desktop/mobile). Pasados y hoy se marcan solos |
| `AARangeCalendar` | 758:8609 | Entrada/salida: `month`, `value` ({start, end}), `onChange`, `isDateDisabled(date)` (default: días pasados), `breakpoint`, `fluid` (ocupa el ancho y reparte los días, como en el Date Range Picker mobile) |
| `AACalendarDay` | 143:7878 | Celda suelta: `day`, `status`, `selected`, `onClick` |
| `AAMenuOption` / `AAContextMenu` / `AABottomSheet` | 149:10392 | Menú ARIA real: `AAContextMenu` (role menu, ↑↓/Inicio/Fin, `onClose` con Escape, `autoFocus` al abrir en un Popover); `AAMenuOption` (`label`, `icon`, `onClick`, `withCheckbox`/`withRadio` + `checked`, `badge`, `hasSubmenu`); `AABottomSheet` (`open`, `onClose`, `title`, `menu` si el contenido son opciones; sin `menu` es contenido libre = Figma "Bottom Sheet" 1958:772: `padded` da el padding del slot, `fixed` la pone sobre toda la ventana; si el contenido no entra hace scroll) |
| `AAAccordion` | 19:1082 | `title`, `badge`, `status` (default/info/warning/error), `icon`, `onClean`, `defaultExpanded`, `breakpoint` (mobile = master, desktop = fila de 24), `wrapTitle` (título en varias líneas) |
| `AAAvatar` / `AAAvatarListItem` | 22:1152 | Avatar e ítem de lista con avatar. `AAAvatar`: `size`, `type` (avatar, initials, image), `initials`, `photo` (URL de la foto) + `alt`. `AAAvatarListItem`: `name`, `supportingText`, `photo` (URL), `initials`, `size`, `layout`, `verified`, `weight`, `hasAvatar` |
| `AABadge` | 16:2836 | `tone` (incluye "disabled"), `variant`, `size` (small 20 / medium 24 / large 28 de alto; texto 12 / 12 / 14), `icon`, `dot`, `sx` |
| `AAChip` | 16:1899 | `tone`, `variant`, `size` (small, medium, large, xlarge), `label`, `icon`, `dot`, `avatar`. Seleccionable: `clickable` + `onClick`, sin seleccionar `outlineSoft`, seleccionado `solid` con `icon={<CheckRounded />}` (hover/pressed ya resueltos en el DS; no agregar estilos propios) |
| `AAStatusChip` | 139:2642 | Estado de reserva: `status` (ver `AA_STATUS_SPEC`), `size` ("medium" 32 = default, "small" 28) |
| `AADot` | 24:1244 | `size` (small 4, medium 8), `tone` (primary, secondary, success, error, warning, info, violet, teal, maroon, disabled), `style` (full, soft, outlineSoft, outline) |
| `AARating` | 44:230 | `Rating` de MUI, `size` (xs/sm/md/lg) |
| `AARatingSummary` | 1746:885 (Layout: Stacked 44:2173 / Inline) | `value` (promedio como número: `4.9`; el componente lo muestra con el decimal del idioma, "4,9"), `totalReviews`, `layout` ("stacked"; "inline": "4,9 ★★★★★ 9.011 opiniones" en una fila, con `countLabel`) |
| `AAReviewCard` | 1746:860 (Variant: Card 46:1044 / Google / List) | `name`, `supportingText`, `avatarPhoto`, `rating`, `photo`, texto como children, `width` (296 por default; "100%" en grillas y carruseles), `variant` ("card"; "google": reseña de Google con avatar sobre el borde y logo G; "list": reseña sin card para la ficha), `lines` (google: líneas visibles, 5), `sx` |
| `AATable` | 925:5286 | `title`, `columns`, `rows`, `searchKeys`, `selectable`, `rowActions`, `hasPagination`, `pageSize` |
| `AAReservationsCard` / `AAAmountSummaryCard` / `AAQuestionsCard` | 139:2589 | Cards de reserva, resumen de montos y preguntas. `AAAmountSummaryCard` `chart`: { type: "line" \| "bars", values, compare, area, ariaLabel } dibuja un mini gráfico en el color del estado (Figma 139:2553: Has Chart, Chart Type Line/Bars y Has Compare) |
| `AASyncBadge` | 139:2671 | Badge de sincronización: `brand` ("Alquiler Argentina", "Booking", "Airbnb", "Dev") |
| `AAToast` | 313:4242 | `tone`, `size`, `title`, cuerpo como children, CTAs (`primaryCtaLabel`/`onPrimaryCta`, `secondaryCtaLabel`/`onSecondaryCta`), `onClose`, `autoDismissMs` (`null` = persistente), `closeOnCta` (false = el CTA no cierra el aviso), `icon` (propio), `wrapTitle`, `width` ("100%" para avisos en pantalla), `sx`, `open` (controlado: al pasar a false corre la salida animada y después llama a `onClose`; usarlo para cerrar un aviso por otra acción sin que desaparezca de golpe). Toast flotante con "Deshacer": `placement="bottom"` (fijo abajo y centrado), `bottomOffset` (px; en mobile, el alto de la barra inferior + 16), `actionLabel` + `onAction` (se cierra solo a los 5 s por defecto, con pausa por foco o puntero encima; `autoDismissMs` cambia el tiempo y `null` lo deja hasta que se cierra, con X: para personas mayores usar `null` o 15000+, WCAG 2.2.1). **Flotante: `placement="top"` es el default recomendado** (centrado, debajo del header sticky; `topOffset` por defecto 92 desktop / 76 mobile; zIndex 1200, debajo de los modales); `placement="bottom"` (+ `bottomOffset`) solo si arriba tapa algo crítico. `enterDelay` (ms) para avisos al cargar la página. Entrada fade + 16 px (complex + emphasized), salida con standard; sin movimiento con reducir movimiento. **Reglas de cierre:** sin acción 5 s; con `actionLabel` ("Deshacer") 5 s con pausa por foco o puntero (o lo que diga `autoDismissMs`; `null` = hasta cerrarlo); con CTA (`primaryCtaLabel`/`secondaryCtaLabel`/`ctaLabel`) o aviso contextual sin cierre automático y siempre con X (timer solo con `autoDismissMs` ≥ 30000); `tone="error"` nunca se cierra solo. Avisos contextuales: además de la X, cerrarlos cuando la persona hace la acción alternativa (ej. empieza a completar el formulario), con `open={false}` para que salga con animación (ejemplo en Storybook: Toast → "Aviso contextual que se cierra al empezar a completar un formulario") |
| `AACarousel` | 1463:1415 | Carril horizontal de cards de cualquier tipo (los children: AAReviewCard, AAFeatureCard, AAPlanCard…). `breakpoint` (mobile: padding 16, gap 12, cada card de `itemWidth` 290 y la siguiente asoma; desktop: gap 24, `perView` cards por vista y flechas), `autoPlay` (default true: avanza solo cada `interval` 5000 ms y vuelve al inicio; se pausa con puntero o foco, con el botón de pausa o al navegar a mano, y no arranca con prefers-reduced-motion), `hasPagination`, `hasArrows`, `onChange(index)`, `minItemWidth` (240: en desktop, si la caja es angosta muestra menos cards por vista), `aria-label` (obligatorio). Los puntos marcan la card visible. No armar carriles con overflow y Dots a mano |
| `AAReveal` | Motion | Entrada al aparecer en pantalla (una vez): fade + subida. `delay` (ms, para escalonar hermanos), `distance` (16), `duration` y `easing` (por defecto `--motion-duration-complex` y `--motion-easing-emphasized`), `component`, `sx`. Con reducir movimiento aparece directo |
| `AACountUp` | Motion | Cuenta desde 0 hasta el número de un texto con formato del idioma ("+90 mil", "$86.000", "4,9 ★", "19.658"), con ease-out al entrar en pantalla. `value`, `duration` (1200), `delay`. El valor final queda para lectores; el conteo es aria-hidden. En AAStatCard/AAStatGroup usar la prop `animated` |
| `AAWordReveal` | Motion | Texto que entra palabra por palabra (fade + 0,4 em, `step` 60 ms). Va adentro del título: `<h2><AAWordReveal>Texto</AAWordReveal></h2>`. `delay`, `step`. Texto completo para lectores |
| `aaZoomSx` | Motion | Zoom lento de una foto (1,06 → 1 en `--motion-duration-zoom`): `<Box component="img" sx={aaZoomSx} />` dentro de un contenedor con overflow hidden. También `useAAInView()` y `useAAReducedMotion()` |
| `AAAuthModal` | Auth Modal (Modal) | Modal de ingreso y registro (no armar uno propio). `open`, `onClose` (X, fondo y Escape; no cierra mientras hay un envío pendiente), `breakpoint` (desktop/mobile/auto: campos y botones Large o Medium), `view`/`defaultView`/`onViewChange` (login, signup-welcome, signup, google-phone, forgot-password, forgot-password-sent, reset-password, verify), `tab`/`defaultTab`/`onTabChange`, `initialValues` {email, phone, name}, callbacks que devuelven Promise: `onLogin({user, password})`, `onSignup({name, phone, email, termsAccepted, password?})` (puede devolver {needsVerification}), `onGoogle()` → {needsPhone}, `onGooglePhone(phone)`, `onForgotPassword(user)`, `onResetPassword({password})`, `onVerify(code)`, `onResend()`. Si la promesa falla con un Error, su `message` se muestra en el toast (o uno genérico); `{silent: true}` no muestra nada (ej. Google cancelado sin aviso). `validate(view, values)` pisa los errores por defecto (usuario email o teléfono 10–13 dígitos, nombre, teléfono ≥10, email opcional válido, código de 6, contraseña nueva ≥8 y repetida). `serverError` {view, title?, message, action?: "login" \| {label, onClick}, retryAfter? (segundos: bloquea el envío con cuenta regresiva)}. `texts` (todos los textos; defaults neutros), `welcome` {title, subtitle, benefits, cta} + `showWelcome`, `footerNote` (texto o {vista: texto}), `termsLabel` ("Acepto los {0} y la {1}."), `termsLinks` [{label, href}], `requireTerms`, `requireVerification` + `verifyDestination` + `resendSeconds` (30), `hasGoogle`, `signupPassword`. Incluye: mostrar/ocultar contraseña, aviso de Bloq Mayús, aviso automático sin conexión, foco en el primer error, código con one-time-code que se envía solo al completar 6 dígitos, usuario normalizado (email en minúsculas, teléfono solo dígitos) |
| `AAEmptyState` | 1438:27 | Estado vacío: `icon` (componente MUI), `title`, `description`, `action` (un AAButton: Medium en inline, Large en page), `variant` (inline: dentro de una card o sección; page: pantalla completa, 560 de ancho), `tone` (círculo del ícono), `titleComponent` (default h2). No armar estados vacíos a mano. **Éxito (1.28.0):** `variant="success"` (o `tone="success"` con `variant="page"`): check_circle Filled en círculo verde, `steps` + `current` (pasos siguientes con `AAStepper` numerado vertical) y `primaryAction` / `secondaryAction` ({ label, onClick, href, disabled }; el secundario en Ghost). **Con ilustración:** `illustration` (nombre de escena de AAIllustration: "success", "empty", …) reemplaza al círculo con ícono (160 en inline, 240 en page); Figma: Has Icon apagado + Has Illustration. Usarla en cierres de flujo y estados vacíos de página completa |
| `AAIllustration` | 1943:1642 | Escena ilustrada para estados vacíos, éxito, error y bienvenida: `name` (success, empty, error, welcome, booking, advisor, upload, offline; lista en `AA_ILLUSTRATION_NAMES`), `size` (ancho en px o CSS, default 240; alto proporcional 740 × 680), `title` (sin `title` es decorativa y queda `aria-hidden`; pasarlo solo si la imagen aporta información que el texto no dice). Colores de las variables `illustration-*` (siguen a brand-primary y cambian con el modo). Cada escena se descarga recién cuando se muestra (el lugar ya tiene su tamaño mientras carga); para tenerla lista antes, `aaPreloadIllustration("success")`. Arte Humaaans (CC0). No usar ilustraciones de otras fuentes ni dibujarlas a mano: si falta una escena, pedirla al DS |
| `AAModal` / `AAModalCard` | 985:411 | `open`, `onClose`, `headerTitle`, `bodyTitle` (`null` = sin título), `primaryLabel`, `secondaryLabel`, `onPrimary`, `primaryColor`, `secondaryColor` ("primary", "neutral" o "error": acción destructiva como "Descartar lo cargado"; Figma: Tone del Secondary CTA expuesto), `breakpoint`, `scroll` ("paper" = el cuerpo scrollea con header y botones fijos; "body" = scrollea la página), `width`, contenido como children (formularios, ej. "Completar tipología" con Text Field + Quantity Stepper + Chip Group; Figma: slot Content con Has Content, y Has Body Text para ocultar el párrafo) |
| `AAProgressBar` | 454:454 | Barra de progreso. `value` (0-100), `tone` (brand, success, warning, error, disabled, inverse: sobre la barra de marca), `breakpoint`, `layout`, `width`, `label` (aria-label). Con `marker` (0-100: marca de "esperado a hoy", data-target), `markerLabel` (se lee junto al valor) y `pending` (sin dato: riel punteado). `buffer` (0-100: lo ya cargado, al 30 %) e `indeterminate` (carga sin porcentaje). En Figma: Progress Bar Marker 1854:23 y Progress Bar · Buffer e indeterminada 1874:540 |
| `AAAutosaveStatus` | 1670:60 | Estado del guardado automático (role="status"). `status` ("saved", "saving", "error", "offline"), `savedAt` (tooltip "Guardado automáticamente hace 5 min", se recalcula), `compact` (solo ícono; el texto queda para lectores y en el tooltip), `onRetry` (botón "Reintentar" en Error), `labels` |
| `AADrawer` | 1670:398 | Panel lateral modal (role="dialog", foco atrapado, Escape cierra). `open`, `onClose`, `title`, `children` (scroll propio), `primaryAction` ({ label, onClick, disabled, href }) o `footer` (nodo), `anchor` ("right" default, "left", "bottom"), `width`, `breakpoint` (desktop 400, mobile ancho completo), `topOffset` (alto del header de la app), `closeLabel`, `id` (para el `aria-controls` del disparador) |
| `AAListItem` | 1678:184 | Fila de un ítem que se edita en otro lado (tipologías, unidades). `title`, `summary`, `status` ("complete": badge Success + "Editar" Secondary; "incomplete": Warning + "Completar" Primary; "error": Error + "Corregir" y borde de error), `statusLabel`, `actionLabel`, `onAction` (null la oculta), `actions` ([{ key, label, icon, onClick, disabled }]: acciones extra como "Duplicar"; con `icon` Icon Button Ghost con tooltip, sin ícono Button Tertiary), `onRemove` + `removeLabel`, `errorText`, `breakpoint` (mobile: acciones debajo), `role` ("listitem" dentro de un `role="list"`), `actionSize` ("small" default; "auto" = Large en desktop y Medium en mobile, para que la acción no quede más chica que los botones de alrededor; Figma: botones expuestos, cambiar Size). Lista larga: `maxHeight` + scroll en el contenedor; edición en `AAModal` |
| `AADescriptionList` | 1678:1024 | Resumen de datos con "Editar" por fila (`<dl>`). `items` ([{key, title, value, href \| to \| onClick, actionLabel, actionAriaLabel, emptyValue}]; sin valor: "Sin completar"), `columns` (1, 2, "responsive"), `maxHeight` (con `AAScrollArea`: degradé cuando hay filas ocultas) + `moreLabel` ("Ver N más"), por ítem `status` ("incomplete" | "error": valor en warning o error con ícono, el estado se anuncia, y la acción pasa a "Completar"; `completeLabel` o `it.actionLabel` la cambian; Figma: Status en 1678:888), `summary` (aviso arriba: "Te faltan 3 datos") + `summaryTone` (warning/error; Figma: Has Summary + Summary), `linkComponent` (Link del router para `to`), `emptyValue`, `actionLabel`, `aria-label`. Filas de 60, valor en una línea con elipsis; aria-label "Editar <título>" |
| `AAListingPreviewCard` | 1679:563 | Vista previa de la publicación mientras se carga. `name`, `type`, `location`, `price` ({ amount, label }; label default "por noche"), `photo` + `photoAlt`, `amenities` (chips), `benefits` (Check Items en una lista) + `showBenefits`, `benefitsTitle` (ej. "Tu publicación incluye", nombra la lista), `benefitsEmpty` (texto cuando todavía no hay beneficios), `layout` ("vertical" 343 o "compact" 360), `width`, `highlightOnChange` (destello 400 ms después del último cambio; nada con reduced motion), `placeholders` ({ name, meta, price }: textos guía cuando falta el dato) |
| `AASearchResultCard` | 1699:723 | Card de un alojamiento en los resultados del buscador (misma información y estructura que la web). `name`, `location`, `photos` ([{src, alt}]: carrusel con puntos), `badge` ("gold", "featured" o nada), `rating` ({ value: "4,9", count: 107 }) o `isNew` ("Nuevo alojamiento"), `type` + `guests` ("Cabaña hasta 4 personas") o `summary`, `booking` ("instant": Reserva inmediata; "online": Reserva online), `cancellation` ("flexible", "free" o "none"), `promo` ("lastMinute": ¡Último minuto!; "flexibleStay": Estadía flexible; va debajo de la localidad), `price` ({ amount: "$120.000", label: "por noche, 6 personas" }) o `priceOnRequest` ("Precio a consultar"), `action` ("showPrices" sin fechas; con fechas "contact": Contactar / en mobile "Contactar al alojamiento", o "book": Reservar), `favorite` + `onFavoriteChange` (toggle), `actionLabel` ("Mostrar precios"), `actionAriaLabel` (aclaración que se anuncia como descripción, no reemplaza el texto visible), `onAction` / `href`, `breakpoint` ("desktop": fila de 192; si la card queda más angosta que 720 sigue horizontal (Figma: Breakpoint=Desktop Narrow), con la foto de 200 y la acción abajo de la info; "mobile": columna de 358, que la web usa por debajo de 1280 px de pantalla), `headingLevel` (h3), `labels`. No armar cards de resultados a mano |
| `AASpinner` | 364:2058 | `size` (xs 12 … xl 32), `count` (porcentaje al costado del anillo, 12/16; 14/20 en densidad cómoda) |
| `AATab` / `AATabs` | 18:888 | `AATabs`: `items` ([{label, disabled}]), `value`, `onChange`, `size`, `onRemove`, `fullWidth`, `scrollable` (si no entran, se desplazan adentro de su caja y la activa se trae a la vista), `orientation="vertical"` (Figma: Tab Orientation=Vertical; con scroll: Tabs · Desplazables 1903:1063), y en cada ítem `count` (+ `countLabel`): cantidad en una píldora (Figma: Has Count / Count) |
| `AABottomNavigation` | 1867:88 | Barra de 3 a 5 destinos al pie en mobile (BottomNavigation de MUI): `items` ([{key, label, icon, activeIcon, href, badge (número o true), badgeLabel}]), `value`, `onChange(key)`, `showLabels` ("always" o "selected"; Figma: Has Label del ítem), `linkComponent`, `position` ("static" o "fixed"). Ítem en Figma: 1867:87 |
| `AAPagination` / `AATablePagination` / `AAPaginationBar` | 936:8014 | Paginación simple / de tabla / contenedor |
| `AAHeader` (+ `AANotificationButton`, `AAMenuButton`, `AABackButton`, `AAAccountButton`) | 19:2981 | `breakpoint` ("mobile" 64px / "desktop" 76px / "auto"), `design` (new/current/commercial), `sticky`, `label`, `navItems` [{label, href/to/onClick, hasSubmenu}], `primaryAction`/`secondaryAction` {label, icon, href/to/onClick}, `destinationSearch` (Commercial desktop: el Autocomplete de destinos, 280 de ancho después de los links; con la prop sale el link "Destinos populares ▾", sin ella queda como siempre), `actions` (en desktop reemplaza solo el CTA principal, ej. el usuario logueado junto a "Publicar"; en mobile Commercial va junto al menú, ej. `<AAAccountButton />` para la cuenta: sin datos es el Icon Button Tertiary con person_outline (invitado) y con `initials`/`photo` + `name` el avatar de la persona logueada ("Cuenta de Marco"), con `onClick`/`href` y aria-haspopup si abre un menú; Figma: Has Account + Account con swap a Avatar; el logo sigue centrado), `logoHref`/`onLogoClick`, `onMenu`, `menuOpen`, `onNotifications`, `unreadNotifications`, `linkComponent` (Link de react-router), `progress` ({ label, value, ariaLabel } o un nodo: "Paso 2 de 6 · Unidades" + barra en la franja del logo en desktop y debajo del logo en mobile; Figma: Has Progress + Progress Label). **No armar un header propio.** |
| `AAMenu` / `AAMobileMenu` | 140:3330 | Panel lateral real: `navItems` [{key, label, icon, iconSelected, href/to/onClick, badge, children}], `value`/`defaultValue`, `onSelect`, `primaryAction`, `footerActions` (o `false`), `showAccount` (false = sin bloque de cuenta), `accountStatus` (reemplaza "Google Conectado"), `name`, `email`, `avatarPhoto`, `showGoogle`, `height` (la lista hace scroll), `linkComponent`, `size`. `AAMobileMenu`: el menú mobile real en un Drawer (`open`, `onClose`, `topOffset` = alto del header, `anchor`, `width` + los props de AAMenu) |
| `AAFooter` (+ `AAStoreBadge`, `AASocialIcon`) | 943:1600 | `breakpoint` ("auto" disponible), `columns` [{title, links:[{label, href/to/onClick}]}], `social` [{brand, href}] o `false`, `stores` {googlePlay, appStore} o `false`, `socialTitle`, `downloadTitle`, `copyright`, `showLegalLogos`, `linkComponent`. Los textos se pisan por props (ej. voseo del proyecto). Al pie, la franja legal: `links` (legales) y `companyInfo` (©, razón social, CUIT, domicilio; strings unidos con " · ", sin cortes). **`variant="minimal"`**: footer legal para páginas de conversión (Logotype, `links` legales, `companyInfo` [strings unidos con " · ", sin cortes], logos legales, `showLegalLogos`, `linkComponent`, `breakpoint`). **`AASocialIcon`**: `brand`, `size`, `mono` (un color: currentColor o `color`). **`AALegalLogos`**: logos Data Fiscal (32) y PDP (24) sin copiar los PNG (`size="large"` = 40; `cace` opcional) |
| `AAIsotype` / `AAWordmark` / `AALogotype` | 19:1743 | Logo: `height`, `color`, `orientation` |
| `AAScrollTrack` | 193:8080 | Scrollbar del DS |
| `AAScrollArea` | 1728:1244 (Scroll Hint) | Caja con scroll interno que avisa que hay más: degradé arriba y abajo cuando hay contenido oculto y, con `moreLabel` (true, texto o `(n) => texto`), "Ver N más" debajo (N = elementos de `itemSelector` que no se ven enteros). `maxHeight`, `fadeColor` (default background-surface), `fadeSize` (24), `innerProps` (al elemento que scrollea, ej. `role="list"`). Lo usan `AAPhotoAlbum` y `AADescriptionList` con `maxHeight` |
| `AAFieldLabel` | 1269:618 | Título de campo o grupo de campos (estilo del label "top"): `htmlFor` o `id` (para `aria-labelledby` del grupo), `required`, `action` (ej. "Escribir con IA"), `description`. Usarlo en vez de armar labels propios |
| `AASocialLoginButton` | 1309:9190 | Botón "Continuar con Google" según la guía de marca de Google (colores fijos en claro y oscuro, logo G a color). `provider` ("google", "facebook": azul de Meta), `size` (medium, large), `fullWidth`, `onClick`, `children` (texto propio). No armar este botón con AAButton y colores propios |
| `AACheckItem` / `AACheckList` | 1359:15 | Ítem de lista con check (check_circle 20 + Body/Medium). `tone` (primary, secondary). AACheckList recibe `items` (textos) y arma una `ul`. No armar listas con check a mano |
| `AAStatCard` | 1360:18 | Dato destacado: número + descripción. `value`, `label`, `layout` (card: apilado con borde; inline: en línea), `size` (medium: número H3 y padding 24, para grillas de tarjetas angostas; large: número H2 y padding 28), `align` ("start" default; "center" centra número y texto, ej. grillas de datos) |
| `AAStatGroup` | 1360:63 | Datos de una zona: encabezado con ícono de ubicación + 3 Stat Card Inline. `header`, `stats` ([{value, label}]), `direction` (vertical: tarjeta; horizontal: tira con divisores), `align` ("start" o "center", se pasa a cada Stat Card) |
| `AAFeatureCard` | 1361:48 | Tarjeta de beneficio o de paso. `type` (icon, iconCircle, step), `variant` (outline, elevated, onBrand: sobre fondo de marca), `layout` (vertical, horizontal; solo step), `tone` (primary, secondary; círculo del ícono), `icon` (componente de ícono MUI), `number`, `title`, `description`. Step en `elevated` u `outline`: círculo chip-primary-filled-bg con número text-inverse (On Brand sigue con inverse-bg) |
| `AAPlanCard` | 1362:167 | Tarjeta de plan: nombre, subtítulo, divisor, "Incluye:" y Check Items, más un botón opcional. `density` ("default"; "compact": padding 20, gaps 16 / 12 y Check Items cada 8, mismos textos: para 3 planes en fila en pantallas de ≤ 720 de alto y en mobile), `name`, `subtitle`, `includesLabel`, `items`, `price` ({amount, period, note}: precio T h3 + período), `featured` (borde de marca + Badge arriba), `badgeLabel`, `badgeTone`, `badgeVariant`, `badgeIcon`, `variant` (outline, elevated), `checkTone`, `action` (ej. `<AAButton fullWidth>`). Seleccionable: `selectable`, `checked` (fondo `button-outline-hover` + borde `brand-primary` de 2), `onChange(checked, e)`, `inputName` (el `name` del radio: el mismo en todo el grupo), `value`, `disabled`; agrupar las tarjetas en un contenedor `role="radiogroup"` con `aria-label`. En una fila de planes, darles `sx={{ height: "100%" }}` (grilla) y el `action` queda al pie en todas, aunque tengan distinta cantidad de ítems |
| `AAInfoBanner` | 1367:129 | Aviso destacado dentro de una sección (fondo suave, borde de marca): `media` opcional (logo o imagen, va directo sin caja: ej. `<AAGoogleLogo height={48} />` en horizontal, 28 en vertical), `badge` (texto), `badgeTone`, `badgeVariant`, `badgeIcon`, `title`, `description`, `layout` (horizontal en desktop, vertical en mobile). No armar callouts a mano |
| `AABreadcrumb` | 1470:9092 | Ruta de navegación: `items` ([{label, href, to, onClick, icon}]; con `linkComponent` (Link del router) y `to` navega sin recargar, como AAFooter; la última es la página actual, con `aria-current="page"`), `size` (small: 12/16 gap 4; medium: 14/20 gap 8), `collapsed` ("auto" por defecto: con más de `maxItems` (4) migas resume las intermedias en "…", que al tocarlo despliega la ruta; true fuerza el colapso, ej. mobile), `linkComponent` (ej. el Link del router), `aria-label`. No armar breadcrumbs con links y "/" a mano |
| `AAStepper` | 1432:8058 | Barra de pasos de un formulario largo: `steps` ([{label}]), `current` (índice), `progress` (0–100 del paso actual), `summary` (true = "Paso 2 de 3 · 55% — Nombre"; o un texto propio), `breakpoint` (desktop: todos los nombres; mobile: solo el del paso actual, hasta 2 líneas), `aria-label`. `variant="numbered"` (set 1666:141): círculos numerados de 48 con label y `description` por paso, `orientation` ("horizontal" = pasos de igual ancho con líneas entre círculos; "vertical" = círculo a la izquierda y texto a la derecha); los pasos antes de `current` quedan completados y los siguientes pendientes (texto oculto para lectores). `onStepClick(i)`: los pasos hechos (o todos con `nonLinear`) son botones "Ir al paso 2: Fotos" |
| `AAFormFooter` | 1433:78 | Pie fijo de formulario: Cancelar (Tertiary neutral) a la izquierda, Anterior y Siguiente a la derecha. `onCancel`, `onBack`, `onNext` (sin `onCancel`/`onBack` no se muestran), `startActions` ([{ key, label, icon, activeIcon, onClick, ariaLabel, disabled }]: acciones junto a Cancelar, ej. "¿Dudas?" y "Guardar y salir"; desktop Button Ghost, mobile las que tienen ícono pasan a Icon Button con tooltip; si no entran, Anterior y Siguiente bajan a otra línea), `cancelLabel`, `backLabel`, `nextLabel`, `backDisabled`, `nextDisabled`, `nextLoading`, `hasNext` (false oculta Siguiente), `notice` ({tone: error/warning, title, text}), `breakpoint` (desktop: botones Large; mobile: Medium y márgenes 16), `position` (fixed por default; static para maquetas; "inline": los mismos botones al final del contenido, sin barra, sombra ni padding, al ancho del contenedor, para pantallas que no scrollean; Figma: Position=Inline). Dejar espacio abajo en la página para que no tape contenido |
| `AADivider` | 1438:37 | Línea divisoria `border-subtle` de 1px (`<hr>`; igual que el master sin label): `label` opcional (texto en el medio, ej. "o"), `tone` (subtle, default) |
| `AALink` | — | `Link` de MUI con el tema: `button-primary-hover` (700) en reposo y `button-primary-active` (800) en hover/active, siempre subrayado, foco visible. Usarlo para links de texto en vez de `<a>` con colores propios |
| `AABrandIcon` | 412:142 | Logos a color: `brand` (google = isotipo 2025 en degradado, booking, airbnb, facebook), `size` (default 12), `decorative` |
| `AAGoogleLogo` | 1370:7867 | Logos de Google para menciones tipo "aparece en Google": `type` (logotype: wordmark; g: isotipo G 2025 en degradado), `color` (fullColor sobre fondo claro, white sobre fondo oscuro o de marca), `height` (default 32, escala proporcional), `decorative`. No recolorear ni deformar |
| `AAPrice` | 1772:5089 | Precio de las cards y de la reserva: `amount`, `previous` (tachado, anunciado como "Antes"), `caption` ("por noche"), `size` (small 16, medium 18, large 20), `layout` (inline, stacked). Lo usan AAOfferCard, AABookingCard, AAUnitOptionCard y AASearchResultCard (`price.previous`) |
| `AAPriceBreakdown` | 1739:55 | "Detalle del precio" de la ficha y del checkout. `lines` ([{label, amount, tone: "discount", details: [{label, amount}] (desplegable), strong}]), `total` + `totalLabel` (default "Total con impuestos (ARS)"), `after` (filas debajo del total: Seña, Saldo al ingresar), `size` (medium, small), `hideTitle`, `title`. Los montos llegan formateados |
| `AABookingCard` | 1739:148 | Card de reserva fija al costado de la ficha: `price` + `previousPrice` (tachado) o, sin precio, la invitación a elegir fechas (`pricePlaceholder`); celdas `checkIn`, `checkOut`, `guests`, `unit` (botones: `onDatesClick`, `onGuestsClick`, `onUnitClick`); `onReserve`, `onContact`, `reserveLabel`, `contactLabel`, `loading`, `reserveDisabled`, `breakdown` (un `AAPriceBreakdown`), `sticky`, `width` (340) |
| `AABookingBar` | 1739:172 | Barra fija de reserva en mobile: `price` + `priceCaption`, o el link "Elegí fechas…" (`onDatesClick`, `placeholder`); `onReserve`, `reserveLabel`, `position` ("fixed" / "static") |
| `AADateRangePicker` | 1741:1205 | Selector de fechas: `variant` ("popover": dos meses en un Popover con `anchorEl`; "sheet": un mes en hoja inferior; "inline"), `open`, `onClose`, `value`/`defaultValue` ({start, end}), `onChange`, `onApply` (Aplicar cierra), `month`, `today`, `isDateDisabled`, `months`, `hint` ("Elegí las fechas para ver los precios"), `formatDate`. Pie con "4 noches · 22 nov – 26 nov" |
| `AAGuestsPicker` | 1751:3174 | Selector de huéspedes: Adultos / Menores / Bebés con AAQuantityStepper, "¿Viajás con mascotas?" y Aplicar. `variant` (popover, sheet, inline), `value` ({adults, children, babies, pets}), `onChange`, `onApply`, `categories`, `maxGuests` (bebés no cuentan), `showPets`. `aaGuestsSummary(value)` → "2 personas" |
| `AAUnitOptionCard` | 1741:1490 | Unidad o tipología de "Opciones disponibles": `name` (`onNameClick` lo vuelve link), `photo`, `specs` y `conditions` ([{icon, label}]), `price` + `priceCaption` o `onShowPrices` ("Mostrar precios"), `selected` + `onSelect` (radio real: envolver la lista en `role="radiogroup"`), `breakpoint` |
| `AAPolicySection` / `AAPolicyItem` | 1741:1514 · 1741:1513 | Bloques de condiciones de la ficha y del checkout (Condiciones de la reserva, Normas Apto/No apto/Acepta/No acepta, Check-in/out, Garantía, Formas de pago, Cancelación). Section: `title`, `columns` (3), `breakpoint`, `divider`. Item: `icon`, `tone` (brand, success, error, warning, neutral), `title`, `description` o `items` (lista) |
| `AAFilterPanel` (+ `AAFilterSection`, `AAFilterHighlight`, `AAFilterCheckboxGroup`, `AAFilterCounter`, `AAFilterToggle`, `AAPriceRangeFilter`) | 1742:538 (+ partes 1742:4, 1742:33, 1742:46, 1742:68, 1742:75, 1742:128) | Filtros de la búsqueda: `variant` ("card": card lateral de 328 con pie fijo; "sheet": pantalla completa en mobile, con `open`/`onClose`), `onApply`, `onClear`, `resultCount` ("Aplicar (150)"). Las secciones van como children: Highlight (fila destacada con switch, "Filtros populares"), Section (`title` + contenido), CheckboxGroup (`options` [{value, label, count}], `value` array), Counter (Baños — 0 +), Toggle (fila con Switch), PriceRangeFilter (`min`, `max`, `step`, `value` [lo, hi], `format`) |
| `AAFilterBar` | 1832:1436 | Filtros en una fila arriba de un listado (ej. Ofertas imperdibles): children = campos del DS (`AAAutocomplete` como select, con la cantidad en la opción; `AAPriceRangeFilter`), `onApply` ("Filtrar", también con Enter), `onClear` ("Borrar filtros"), `widths` (ancho fijo de algún campo, ej. `[null, null, null, null, 260]`), `minFieldWidth` (160: los campos no se achican más; si no entran, pasan a la línea siguiente), `breakpoint`. Es un `<form role="search">` |
| `AAListingGallery` / `AAGalleryModal` | 1743:68 · 1752:984 | Portada de la ficha: `photos`, `onOpen` ("Ver galería"), `breakpoint` (mobile: de borde a borde con contador "1 / 24", `onShare` y `favorite` + `onFavoriteChange`). Modal: `open`, `onClose`, `groups` ([{title, photos}]) o `photos`, pantalla completa en mobile |
| `AAHighlightsBar` | 1743:83 | Franja de distintivos (Destacado, Reserva inmediata, Gold): `items` ([{icon, label, color}]) |
| `AAExpandableText` | 1743:146 | Texto recortado a `lines` (4) con "Mostrar más / Mostrar menos" (solo si se corta). Respeta saltos de línea |
| `AAHostCard` | 1743:221 | "Te recibirá Andrea": `name`, `photo` (sin foto: iniciales), `since`, `verified`, `badge` ({title, description}: Anfitrión estrella), `stats` ([{label, value}]), `breakpoint` |
| `AAAmenityGrid` / `AAAmenitiesModal` | 1743:333 · 1752:1012 | "Servicios que ofrece": `items` ([{icon, label}]), `max` (6), `categories` (para el modal: [{title, icon, items: [{label, detail, available}]}]; los no disponibles van tachados), `breakpoint` (6 columnas / 3 en mobile). No confundir con `AAAmenityPicker` (elegir servicios) |
| `AARatingBreakdown` | 1743:362 | Valoraciones de la ficha: `value`, `total`, `distribution` ({5: n, 4: n…}) con barras |
| `AAAISummaryCard` | 1743:425 | "Qué dicen los turistas de…" generado con IA: `title`, `items` ([{topic, text}]), `note`, `feedback` ("up" / "down") + `onFeedback` (¿Te resultó útil?) |
| `AALocationMap` | 1743:459 | "Ubicación de…": `title`, `address`, `map` (iframe, imagen o el mapa del proyecto: el DS no trae motor de mapas), `mapsUrl` ("Abrir en Google Maps"), `height` (360). `variant="field"` (Figma: Location Map Field 1774:334): el mapa de un campo de dirección, con `map`, `emptyText` (vacío: ícono map + "Ingresá una dirección para ver el mapa" en text-secondary sobre background-subtle), `loading` (spinner), `height` (80–200, default 120), `size` (medium/large, como el campo), `attached` (sin borde ni radio arriba: va debajo de un `AAAutocomplete attachedBottom`, toma su color de borde y sigue solo su foco y su error), `error` + `errorText` (dirección no encontrada: borde de error, ícono wrong_location y "No encontramos esa dirección…") y `mapLabel` (nombre accesible del mapa) |
| `AABookingSummaryCard` | 1741:1553 | Resumen del alojamiento en el checkout: `name`, `location`, `photo`, `rating`, `unit`, `unitDetails`; children debajo (ej. el `AAPriceBreakdown` small) |
| `AAAnnouncementBar` (obsoleto) | 1744:4 | **No usar desde la 1.29.0**: el aviso de arriba es `<AAToast tone="brand" title="¡Descargá la app…" autoDismissMs={null} width="100%" wrapTitle onClose={…} />` (small en mobile). Sigue exportado para no romper proyectos |
| `AALoginPrompt` | 1744:31 | Invitación a iniciar sesión bajo el header: `onFacebook`, `onGoogle`, `onDismiss` ("No quiero beneficios"), `onClose`, `title`. El proyecto decide dónde va (popover o hoja en mobile) |
| `AADestinationsMenu` / `AADestinationsMenuButton` (obsoletos) | 1744:313 · 1752:1213 | **No usar desde la 1.29.0**: "Destinos populares" es un `AAAutocomplete` con `options={aaDestinationOptions(regions)}` y `groupBy={(o) => o.region}` (las regiones quedan como encabezados de grupo); en el header va en `AAHeader destinationSearch` (Figma: Has Destination Search) y `groupHeaders` en el Autocomplete. `aaDestinationOptions(regions)` aplana `regions` ([{title, links, groups}]) en [{label, region, href, to}] |
| `AANewsletterCard` | 1744:165 | "Inspirate para tu próxima escapada": `layout` (card, inline), `onSubmit(email)` (valida el correo antes), `status` ("idle", "loading", "done"), `title`, `text`, `buttonLabel`, `doneText` |
| `AAAppPromoCard` | 1744:166 | "Descargá la app": `appStoreHref`, `googlePlayHref`, `title`, `text` |
| `AAHero` | 1744:199 | Portada con foto: `image`, `title` (h1), `subtitle`, children (el buscador: `AASearchForm`), `breakpoint`, `minHeight` |
| `AADestinationCard` | 1744:200 | "Destinos más visitados": `name`, `count` (o `countLabel`), `image`, `href`/`to` + `linkComponent` (toda la card es un link) |
| `AARegionCard` | 1744:229 | Región con foto y ciudades: `title`, `image`, `links`, `breakpoint` (mobile: foto arriba) |
| `AAPromoCard` | 1744:230 | "Quiero viajar / Quiero publicar": `image`, `title`, `text`, `action` ({label, onClick, href}) |
| `AAOfferCard` | 1762:270 | "Ofertas de último momento": `name`, `location`, `image`, `discount` ("22 % OFF", Badge Success), `price`, `previousPrice` (tachado, anunciado como "Antes"), `priceCaption` ("por noche"), `actionLabel` ("Ver oferta"), `href`/`to` + `linkComponent` u `onClick`, `width` |
| `AAOfferTable` / `AAPhotoStrip` | 1832:457 · 1832:290 | "Ofertas imperdibles" en tabla: `rows` ([{id, location, nights, checkIn, checkOut, guests, price, previousPrice, photos: [{src}], photoCount, href/to/onClick}], fechas y precio ya formateados), `actionLabel` ("¡Lo quiero!"), `onAction(row)`, `linkComponent`, `breakpoint` ("auto": tabla en desktop y cards en mobile), `stickyHeader` + `stickyTop`, `page`/`pageCount`/`onPageChange` (paginación debajo), `caption`, `emptyText`. `AAPhotoStrip`: `photos`, `total` ("+N" anunciado "y N fotos más"), `max` (3), `size` (40) |
| `AAResultsToolbar` | 1752:654 | Barra de mobile Filtrar / Ordenar / Mapa: `onFilter`, `onSort`, `onMap`, `mapActive` ("Ver lista"), `filterCount` |
| `AASortControl` | 1752:638 | "Ordenar por: Recomendados": `options` ([{value, label}]), `value`, `onChange`, `variant` ("menu" en desktop; "sheet" en mobile con `open`/`onClose`, radios) |
| `AAMapPreview` | 1742:768 | Miniatura de mapa con "Ver mapa": `image`, `onClick`, `width`, `height` |
| `AAMapMarker` | 1742:785 | Marcador del mapa (contenido para Leaflet / Google Maps): `type` ("price": `label` "$80.000" con piquito; "cluster": `count` → "7 alojamientos"), `selected`, `onClick`, `ariaLabel` |
| `AASearchSummary` | 1742:754 | Buscador resumido de mobile: `destination`, `details` ("Elegir fechas • 2 personas"), `onClick` (abre la búsqueda) |
| `AALinkGrid` | 1752:688 | Lista de links en columnas ("Localidades cercanas…"): `title`, `links`, `columns` (3; 2 en mobile), `icon`, `framed`, `linkComponent` |
| `AATestimonialSlider` | 1745:96 | "Lo que dicen nuestros anfitriones": `title`, `text`, `action`, `items` ([{quote, name, role, photo, media}]), `breakpoint` |
| `AAArticleCard` | 1745:114 | Escapadas y blog: `title`, `excerpt`, `image`, `tags`, `meta` ("hace 1 semana"), `href`/`to` (toda la card es un link), `variant` ("card"; "overlay": texto sobre la foto, slider principal del blog) |
| `AAArticleMeta` | 1753:49 | Fecha y autor de una nota del blog: `date`, `author` |
| `AACommentForm` | 1832:1765 | Comentarios del blog: `onSubmit({comment, name, email})` (valida antes: "Completá este campo." / "Ingresá un correo válido…" y lleva el foco al primer error), `status` ("idle", "loading", "done", "error"), `replyTo` + `onCancelReply` ("Respondiendo a… · Cancelar respuesta"), `notice`, `title`, `doneText`, `errorText` |
| `AAKpiCard` | 1854:411 | Indicador contra su objetivo (tableros): `label`, `period`, `value` (formateado; vacío → "—" "Sin dato"), `target` ("65 %", se muestra "/ 65 %"), `percent` ("74 %"), `progress` (0-100), `expected` (marcador de esperado a hoy), `status` ("on-track" En camino, "exceeded" Superado, "tight" Justo, "at-risk" En riesgo, "no-target" Sin objetivo, "manual" Carga manual), `statusLabel`, `note`, `definition` (ⓘ con tooltip, también con teclado y tap), `size` ("small", "medium", "large") |
| `AABarChart` | 1855:430 | Barras con objetivo: `data` ([{label, value} o {label, values: {serie: n}}, `target`, `muted` (todavía no pasó), `highlight` (hoy), `sublabel`]), `series` ([{key, label, color}]: color = variable `data-*` o color), `orientation` ("vertical", "horizontal" = ranking), `stacked` (true; false = agrupadas), `height` (200), `max`, `format(n)`, `showValues`, `legend`, `labelEvery`, `minBarWidth`, `labelWidth`, `ariaLabel` (obligatorio en la práctica: nombra la lista), `summary` (la conclusión en texto), `valueLabel`. Cada barra es un ítem con foco y tooltip (mouse, teclado, tap). En Figma: Chart Bar 1855:246, Chart Bar Row 1855:313, Chart Legend Item 1855:320 |
| `AADataTable` | 1858:335 | Tabla de lectura (tableros y reportes; para gestionar filas, `AATable`): `columns` ([{key, label, type ("text", "number", "bar", "delta"), value(row), format(v, row), render(row), align, width, sortable, total ("sum", "avg" o fn(rows)), max, color (bar), unit/good/decimals (delta)}]), `rows`, `getRowId`, `title` (nombra la tabla) o `caption`, `totals` (true = automática, u objeto), `totalsLabel`, `defaultSort` ({key, dir}), `onSortChange`, `stickyHeader` (la tabla scrollea adentro de su caja, alto máximo `maxHeight` 480, con el encabezado fijo) + `stickyTop`, `stickyFirstColumn`, `maxRows` ("Ver todas (N)"), `exportCsv` (true o nombre del archivo; valores sin formato), `actions` (ej. `AASegmentedControl`), `emptyText`, `dense`, `minWidth` (640) |
| `AASegmentedControl` | 1857:393 | Elegir la vista del mismo contenido (Día / Semana / Mes, Agrupar por): `options` ([{value, label, icon, disabled}]), `value`, `onChange(value)`, `size` ("small" 28, "medium" 36), `label` (texto visible a la izquierda), `fullWidth`, `disabled`, `ariaLabel`. Es un radiogroup (flechas, Inicio, Fin). Para cambiar de contenido, `AATabs`; para filtrar, `AAChip`. En Figma: Segment 1857:338 |
| `AADelta` | 1857:317 | Variación: "+0,53 pp ▲". `value`, `unit` ("pp", "%", ""), `decimals` (1), `format(n)`, `good` ("up" default, "down" si bajar es bueno, "none" sin juicio), `threshold`, `size` ("small", "medium"), `context` ("vs ago 25"). Si al redondear da 0, es "sin cambios". El lector oye "sube 0,53 puntos porcentuales" |
| `aaFormat` / `useAAFormat()` | — | Formateo de cifras igual en todo el DS: `number` (1.043 · 48,1), `compact` (8,32 M · 341.100), `currency` ($ 341.100; `{compact: true}` → $ 8,32 M), `percent` (48,1 %; `{ratio: true}` si viene 0,481), `delta` (+0,53 pp; `{unit, decimals}`), `multiplier` (×3,2). Todas aceptan `{locale}` ("es" o "en"); `useAAFormat()` toma el idioma del `AAProvider`. También sueltas: `aaFormatNumber`, `aaFormatCompact`, `aaFormatCurrency`, `aaFormatPercent`, `aaFormatDelta`, `aaFormatMultiplier` |
| `AALineChart` | 1861:400 | Series en el tiempo: `data` ([{label, value} o {label, values}, `highlight`, `sublabel`]), `series` ([{key, label, color, muted (comparación en gris), dashed, area}]), `reference` ({value, label}: línea punteada), `showDots`, `zeroBased` (true), `min`/`max`, `format`, `height` (200), `legend`, `labelEvery`, `ariaLabel`, `summary`. Un null corta la línea. Cada punto del eje es un ítem con foco y tooltip |
| `AASparkline` | 1861:365 | Mini línea sin ejes: `values`, `compare` (serie gris detrás), `color` (variable `data-*`), `width` ("100%"), `height` (32), `area`, `format`, `ariaLabel` (por defecto "Tendencia de N valores: de A a B") |
| `AATrendCard` | 1861:369 | Cifra + variación + tendencia, para grillas: `label`, `badge` (nodo, ej. `<AABadge size="small">MBD</AABadge>`), `meta` ("73 res."), `value`, `delta` (props de `AADelta`), `sparkline` (props de `AASparkline`), `context`, `warning` (true = "muestra chica"), `href` / `to` + `linkComponent` / `onClick` (toda la card) |
| `AAComboChart` | 1861:443 | Barras (eje izquierdo) + líneas (eje derecho): `data` ([{label, values, highlight, muted}]), `bars` ([{key, label, color}], apiladas), `lines` ([{key, label, color, dashed}]), `barFormat`, `lineFormat`, `barMax`, `lineMax`, `height`, `legend`, `ariaLabel`, `summary` |
| `AAHeatmap` | 1861:551 | Matriz con la escala secuencial (`data-seq-1…5`, texto `data-seq-N-text`): `rows` ([{key, label}]), `columns`, `values` ({fila: {columna: n o {value, sub}}}), `max`, `format`, `caption` (+ `showCaption`), `legend`, `cellHeight` (40), `rowLabelWidth`, `minCellWidth`. Es una tabla con encabezados de fila y columna. En Figma: Heatmap Cell 1861:550 |
| `AATreeView` | 1878:238 | Jerarquía que se abre y cierra (Tree View de MUI X): `items` ([{id, label, icon, count, children}]), `expanded` / `defaultExpanded` / `onExpandedChange`, `selected`, `onSelect`, `ariaLabel`. Patrón WAI-ARIA tree. Ítem en Figma: 1878:237 |
| `AAMasonry` | — | Grilla de alturas distintas sin huecos (Masonry de MUI Lab): `columns` (3), `minColumnWidth` (240), `gap` (16). Ordena por columna (CSS columns). En Figma se arma con auto layout por columnas |
| `AATimeline` | 1873:2520 | Eventos en el tiempo (Timeline de MUI Lab): `items` ([{key, time, title, description, tone, icon, current}]), `position` ("right", "alternate"), `reverse`, `ariaLabel`. Ítem en Figma: 1873:2519 |
| `AADonutChart` | 1874:489 | Partes de un total (PieChart de MUI X): `data` ([{label, value, color}]), `size` (160), `thickness` (24), `centerLabel`, `total`, `format`, `legend` (lista con valor y %), `ariaLabel`, `summary` |
| `AAScatterChart` | 1876:524 | Relación entre dos medidas (ScatterChart de MUI X): `points` ([{x, y, label, series}]), `series`, `xLabel` / `yLabel`, `xFormat` / `yFormat`, `xMax` / `yMax`, `height` (240), `ariaLabel`, `summary`. Cada punto es un ítem con foco y tooltip |
| `AARangeBar` | 1876:514 | Valor con su intervalo (confianza, mín–máx) sobre una escala común, para comparar filas: `value`, `low`, `high`, `min`, `max`, `reference` + `referenceLabel`, `tone`, `label` + `labelWidth` (120), `showValue`, `format` |
| `AADataFreshness` | 1876:513 | De cuándo es el dato: `updatedAt`, `now`, `staleAfterHours` (26), `status` ("ok", "stale", "error", "manual", "loading"), `source` y `nextUpdate` (en un tooltip), `variant` ("inline", "chip") |
| `AADateRangeShortcuts` | 1877:549 | Período de un reporte, hacia atrás, con atajos (Hoy, Ayer, Últimos 7 / 30 días, Este mes, Mes pasado, Este trimestre, Año a la fecha): `value` ({start, end}), `onChange` (al aplicar), `presets`, `today`, `maxDate`, `minDate`, `label`, `breakpoint`. `dataRangePresets(today)` da los rangos. Para reservas, `AADateRangePicker` |
| `AASideNav` | 1877:506 | Navegación lateral de una herramienta interna: `sections` ([{title, items: [{key, label, icon, href, count, children}]}]), `value`, `onSelect`, `linkComponent`, `collapsed` + `onCollapsedChange` (solo íconos, 72), `width` (264), `header`, `footer`. Ítem en Figma: 1877:505 |
| `AAGauge` | 1874:525 | Un valor contra su rango en medio aro (Gauge de MUI X): `value`, `min`, `max`, `target`, `tone` ("brand", "positive", "warning", "negative", "auto" contra el objetivo), `size` (200), `label`, `format`, `ariaLabel`. Es un `role="meter"` |
| `AAAvatarGroup` | 1865:137 | Avatares superpuestos con "+N" (AvatarGroup de MUI): `people` ([{name, initials, photo}]), `max` (4), `size`, `spacing` ("medium" 25 %, "small" 33 %), `total`, `ariaLabel` |
| `AACountBadge` | 1865:158 | Contador o punto sobre un ícono, botón o avatar (Badge de MUI; `AABadge` es la etiqueta): `count`, `max` (99 → "99+"), `dot`, `showZero`, `tone` ("error", "primary"), `anchor` ("top-right"…), `overlap` ("rectangular", "circular"), `label` (texto accesible, ej. "3 notificaciones") |
| `AASkeleton` / `AASkeletonGroup` | 1866:9 | Lugar reservado mientras carga (Skeleton de MUI): `variant` ("text", "circular", "rectangular", "rounded"), `width`, `height`, `lines`, `lineHeight`, `animation` ("pulse", "wave", false). `AASkeletonGroup` envuelve lo que carga con `aria-busy` y anuncia "Cargando…" |
| `AACoachmark` | 1877:1327 | Globo de un recorrido guiado: `open`, `anchorEl`, `title`, `children`, `step`, `total`, `onNext`, `onBack`, `onClose` (× y Escape), `placement`, `spotlight` (oscurece el resto), `width` (320) |
| `AABackdrop` | 1873:2274 | Bloquea la pantalla mientras algo se procesa (Backdrop de MUI): `open`, `label` (se ve y se anuncia; default "Cargando…"), `children` (reemplaza el spinner), `onClick`, `invisible` |
| `AAPopover` | 1873:869 | Contenido flotante anclado (Popover de MUI): `open`, `anchorEl`, `onClose`, `title` (nombra el diálogo), `children`, `placement` ("bottom-start"…), `closeButton`, `footer`, `width` (320). Para acciones, `AAContextMenu`; para una línea, Tooltip |
| `AAProgressCircle` | 1866:21 | Avance 0–100 en un aro (CircularProgress determinado de MUI): `value`, `size` ("small" 24, "medium" 40, "large" 56), `tone`, `showValue`, `label`. Para carga sin porcentaje, `AASpinner` |
| `AAProse` | 1753:66 | Estilos para texto largo del CMS (blog, términos, ayuda): h2, h3, párrafos, listas, links, imágenes y blockquote; `maxWidth` (720) |
| `AAStepSection` | 1745:137 | Paso con ilustración (Ayuda): `step`, `title`, children, `media`, `reverse`, `breakpoint` |

También se exportan: `aaTheme`, `aaThemeDark` (para `createTheme` derivados),
`tokens`, `tokensDark`, `varTokens`, `tokenCssVars`, `AA_MOTION` y `motionCssVars`
(tokens de motion: duración short 100 / standard 200 / complex 300 / reveal 600 /
count 1200 / zoom 6000 ms, `AA_MOTION.zoom` = escala 1,06 → 1, easing
standard y emphasized; AAProvider publica `--motion-duration-*` y
`--motion-easing-*` y con `prefers-reduced-motion` las duraciones pasan a 0ms:
usar `transition: "opacity var(--motion-duration-standard) var(--motion-easing-standard)"`), `useAALocale`,
`AALocaleProvider`, `figmaNodeUrl(nodeId)`. Tamaños de ícono del DS: 12 / 16 / 20 / 24 / 32
(`tokens.dims.iconSize` xs–xl), con color de `tokens.icon.*`. Los tokens en JSON (formato
Figma) están en `@alquiler-argentina/gea/tokens/*.json`.

## Nombres y convenciones (Figma ↔ código)

El componente se llama igual en Figma y en código, sin el prefijo `AA`
(Figma "Status Chip" = `AAStatusChip`). Desde la 1.28.16:

- **Páginas de Figma** agrupadas por tipo: Foundations, Actions, Inputs,
  Navigation, Feedback, Data Display, Overlays, Alquiler Argentina
  (piezas del producto: reserva, ficha, búsqueda, contenido) y Screens.
- **Piezas internas** con `_` adelante (`_Track`, `_Thumb`, `_Placeholder`,
  `_Table Cell`…): no se publican en Assets; viven en la página Internal
  Parts y adentro de los componentes que las usan. No las uses sueltas.
- **Propiedades de Figma** en inglés: booleanos con `Has …` (muestra u
  oculta una parte) o `Is …` (estado), textos con el nombre del contenido
  (`Title`, `Label`), variantes con `Size`, `Variant`, `Tone`, `State`,
  `Breakpoint`. En código la prop equivalente va en camelCase
  (`Has Badge` → `badge`, `Is Disabled` → `disabled`).
- **Renombres en Figma de la 1.28.16** (el código ya usaba estos nombres):
  Toggle → Switch (`AASwitch`), Floating Button → FAB (`AAFab`), Rating Row
  → Rating (`AARating`), Icon Brands → Brand Icon (`AABrandIcon`), Apple &
  Google badges → Store Badge (`AAStoreBadge`), Social Networks → Social
  Icon (`AASocialIcon`), AA - Logo / Isotype / Logotype → Wordmark /
  Isotype / Logotype, Calendar Panel → Availability Calendar
  (`AAAvailabilityCalendar`), Calendar → Range Calendar
  (`AARangeCalendar`), Scroll Bar → Scroll Track (`AAScrollTrack`), New
  Search → Search Form (`AASearchForm`). Piezas que pasan a públicas con su
  nombre de código: Calendar Day, Status Chip, Sync Badge, Notification
  Button, Menu Button, Menu Option, Helper Text, Field Label, Pagination Bar
  y Scroll Hint.
- **Nombres viejos en código**: cuando un export cambia de nombre, el
  anterior queda como alias marcado `@deprecated` (el editor lo tacha) y se
  avisa en el changelog. No se borra sin una versión mayor.

## Cómo armar las pantallas de la web

Plantillas completas en el Storybook (Páginas › Alquiler Argentina) y en
Figma (página "Web Alquiler Argentina"). Orden y piezas de cada una:

- **Home:** `AAHeader` › `AAToast tone="brand"` a lo ancho (el aviso de la app) › `AAHero` con `AASearchForm`
  adentro › "Destinos más visitados" (`AADestinationCard` y `AARegionCard`)
  › beneficios (`AAFeatureCard`) › `AAPromoCard` ×2 › reseñas de Google
  (`AARatingSummary layout="inline"` + `AAReviewCard variant="google"`) ›
  `AAAppPromoCard` + `AANewsletterCard` › `AAFooter`.
- **Resultados:** desktop: `AASearchForm` en una franja, columna izquierda
  con `AAMapPreview` + `AAFilterPanel`, y a la derecha `AABreadcrumb`, h1,
  cantidad, `AASortControl`, `AASearchResultCard` (con `price.previous`
  para ofertas), `AANewsletterCard layout="inline"` cada pocos resultados,
  `AAPagination`, preguntas frecuentes (`AAAccordion`) y `AALinkGrid`.
  Mobile: `AASearchSummary` + `AAResultsToolbar`, y filtros y orden en
  hoja (`variant="sheet"`).
- **Ficha:** rating, h1 y `AABreadcrumb` › `AAListingGallery` (+
  `AAGalleryModal`) › `AAHighlightsBar` › `AAExpandableText` ›
  `AAHostCard` › `AAAmenityGrid` › `AAUnitOptionCard` en un
  `role="radiogroup"` › `AARatingBreakdown` + `AAAISummaryCard` +
  `AAReviewCard variant="list"` › `AALocationMap` › `AAPolicySection`. A
  la derecha `AABookingCard sticky` con `AAPriceBreakdown`; en mobile, la
  card va en el flujo y `AABookingBar` queda fija abajo. Fechas y
  huéspedes: `AADateRangePicker` y `AAGuestsPicker` (popover / sheet).
- **Checkout:** `AAStepper variant="numbered"` › h1 › avisos (`AAToast`
  sin cierre ni autocierre) › "Detalles de tu estadía"
  (`AADescriptionList` con "Editar") › `AAPolicySection` › a la derecha
  `AABookingSummaryCard` con `AAPriceBreakdown size="small"` y la seña.
- **Contenidos:** Ofertas con `AAOfferCard`; Ayuda con `AAStepSection`;
  blog con `AAArticleCard` (`variant="overlay"` en el destacado),
  `AAArticleMeta` y `AAProse` para el texto del CMS.

Imágenes: los componentes con foto aceptan `imageSrcSet` / `imageSizes`
(en galerías, `srcSet` / `sizes` en cada foto) para que mobile no
descargue las fotos de desktop.

## Antes de armar algo propio

Si un componente del DS parece no alcanzar (texto fijo, sin acción, sin
estado), revisá sus props en esta tabla: Header, Footer, Menu, Toast,
Text Field, Quantity Stepper y File Uploader aceptan contenido, links y
estados reales desde la 1.4.0. Si aun así falta algo, avisá al usuario
para sumarlo al DS en vez de reimplementarlo en el proyecto.

## Medidas

Desde la 1.7.0 las medidas de todos los componentes están verificadas
contra el master de Figma (18/10/2026), midiendo el DOM renderizado. No
corrijas tamaños, paddings ni gaps con `sx` en el proyecto. Algunas cosas
que cambiaron:

- Chip: el ícono queda a 8 / 8 / 10 px del borde (S / M / L) y a 4 px del texto en todos los tamaños.
- Text Field: 4 px entre ícono y texto en todos los tamaños; Small mide 32 px.
- Accordion: header cerrado de 52 px en mobile y 56 px en desktop.
- Borde de 1 px: en los masters que lo incluyen en el layout (el default
  de Figma) el contenido arranca en padding + 1, igual que con
  `border` + `padding` en CSS. En los que no lo incluyen, el código
  descuenta ese píxel del padding. El test de paridad lo verifica.
- Desde la 1.8.0 las variables de tamaño de Figma (Badge, Toast, Text
  Field, Avatar, Accordion, Card, Modal) coinciden con los masters. Si
  igual un número de `tokens.dims` no coincide con lo que ves, manda el
  componente.

## Changelog

Resumen por versión, de la más nueva a la más vieja. Las versiones `0.x` son
de Gea; las demás (1.x, 2.x) son del DS original (`aa-dev/aa-design-system`,
espejo del repo de Marco) y su registro formal está en `CHANGELOG.md`.

- Gea 0.2.0: sincronizada con el DS original **2.0.0** (venía de la 1.26.1).
  Trae todo lo de abajo hasta la 1.27.0, incluidos los componentes nuevos
  (familia Data, Illustration, Bottom Sheet de formulario, Listing, Booking,
  Discovery, Overlay, Drawer, etc.) y el piso de texto de 12 px. Sigue
  funcionando en MUI 5.18, 6.5, 7 y 9: mismos parches de compatibilidad
  aplicados a los componentes nuevos (imports por nombre desde el barrel,
  `slots()` para Dialog/Drawer/Checkbox/Radio/Autocomplete, ícono
  FreeCancellation propio) y el Backdrop anuncia su estado también en MUI 5–7.
- Gea 0.1.1: el Storybook de referencia pasa a ser
  https://aa-dev.gitlab.io/demiurgo/gea/ (GitLab Pages) en vez de Vercel.

- 2.0.0 (MAJOR, estable por `latest`; salió sin el reporte previo a AA,
  que está en `docs/reporte-aa-2.0.0.md`): **piso de texto de 12/16 en todo el DS**. `AABadge` mide 20 /
  24 / 28 (S / M / L) con texto 12 / 12 / 14; los labels flotantes de Text
  Field, Autocomplete y Quantity Stepper pasan a 12/16; los tamaños Small de
  Text Field, Autocomplete y Button, el helper text, Caption S, Overline,
  Tooltip y el Badge de MUI quedan en 12; el `count` de `AASpinner` va al
  costado del anillo. `textSize()` nunca baja de 12/16 (`MIN_TEXT`,
  `MIN_LINE`). También en esta entrega: desplegables con 6 px de aire en los
  cuatro lados y opciones con radio 6 (Autocomplete, Context Menu, Time
  Picker, menús de MUI y AAMenu); `AAHeader` desktop oculta los links por
  debajo de 1100 de barra y deja el CTA secundario solo con el ícono por
  debajo de 1000; `AASplitButton` usa el chevron `expand_more`; `AASelectableCard`, `AAFileUploader`,
  `AAPhotoAlbum`, `AAListItem` y `AALocationMap` (campo sin mapa) en error
  tienen fondo `alert-error-bg`; el borde de error de los campos (Text
  Field, Autocomplete, MUI y Location Map) es `button-outline-error-border`,
  que ahora vale lo mismo que `icon-error` (#B71C1C / #F08080, 3:1 o más);
  `AAAmountSummaryCard` suma `chart`; Reservations Card y AAMenu escalan
  sus piezas anidadas con el tamaño; los puntos de fotos de Search Result
  Card y Carousel y la flecha y la cruz de `AAAutocomplete` tienen área
  táctil de 24 × 24; en `AATreeView` el contador queda a 12 del borde. Para
  no cambiar alturas, los badges de Accordion (M desktop / S mobile), List
  Item (S) y Search Result Card (M) bajan un tamaño. Reporte para AA:
  `docs/reporte-aa-2.0.0.md` (en el repo).
- 1.29.0 (estable, 2026-11-27; publicada sin la validación previa de AA por
  decisión de Marco; incluye las betas 1.29.0-beta.1 a beta.3):
  familia Data, primera tanda. Tokens de color para datos en Figma y en
  `varTokens.v` (`data-series-1…6`, `data-seq-1…5`, `data-positive`,
  `data-negative`, `data-warning`, `data-neutral`, `data-target`,
  `data-track`, `data-grid`, `data-axis-text`, `data-muted`,
  `data-highlight-bg`, claro y oscuro). Nuevos `AAKpiCard` y `AABarChart`;
  `AAProgressBar` suma `marker`, `markerLabel` y `pending` (opcionales,
  sin cambios si no se usan). Los tipos de los componentes escritos como
  `function` ahora también marcan todas las props como opcionales.
  Segunda tanda en la misma versión: `AADataTable` (tabla de lectura con
  totales, orden, barras y deltas en celda, CSV y "Ver todas"),
  `AASegmentedControl`, `AADelta` y las funciones `aaFormat` /
  `useAAFormat()` para formatear cifras igual en todos lados. Tercera
  tanda: `AALineChart`, `AASparkline`, `AATrendCard`, `AAComboChart` y
  `AAHeatmap`, con 5 tokens nuevos `data-seq-1-text…5-text` (texto sobre
  la escala secuencial, contraste AA en claro y oscuro).
  Complementos de MUI en la misma versión: `AASpeedDial`, FAB extendido
  (`AAFab` con `label`), `AASplitButton`, `AAAvatarGroup`, `AACountBadge`,
  `AASkeleton`, `AAProgressCircle`, `AABottomNavigation` y `AATabs`
  `scrollable`. Segunda tanda: `AAButtonGroup`, `AAToggleButtonGroup`,
  `AABackdrop`, `AAPopover`, `AATimeline`, `AADonutChart`, `AAGauge`, y
  props opcionales nuevas: `AAProgressBar` `buffer` / `indeterminate`,
  `AAStepper` `onStepClick` / `nonLinear`, `AATabs` `orientation` y `count`,
  `AASlider` `marks` / `valueLabel` / `orientation`. Tercera tanda:
  `AADateRangeShortcuts`, `AADataFreshness`, `AASideNav`, `AARangeBar`,
  `AACoachmark`, `AAScatterChart`, `AATreeView`, `AATransferList`,
  `AAMenubar`, `AATimePicker` y `AAMasonry`; Search Result Card en Figma
  con Breakpoint=Desktop Narrow. Revisión de layout de todos los componentes en cajas
  angostas: la Search Result Card desktop sigue horizontal y no aplasta la
  info; grillas de varias columnas (políticas, links, menú de destinos,
  amenities), Filter Bar, carrusel, panel de testimonios, Step Section y
  franja legal del Footer se reacomodan en vez de aplastarse; tablas y
  heatmap ya no ensanchan la página. Sin cambios a los anchos de siempre.
- 1.29.0-beta.3: accesibilidad de los componentes nuevos, sin cambios
  visuales ni de API. `AAOfferTable`: el nombre accesible de la acción y las
  fechas en mobile se leen en el idioma del sitio ("al" / "to", la flecha ya
  no se lee) y sin filas no deja una lista vacía. `AAFilterBar` mobile: el
  Tab recorre "Filtrar" y después "Borrar filtros", como se ven.
  `AACommentForm`: el error de envío se anuncia (`role="alert"`) y el
  formulario marca `aria-busy` mientras carga.
- 1.29.0-beta.2: solo documentación. Las deprecaciones dicen "desde la
  1.29.0" (decían 1.28.17, que nunca se publicó).
- 1.29.0-beta.1 (prerelease, canal `next`; los componentes nuevos esperan la
  validación de AA): piezas reemplazadas y nuevas. Detalle formal en
  `CHANGELOG.md`.
  - `AAAnnouncementBar` queda obsoleto: el aviso de arriba es un `AAToast`
    Brand a lo ancho. Figma: las pantallas Home usan el Toast y el master
    pasa a "_Announcement Bar (obsoleto)", fuera de la librería.
  - `AADestinationsMenu` y `AADestinationsMenuButton` quedan obsoletos:
    "Destinos populares" es un `AAAutocomplete` agrupado por región
    (`aaDestinationOptions` nuevo). `AAHeader` suma `destinationSearch`
    (Commercial desktop); sin la prop sigue el link "Destinos populares ▾"
    de siempre. Figma: Header con Has Destination Search (optativo).
  - `AAAutocomplete groupHeaders` (optativo, con `groupBy`): encabezado de
    grupo 12/16 SemiBold text-secondary, no seleccionable.
  - Nuevos, relevados de alquilerargentina.com: `AAOfferTable` +
    `AAPhotoStrip` (Ofertas imperdibles en tabla; cards en mobile),
    `AAFilterBar` (filtros en una fila con "Filtrar") y `AACommentForm`
    (comentarios del blog). Figma: Offer Table 1832:457 y Photo Strip
    1832:290 (Home & Discovery), Filter Bar 1832:1436 (Filters), Comment
    Form 1832:1765 (Content).
- 1.28.16: nombres y orden del DS.
  - `AASearchForm` es el nuevo nombre de `AANewSearch` (que sigue andando
    como alias obsoleto).
  - Figma: páginas agrupadas por tipo, componentes con el mismo nombre que
    en código, piezas internas privadas (`_`), propiedades en inglés con
    `Has`/`Is` (ej. Search Result Card: "Destacado" → Has Featured Badge;
    Modal: Show Header → Has Header; Toast: Primary CTA → Has Primary CTA).
    Ver "Nombres y convenciones".
  - Calendarios (revisión de Marco en Figma): los días Hoy, Libre y Ocupado
    de `AAAvailabilityCalendar` usan el fondo Ghost hover y el texto Outline
    del tono (`button-ghost-*-hover` / `button-outline-*-text`); en mobile el
    mes mide 224 de ancho (columnas repartidas, 12 entre semanas).
- 1.28.15: Icon Brands al día con Figma.
  - El logo de Google de `AABrandIcon`, `AASocialLoginButton`, `AAMenu`,
    `AAReviewCard` y `AAAuthModal` pasa al isotipo 2025 en degradado (el
    mismo de `AAGoogleLogo type="g"`).
  - `AABrandIcon brand="facebook"` (círculo #0866FF con la "f" blanca).
  - Figma: páginas de componentes ordenadas (grilla de variantes con
    nombres de columnas y filas; documentación y ejemplos a la derecha).
- 1.28.14: arreglos de Marco en Figma llevados al código.
  - `AASelectableCard` con `error`: el checkbox o radio también va en rojo
    (`icon-error`). `AACheckbox` / `AARadio` aceptan `color="error"`.
  - `AAFileUploaderItem` en error: la vista previa pasa a fondo de error
    (`button-ghost-error-active`) con el ícono, sin la foto.
  - `AADateRangePicker` mobile (sheet): el calendario ocupa todo el ancho
    y reparte los días (`AARangeCalendar fluid`).
  - `AAMenu` / `AAMobileMenu`: padding 16 en la cuenta, el botón principal
    y el pie (antes 24) y 12 entre los botones del pie.
- 1.28.13: mejoras de calidad. Todo opcional.
  - `AALocationMap variant="field"`: `error` + `errorText` (dirección no
    encontrada). Con `attached` el borde toma el color del campo y sigue
    solo el foco (2px) y el error del `AAAutocomplete attachedBottom` de
    arriba. Figma: State=Error y Field State=Active en Location Map Field;
    el Autocomplete suma Attached Bottom=Yes en Active y en Error.
  - `AAAccountButton` nuevo (Header): botón de cuenta para invitado o
    avatar de la persona logueada. Figma: propiedad Account (swap a
    Avatar) en el Header mobile Commercial.
  - Paridad con Figma: el test cubre 33 masters (antes 15) y mide la
    distancia real al contenido (con el borde incluido o no según el
    master). Con eso se revierte el ajuste de 1 px de la 1.28.11 en
    `AANewsletterCard`, `AAAppPromoCard`, `AASearchSummary` y `AALinkGrid`:
    sus masters incluyen el borde y el padding original era el correcto.
  - Figma: el placeholder del Text Field y del Autocomplete en error vuelve
    a text-tertiary (las instancias tenían el rojo pisado; el master ya
    estaba bien desde la 1.28.5). Modal: ejemplo mobile de "Completar
    tipología".
  - Guía: el changelog anterior a la 1.28 pasa a `CHANGELOG.md`.
- 1.28.12: pedido de Gandalf (14/11). Todo opcional.
  - `AALocationMap variant="field"`: mapa del campo de dirección con
    estados vacío (`emptyText`), `loading` y mapa (`map`), `height`
    80–200, `size` y `attached` para ir pegado debajo de
    `AAAutocomplete attachedBottom` (prop nueva) en la misma caja. Figma:
    Location Map Field 1774:334 (State=Empty/Loading/Map, Size, Attached)
    en Listing Detail, con ejemplo junto al Autocomplete, que suma la
    variante Attached Bottom=Yes. El test de paridad cubre el master nuevo.
  - `AAHeader` mobile Commercial: con `actions` el logo sigue centrado
    exacto (los dos costados crecen igual y la fila va sin gap, como el
    master). Figma: Has Account (Icon Button Tertiary con person_outline)
    en Mobile Current - Commercial.
  - Figma: Modal con slot Content + Has Content y Has Body Text (ejemplo
    "Completar tipología"); Chip Group con los chips expuestos para elegir
    cuál está seleccionado; propiedades conectadas en todas las variantes
    de Plan Card (Selected/Unselected y Compact), Photo Album (Featured),
    Description Row (Incomplete/Error) y Selectable Card (Radio).
- 1.28.11: mejoras de calidad.
  - Contraste AA verificado en todas las historias, en claro y oscuro (test
    nuevo `src/contrast.browser.test.jsx`). Cambian colores de texto que no
    llegaban a 4.5:1: opciones de menú (`AAMenuOption`) y título de
    `AAAmountSummaryCard` en `button-outline-text` (como el master);
    badges de sincronización (Booking, Airbnb, Checkout) y chip "Fecha
    bloqueada" en `text-tertiary`; "Descuento" de `AAPriceBreakdown` en
    `button-primary-hover`; textos de `AAResultsToolbar` en
    `button-outline-text`; "Desconectado" del menú en badge warning;
    `AASocialLoginButton provider="facebook"` en #0866FF (variables
    `social-facebook-*`).
  - Paridad con Figma: test nuevo `src/parity.browser.test.jsx` que compara
    padding, gap, radio, borde y ancho de los masters
    (`scripts/figma-specs.json`) con el DOM. Restaba 1 px en
    `AANewsletterCard`, `AAAppPromoCard`, `AASearchSummary` y `AALinkGrid`
    por un criterio de borde equivocado (revertido en la 1.28.13).
  - `AAPrice` nuevo (monto, anterior tachado y aclaración), usado por las
    cards de oferta, reserva, unidad y resultado (`price.previous`).
  - Imágenes: `imageSrcSet` / `imageSizes` en las cards con foto y
    `srcSet` / `sizes` en las fotos de la galería.
  - Storybook: plantillas "Páginas › Alquiler Argentina" (home,
    resultados, ficha, checkout). Guía: "Cómo armar las pantallas de la
    web". Figma: links de documentación al Storybook en los masters nuevos.
- 1.28.10: `AAProse` con párrafos y listas en 16/24 (Body/Large, antes
  16/28), igual que el master 1753:66. `AAListingGallery`: el botón "Ver
  galería" y el contador usan `background-scrim` (más opaco en modo
  oscuro).
- 1.28.9: `AAOfferCard` (card de "Ofertas de último momento", Figma
  1762:270). Nada más cambia.
- 1.28.8: componentes para reconstruir alquilerargentina.com con el DS
  (auditoría del sitio, 2026-11-12). Todo nuevo, nada cambia en lo que ya
  existía. Figma: páginas nuevas Booking, Filters, Listing Detail, Home &
  Discovery y Content; Social Login Button suma Provider=Facebook; Review
  Card y Rating Summary pasan a sets con sus variantes (los masters
  originales 46:1044 y 44:2173 siguen siendo la variante por defecto).
    Brand Logos suma Brand=Facebook (logo oficial). Página nueva "Web
    Alquiler Argentina" (sección Pantallas) con la home, resultados, ficha y
    checkout armados con estos componentes, como referencia para la web.
    Después (sin versión nueva): mobile de home y checkout, Ofertas, Contacto,
    Ayuda, Reseñas, Blog y nota del blog, en desktop y mobile.
  - Reserva: `AAPriceBreakdown`, `AABookingCard`, `AABookingBar`,
    `AADateRangePicker`, `AAGuestsPicker` (+ `aaGuestsSummary`),
    `AAUnitOptionCard`, `AAPolicySection` / `AAPolicyItem`.
  - Búsqueda: `AAFilterPanel` y sus secciones, `AASortControl`,
    `AAResultsToolbar`, `AASearchSummary`, `AAMapPreview`, `AAMapMarker`,
    `AALinkGrid`.
  - Ficha: `AAListingGallery`, `AAGalleryModal`, `AAHighlightsBar`,
    `AAExpandableText`, `AAHostCard`, `AAAmenityGrid` /
    `AAAmenitiesModal`, `AARatingBreakdown`, `AAAISummaryCard`,
    `AALocationMap`, `AABookingSummaryCard` (checkout).
  - Home y generales: `AAAnnouncementBar`, `AALoginPrompt`,
    `AADestinationsMenu` / `AADestinationsMenuButton`, `AAHero`,
    `AADestinationCard`, `AARegionCard`, `AAPromoCard`,
    `AANewsletterCard`, `AAAppPromoCard`.
  - Contenidos: `AATestimonialSlider`, `AAArticleCard` (con `variant="overlay"`),
    `AAArticleMeta`, `AAProse` (blog), `AAStepSection`.
  - Variantes: `AASocialLoginButton provider="facebook"`, `AAReviewCard
    variant="google" | "list"`, `AARatingSummary layout="inline"`.
- 1.28.7: `density="comfortable"` completa (pedido de Gandalf): ningún
  texto visible del DS por debajo de 14 px. Sin la prop no cambia nada.
  - 14/20: Autosave Status (y el tooltip, en todo el DS), `description` de
    Field Label y Field List, `helper` y error de File Uploader y File
    Uploader Item, título y cuerpo de Toast (Small y Medium), título, chip
    y texto de apoyo de Amount Summary Card (desktop y mobile; el título
    baja de línea en vez de cortarse), etiquetas de Button Bar (cada ítem
    toma el ancho de su etiqueta y la barra crece 4), `supportingText` de
    Avatar List Item (el email de Menu y Mobile Menu), iniciales de Avatar,
    Status Chip, Breadcrumb Small, Calendar, Cards (fechas, monto, badges
    de marca y vencimiento: la fila baja de línea si no entra), Divider,
    Rating Summary, Review Card, Footer, título mobile del Header, Listing
    Preview Card, cuerpo de Modal, Pagination, error de Photo Thumbnail,
    Search Bar, opciones de Select, Stepper, Table.
  - 16/24: `label` de Selectable Card (opción para leer y elegir).
  - Spinner con `count`: el porcentaje pasa al costado del anillo, en 14.
  - Interno: test en Chrome que recorre todas las historias en comfortable
    y falla si un texto del DS mide menos de 14 (ignora lo que escribe la
    propia historia).
- 1.28.6: solo guía y Figma. `AAScrollArea` tiene master: Base Component _
  Scroll Hint (1728:1244: degradé arriba o abajo y "Ver N más"). Description
  List con Has Item 5 / Has Item 6 para listas de 4 o 5 filas.
- 1.28.5: accesibilidad para personas mayores (pedido de Gandalf). Todo
  opcional: sin las props nuevas no cambia nada, salvo el placeholder en
  error (punto 2).
  - `AAProvider density="comfortable"`: texto mínimo 14 y de lectura 16,
    botones de 48, área táctil de 48 en Link e Icon Button, Tabs y Chip
    Group de 48, campos de 56 / 48 (ver Setup). Figma: modo "Comfortable" en
    Primary Sizes y Tokens - Semantic Sizes. `useAADensity()` exportado.
  - `AATextField` / `AAAutocomplete` con `error`: el placeholder sigue en
    text-tertiary (en rojo parecía un valor cargado). El Autocomplete ya no
    pinta de rojo el valor. Figma: Base Component _ Placeholder, State=Error.
  - `AADescriptionList`: `status` por ítem ("incomplete" | "error") con
    "Completar", `summary` + `summaryTone`, `completeLabel`, `moreLabel`.
    Figma: Status en Description Row (1678:888), Has Summary + Summary en
    1678:1024.
  - `AAModal` / `AAModalCard`: `secondaryColor` (primary, neutral, error).
    Figma: Primary CTA y Secondary CTA expuestos.
  - `AAFormFooter` `position="inline"`: botones al final del contenido, sin
    barra. Figma: Position=Inline.
  - `AAHeader` `progress`: "Paso 2 de 6 · Unidades" + barra en la franja del
    logo (desktop) o debajo (mobile). `AAProgressBar` suma `tone="inverse"`
    para la barra de marca. Figma: Has Progress + Progress Label.
  - `AAToast` con `actionLabel`: ya respetaba `autoDismissMs` (`null` = queda
    hasta cerrarlo); la guía decía que siempre se cerraba a los 5 s.
    Corregida, con test.
  - `AAScrollArea` (nuevo): degradé arriba y abajo cuando hay contenido
    oculto y "Ver N más" opcional. Lo usan `AAPhotoAlbum` y
    `AADescriptionList` con `maxHeight` (y `moreLabel`).
  - `AAListItem` `actionSize`: "auto" = Large en desktop, Medium en mobile.
  - `AAPhotoThumbnail` `warning` + `warningText` (también en `photos[]` de
    `AAPhotoAlbum`): borde warning y círculo con ícono arriba a la derecha,
    con tooltip; no bloquea las acciones. Figma: Has Warning en 1664:234.
  - `AAIconButton` pasa `aria-haspopup`, `aria-expanded` y `aria-controls`
    al botón.
- 1.28.4: pedido de Gandalf.
  - `AAPhotoAlbum`: `coverLayout="featured"` (portada destacada en 2 × 2;
    Figma: Cover Layout en 1667:408). `AAPhotoThumbnail` suma `featured`.
  - `AAFormFooter`: `startActions` junto a Cancelar (Figma: Has Start
    Actions en 1433:78). Si no entra todo en una fila, Anterior y Siguiente
    bajan a una segunda línea alineada a la derecha.
  - Mobile sin scroll horizontal (revisión de las 353 historias a 390 y
    1280): los textos ocultos para lectores (Stepper numerado, Table,
    Search, Footer, Autosave Status, Amenity Picker, Photo Album, Search
    Result Card) usaban `width: 1, height: 1` en sx, que MUI toma como
    100 %; ahora miden 1px. En la Table, el "Acciones" oculto ya no se sale
    de su caja de scroll y la columna de acciones se ajusta a sus íconos
    (las demás columnas se reparten el ancho).
- 1.28.3: correcciones que reportó Gandalf.
  - `AADescriptionList` en 2 columnas con filas impares: la línea de la
    última fila cruza toda la card (antes llegaba hasta la mitad).
  - `AAAutocomplete` required: el asterisco es rojo (chip-error-text), igual
    que en `AATextField`; antes salía gris dentro del placeholder. Sin label
    "top", el input toma su nombre accesible del label.
  - `AASearchResultCard`: las fotos y los puntos usan la posición como key;
    la misma foto puede repetirse sin errores de React.
- Storybook y Figma (sin cambios en el paquete): las historias y los masters con
  fotos (Photo Thumbnail, Photo Album, File Uploader Item, Listing Preview,
  Search Result Card y Review Card) usan fotos reales de Unsplash. En Figma son
  rellenos de imagen: en la instancia se reemplazan por la foto final. La Review
  Card de Figma suma Has Photo, como el `photo` del código.
- 1.28.2: mejoras que pidió Gandalf al migrar el wizard. Todo opcional:
  sin las props nuevas nada cambia.
  - `AAPlanCard`: `density="compact"` (Figma: propiedad Density en 1362:167).
    `AACheckList` suma `gap`.
  - `AAAIAssistField`: `texts.note`, aclaración entre la sugerencia y los
    botones, en "text" y "options" (Figma: Has Note en 1669:1104).
  - `AAListingPreviewCard`: `benefitsTitle` y `benefitsEmpty` (Figma: Has
    Benefits Title en 1679:563). Los beneficios ahora van en una `<ul>`
    (antes los `<li>` quedaban sueltos).
  - `AAFieldList`: `min={0}` permite cero campos; `addFirstLabel`.
  - Componente nuevo: `AASearchResultCard`, la card de los resultados del
    buscador (relevada de alquilerargentina.com el 08/11/2026) con piezas
    del DS: Badge (Gold, Destacado, reserva, cancelación flexible), Icon
    Button (favorito), Dot (fotos) y Button. Desktop en fila de 192, mobile
    en columna de 358. Cubre lo que muestra la web con y sin fechas
    (relevado en 12 búsquedas y 436 cards): precio o "Precio a consultar",
    Contactar o Reservar, promos y cancelación flexible o gratuita.
- 1.28.1: correcciones que reportó Gandalf.
  - **Cambio visible:** `AAAmenityPicker` marca lo elegido Filled con tilde,
    como el resto del DS (antes el State Active sin tilde casi no se
    distinguía de lo no elegido).
  - **Cambio visible:** `AAPhotoAlbum` con fotos usa el File Uploader
    compacto (64 de alto en desktop, en vez de 186 / 226), así el álbum
    entra sin scroll interno. Vacío sigue el grande.
  - `AAFileUploader`: `variant="compact"` y `helper={null}`.
  - `AAQuantityStepper`: con label flotante, el stepper se ensancha para
    que el label quede en una línea; con `fullWidth` ocupa todo el ancho y
    los botones quedan en los extremos (antes, pegados a la izquierda).
  - `AAListingPreviewCard`: ya no destella al montar en modo estricto de
    React (desarrollo).
  - `AAListItem`: `actions` para acciones extra (ej. Duplicar).
- 1.28.0: componentes para la carga de fotos, el wizard y la ayuda
  contextual (pedido de Gandalf). Incluye lo que iba a ser la 1.27.1, que no
  llegó a publicarse.
  - Componentes nuevos (cada uno medido en Chrome contra su master):
    `AAFileUploaderItem` (1662:159: archivo subido con vista previa, estado
    y acciones), `AAPhotoThumbnail` (1664:234: miniatura con selección,
    portada, mover, cambiar y quitar; Large 160 / Medium 96),
    `AAPhotoAlbum` (1667:408: título, cantidad, grilla reordenable y File
    Uploader; tabs opcionales), `AAAIAssistField` (1669:1104: Text Field
    con "Escribir con IA", sugerencia u opciones; acción en el label o en el
    campo), `AAAmenityPicker` (1669:2046: destacadas + categorías en
    acordeones con conteo, value único sincronizado), `AAAutosaveStatus`
    (1670:60: Guardado / Guardando… / No se pudo guardar / Sin conexión,
    compacto con tooltip) y `AADrawer` (1670:398: panel lateral modal con
    header, contenido con scroll y acción al pie; historia "Ayuda
    contextual"). También `aaFormatFileSize(bytes, locale)` ("2,4 MB").
    Para listas y resúmenes: `AAFieldList` (1677:431: varios valores del
    mismo dato, con foco al agregar y quitar), `AAListItem` (1678:184: fila
    con estado Completo / Incompleto / Con error y acciones),
    `AADescriptionList` (1678:1024: `<dl>` con "Editar" por fila, 1 o 2
    columnas) y `AAListingPreviewCard` (1679:563: vista previa de la
    publicación, vertical o compacta, con destello al cambiar).
    Pantalla de éxito: `AAEmptyState` con `variant="success"` (set 1438:27,
    Tone=Success): pasos siguientes (`steps`, `current`) y dos acciones
    (`primaryAction`, `secondaryAction`).
  - Cambios en componentes existentes (todos opcionales, sin cambiar los
    defaults salvo lo que pide el master):
    - `AAStepper`: `variant="numbered"` + `orientation` (set 1666:141,
      círculos de 48 con label y descripción).
    - Label flotante de `AATextField` y `AAQuantityStepper`: el borde se
      corta de verdad (fieldset + legend, como el NotchedOutline de MUI) en
      vez de taparlo con un parche background-surface, que sobre
      background-default dejaba un rectángulo blanco. Mismas medidas; el
      hueco se anima con el label y respeta prefers-reduced-motion. En Figma
      el Input Label (170:297) tiene una variante Background; en código no
      hace falta elegir nada.
    - Tooltip: variables nuevas `tooltip-bg`, `tooltip-text` y
      `tooltip-border` (también la flecha). En modo oscuro pasa a ser claro
      con texto oscuro (antes quedaba oscuro sobre fondo oscuro). Además,
      alineado con el set `Tooltip` (1589:10228, Placement × Has
      Arrow): flecha de 10 × 7 (7 × 10 en left y right), sin borde y por
      fuera del borde del tooltip, que ya no queda tapado. En Start/End la
      flecha apunta al centro del ancla (diferencia intencional con Figma).
    - Checkbox y Radio: área táctil de 40 × 40 como el master (antes 38).
    - Foco con teclado según los estados Focus del master: anillo de 2px
      `action-primary` a 2px del borde en Button, Icon Button, Floating
      Button y Chip (con Inverse Color, `inverse-text`); por dentro en Tab y
      Menu Option; redondo en Checkbox y Radio; en el Toggle, el círculo del
      hover más el anillo. El Button deja la onda de foco de MUI.
    - `AAChipGroup`: `variant` y `selectedStyle="active"` opcionales.
    - `AAIconButton`: `aria-busy` y `aria-describedby` opcionales.
    - `AAProgressBar`: el relleno no se anima con prefers-reduced-motion.
    - **Cambio visible:** `AATextField multiline` sin `rows` arranca con el
      alto del master (Small 60, Medium 64, Large y Extra Large 72; antes 3
      líneas, que en Medium daba 86) y crece al escribir hasta `maxRows`.
      Con `rows` explícito no cambia nada.
    - Slider = Progress Bar arrastrable: relleno en `progress-primary` como
      el master (antes `brand-primary`), prop `tone` (brand, success,
      warning, error) y la manija sigue al Circle del master (halo
      `bg-transparent-dark-primary`; Disabled en `action-disabled-text`).
    - Tab: letter-spacing 0.2 en Medium y Large (0.3 solo en Small).
    - Divider sin label: 1px (`<hr>`), igual que el master.
  - Figma: sets nuevos de todos los componentes de arriba; Toggle Medium a
    58 como el código; Progress Bar y Circle del Slider expuestos; masters
    con lorem ipsum. El fingerprint suma los sets nuevos y el baseline se
    actualizó (2026-11-07).
  - Tokens: variables Tooltip/* en `light/dark.tokens.json`;
    `semantic-dimensions.json` re-exportado (suma `space-2/6/10`,
    `radius-2xl`, `button-radius-xl`, `border-width-sm/md`,
    `menu-option-indent`, `search-field-overlap`; corrige `button-radius-*` y
    `card-radius` 16); nuevos `primary-sizes.json` (tipografía) y
    `motion.json`; en oscuro, `rating-star-empty` (#404040) y el alias de
    `border-subtle`.
  - Interno (herramientas de desarrollo, no cambia nada para los
    proyectos): Storybook 8.6 → 10.6, Vite 5 → 8, Vitest 2 → 5, Playwright
    1.49 → 1.65, jsdom 25 → 31; `npm audit` de 23 vulnerabilidades a 0 (dos
    `overrides` para `glob` y `minimatch`). Tests en Chrome nuevos de
    medidas contra los masters, del corte del borde (color del píxel sobre
    background-default) y del Tooltip en los dos modos; el test de Auth
    Modal espera a que el modal termine de entrar; `__screenshots__/` al
    .gitignore.
  - Nuevo (componente sin validar por AA, solo prerelease):
    `AAIllustration` (Figma 1943:1642), 8 escenas de Humaaans (CC0)
    recoloreadas con las variables nuevas `illustration-*` (claro y oscuro).
  - Numbered Stepper: check sobre button-primary-bg en el paso hecho y número del pendiente en
    text-secondary (contraste AA).
  - AAIllustration carga cada escena por separado, cuando se usa (el
    paquete principal pesa unos 180 KB menos); `aaPreloadIllustration`.
  - AAEmptyState `illustration` (opcional): escena en lugar del círculo con
    ícono. Figma: Has Icon + Has Illustration.
  - AABottomSheet con contenido libre: Figma "Bottom Sheet" (1958:772) con
    slot Content; código `padded` y `fixed` (opcionales) y scroll cuando el
    contenido no entra.


## Lo que el DS todavía no trae

- Familia Data y complementos de MUI: completos en la 1.29.0 (revisión
  2026-11-27). Si aparece algo nuevo, armarlo con los tokens y avisar.
  Mientras tanto, armarlos con los tokens `data-*` y avisar al usuario.
