# Changelog

Registro formal de entregas de `@mmejiasv/aa-design-system`, el repositorio
origen de GEA (`@alquiler-argentina/gea`). Política: `VERSIONADO.md`. La más
reciente primero, fecha ISO. Las 1.28.x publicadas antes de la política están
resumidas en la sección Changelog de `AI-USAGE.md` (tags v1.28.7 … v1.28.16);
lo anterior a la 1.28 sigue más abajo.

## [2.0.0] - 2026-12-07

- Paquete: @mmejiasv/aa-design-system (origen de GEA)
- Tag y SHA de esta entrega: v2.0.0 (lo crea el workflow al publicar; SHA en el tag)
- Versión/tag/SHA del origen externo, si es distinto: no aplica. Versión de @alquiler-argentina/gea correspondiente: pendiente de que AA la informe
- Base de comparación: 1.29.0 (v1.29.0, estable anterior)
- Nivel: MAJOR, porque el piso de 12 px cambia la presentación por defecto (tipografía y alto de caja). Versión estable elegida por Marco (2026-12-07), sin prerelease. Sale por `latest` sin el reporte previo a AA ni la validación de los componentes nuevos, por decisión explícita de Marco (2026-12-07), como en la 1.29.0
- Componentes, tokens o recursos afectados: ver "Ruptura" y "Cambios"

### Ruptura (MAJOR): piso de texto de 12 px
WCAG no fija un tamaño mínimo de texto. El DS adopta 12/16 como piso para
todo texto visible, en código y en Figma (variables de Primary Sizes, modo
Default). Lo que cambia para quien consume el paquete:

| Qué | Antes | Ahora |
|---|---|---|
| `AABadge` alto S / M / L | 16 / 20 / 24 | 20 / 24 / 28 |
| `AABadge` texto S / M / L | 8 / 10 / 12 | 12 / 12 / 14 (`tokens.dims.badge`) |
| Label flotante de Text Field, Autocomplete y Quantity Stepper | 10/14 | 12/16 (la reserva de los labels arriba del campo crece 2 px) |
| Text Field y Autocomplete Small, Button Small | 10 | 12 |
| Helper text, subtexto de `AAAvatarListItem`, Caption S, Overline S/M, Tooltip | 10–11 | 12/16 |
| Badge de MUI (`MuiBadge`, `AACountBadge`) | 10–11 | 12 |
| Días del calendario mobile | 10 | 12 |
| BrandBadge, countdown y CheckoutBadge de las cards | 9–10, alto 12–16 | 12/16, alto 16–20 |
| `AASpinner` con `count` | porcentaje de 3–7 px adentro del anillo | al costado, 12/16 (el ancho crece) |
| `textSize()` / `useTextSize()` en densidad normal | devolvía el tamaño pedido | nunca baja de 12/16 (`MIN_TEXT`, `MIN_LINE` exportados desde Density) |

Para no cambiar el alto de los contenedores, los badges anidados bajan un
tamaño, en código y en Figma: Accordion (header: Medium en desktop, Small en
mobile), List Item (Small) y Search Result Card (Medium). Las alturas siguen
iguales: Accordion 52/56, Search Result Card desktop 192. El Badge Medium
nuevo (24, texto 12) equivale al Large anterior: quien use `size="large"`
dentro de una fila de alto fijo puede pasar a `"medium"` para conservar la
medida.

Migración: no hay cambios de API. Revisar las pantallas con badges en filas
de alto fijo, labels flotantes sobre contenido pegado arriba y spinners con
porcentaje en espacios angostos. Quien necesite el aspecto anterior puede
quedarse en 1.29.x.


