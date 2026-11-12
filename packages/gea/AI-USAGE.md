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
5. **Copy en español neutro**, nunca voseo (“Ingresa”, no “Ingresá”;
   “Selecciona una opción”, no “Seleccioná”). Aplica a botones, labels,
   placeholders, tooltips, aria-labels y mensajes de error.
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
<AAProvider mode="auto" locale="es">
  <App />
</AAProvider>
```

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
| `AAIconButton` | 14:655 | `icon`, `size`, `tone` (brand…), `variant`, `inverse`, `aria-label` |
| `AAFab` | 36:171 | Botón flotante. `icon`, `size`, `variant`, `onClick`, `aria-label` |
| `AAButtonBar` | 20:1736 | Barra inferior: `items` [{key, label, icon, iconSelected, onClick, disabled}], `value`/`defaultValue`, `onChange`, `width` ("100%"), `aria-label` |
| `AACheckbox` / `AARadio` / `AASwitch` | 120:186 · 224:4662 | MUI con el tema. Checkbox/Radio: `size="medium"` = 20px (default), `size="large"` = 24px, como el master |
| `AATooltip` | 498:2844 | MUI con el tema |
| `AATextField` | 171:76 | `variant`, `size`, `label`, `labelPlacement` ("floating" = master, "top" = label siempre visible arriba), `placeholder`, `required`, `error`, `helperText`, floating: en reposo y vacío el placeholder es el label (con asterisco si es required); con foco o valor el label sube y adentro queda `placeholder` (el ejemplo) sin repetir el asterisco. `onFocus`/`onBlur`/`onChange` propios se encadenan con los del componente (no hace falta escuchar el foco en un contenedor). `helperTone` (info, error, warning, success, neutral: ícono en icon-tertiary y texto text-secondary, para ayudas que no son un estado; con `disabled` el helper pasa solo a tono disabled), `leadingIcon`, `width`, `multiline` + `rows`/`maxRows` (textarea que crece), `prefix` (texto fijo antes del valor) |
| `AAAutocomplete` | 1452:859 | Igual que TextField (incluye `labelPlacement` y el placeholder que hace de label; el Input Label también queda arriba con una opción elegida). `onChange`/`onInputChange` propios se encadenan + `options`, `optionIndicator`, `getOptionIcon`, `wrapOptions` (opciones en varias líneas). Respeta `getOptionLabel` en la lista, el campo y los tags: con opciones que son objetos sin `label` (ej. `display_name` de un geocoding) pasá `getOptionLabel` y no agregues `label` a mano |
| `AASearchBar` / `AANewSearch` | 888:7036 | Barra de búsqueda / buscador de alojamientos (`breakpoint`, `onSearch`) |
| `AASelectableCard` | 1025:2392 | `label`, `labelSize` ("large" = 16/24 Bold, ej. planes), `checked` (fondo `button-outline-hover` + borde `brand-primary`), `onChange`, `control` (checkbox/radio), `surface` (fondo blanco con borde), `error` + `errorText`, `id`, `width` (default 360, el del master: en mobile pasá `"100%"`), `children` (contenido libre). Radio de 16. Para elegir uno entre varios, `control="radio"` con el mismo `name` dentro de un contenedor `role="radiogroup"` |
| `AAChipGroup` | 1438:8931 | Elegir una o varias opciones con chips (sin elegir: Outline Soft; elegido: Filled con check). `options` ([{value, label, disabled}]), `value` (string, o array con `multiple`), `onChange`, `multiple`, `size` (small, medium, large, xlarge = 44 de alto para mobile), `tone`, `error` + `errorText`, `disabled`, `aria-label`/`aria-labelledby`. Único = radiogroup con flechas; múltiple = group de checkbox. No armar filtros o selecciones con AAChip suelto |
| `AAHelperText` | 170:168 | Texto de ayuda suelto (debajo de un grupo propio): `tone` (info, error, warning, success, neutral, disabled), `size` (medium 12/16, small 10/14; el Text Field y el Autocomplete Small usan small solos), `children`, `id` (para `aria-describedby`) |
| `AAQuantityStepper` | 1014:657 | `size` (small/medium/large/extraLarge, default large: mismo alto que AATextField del mismo tamaño, 32/40/52/60; usar el mismo `size` que los campos de la fila), `value`/`defaultValue`, `onChange`, `min`, `max`, `label`, `showLabel`, `helperTone` (neutral default; info, warning, success como AATextField), `labelPosition` ("top"/"start"/"floating": label flotante sobre el borde, como Text Field, para alinearlo en una fila con Text Fields), `required`, `error`, `helperText`, `id`, `fullWidth`. En el mínimo (value === min) el "−" pasa a Icon Button Soft deshabilitado (Figma: Min Reached=Yes) |
| `AASlider` | 817:3590 | `value`/`defaultValue`, `onChange`, `min`, `max`, `step`, `breakpoint` |
| `AAFileUploader` | 995:7323 | `accept`, `multiple`, `onFiles`, `title`, `helper`, `loading`, `error`, `errorText`, `width`, `aria-label`, `id` |
| `AAAvailabilityCalendar` | 143:7905 | Disponibilidad del mes: `month`, `today`, `getDayStatus(date)` → day/free/busy/locked, `value`/`onChange`, `breakpoint` (desktop/mobile). Pasados y hoy se marcan solos |
| `AARangeCalendar` | 758:8609 | Entrada/salida: `month`, `value` ({start, end}), `onChange`, `isDateDisabled(date)` (default: días pasados), `breakpoint` |
| `AACalendarDay` | 143:7878 | Celda suelta: `day`, `status`, `selected`, `onClick` |
| `AAMenuOption` / `AAContextMenu` / `AABottomSheet` | 149:10392 | Menú ARIA real: `AAContextMenu` (role menu, ↑↓/Inicio/Fin, `onClose` con Escape, `autoFocus` al abrir en un Popover); `AAMenuOption` (`label`, `icon`, `onClick`, `withCheckbox`/`withRadio` + `checked`, `badge`, `hasSubmenu`); `AABottomSheet` (`open`, `onClose`, `title`, `menu` si el contenido son opciones) |
| `AAAccordion` | 19:1082 | `title`, `badge`, `status` (default/info/warning/error), `icon`, `onClean`, `defaultExpanded`, `breakpoint` (mobile = master, desktop = fila de 24), `wrapTitle` (título en varias líneas) |
| `AAAvatar` / `AAAvatarListItem` | 22:1152 | Avatar e ítem de lista con avatar |
| `AABadge` | 16:2836 | `tone` (incluye "disabled"), `variant`, `size`, `icon`, `dot`, `sx` |
| `AAChip` | 16:1899 | `tone`, `variant`, `size` (small, medium, large, xlarge), `label`, `icon`, `dot`, `avatar`. Seleccionable: `clickable` + `onClick`, sin seleccionar `outlineSoft`, seleccionado `solid` con `icon={<CheckRounded />}` (hover/pressed ya resueltos en el DS; no agregar estilos propios) |
| `AAStatusChip` | 139:2642 | Estado de reserva: `status` (ver `AA_STATUS_SPEC`), `size` ("medium" 32 = default, "small" 28) |
| `AADot` | 24:1244 | `size` (small 4, medium 8), `tone` (primary, secondary, success, error, warning, info, violet, teal, maroon, disabled), `style` (full, soft, outlineSoft, outline) |
| `AARating` | 44:230 | `Rating` de MUI, `size` (xs/sm/md/lg) |
| `AARatingSummary` | 44:2173 | `value` (promedio como número: `4.9`; el componente lo muestra con el decimal del idioma, "4,9"), `totalReviews` |
| `AAReviewCard` | 46:1044 | `name`, `supportingText`, `avatarPhoto`, `rating`, `photo`, texto como children, `width` (296 por default; "100%" en grillas y carruseles), `sx` |
| `AATable` | 925:5286 | `title`, `columns`, `rows`, `searchKeys`, `selectable`, `rowActions`, `hasPagination`, `pageSize` |
| `AAReservationsCard` / `AAAmountSummaryCard` / `AAQuestionsCard` | 139:2589 | Cards de reserva, resumen de montos y preguntas |
| `AASyncBadge` | 139:2671 | Badge de sincronización: `brand` ("Alquiler Argentina", "Booking", "Airbnb", "Dev") |
| `AAToast` | 313:4242 | `tone`, `size`, `title`, cuerpo como children, CTAs (`primaryCtaLabel`/`onPrimaryCta`, `secondaryCtaLabel`/`onSecondaryCta`), `onClose`, `autoDismissMs` (`null` = persistente), `closeOnCta` (false = el CTA no cierra el aviso), `icon` (propio), `wrapTitle`, `width` ("100%" para avisos en pantalla), `sx`, `open` (controlado: al pasar a false corre la salida animada y después llama a `onClose`; usarlo para cerrar un aviso por otra acción sin que desaparezca de golpe). Toast flotante con "Deshacer": `placement="bottom"` (fijo abajo y centrado), `bottomOffset` (px; en mobile, el alto de la barra inferior + 16), `actionLabel` + `onAction` (se cierra solo a los 5s; el tiempo se pausa con foco o puntero encima). **Flotante: `placement="top"` es el default recomendado** (centrado, debajo del header sticky; `topOffset` por defecto 92 desktop / 76 mobile; zIndex 1200, debajo de los modales); `placement="bottom"` (+ `bottomOffset`) solo si arriba tapa algo crítico. `enterDelay` (ms) para avisos al cargar la página. Entrada fade + 16 px (complex + emphasized), salida con standard; sin movimiento con reducir movimiento. **Reglas de cierre:** sin acción 5 s; con `actionLabel` ("Deshacer") 5 s con pausa por foco o puntero; con CTA (`primaryCtaLabel`/`secondaryCtaLabel`/`ctaLabel`) o aviso contextual sin cierre automático y siempre con X (timer solo con `autoDismissMs` ≥ 30000); `tone="error"` nunca se cierra solo. Avisos contextuales: además de la X, cerrarlos cuando la persona hace la acción alternativa (ej. empieza a completar el formulario), con `open={false}` para que salga con animación (ejemplo en Storybook: Toast → "Aviso contextual que se cierra al empezar a completar un formulario") |
| `AACarousel` | 1463:1415 | Carril horizontal de cards de cualquier tipo (los children: AAReviewCard, AAFeatureCard, AAPlanCard…). `breakpoint` (mobile: padding 16, gap 12, cada card de `itemWidth` 290 y la siguiente asoma; desktop: gap 24, `perView` cards por vista y flechas), `autoPlay` (default true: avanza solo cada `interval` 5000 ms y vuelve al inicio; se pausa con puntero o foco, con el botón de pausa o al navegar a mano, y no arranca con prefers-reduced-motion), `hasPagination`, `hasArrows`, `onChange(index)`, `aria-label` (obligatorio). Los puntos marcan la card visible. No armar carriles con overflow y Dots a mano |
| `AAReveal` | Motion | Entrada al aparecer en pantalla (una vez): fade + subida. `delay` (ms, para escalonar hermanos), `distance` (16), `duration` y `easing` (por defecto `--motion-duration-complex` y `--motion-easing-emphasized`), `component`, `sx`. Con reducir movimiento aparece directo |
| `AACountUp` | Motion | Cuenta desde 0 hasta el número de un texto con formato del idioma ("+90 mil", "$86.000", "4,9 ★", "19.658"), con ease-out al entrar en pantalla. `value`, `duration` (1200), `delay`. El valor final queda para lectores; el conteo es aria-hidden. En AAStatCard/AAStatGroup usar la prop `animated` |
| `AAWordReveal` | Motion | Texto que entra palabra por palabra (fade + 0,4 em, `step` 60 ms). Va adentro del título: `<h2><AAWordReveal>Texto</AAWordReveal></h2>`. `delay`, `step`. Texto completo para lectores |
| `aaZoomSx` | Motion | Zoom lento de una foto (1,06 → 1 en `--motion-duration-zoom`): `<Box component="img" sx={aaZoomSx} />` dentro de un contenedor con overflow hidden. También `useAAInView()` y `useAAReducedMotion()` |
| `AAAuthModal` | Auth Modal (Modal) | Modal de ingreso y registro (no armar uno propio). `open`, `onClose` (X, fondo y Escape; no cierra mientras hay un envío pendiente), `breakpoint` (desktop/mobile/auto: campos y botones Large o Medium), `view`/`defaultView`/`onViewChange` (login, signup-welcome, signup, google-phone, forgot-password, forgot-password-sent, reset-password, verify), `tab`/`defaultTab`/`onTabChange`, `initialValues` {email, phone, name}, callbacks que devuelven Promise: `onLogin({user, password})`, `onSignup({name, phone, email, termsAccepted, password?})` (puede devolver {needsVerification}), `onGoogle()` → {needsPhone}, `onGooglePhone(phone)`, `onForgotPassword(user)`, `onResetPassword({password})`, `onVerify(code)`, `onResend()`. Si la promesa falla con un Error, su `message` se muestra en el toast (o uno genérico); `{silent: true}` no muestra nada (ej. Google cancelado sin aviso). `validate(view, values)` pisa los errores por defecto (usuario email o teléfono 10–13 dígitos, nombre, teléfono ≥10, email opcional válido, código de 6, contraseña nueva ≥8 y repetida). `serverError` {view, title?, message, action?: "login" \| {label, onClick}, retryAfter? (segundos: bloquea el envío con cuenta regresiva)}. `texts` (todos los textos; defaults neutros), `welcome` {title, subtitle, benefits, cta} + `showWelcome`, `footerNote` (texto o {vista: texto}), `termsLabel` ("Acepto los {0} y la {1}."), `termsLinks` [{label, href}], `requireTerms`, `requireVerification` + `verifyDestination` + `resendSeconds` (30), `hasGoogle`, `signupPassword`. Incluye: mostrar/ocultar contraseña, aviso de Bloq Mayús, aviso automático sin conexión, foco en el primer error, código con one-time-code que se envía solo al completar 6 dígitos, usuario normalizado (email en minúsculas, teléfono solo dígitos) |
| `AAEmptyState` | 1438:27 | Estado vacío: `icon` (componente MUI), `title`, `description`, `action` (un AAButton: Medium en inline, Large en page), `variant` (inline: dentro de una card o sección; page: pantalla completa, 560 de ancho), `tone` (círculo del ícono), `titleComponent` (default h2). No armar estados vacíos a mano |
| `AAModal` / `AAModalCard` | 985:411 | `open`, `onClose`, `headerTitle`, `bodyTitle` (`null` = sin título), `primaryLabel`, `secondaryLabel`, `onPrimary`, `primaryColor`, `breakpoint` (no se adapta solo: en mobile pasá `"mobile"`), `scroll` ("paper" = el cuerpo scrollea con header y botones fijos; "body" = scrollea la página), `width`, contenido como children |
| `AAProgressBar` | 454:454 | Barra de progreso |
| `AASpinner` | 364:2058 | Spinner |
| `AATab` / `AATabs` | 18:888 | `AATabs`: `items` ([{label, disabled}]), `value`, `onChange`, `size`, `onRemove`, `fullWidth` |
| `AAPagination` / `AATablePagination` / `AAPaginationBar` | 936:8014 | Paginación simple / de tabla / contenedor |
| `AAHeader` (+ `AANotificationButton`, `AAMenuButton`, `AABackButton`) | 19:2981 | `breakpoint` ("mobile" 64px / "desktop" 76px / "auto"), `design` (new/current/commercial), `sticky`, `label`, `navItems` [{label, href/to/onClick, hasSubmenu}], `primaryAction`/`secondaryAction` {label, icon, href/to/onClick}, `actions` (en desktop reemplaza solo el CTA principal, ej. el usuario logueado junto a "Publicar"; en mobile Commercial va junto al menú), `logoHref`/`onLogoClick`, `onMenu`, `menuOpen`, `onNotifications`, `unreadNotifications`, `linkComponent` (Link de react-router). **No armar un header propio.** |
| `AAMenu` / `AAMobileMenu` | 140:3330 | Panel lateral real: `navItems` [{key, label, icon, iconSelected, href/to/onClick, badge, children}], `value`/`defaultValue`, `onSelect`, `primaryAction`, `footerActions` (o `false`), `showAccount` (false = sin bloque de cuenta), `accountStatus` (reemplaza "Google Conectado"), `name`, `email`, `avatarPhoto`, `showGoogle`, `height` (la lista hace scroll), `linkComponent`, `size`. `AAMobileMenu`: el menú mobile real en un Drawer (`open`, `onClose`, `topOffset` = alto del header, `anchor`, `width` + los props de AAMenu) |
| `AAFooter` (+ `AAStoreBadge`, `AASocialIcon`) | 943:1600 | `breakpoint` ("auto" disponible), `columns` [{title, links:[{label, href/to/onClick}]}], `social` [{brand, href}] o `false`, `stores` {googlePlay, appStore} o `false`, `socialTitle`, `downloadTitle`, `copyright`, `showLegalLogos`, `linkComponent`. Los textos se pisan por props (ej. voseo del proyecto). Al pie, la franja legal: `links` (legales) y `companyInfo` (©, razón social, CUIT, domicilio; strings unidos con " · ", sin cortes). **`variant="minimal"`**: footer legal para páginas de conversión (Logotype, `links` legales, `companyInfo` [strings unidos con " · ", sin cortes], logos legales, `showLegalLogos`, `linkComponent`, `breakpoint`). **`AASocialIcon`**: `brand`, `size`, `mono` (un color: currentColor o `color`). **`AALegalLogos`**: logos Data Fiscal (32) y PDP (24) sin copiar los PNG (`size="large"` = 40; `cace` opcional) |
| `AAIsotype` / `AAWordmark` / `AALogotype` | 19:1743 | Logo: `height`, `color`, `orientation` |
| `AAScrollTrack` | 193:8080 | Scrollbar del DS |
| `AAFieldLabel` | 1269:618 | Título de campo o grupo de campos (estilo del label "top"): `htmlFor` o `id` (para `aria-labelledby` del grupo), `required`, `action` (ej. "Escribir con IA"), `description`. Usarlo en vez de armar labels propios |
| `AASocialLoginButton` | 1309:9190 | Botón "Continuar con Google" según la guía de marca de Google (colores fijos en claro y oscuro, logo G a color). `provider` ("google"), `size` (medium, large), `fullWidth`, `onClick`, `children` (texto propio). No armar este botón con AAButton y colores propios |
| `AACheckItem` / `AACheckList` | 1359:15 | Ítem de lista con check (check_circle 20 + Body/Medium). `tone` (primary, secondary). AACheckList recibe `items` (textos) y arma una `ul`. No armar listas con check a mano |
| `AAStatCard` | 1360:18 | Dato destacado: número + descripción. `value`, `label`, `layout` (card: apilado con borde; inline: en línea), `size` (medium: número H3 y padding 24, para grillas de tarjetas angostas; large: número H2 y padding 28), `align` ("start" default; "center" centra número y texto, ej. grillas de datos) |
| `AAStatGroup` | 1360:63 | Datos de una zona: encabezado con ícono de ubicación + 3 Stat Card Inline. `header`, `stats` ([{value, label}]), `direction` (vertical: tarjeta; horizontal: tira con divisores), `align` ("start" o "center", se pasa a cada Stat Card) |
| `AAFeatureCard` | 1361:48 | Tarjeta de beneficio o de paso. `type` (icon, iconCircle, step), `variant` (outline, elevated, onBrand: sobre fondo de marca), `layout` (vertical, horizontal; solo step), `tone` (primary, secondary; círculo del ícono), `icon` (componente de ícono MUI), `number`, `title`, `description`. Step en `elevated` u `outline`: círculo chip-primary-filled-bg con número text-inverse (On Brand sigue con inverse-bg) |
| `AAPlanCard` | 1362:167 | Tarjeta de plan: nombre, subtítulo, divisor, "Incluye:" y Check Items, más un botón opcional. `name`, `subtitle`, `includesLabel`, `items`, `price` ({amount, period, note}: precio T h3 + período), `featured` (borde de marca + Badge arriba), `badgeLabel`, `badgeTone`, `badgeVariant`, `badgeIcon`, `variant` (outline, elevated), `checkTone`, `action` (ej. `<AAButton fullWidth>`). Seleccionable: `selectable`, `checked` (fondo `button-outline-hover` + borde `brand-primary` de 2), `onChange(checked, e)`, `inputName` (el `name` del radio: el mismo en todo el grupo), `value`, `disabled`; agrupar las tarjetas en un contenedor `role="radiogroup"` con `aria-label`. En una fila de planes, darles `sx={{ height: "100%" }}` (grilla) y el `action` queda al pie en todas, aunque tengan distinta cantidad de ítems |
| `AAInfoBanner` | 1367:129 | Aviso destacado dentro de una sección (fondo suave, borde de marca): `media` opcional (logo o imagen, va directo sin caja: ej. `<AAGoogleLogo height={48} />` en horizontal, 28 en vertical), `badge` (texto), `badgeTone`, `badgeVariant`, `badgeIcon`, `title`, `description`, `layout` (horizontal en desktop, vertical en mobile). No armar callouts a mano |
| `AABreadcrumb` | 1470:9092 | Ruta de navegación: `items` ([{label, href, to, onClick, icon}]; con `linkComponent` (Link del router) y `to` navega sin recargar, como AAFooter; la última es la página actual, con `aria-current="page"`), `size` (small: 12/16 gap 4; medium: 14/20 gap 8), `collapsed` ("auto" por defecto: con más de `maxItems` (4) migas resume las intermedias en "…", que al tocarlo despliega la ruta; true fuerza el colapso, ej. mobile), `linkComponent` (ej. el Link del router), `aria-label`. No armar breadcrumbs con links y "/" a mano |
| `AAStepper` | 1432:8058 | Barra de pasos de un formulario largo: `steps` ([{label}]), `current` (índice), `progress` (0–100 del paso actual), `summary` (true = "Paso 2 de 3 · 55% — Nombre"; o un texto propio), `breakpoint` (desktop: todos los nombres; mobile: solo el del paso actual, hasta 2 líneas), `aria-label` |
| `AAFormFooter` | 1433:78 | Pie fijo de formulario: Cancelar (Tertiary neutral) a la izquierda, Anterior y Siguiente a la derecha. `onCancel`, `onBack`, `onNext` (sin `onCancel`/`onBack` no se muestran), `cancelLabel`, `backLabel`, `nextLabel`, `backDisabled`, `nextDisabled`, `nextLoading`, `hasNext` (false oculta Siguiente), `notice` ({tone: error/warning, title, text}), `breakpoint` (desktop: botones Large; mobile: Medium y márgenes 16), `position` (fixed por default; static para maquetas). Dejar espacio abajo en la página para que no tape contenido |
| `AADivider` | 1438:37 | Línea divisoria `border-subtle`: `label` opcional (texto en el medio, ej. "o"), `tone` (subtle, default) |
| `AALink` | — | `Link` de MUI con el tema: `button-primary-hover` (700) en reposo y `button-primary-active` (800) en hover/active, siempre subrayado, foco visible. Usarlo para links de texto en vez de `<a>` con colores propios |
| `AABrandIcon` | 412:142 | Logos a color: `brand` (google/booking/airbnb), `size` (default 12), `decorative` |
| `AAGoogleLogo` | 1370:7867 | Logos de Google para menciones tipo "aparece en Google": `type` (logotype: wordmark; g: isotipo G 2025 en degradado), `color` (fullColor sobre fondo claro, white sobre fondo oscuro o de marca), `height` (default 32, escala proporcional), `decorative`. No recolorear ni deformar |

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
- En Figma el borde de 1 px es interior, así que el código descuenta ese
  píxel del padding. Por eso las medidas coinciden con el master.
- Desde la 1.8.0 las variables de tamaño de Figma (Badge, Toast, Text
  Field, Avatar, Accordion, Card, Modal) coinciden con los masters. Si
  igual un número de `tokens.dims` no coincide con lo que ves, manda el
  componente.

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
- 1.8.4: textos de cuerpo de Review Card, Modal y Questions Card (mobile)
  en 12/18 y Questions Card desktop en 14/20, como los estilos Body/Small y
  Body/Medium corregidos en Figma. `tokens.dims` actualizado a las
  variables actuales (Text Field, Toast, Card, Avatar, Badge, Accordion,
  Modal).
- 1.8.5: Quantity Stepper con `error` pasa los botones a Icon Button Error
  Soft y el `helperText` lleva ícono. Helper Text con 2 px entre ícono y
  texto. Lista del Autocomplete con padding 12 y fondo surface-level1;
  su label flotante en 10/14 Bold. Button `color="inverse"`: texto teal
  (brand-primary) en vez de blanco, Ghost con fondo background-surface.
  AAStatusChip: las variantes rellenas también llevan borde.
- 1.8.6: variables `bg-transparent` (antes `bg-transparent-clear`) y
  `bg-transparent-clear-primary / -secondary / -tertiary` (blanco al 10 /
  80 / 90 %); `bg-transparent-dark-primary` pasa al 10 %. Toggle con círculo
  de hover. Button Tertiary inverse: texto blanco, hover blanco 10 %, active
  blanco 90 % con texto teal. Icon Button Ghost inverse: ícono blanco con el
  mismo hover/active.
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

- 1.9.1 (cambio visual): Button e Icon Button usan la misma escalera de
  color en los 5 tonos. Secondary: fondo 100 → 100 con borde 300 → 200
  con borde 300. Soft: 50 → 100 → 200. Tertiary: borde 200 → fondo 50 y
  borde 300 → fondo 200 y borde 300. Ghost: transparente → 50 → 100. El
  texto y el ícono van en el 800 del tono (Brand ya no usa brand-primary,
  que no contrastaba sobre los pastel). Link: 600 → 700 → 800.

- 1.10.0 (cambio visual, revisión completa de Figma):
  - Progress: el relleno de Success / Warning / Error pasa al 600 del tono
    (`icon-*`), igual que Brand. Antes usaba el borde 300.
  - Toast Brand: fondo 50 (`button-ghost-hover`), como los demás tonos.
  - Tab: texto 12/12, 14/16 y 16/20 según el tamaño (antes 12 en los tres).
  - Chip Ghost: fondo `chip-*-ghost-bg-hover` / `-active` al interactuar.
  - En Figma, las propiedades se llaman igual en todos los componentes:
    `Is Disabled` (Yes = deshabilitado), `State` para el estado de
    interacción e `Inverse Color`.

- 1.11.0:
  - Contraste: el texto y los íconos de AATab, el título de AAAccordion
    (estado Default) y los ítems de AAMenu pasan al 800 de Primary
    (`button-outline-text`). Antes usaban brand 500, que no llegaba a 4,5:1.
  - AAButton `color="neutral"`: tono gris con la misma escalera que los
    demás (texto 800, fondos 100 / 200 / 300, Primary sólido 700 → 800 → 900).
  - AASocialLoginButton nuevo (login con Google).
  - AmountSummaryCard: con `width` propio (por ejemplo "100%") ya no fija un
    ancho mínimo de 195 px; dos cards por fila entran en 320 px.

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

- 1.13.0: AAQuantityStepper suma `labelPosition="floating"` (master
  "Has Input Label"): el Input Label del Text Field apoyado sobre el borde,
  con asterisco de obligatorio y los estados de foco, error y deshabilitado.
  Usarlo en vez de armar un stepper con dos Icon Button.

- 1.14.0: piezas de landing nuevas (página "Marketing" del Figma):
  AACheckItem / AACheckList, AAStatCard, AAStatGroup, AAFeatureCard y
  AAPlanCard, más los estilos de sombra Shadow/Card y Shadow/Card Raised.
  Usarlas en vez de armar a mano listas con check, tarjetas de datos, de
  beneficios, de pasos o de planes.

- 1.15.0: AAInfoBanner nuevo (Figma "Info Banner") y estilos de sombra para
  barras fijas: Shadow/Bar Top (0 4 12, 12 %) y Shadow/Bar Bottom (0 -4 12,
  12 %). En código, todas las sombras de marketing están en `AA_SHADOWS`
  (`card`, `raised`, `barTop`, `barBottom`).

- 1.16.0: AAGoogleLogo nuevo (Figma "Google Logo", página Apple & Google
  badges), con el SVG oficial de Google. Va en la caja `media` de
  AAInfoBanner cuando se menciona Google.

- 1.17.0: AAGoogleLogo suma `type="g"` (isotipo G 2025, con los colores
  en degradado; White es la silueta en blanco). En
  Figma el set Google Logo tiene ahora Type=Logotype/G × Color. Para íconos
  chicos junto a texto (12–24 px) sigue AABrandIcon.
  AASocialIcon: LinkedIn (In-Bug actual, #0A66C2) y YouTube (ícono 2024,
  #FF0033) pasan a SVG oficiales; antes eran PNG.

- 1.17.1: en Figma, el Info Banner trae un Google Logo dentro de Media,
  intercambiable con la propiedad "Media Logo". En código va como
  `media={<AAGoogleLogo height={48} />}`.

- 1.17.2: los componentes de Marketing (Check Item, Stat Card, Stat Group,
  Feature Card, Plan Card, Info Banner) traen lorem ipsum como texto por
  defecto en Figma y en las historias. El contenido real va siempre como
  override en el diseño o como prop en el código, nunca en el componente.

- 1.17.3: los textos de Badge y Chip van en mayúscula inicial ("Incluido en
  todos los planes"), nunca todo en mayúsculas. AAPlanCard ya no pasa
  `badgeLabel` a mayúsculas: se muestra tal cual llega.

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

- 1.18.1: AAInfoBanner muestra `media` directo, sin la caja blanca (Figma:
  Info Banner sin "Has Media"; el Google Logo va a 48 en horizontal y 28 en
  vertical). Variables nuevas `Menu/menu-option-indent` (36) y
  `Search/search-field-overlap` (-1): ya no queda ninguna medida sin
  variable en el DS.

- 1.18.2: Text Field, Autocomplete (también su panel de opciones) y
  Quantity Stepper usan el radio de su tamaño: Small `radius-xs` 4, Medium
  `radius-sm` 6, Large `radius-md` 8 y Extra Large `radius-lg` 12. Las
  esquinas que van en 0 (bordes inferiores de Secondary/Tertiary) siguen en 0.

- 1.18.3: Quantity Stepper con radio Small `radius-sm` 6, Medium 6, Large
  `radius-md` 8 y Extra Large 8 (ajuste de Marco). Autocomplete Small con
  íconos de 12. Text Field Extra Large con ícono de 32, como el master.

- 1.18.4: estilos de sombra nuevos en Figma: Shadow/Thumb (Slider y
  Toggle), Shadow/Menu (panel del Autocomplete y Context Menu),
  Shadow/Floating (Floating Button), Shadow/Toast y Shadow/Modal. Todos los
  componentes tienen descripción en Figma (para qué sirve y nombre en
  código). Auditoría del DS: 0 textos sin estilo, 0 colores, bordes, sombras
  o medidas sin variable o estilo.
  Header Commercial desktop: "Iniciar Sesión" es Primary (contained).
  Text Field multilínea con alto mínimo 60 / 64 / 96 / 96 según el tamaño.
  Accordion: en cada estado, los íconos del encabezado usan el mismo color
  que el título.

- 1.18.5: Stat Card Medium con número H3 (28) y padding `padding-xl` 24;
  Large sigue con H2 (32) y padding 28. Medium es para grillas de tarjetas
  angostas, así los números no se cortan.
- 1.18.5 (cont.): Button, Icon Button y Social Login Button usan el radio
  de su tamaño, igual que los campos: Small 4, Medium 6, Large 8, Extra
  Large 12 (`button-radius-sm/md/lg/xl`, alias de `radius-xs/sm/md/lg`). El
  Floating Button sigue redondo.
  Secondary (Button e Icon Button): borde de 1px (`border-width-sm`,
  `button-outline-*-border`) en Hover y Active.

- 1.19.0: componentes nuevos `AAStepper`, `AAFormFooter`, `AAEmptyState`,
  `AAChipGroup`, `AADivider`, `AAHelperText` y `AALink`. Toast flotante
  abajo con "Deshacer" (`placement`, `bottomOffset`, `actionLabel`,
  `onAction`; se pausa con foco o hover). Plan Card seleccionable
  (`selectable`, `checked`, `onChange`, `inputName`, `value`). Selectable
  Card cerrado en Figma: radio 16, hover `button-outline-hover`, marcado con
  borde `brand-primary`. Text Field: `helperTone="neutral"`. Tokens de
  motion (`AA_MOTION`, CSS vars `--motion-*`) con `prefers-reduced-motion`.
  Link (MuiLink) con colores de marca 700 → 800 y subrayado.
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
- 0.1.1 (`@alquiler-argentina/gea`; las 1.x de abajo son la numeración del
  repo original): el Storybook de referencia pasa a ser
  https://aa-dev.gitlab.io/demiurgo/gea/ (GitLab Pages) en vez de Vercel.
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

## Lo que el DS todavía no trae

- Nada pendiente por ahora. Si falta algo, avisá al usuario para sumarlo al DS.