### Cambios
- Corregido: Quantity Stepper en densidad cómoda: el aire alrededor de los botones es parejo (8 en 56 de alto, 4 en 48); antes el botón quedaba a 3px del borde.
- Corregido: desplegables con 6px de aire en los cuatro lados y opciones con radio 6 (Autocomplete, Context Menu y los que lo usan, Time Picker, menús de MUI por el tema y los ítems de AAMenu); el texto queda en el mismo lugar. Figma: Menu Option, Context Menu, Autocomplete abierto, Time Picker y Menu.
- Corregido: la flecha del selector de filas de AATablePagination queda a 12 del borde (estaba pegada).
- Corregido: AAHeader desktop se adapta al ancho de la barra: por debajo de 1100 oculta los links de navegación (siguen en el menú) y por debajo de 1000 el CTA secundario queda solo con el ícono; antes el contenido se salía de la barra y la línea de abajo quedaba corta.
- Corregido: QuestionsCard: el nombre y el email se cortan con "…" y la chip de tiempo no se sale de la card.
- Corregido: AAModalCard desktop en cajas angostas: los botones pasan a otra línea en vez de partir el texto.
- Cambiado: AASplitButton usa el chevron expand_more (antes arrow_drop_down), en código y en Figma.
- Agregado: AmountSummaryCard `chart` ({ type: "line" | "bars", values, compare, area }): mini gráfico en el color del estado; Figma: Has Chart, Chart Type (Line / Bars, 16 variantes) y Has Compare (línea de comparación en gris).
- Storybook: sin bordes punteados en los contenedores de ejemplo.
- Corregido: tamaños de componentes anidados alineados con el master: Reservations Card usa Status Chip Small en mobile y el botón "más opciones" Medium en desktop (139:2589); el badge de los ítems de AAMenu es Medium en desktop (Menu Option Large).
- Corregido: AATreeView: el contador queda a 12 del borde derecho (estaba a 8, más pegado que el chevron a la izquierda); Figma: Tree View Item.
- Corregido (WCAG 2.2, 2.5.8): los puntos de las fotos de la Search Result Card y del Carousel tienen área táctil de 24 × 24 (antes 16, a 16px de distancia).
- Corregido: AAListItem desktop en cajas angostas: las acciones bajan a otra línea en vez de aplastar el título (a 328 de ancho el título desaparecía); a los anchos de diseño no cambia.
- Corregido: el contador "Vence en …" de la Reservations Card tiene el ancho medido para el texto de 12 (antes el texto se salía 3px de su caja y tocaba el borde de la card).
- Corregido (WCAG 2.2, 2.5.8): la flecha y la cruz de AAAutocomplete responden en 24 × 24 en todos los tamaños (en Small el ícono mide 12); el ícono y el layout no cambian.
- Cambiado: los contenedores en error tienen fondo alert-error-bg, como ya lo tenían File Uploader Item, Toast y Accordion: AASelectableCard con `error` (antes background-default, o background-surface con `surface`), la zona de AAFileUploader con `error` (salvo mientras se arrastra un archivo encima), AAPhotoAlbum con `error`, AAListItem con `status="error"` y AALocationMap `variant="field"` con `error` sin mapa (antes background-subtle). El borde no cambia.
- Corregido: el borde de error de AATextField, AAAutocomplete, los campos de MUI (`MuiOutlinedInput` del tema) y AALocationMap pasa a button-outline-error-border, la variable que usa el master de Figma; el código usaba chip-error-outline-border-hover (#E53935). Además, button-outline-error-border cambia de valor en Figma y en `tokens/`: pasa a los mismos colores que icon-error (Red 600 #B71C1C en claro, Red 300 #F08080 en oscuro; antes Red 300 y Red 700), porque no llegaba al contraste de 3:1 de WCAG 1.4.11 (2.48:1 sobre background-default, 2.27:1 sobre alert-error-bg); ahora 6.29:1 y 5.75:1, y 7.11:1 en oscuro. Alcanza a todos los bordes de error: campos, Quantity Stepper, Selectable Card, File Uploader y Listing. AAQuantityStepper ya lo usaba. Figma: Location Map Field en error pasa a la misma variable, para que el mapa pegado debajo de un campo siga su borde. Figma: Selectable Card (cambio de Marco), File Uploader, Photo Album, List Item y Location Map Field en State/Status=Error.
- Interno: `tokens/primary-sizes.json` y `tokens/semantic-dimensions.json` se re-alinean con Figma (piso de 12 en Caption S, Overline, Tooltip, Button S, Badge y time-label-sm; Badge 20/24/28). El código ya usaba esos valores (`theme.js`); los JSON eran solo referencia. `time-count-sm` sube a 12/16 en Figma y en `tokens/` (no lo usa ninguna capa ni componente).
- Figma: completadas opciones que existían en código y no en el master. Tab suma Orientation=Vertical (línea a la derecha) y Tabs · Desplazables (`scrollable`); Slider · Vertical (`orientation="vertical"`); Autocomplete · Lista (Indicator None/Radio/Checkbox = `optionIndicator`, Has Group Headers = `groupHeaders`), Autocomplete · Múltiple (`multiple` con chips) y _Option Indicator; Bottom Navigation Item suma Has Label (`showLabels="selected"`). El código no cambia.
- Agregado: `AAIllustration` (Figma 1943:1642, página "Illustration" en Foundations): 8 escenas para estados vacíos, confirmaciones, errores y bienvenidas (`name`: success, empty, error, welcome, booking, advisor, upload, offline), `size` (ancho, 240 por defecto) y `title` (sin `title` es decorativa, `aria-hidden`). También se exportan `AA_ILLUSTRATION_NAMES`. Arte: Humaaans de Pablo Stanley (CC0 1.0), recoloreado; aviso en `THIRD-PARTY-NOTICES.md`. Success es un choque de manos con papel picado (el torso "Pointing Up" de Humaaans sobre dos figuras y un papel picado dibujado para el DS). Las escenas se generan con `scripts/build-illustrations.mjs` desde las piezas originales guardadas en `assets/humaaans/`. Figma: documentación, ejemplo de uso y etiquetas en la página; piezas internas `_Illustration/*` en Internal Parts.
- Agregado: 13 variables `illustration-*` en "Tokens - Semantic Colors" (grupo Illustration), alias de las primitivas, con valores claro y oscuro: `primary` (sigue a brand-primary: Primary 500 / 400), `primary-strong`, `primary-deep`, `primary-mid`, `primary-soft`, `secondary`, `secondary-strong`, `ink`, `line`, `line-soft`, `mute`, `surface` y `paper`. Disponibles en `varTokens.v` y `tokens.v`.
- Cambiado (accesibilidad, WCAG 1.4.3): AAStepper `variant="numbered"`: el paso hecho muestra un check en lugar del número, sobre button-primary-bg en vez de brand-primary (el número blanco sobre brand-primary daba 2.8:1; el check ahora 4.51:1, 10.83:1 en oscuro) y el número del paso pendiente pasa de text-disabled (1.84:1) a text-secondary (5.31:1; 6.26:1 en oscuro). Afecta también a AAEmptyState con `steps`. Figma: círculo "Base Component _ Stepper" (Style=Active en button-primary-bg con el ícono check; Style=Disabled con el número en text-secondary). Cambia la presentación por defecto: va en la 2.0.0.
- Agregado: AAEmptyState `illustration` (opcional): nombre de una escena de AAIllustration que reemplaza al círculo con ícono (160 de ancho en Inline, 240 en Page). Figma: Empty State suma Has Icon (sí por defecto) y Has Illustration (no por defecto), con la Illustration como instancia expuesta; sin cambios en la presentación por defecto.
- Cambiado: AAIllustration carga cada escena como un módulo aparte, recién cuando se muestra: el paquete principal baja unos 180 KB y cada escena pesa entre 8 y 23 KB comprimida. Mientras carga, el lugar ya tiene el tamaño final. Nuevo `aaPreloadIllustration(name)` para descargarla antes. `scripts/build-illustrations.mjs` genera también `src/components/Illustration/art/`.
- Agregado: AABottomSheet con contenido libre. Figma: componente nuevo "Bottom Sheet" (1958:772, página Context Menu) con Title, Has Title y el slot Content, para formularios cortos, texto o cualquier componente en mobile (el Context Menu Mobile sigue siendo la hoja para listas de opciones). Código: props opcionales `padded` (padding 8/24/12 y gap 16 del slot) y `fixed` (cubre la ventana en vez del contenedor posicionado). Corregido: si el contenido no entra, la hoja deja 24 px libres arriba y el contenido hace scroll (antes se salía de la pantalla); con `prefers-reduced-motion` no anima. Sin cambios para el contenido que entra.

### Compatibilidad e impacto
- API e imports: sin cambios incompatibles. Se agregan `chart` en AAAmountSummaryCard, los exports `MIN_TEXT` / `MIN_LINE`, `AAIllustration` / `AA_ILLUSTRATION_NAMES` y las variables `illustration-*`; `COUNT_FS` de Spinner se conserva aunque ya no se use.
- Presentación visual y layout: **cambia por defecto** (ver "Ruptura"). Crecen el Badge (+4 de alto), los labels flotantes (+2 de reserva arriba del campo en las variantes secondary y tertiary), los textos chicos (10–11 → 12) y el ancho del Spinner con `count`. Las alturas de Accordion, List Item y Search Result Card no cambian (sus badges bajan un tamaño). AAHeader desktop oculta links y el texto del CTA secundario en barras angostas. Los estados de error cambian de color: fondo alert-error-bg en Selectable Card, File Uploader, Photo Album, List Item y Location Map Field, y borde button-outline-error-border (más suave) en los campos.
- Interacción y accesibilidad: textos de 12 como mínimo; áreas táctiles de 24 en los puntos de fotos y las flechas del Autocomplete; sin cambios de teclado ni foco.
- Dependencias, SSR, recursos externos y rendimiento: sin dependencias nuevas. `AAIllustration` suma unos 180 KB sin comprimir (60 KB con gzip) al bundle de quien la importe; el paquete declara `sideEffects: false`, así que sin importarla no pesa.
- Acción necesaria en las aplicaciones de AA: revisar las pantallas con badges en filas de alto fijo y spinners con porcentaje en espacios angostos (ver Migración).

### Coordinación con AA
- Requiere validación: sí. Es un cambio visual por defecto (MAJOR, VERSIONADO.md §4) y hay que reportarle el impacto a AA; el reporte está en `docs/reporte-aa-2.0.0.md`. Componentes nuevos: `AAIllustration` (con las variables `illustration-*`) y el Bottom Sheet de formulario. Publicada como estable sin esa validación por decisión de Marco (2026-12-07); hay que enviar el reporte y registrar acá la respuesta de AA.
- Estado: publicada sin validación previa; reporte preparado, sin enviar; validación de AA pendiente
- Responsable o equipo, fecha y referencia: pendiente
- Reporte de incompatibilidad: `docs/reporte-aa-2.0.0.md`

### Verificación y migración
- Controles ejecutados y resultado: lint; tests unitarios; tests en Chrome (contraste en claro y oscuro, medidas, nuevo test del área de clic del Autocomplete; actualizado el del badge de Photo Thumbnail: 20 de alto); build de la librería y tipos; auditoría de todas las historias del Storybook sin texto de menos de 12 px; auditoría de área táctil; barrido de detalles visuales y de layout después del cambio (historias de los componentes afectados, a 360–1280 de ancho; lo que marcó se revisó con capturas); huellas de Figma actualizadas.
- Limitaciones conocidas: quedan controles de menos de 24 px que cumplen 2.5.8 por sus excepciones: links y botones de texto separados de otros controles (Button Link, Toast, encabezados ordenables de Table), los `input` internos de campos que se activan con toda la caja y los tiradores del Slider (el riel entero mueve el valor).
- Migración: ver "Ruptura". Para conservar una medida: `AABadge size="large"` → `"medium"` dentro de filas de alto fijo; para el aspecto anterior completo, quedarse en 1.29.x.

## [1.29.0] - 2026-11-27

- Paquete: @mmejiasv/aa-design-system (origen de GEA)
- Tag y SHA de esta entrega: v1.29.0 (lo crea el workflow al publicar; SHA en el tag)
- Versión/tag/SHA del origen externo, si es distinto: no aplica. Versión de @alquiler-argentina/gea correspondiente: pendiente de que AA la informe
- Base de comparación: 1.28.16 (v1.28.16, estable anterior). Incluye también lo de las prereleases 1.29.0-beta.1 a beta.3 (entradas de abajo)
- Nivel: MINOR (componentes, tokens y props opcionales nuevos; nada cambia la presentación por defecto). Versión estable elegida por Marco (2026-11-27), publicada una sola vez con todo lo pendiente. Sale por `latest` sin la validación previa de AA por decisión explícita de Marco (2026-11-27), como prevé VERSIONADO.md
- Componentes, tokens o recursos afectados: AADateRangeShortcuts, AADataFreshness, AASideNav, AARangeBar, AACoachmark, AAScatterChart, AATreeView, AATransferList, AAMenubar, AATimePicker y AAMasonry (nuevos); AAButtonGroup, AAToggleButtonGroup, AABackdrop, AAPopover, AATimeline, AADonutChart y AAGauge (nuevos); AAProgressBar (`buffer`, `indeterminate`), AAStepper (`onStepClick`, `nonLinear`), AATabs (`orientation`, `count`), AASlider (`marks`, `valueLabel`, `orientation`); AASpeedDial, AASplitButton, AAAvatarGroup, AACountBadge, AASkeleton/AASkeletonGroup, AAProgressCircle y AABottomNavigation (nuevos); AAFab (`label`, `ref`), AATabs (`scrollable`), AACarousel (`minItemWidth`), AADataTable (`maxHeight`); layout en cajas angostas de AASearchResultCard, AAFilterBar, AACarousel, AAPolicySection, AALinkGrid, AADestinationsMenu, AAAmenityGrid, AATestimonialSlider, AAStepSection, AAFooter, AATable, AADataTable, AAHeatmap, AABarChart, AAOfferTable, AADrawer, AAModal y AAAmenitiesModal; tokens Data/* (nuevos), AAKpiCard, AABarChart, AADataTable, AASegmentedControl, AADelta, AALineChart, AASparkline, AATrendCard, AAComboChart, AAHeatmap y aaFormat/useAAFormat (nuevos), AAProgressBar (props opcionales nuevas), tipos generados de los componentes declarados como función

### Cambios
- Agregado: familia Data, primera tanda, relevada de la Central de Datos de AA (data.alquilerargentina.com). En Figma, página "Charts y KPIs".
- Agregado: 26 variables de color para datos en "Tokens - Semantic Colors" (grupo Data), con valores claro y oscuro: series categóricas `data-series-1…6`, escala secuencial `data-seq-1…5`, texto sobre esa escala `data-seq-1-text…5-text`, estados `data-positive`, `data-negative`, `data-warning`, `data-neutral` y piezas de chart `data-target`, `data-track`, `data-grid`, `data-axis-text`, `data-muted`, `data-highlight-bg`. Disponibles en `varTokens.v` y `tokens.v`.
- Agregado: `AAKpiCard` (Figma 1854:411), indicador contra su objetivo con barra, marcador de "esperado a hoy", estado en texto (En camino, Superado, Justo, En riesgo, Sin objetivo, Carga manual) y definición accesible.
- Agregado: `AABarChart` (Figma 1855:430, con Chart Bar 1855:246, Chart Bar Row 1855:313 y Chart Legend Item 1855:320): barras verticales u horizontales, simples, apiladas o agrupadas, con objetivo, barras atenuadas y resaltadas, leyenda y resumen. Cada barra es un ítem con foco y tooltip.
- Agregado: `AADataTable` (Figma 1858:335, con Data Table Header Cell 1858:301 y Data Table Cell 1858:334): tabla de lectura con columnas de texto, número, barra y delta, fila de totales automática, orden con aria-sort, exportación a CSV con los valores sin formato, "Ver todas (N)", encabezado y primera columna fijos. La tabla de gestión sigue siendo `AATable`.
- Agregado: `AASegmentedControl` (Figma 1857:393, Segment 1857:338): elegir la vista del mismo contenido, accesible como radiogroup con flechas, Inicio y Fin.
- Agregado: `AADelta` (Figma 1857:317): variación con signo, flecha y color según si el cambio es bueno; texto propio para el lector de pantalla.
- Agregado: funciones de formateo `aaFormat` (number, compact, currency, percent, delta, multiplier), sueltas (`aaFormatNumber`…) y `useAAFormat()` con el idioma del provider.
- Agregado: `AALineChart` (Figma 1861:400): series en el tiempo con comparación en gris, área, línea de referencia y puntos; cada punto del eje es un ítem con foco y tooltip.
- Agregado: `AASparkline` (1861:365) y `AATrendCard` (1861:369): mini línea con texto alternativo y tarjeta de cifra + variación + tendencia para grillas de comparación.
- Agregado: `AAComboChart` (1861:443): barras y línea con dos escalas.
- Agregado: `AAHeatmap` (1861:551, Heatmap Cell 1861:550): matriz como tabla accesible, con la escala secuencial y texto con contraste AA en claro y oscuro.
- Agregado: `AAProgressBar` acepta `marker`, `markerLabel` y `pending` (Figma: Progress Bar Marker 1854:23). Sin esas props, la barra no cambia.
- Agregado: complementos de MUI que el DS no tenía, con su master en Figma: `AASpeedDial` (1863:859, acciones que despliega el FAB, menú accesible con flechas y Escape), FAB extendido con texto (`AAFab` `label`, FAB Extended 1864:763), `AASplitButton` (1864:792), `AAAvatarGroup` (1865:137), `AACountBadge` (1865:158, contador o punto sobre otro elemento), `AASkeleton` y `AASkeletonGroup` (1866:9), `AAProgressCircle` (1866:21) y `AABottomNavigation` (1867:88, ítem 1867:87). `AATabs` suma `scrollable` (opcional).
- Agregado (segunda tanda de complementos de MUI, con master en Figma): `AAButtonGroup` (1873:842), `AAToggleButtonGroup` (1873:863), `AABackdrop` (1873:2274), `AAPopover` (1873:869), `AATimeline` (1873:2520, ítem 1873:2519), `AADonutChart` (1874:489) y `AAGauge` (1874:525). Props opcionales nuevas: `AAProgressBar` `buffer` e `indeterminate` (1874:540), `AAStepper` `onStepClick` y `nonLinear`, `AATabs` `orientation="vertical"` y `count` por ítem (Tab 18:888 suma Has Count / Count, oculto por defecto), `AASlider` `marks`, `valueLabel` y `orientation` (1874:1666). Sin esas props, nada cambia.
- Agregado (tercera tanda, con master en Figma salvo Masonry): `AADateRangeShortcuts` + `dataRangePresets` (1877:549), `AADataFreshness` (1876:513), `AASideNav` (1877:506, ítem 1877:505), `AARangeBar` (1876:514), `AACoachmark` (1877:1327), `AAScatterChart` (1876:524), `AATreeView` (1878:238, ítem 1878:237), `AATransferList` (1878:378), `AAMenubar` (1879:711), `AATimePicker` + `timeOptions` (1879:2039) y `AAMasonry`. En Figma, Search Result Card suma Breakpoint=Desktop Narrow (lo que el código hace solo por debajo de 720).
- Corregido: layout en cajas angostas, relevado con un barrido de todas las historias a 360, 768 y 1280 px y una prueba de estrés de los masters de Figma al 70 % del ancho. `AASearchResultCard` desktop: por debajo de 720 sigue horizontal (foto de 200, acción abajo de la info) en vez de aplastar el nombre y el texto. Grillas de varias columnas (`AAPolicySection`, `AALinkGrid`, `AADestinationsMenu`, `AAAmenityGrid`), `AAFilterBar` desktop, `AACarousel` desktop, `AATestimonialSlider`, `AAStepSection` y la franja legal del `AAFooter` pasan a menos columnas o a otra línea cuando no entran. Las cajas con scroll (`AATable`, `AADataTable`, `AAHeatmap`, `AABarChart`, `AAOfferTable`, `AADrawer`, `AAModal`, `AAAmenitiesModal`, `AACarousel`) contienen los textos ocultos para lectores de pantalla, que ensanchaban la página. `AADataTable` con `stickyHeader` scrollea adentro de su caja (`maxHeight`, 480).
- Corregido en Figma: placeholder del Autocomplete Ghost (ancho fijo de 54), descripción de la Step Section mobile y ítems del Amenities Modal (recortados), alto del Stepper mobile, truncado de las celdas de tabla, alto del `_Placeholder` y de los campos; mínimos de ancho o ajuste de línea en Search Result Card desktop (720), Social Login, Price, Stat Card, Rating Summary, Accordion, Booking Bar, Region Card y Filter Bar.
- Corregido: `scripts/build-types.mjs` marca como opcionales también las props de los componentes declarados como `export function` (por ejemplo `AAProgressBar`, que pedía `width` y `label` como obligatorias en TypeScript).

### Compatibilidad e impacto
- API e imports: solo se agregan exports y props opcionales. Los tipos se vuelven más permisivos (props antes obligatorias por error ahora son opcionales).
- Presentación visual y layout: a los anchos de siempre, sin cambios en componentes existentes. Cambia solo en cajas más angostas que las del diseño, donde antes el contenido se aplastaba, se recortaba o ensanchaba la página (corrección).
- Interacción y accesibilidad: los componentes nuevos tienen foco, tooltip con teclado y tap, estado en texto y contraste AA en claro y oscuro.
- Dependencias, SSR, recursos externos y rendimiento: sin dependencias nuevas; los charts son HTML y CSS.
- Acción necesaria en las aplicaciones de AA: ninguna.

### Coordinación con AA
- Requiere validación: sí, componentes nuevos (AADateRangeShortcuts, AADataFreshness, AASideNav, AARangeBar, AACoachmark, AAScatterChart, AATreeView, AATransferList, AAMenubar, AATimePicker, AAMasonry, AAButtonGroup, AAToggleButtonGroup, AABackdrop, AAPopover, AATimeline, AADonutChart, AAGauge, AASpeedDial, AASplitButton, AAAvatarGroup, AACountBadge, AASkeleton, AAProgressCircle, AABottomNavigation, AAKpiCard, AABarChart, AADataTable, AASegmentedControl, AADelta, AALineChart, AASparkline, AATrendCard, AAComboChart, AAHeatmap), funciones aaFormat y tokens Data/*. Publicada como estable sin esa validación por decisión de Marco (2026-11-27); hay que informar a AA y registrar acá su validación o sus observaciones.
- Estado: publicada sin validación previa; validación de AA pendiente
- Responsable o equipo, fecha y referencia: pendiente
- Reporte de incompatibilidad: no aplica

### Verificación y migración
- Controles ejecutados y resultado: lint, tests unitarios (nuevos: marcador y pending de la barra, estados de la KPI Card, escala, descripción de barras, apiladas, horizontal, formateo es/en, Delta, teclado del Segmented Control, totales, orden, "Ver todas" y CSV de la Data Table, cortes de línea, lectura de puntos del Line y Combo Chart, texto alternativo del Sparkline, Trend Card y tabla del Heatmap; Speed Dial, Avatar Group, Count Badge, Skeleton, Bottom Navigation, Progress Circle, Split Button y FAB extendido; Search Result Card desktop a 560), tests en Chrome (contraste y densidad de los componentes nuevos), build de la librería y del Storybook; revisión visual en claro, oscuro y mobile.
- Limitaciones conocidas: en Figma las barras tienen alturas por variante (de a 10 %) y las apiladas se arman en código. Próximas tandas en AI-USAGE.md, "Lo que el DS todavía no trae".
- Migración: no aplica.

## [1.29.0-beta.3] - 2026-11-20

- Paquete: @mmejiasv/aa-design-system (origen de GEA)
- Tag y SHA de esta entrega: v1.29.0-beta.3 (lo crea el workflow al publicar; SHA en el tag)
- Versión/tag/SHA del origen externo, si es distinto: no aplica. Versión de @alquiler-argentina/gea correspondiente: pendiente de que AA la informe
- Base de comparación: 1.29.0-beta.2 (v1.29.0-beta.2); estable anterior 1.28.16
- Nivel: PATCH sobre la beta.2 (correcciones de accesibilidad en componentes nuevos); la serie sigue siendo MINOR. Prerelease por validación pendiente
- Componentes, tokens o recursos afectados: AAOfferTable, AAFilterBar, AACommentForm

### Cambios
- Corregido (AAOfferTable): el nombre accesible de "¡Lo quiero!" tenía "al" fijo en español; ahora sale del idioma del sitio ("al" / "to"). En mobile, la flecha entre las fechas queda oculta para el lector de pantalla, que lee "al" / "to". Sin filas, ya no se renderiza una lista vacía (queda solo el texto de vacío).
- Corregido (AAFilterBar, mobile): el orden del teclado coincide con el visual: "Filtrar" y después "Borrar filtros" (antes el Tab pasaba primero por "Borrar filtros", que se ve abajo).
- Corregido (AACommentForm): el aviso de error de envío (`status="error"`) se anuncia con `role="alert"`; con `status="loading"` el formulario lleva `aria-busy`.

### Compatibilidad e impacto
- API e imports: sin cambios.
- Presentación visual y layout: sin cambios.
- Interacción y accesibilidad: mejora para lectores de pantalla y teclado, según lo descrito. El orden de los botones de AAFilterBar en mobile cambia solo en el DOM, no en pantalla.
- Dependencias, SSR, recursos externos y rendimiento: sin cambios.
- Acción necesaria en las aplicaciones de AA: ninguna.

### Coordinación con AA
- Requiere validación: la de la 1.29.0 (componentes nuevos), sin cambios.
- Estado: pendiente
- Responsable o equipo, fecha y referencia: pendiente
- Reporte de incompatibilidad: no aplica

### Verificación y migración
- Controles ejecutados y resultado: lint, tests unitarios (nuevos: idioma de la acción, fechas en mobile, vacío, orden del teclado, alert y aria-busy), tests en Chrome, build de la librería y del Storybook.
- Limitaciones conocidas: las de la 1.29.0-beta.1.
- Migración: no aplica.

## [1.29.0-beta.2] - 2026-11-19

- Paquete: @mmejiasv/aa-design-system (origen de GEA)
- Tag y SHA de esta entrega: no se publicó como paquete ni tiene tag; subió en el mismo push que la 1.29.0-beta.3 (v1.29.0-beta.3), que la incluye
- Versión/tag/SHA del origen externo, si es distinto: no aplica. Versión de @alquiler-argentina/gea correspondiente: pendiente de que AA la informe
- Base de comparación: 1.29.0-beta.1 (v1.29.0-beta.1, 98f218a); estable anterior 1.28.16
- Nivel: sin cambios de contrato respecto de la beta.1 (solo documentación); la serie sigue siendo MINOR. Prerelease por validación pendiente
- Componentes, tokens o recursos afectados: documentación de AAAnnouncementBar, AADestinationsMenu, AADestinationsMenuButton y de los componentes nuevos de la 1.29.0

### Cambios
- Corregido: las notas de deprecación y los comentarios decían "desde la 1.28.17", una versión que nunca se publicó (salió como 1.29.0-beta.1). Ahora dicen "desde la 1.29.0", en el código (JSDoc, que el editor muestra al usar el componente), en AI-USAGE.md y en las descripciones de los masters de Figma. La recomendación para reemplazar AADestinationsMenu suma `groupHeaders`.

### Compatibilidad e impacto
- API e imports: sin cambios.
- Presentación visual y layout: sin cambios.
- Interacción y accesibilidad: sin cambios.
- Dependencias, SSR, recursos externos y rendimiento: sin cambios.
- Acción necesaria en las aplicaciones de AA: ninguna.

### Coordinación con AA
- Requiere validación: la de la 1.29.0 (componentes nuevos), sin cambios.
- Estado: pendiente
- Responsable o equipo, fecha y referencia: pendiente
- Reporte de incompatibilidad: no aplica

### Verificación y migración
- Controles ejecutados y resultado: lint, tests unitarios, tests en Chrome, build de la librería y del Storybook (los corre también el workflow antes de publicar).
- Limitaciones conocidas: las de la 1.29.0-beta.1.
- Migración: no aplica.

## [1.29.0-beta.1] - 2026-11-18

- Paquete: @mmejiasv/aa-design-system (origen de GEA)
- Tag y SHA de esta entrega: v1.29.0-beta.1 (lo crea el workflow al publicar; SHA en el tag)
- Versión/tag/SHA del origen externo, si es distinto: no aplica (este repo es el origen). Versión de @alquiler-argentina/gea correspondiente: pendiente de que AA la informe
- Base de comparación: 1.28.16 (v1.28.16, 86cdd26)
- Nivel: MINOR (componentes nuevos, prop opcional y deprecaciones que conservan el funcionamiento). Prerelease por validación pendiente
- Componentes, tokens o recursos afectados: AAOfferTable, AAPhotoStrip, AAFilterBar, AACommentForm (nuevos); AAHeader (`destinationSearch`); AAAutocomplete (`groupHeaders`); aaDestinationOptions (nuevo); AAAnnouncementBar, AADestinationsMenu, AADestinationsMenuButton (deprecados); AAToast sin cambios de API

### Cambios
- Agregado o mejorado:
  - `AAOfferTable` + `AAPhotoStrip`: Ofertas imperdibles en tabla (cards en mobile), paginación, encabezado fijo opcional.
  - `AAFilterBar`: filtros en una fila con "Filtrar" / "Borrar filtros" (`form role="search"`), `widths` opcional.
  - `AACommentForm`: comentarios del blog con validación en español y estados loading/done/error.
  - `AAHeader destinationSearch` (Commercial desktop): Autocomplete de destinos; sin la prop se conserva el link "Destinos populares ▾".
  - `aaDestinationOptions(regions)` y `AAAutocomplete groupHeaders` (encabezado de grupo, optativo).
  - Plantilla Home del Storybook: el aviso de la app pasa a `AAToast` Brand a lo ancho.
- Deprecado o eliminado:
  - `AAAnnouncementBar` → usar `AAToast tone="brand" width="100%" autoDismissMs={null}`.
  - `AADestinationsMenu` / `AADestinationsMenuButton` → `AAAutocomplete` con `aaDestinationOptions` (+ `AAHeader destinationSearch`).
  - Siguen exportados y funcionando (`@deprecated`); el retiro se acuerda con AA para una MAJOR.

### Compatibilidad e impacto
- API e imports: compatible. Todo lo nuevo es opcional; nada se renombra ni se elimina.
- Presentación visual y layout: sin cambios en los usos existentes (el Header y las listas agrupadas del Autocomplete quedan como antes salvo que se pasen las props nuevas).
- Interacción y accesibilidad: sin cambios en lo existente. Lo nuevo: tabla con encabezados de columna/fila y acción con nombre propio; filtros como buscador; formulario con errores asociados y foco al primer error.
- Dependencias, SSR, recursos externos y rendimiento: sin dependencias nuevas. `useMediaQuery` con `noSsr` en OfferTable/FilterBar (como el resto del DS). peerDependencies sin cambios: la matriz soportada sigue siendo MUI 9 (decisión de Marco, 2026-11-18).
- Acción necesaria en las aplicaciones de AA: ninguna para actualizar. Migración optativa de los componentes deprecados.

### Coordinación con AA
- Requiere validación: sí; componentes públicos nuevos (AAOfferTable, AAPhotoStrip, AAFilterBar, AACommentForm). Las deprecaciones requieren informar alternativa y plan.
- Estado: pendiente (por eso se entrega como prerelease en el canal `next`)
- Responsable o equipo, fecha y referencia: pendiente
- Reporte de incompatibilidad: no aplica

### Verificación y migración
- Controles ejecutados y resultado: lint OK; tests unitarios (Vitest) OK; tests en Chrome real (incluye contraste AA, densidad cómoda y paridad con Figma) OK; build de la librería y de los tipos OK; build del Storybook OK; revisión visual en Storybook (desktop y mobile); `npm pack --dry-run` incluye dist, tipos, tokens, AI-USAGE.md, CHANGELOG.md y VERSIONADO.md; la entrada CommonJS del build (`dist/index.cjs`) carga y expone los 176 exports, incluidos los nuevos y los deprecados.
- Limitaciones conocidas: no se probó el consumo desde una app externa con bundler ni SSR/hidratación (el import ESM directo con Node no es representativo: falla por react-transition-group, dependencia de MUI, igual que en versiones anteriores). Las apps de AA en MUI 5/6 (según la guía de AA) no pueden consumir el paquete: la librería se mantiene en MUI 9 por decisión de Marco.
- Migración: no aplica (optativa para los deprecados: ver arriba).
- Referencia de diseño y preview: Figma "AA - Design System V2-2026" (TWzG4DJssyGQBPeNoDak7J), 2026-11-18: Offer Table 1832:457, Photo Strip 1832:290, Filter Bar 1832:1436, Comment Form 1832:1765, Header 19:2981 (Has Destination Search). Preview: Storybook https://aa-design-system-alpha.vercel.app al publicar.

## Anterior a la 1.28

Historial hasta la 1.27.0.

- 1.27.0: calidad de la librería.
  - Tipos de TypeScript incluidos (`types` en package.json).
  - El paquete pasó de 1,1 MB a 414 KB: las 8 fotos de ejemplo del Avatar ya
    no viajan en la librería (quedan en el Storybook) y los logos legales
    (Data Fiscal, CACE, PDP) pasaron de PNG a WebP.
  - **AAAvatar `photo` ahora es la URL de la foto** (antes solo aceptaba los
    nombres de ejemplo "Andrea", "Jim"… y con una URL mostraba a Andrea);
    suma `alt`. Sin `photo`, `type="image"` muestra el ícono.
  - `AAStatusChip`: textos en mayúscula inicial ("Reserva confirmada",
    "Solicitud recibida"…) y `status` por defecto "received" (sin status se
    rompía). `AATabs` sin `items` y `AAAutocomplete` sin `options` ya no
    fallan.
  - FileUploader: el error se anuncia con aria-describedby (aria-invalid no
    aplica al rol button). Bottom Sheet: el menú puede recibir foco.
  - Figma: los Icon Button, Button y Chip anidados (Quantity Stepper, Toast,
    Carousel, Header, Modal, Auth Modal, Chip Group, Table, Pagination,
    Search, Cards, Footer) tenían "Active Icon" en el círculo genérico;
    ahora usan la versión Filled de su ícono (o el mismo logo o spinner si no
    hay Filled).
  - Interno: ESLint, prueba de humo de todos los exports, tests en Chrome
    real, Auth Modal y Cards divididos en archivos más chicos.
- 1.26.2: Stat Card con `align="center"` centra también en vertical (si se
  estira, el contenido queda al medio). Plan Card: el borde queda dentro del
  padding de 28 en todas las variantes (Figma: stroke fuera del layout), así
  que todas miden 411 y en una fila de planes estirados el botón del
  destacado queda a la misma altura que el resto. Header: textos por defecto
  en mayúscula inicial ("Publicar alojamiento", "Iniciar sesión", "Destinos
  populares"), en código y en Figma.
- 1.26.1: Auth Modal: al pasar de Login a "¿Olvidaste tu contraseña?" ya no
  aparece el campo en error sin haber enviado (el link reutilizaba el botón
  Enviar en medio del clic; cada vista monta su formulario y los errores se
  limpian al cambiar de vista). Plan Card: `action` anclado al pie cuando la
  card se estira (grilla con `height: "100%"`). Documentados en la tabla
  `align` de AAStatCard/AAStatGroup y `open` de AAToast (existen desde la
  1.25.0).
- 1.26.0: props nuevas a pedido de Gandalf. Form Footer `hasNext={false}`
  oculta Siguiente (último paso o pantallas de solo lectura). Quantity
  Stepper `helperTone` (neutral por default; error/disabled siguen mandando).
  Review Card `width` ("100%" para grillas) y `sx`. Info Banner `badgeTone`,
  `badgeVariant` y `badgeIcon`. Plan Card `price` ({amount, period, note}) y
  `badgeIcon`. Chip y Chip Group con `size="xlarge"` (44 de alto, objetivo
  táctil para elegir opciones en mobile; Figma: Size=XL en Outline Soft y
  Filled). `AASocialIcon` con `mono` (silueta en currentColor o `color`;
  Figma: Social Networks Style=Mono).
  Fidelidad con Figma: Toast Small, File Uploader (texto de ayuda) y Button
  Bar (etiquetas) pasan a 12/16, el mínimo legible del DS; Button Bar queda
  en 64 de alto. Plan Card suma el borde por fuera del padding de 28 (413 /
  415 como el master). Accordion: alto mínimo 56/52 aunque no tenga ícono
  ni chevron. Footer: links de la franja legal a 18 de alto (mobile 1304 como
  el master) y la navegación se anuncia como "Información legal". YouTube a
  40×27,6 como el master. Avatar de iniciales: Figma sin padding lateral y
  con propiedad Initials.
  Auth Modal según el master revisado: título de cada vista 18/24, Welcome
  con título y subtítulo a 20 entre sí, y los links ("¿Olvidaste tu
  contraseña?", "Volver a ingresar", reenviar código) como Button Link
  Medium (12/20 Bold).
- 1.25.0: el Footer completo termina con la franja legal del Minimal
  (Logotype, 5 links legales y datos de la empresa: ©, razón social, CUIT,
  domicilio) en lugar de la línea de copyright: `links` y `companyInfo` ahora
  aplican a las dos variantes (`copyright` sigue funcionando como único dato).
- 1.24.2: íconos de redes del Footer (`AASocialIcon`) todos en SVG sin fondo:
  Instagram y WhatsApp dejaron de ser PNG (Figma: Social Networks / Instagram
  pasó de imagen a vector).
- 1.24.1: Helper Text con `size` small (10/14), usado por Text Field y
  Autocomplete Small. Modal según el master: Desktop 578 de ancho, borde solo
  arriba y CTA con padding 24 en los cuatro lados.
- 1.24.0: Toast flotante arriba como práctica general (`placement="top"`,
  `topOffset`, `enterDelay`, entrada con motion, zIndex 1200) y reglas de
  cierre (error nunca se cierra solo; con CTA sin timer salvo ≥ 30 s y
  siempre con X). AAFooter `variant="minimal"` y `AALegalLogos`. Feature Card
  Step en Elevated y Outline. Íconos Outlined en reposo y Filled en Active o
  seleccionado (`AAStateIcon`, `activeIcon` en Icon Button, FAB, Chip y Tabs;
  Figma: propiedades Active Icon). Icon Button Soft deshabilitado y Quantity
  Stepper Min Reached en Figma. AAAuthModal: Text Field Primary con label
  flotante y textos de ayuda; Helper Text sin sangría en Text Field y
  Autocomplete (el Autocomplete usa AAHelperText).
- 1.23.0: componente nuevo `AAAuthModal` (Figma: Auth Modal en la página Modal,
  Breakpoint × View con Has Errors, Has Server Error, Has Footer Note, Is
  Prefilled, Google Loading, Show Password e Is Loading). AATextField:
  `endAdornment` y helper vinculado con aria-describedby. Figma Header: Has
  Menu controla la hamburguesa y Has Nav Item 1 / 2 cada ítem de navegación,
  como `hasMenu` y `navItems` de AAHeader.
  `border-subtle` en modo oscuro pasa a color-neutral-700 (#404040): antes
  valía lo mismo que background-surface y los bordes y divisores no se veían.
- 1.22.0: Motion: `AAReveal`, `AACountUp`, `AAWordReveal`, `aaZoomSx`, prop
  `animated` en AAStatCard/AAStatGroup y duraciones reveal/count/zoom (Figma:
  página Motion y variables en Tokens - Motion). Label flotante de Text Field y
  Autocomplete: el placeholder hace de label en reposo y los handlers se
  encadenan; el Autocomplete muestra el label con una opción elegida.
  AABreadcrumb acepta `to`. Variable `background-scrim` (negro 50 % / 70 %),
  aplicada al backdrop de modales y drawers.
- 1.21.0: componente nuevo `AABreadcrumb` (Figma: Breadcrumb 1470:9092 y
  Base Component _ Breadcrumb Item 1470:57).
- 1.20.0: componente nuevo `AACarousel` (Figma: Carousel 1463:1415 con slot
  "Cards", Mobile y Desktop, puntos y pausa). Incluye lo de la 1.19.1:
- 1.19.1: Dot con estilos `outlineSoft` y `outline` (borde
  chip-<tono>-outline-border). Helper Text: Neutral con ícono en
  icon-tertiary y tono nuevo `disabled` (lo usa el Text Field deshabilitado).
  Figma: el Autocomplete pasa al set 1452:859 (el anterior estaba oculto al
  publicar) con Leading Icon intercambiable, Has Top Label y subcomponentes
  expuestos; Field Label con texto de relleno.
- 1.19.0: componentes nuevos `AAStepper`, `AAFormFooter`, `AAEmptyState`,
  `AAChipGroup`, `AADivider`, `AAHelperText` y `AALink`. Toast flotante
  abajo con "Deshacer" (`placement`, `bottomOffset`, `actionLabel`,
  `onAction`; se pausa con foco o hover). Plan Card seleccionable
  (`selectable`, `checked`, `onChange`, `inputName`, `value`). Selectable
  Card cerrado en Figma: radio 16, hover `button-outline-hover`, marcado con
  borde `brand-primary`. Text Field: `helperTone="neutral"`. Tokens de
  motion (`AA_MOTION`, CSS vars `--motion-*`) con `prefers-reduced-motion`.
  Link (MuiLink) con colores de marca 700 → 800 y subrayado.
- 1.18.5: Stat Card Medium con número H3 (28) y padding `padding-xl` 24;
  Large sigue con H2 (32) y padding 28. Medium es para grillas de tarjetas
  angostas, así los números no se cortan.
- 1.18.5 (cont.): Button, Icon Button y Social Login Button usan el radio
  de su tamaño, igual que los campos: Small 4, Medium 6, Large 8, Extra
  Large 12 (`button-radius-sm/md/lg/xl`, alias de `radius-xs/sm/md/lg`). El
  Floating Button sigue redondo.
  Secondary (Button e Icon Button): borde de 1px (`border-width-sm`,
  `button-outline-*-border`) en Hover y Active.

- 1.18.4: estilos de sombra nuevos en Figma: Shadow/Thumb (Slider y
  Toggle), Shadow/Menu (panel del Autocomplete y Context Menu),
  Shadow/Floating (Floating Button), Shadow/Toast y Shadow/Modal. Todos los
  componentes tienen descripción en Figma (para qué sirve y nombre en
  código). Auditoría del DS: 0 textos sin estilo, 0 colores, bordes, sombras
  o medidas sin variable o estilo.
  Header Commercial desktop: "Iniciar sesión" es Primary (contained).
  Text Field multilínea con alto mínimo 60 / 64 / 96 / 96 según el tamaño.
  Accordion: en cada estado, los íconos del encabezado usan el mismo color
  que el título.

- 1.18.3: Quantity Stepper con radio Small `radius-sm` 6, Medium 6, Large
  `radius-md` 8 y Extra Large 8 (ajuste de Marco). Autocomplete Small con
  íconos de 12. Text Field Extra Large con ícono de 32, como el master.

- 1.18.2: Text Field, Autocomplete (también su panel de opciones) y
  Quantity Stepper usan el radio de su tamaño: Small `radius-xs` 4, Medium
  `radius-sm` 6, Large `radius-md` 8 y Extra Large `radius-lg` 12. Las
  esquinas que van en 0 (bordes inferiores de Secondary/Tertiary) siguen en 0.

- 1.18.1: AAInfoBanner muestra `media` directo, sin la caja blanca (Figma:
  Info Banner sin "Has Media"; el Google Logo va a 48 en horizontal y 28 en
  vertical). Variables nuevas `Menu/menu-option-indent` (36) y
  `Search/search-field-overlap` (-1): ya no queda ninguna medida sin
  variable en el DS.

- 1.18.0:
  - Medidas atadas a variables en todo el DS (paddings, gaps, radios y
    bordes). Variables nuevas: `space-2`, `space-6`, `space-10`,
    `radius-2xl` (20), `border-width-sm` (1) y `border-width-md` (2).
  - Cards de Marketing (Stat Card, Stat Group, Feature Card, Plan Card,
    Info Banner): radio `radius-xl` 16 y padding `padding-2xl` 28; Info
    Banner con gap `gap-xl` 24.
  - Cards (Amount Summary, Questions, Reservations): `card-radius` 16 y
    `card-padding` 16; Questions Card con gap 20 en desktop.
  - AAQuantityStepper suma `size`, alineado con Text Field y Autocomplete
    (radio 4). El default es `large` (52 de alto; antes 50).

- 1.17.3: los textos de Badge y Chip van en mayúscula inicial ("Incluido en
  todos los planes"), nunca todo en mayúsculas. AAPlanCard ya no pasa
  `badgeLabel` a mayúsculas: se muestra tal cual llega.

- 1.17.2: los componentes de Marketing (Check Item, Stat Card, Stat Group,
  Feature Card, Plan Card, Info Banner) traen lorem ipsum como texto por
  defecto en Figma y en las historias. El contenido real va siempre como
  override en el diseño o como prop en el código, nunca en el componente.

- 1.17.1: en Figma, el Info Banner trae un Google Logo dentro de Media,
  intercambiable con la propiedad "Media Logo". En código va como
  `media={<AAGoogleLogo height={48} />}`.

- 1.17.0: AAGoogleLogo suma `type="g"` (isotipo G 2025, con los colores
  en degradado; White es la silueta en blanco). En
  Figma el set Google Logo tiene ahora Type=Logotype/G × Color. Para íconos
  chicos junto a texto (12–24 px) sigue AABrandIcon.
  AASocialIcon: LinkedIn (In-Bug actual, #0A66C2) y YouTube (ícono 2024,
  #FF0033) pasan a SVG oficiales; antes eran PNG.

- 1.16.0: AAGoogleLogo nuevo (Figma "Google Logo", página Apple & Google
  badges), con el SVG oficial de Google. Va en la caja `media` de
  AAInfoBanner cuando se menciona Google.

- 1.15.0: AAInfoBanner nuevo (Figma "Info Banner") y estilos de sombra para
  barras fijas: Shadow/Bar Top (0 4 12, 12 %) y Shadow/Bar Bottom (0 -4 12,
  12 %). En código, todas las sombras de marketing están en `AA_SHADOWS`
  (`card`, `raised`, `barTop`, `barBottom`).

- 1.14.0: piezas de landing nuevas (página "Marketing" del Figma):
  AACheckItem / AACheckList, AAStatCard, AAStatGroup, AAFeatureCard y
  AAPlanCard, más los estilos de sombra Shadow/Card y Shadow/Card Raised.
  Usarlas en vez de armar a mano listas con check, tarjetas de datos, de
  beneficios, de pasos o de planes.

- 1.13.0: AAQuantityStepper suma `labelPosition="floating"` (master
  "Has Input Label"): el Input Label del Text Field apoyado sobre el borde,
  con asterisco de obligatorio y los estados de foco, error y deshabilitado.
  Usarlo en vez de armar un stepper con dos Icon Button.

- 1.12.0 (revisión de contraste en light y dark mode, todo el DS):
  - Texto en teal de marca → 800 (`button-outline-text`) en Avatar,
    Modal, Calendar, Autocomplete, Header (título), Button Bar, Tab, Menu y
    Accordion. Los íconos sueltos de marca van en 600 (`action-primary` e
    `icon-action-primary` ahora son 600 / 700 / 800).
  - Link de Button arranca en el 700 del tono (antes 600).
  - Variantes inverse de Button e Icon Button y Tooltip usan variables
    fijas en los dos modos (`inverse-text`, `inverse-brand-text`,
    `inverse-bg`, `inverse-border`…): antes, en dark, el texto se volvía negro.
  - Header Design=New: barra de marca fija (`inverse-brand-surface`), logo
    blanco y botones inverse. Logo White/Black fijos en los dos modos.
  - Seleccionados (Button Bar, Calendar): fondo sólido con text-inverse.
  - Placeholders sobre fondo tintado (hover/foco) en `text-secondary`.
  - Estrellas de rating: llena `icon-warning`, vacía `icon-tertiary`.
  - En dark, los tonos de feedback (`tokens.error`, `success`…) usan sus
    valores de dark (antes copiaban los de light).
  - AAIconButton suma `borderless` para las variantes inverse.

- 1.11.0:
  - Contraste: el texto y los íconos de AATab, el título de AAAccordion
    (estado Default) y los ítems de AAMenu pasan al 800 de Primary
    (`button-outline-text`). Antes usaban brand 500, que no llegaba a 4,5:1.
  - AAButton `color="neutral"`: tono gris con la misma escalera que los
    demás (texto 800, fondos 100 / 200 / 300, Primary sólido 700 → 800 → 900).
  - AASocialLoginButton nuevo (login con Google).
  - AmountSummaryCard: con `width` propio (por ejemplo "100%") ya no fija un
    ancho mínimo de 195 px; dos cards por fila entran en 320 px.

- 1.10.0 (cambio visual, revisión completa de Figma):
  - Progress: el relleno de Success / Warning / Error pasa al 600 del tono
    (`icon-*`), igual que Brand. Antes usaba el borde 300.
  - Toast Brand: fondo 50 (`button-ghost-hover`), como los demás tonos.
  - Tab: texto 12/12, 14/16 y 16/20 según el tamaño (antes 12 en los tres).
  - Chip Ghost: fondo `chip-*-ghost-bg-hover` / `-active` al interactuar.
  - En Figma, las propiedades se llaman igual en todos los componentes:
    `Is Disabled` (Yes = deshabilitado), `State` para el estado de
    interacción e `Inverse Color`.

- 1.9.1 (cambio visual): Button e Icon Button usan la misma escalera de
  color en los 5 tonos. Secondary: fondo 100 → 100 con borde 300 → 200
  con borde 300. Soft: 50 → 100 → 200. Tertiary: borde 200 → fondo 50 y
  borde 300 → fondo 200 y borde 300. Ghost: transparente → 50 → 100. El
  texto y el ícono van en el 800 del tono (Brand ya no usa brand-primary,
  que no contrastaba sobre los pastel). Link: 600 → 700 → 800.

- 1.9.0 (cambio visual): limpieza de variables de color en Figma.
  - Escala Primary nueva (500 = #5BA6AC) y un solo paso de la escala por
    rol en todos los tonos: marca 500, sólido 600, texto 800, tinte 50,
    suave 100, borde 300.
  - Las variables de chip se renombraron por variante:
    `chip-<tono>-<filled|filled-soft|outline-soft|outline|ghost>-<bg|border|text|icon>`,
    con `-hover` y `-active`. Los nombres viejos (`chip-<tono>-bg`,
    `-text`, `-border`, `-transparent-bg`) ya no existen. Equivalencias:
    bg → `filled-soft-bg`, transparent-bg → `outline-soft-bg`,
    border → `filled-soft-border`, text → `outline-text`.
  - Se borraron 56 variables sin uso (por ejemplo `brand-secondary*`,
    `badge-*`, `border-strong`, `text-link`, `progress-success` y similares,
    y los `*-text` de los botones de feedback).
  - `tokens.brand`, `text`, `chips`, `icon`, etc. ahora salen de las
    variables, así que cambian con la escala nueva.
  - AAChip lee la variable exacta de cada variante y estado (Default,
    Hover, Active). Disabled usa grises neutros. Badge y Dot usan las
    mismas variables.
  - En Figma se sumaron: Field Label (1269:618); File Uploader con
    Status=Error y Loading (el círculo del spinner mantiene el fondo de
    marca y el error lleva ícono, como el Helper Text); Text Field con
    `Has Prefix`, `Has Top Label` y `Multiline`; Menu con `Has Account`,
    `Has Brand Icon` y `Has Status`; ejemplos de contenido largo en Modal,
    Toast (persistente y título en dos líneas), Accordion y Autocomplete.

- 1.8.6: variables `bg-transparent` (antes `bg-transparent-clear`) y
  `bg-transparent-clear-primary / -secondary / -tertiary` (blanco al 10 /
  80 / 90 %); `bg-transparent-dark-primary` pasa al 10 %. Toggle con círculo
  de hover. Button Tertiary inverse: texto blanco, hover blanco 10 %, active
  blanco 90 % con texto teal. Icon Button Ghost inverse: ícono blanco con el
  mismo hover/active.
- 1.8.5: Quantity Stepper con `error` pasa los botones a Icon Button Error
  Soft y el `helperText` lleva ícono. Helper Text con 2 px entre ícono y
  texto. Lista del Autocomplete con padding 12 y fondo surface-level1;
  su label flotante en 10/14 Bold. Button `color="inverse"`: texto teal
  (brand-primary) en vez de blanco, Ghost con fondo background-surface.
  AAStatusChip: las variantes rellenas también llevan borde.
- 1.8.4: textos de cuerpo de Review Card, Modal y Questions Card (mobile)
  en 12/18 y Questions Card desktop en 14/20, como los estilos Body/Small y
  Body/Medium corregidos en Figma. `tokens.dims` actualizado a las
  variables actuales (Text Field, Toast, Card, Avatar, Badge, Accordion,
  Modal).

## 1.8.0

Cambios visuales de la 1.8.0 (Figma del 18/10/2026):

- Placeholder de Text Field y Autocomplete en gris (`text-tertiary`).
- Botón Primary de Brand: desde la 1.8.3 vuelve a `button-primary-bg` =
  primary-400 (hover primary-600, active primary-900), como el master.
- Link de Brand con `brand-primary` / `-hover` / `-active`.
- Texto de chips e íconos warning en orange-700; alertas de error y éxito
  con fondo oscuro en modo dark.
- Quantity Stepper: el número es gris en reposo y negro al presionar.
- Amount Summary Card: padding 16 en mobile y desktop.
- Tooltip: texto 10/16 (alto 28).
- Icon Button Brand: Ghost con ícono `icon-action-primary`; la versión
  `inverse` ahora es ícono teal con borde `button-outline-hover`.
- Checkbox, Radio y filas de Table: hover `button-outline-active`.
- Tab (1.8.2): la pestaña activa va en Bold.
