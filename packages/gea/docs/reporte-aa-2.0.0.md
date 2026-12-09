# Reporte para AA: @mmejiasv/aa-design-system 2.0.0

**Para:** Tecnología y Producto de Alquiler Argentina
**De:** Marco Mejías Verdejo (design system)
**Fecha:** 2026-11-28
**Versión actual:** 1.29.0 · **Próxima:** 2.0.0 (MAJOR)

## Por qué escribimos

La versión 2.0.0 del design system (publicada el 2026-12-07) cambia cómo
se ven algunos componentes **sin que las aplicaciones toquen su código**.
Según la política de versionado (VERSIONADO.md §4), un cambio así es MAJOR
y les tenemos que avisar. Esta vez salió como estable antes de recibir su
respuesta, por decisión del equipo del DS, igual que la 1.29.0. Como es
MAJOR, ninguna aplicación la recibe sola: con `^1.x` en el `package.json`
se quedan en 1.29.x hasta que actualicen a propósito.

Además, les informamos que la **1.29.0** (2026-11-27) salió como estable sin
la validación previa de los componentes nuevos: familia Data, Tree View,
Time Picker, Speed Dial, Split Button y otros. El detalle está en
CHANGELOG.md. Si tienen observaciones sobre esos componentes, las sumamos a
esta entrega.

## Qué cambia

**Todo texto visible del design system mide al menos 12 px, con 16 px de
interlínea.** Hasta ahora había textos de 8 a 11 px (badges, labels de
campos, tooltips, textos de ayuda) que cuestan leer, sobre todo en mobile.
WCAG no fija un mínimo, pero 12 px es el piso habitual. Se aplica igual en
el código y en Figma.

| Componente | Antes | Después |
|---|---|---|
| Badge (alto S / M / L) | 16 / 20 / 24 | 20 / 24 / 28 |
| Badge (texto S / M / L) | 8 / 10 / 12 | 12 / 12 / 14 |
| Label flotante de Text Field, Autocomplete y Quantity Stepper | 10 px | 12 px |
| Text Field, Autocomplete y Button en tamaño Small | 10 px | 12 px |
| Texto de ayuda, Tooltip, Caption S, Overline, contador de notificaciones | 10–11 px | 12 px |
| Días del calendario en mobile | 10 px | 12 px |
| Spinner con porcentaje | 3–7 px, adentro del anillo | 12 px, al costado (ocupa más ancho) |

Lo que **no** cambia:
- **API:** no hay props renombradas ni eliminadas.
- **Contenedores:** Accordion (52 / 56), List Item y Search Result Card
  (192 en desktop) mantienen su alto. Para eso, sus badges bajan un tamaño.
- **Tipografía (familia y pesos), comportamiento y teclado.** Los colores
  solo cambian en los estados de error y en los pasos numerados (abajo).

**Estados de error más claros y parejos.** Antes cada componente marcaba
el error a su manera. Ahora todos los contenedores en error usan el mismo
fondo rojo claro, y todos los campos el mismo borde rojo. Se aplica igual en
el código y en Figma.

| Componente | Antes | Después |
|---|---|---|
| Selectable Card, File Uploader, Photo Album, List Item y Location Map Field (sin mapa) en error | fondo blanco o gris, solo el borde en rojo | fondo rojo claro (`alert-error-bg`), igual que File Uploader Item, Toast y Accordion |
| Borde de error de Text Field, Autocomplete, campos de MUI y Location Map Field | rojo #E53935 (claro) | rojo oscuro (#B71C1C en claro, #F08080 en oscuro; `button-outline-error-border`), igual que el ícono de error. Llega al contraste mínimo de 3:1 en todos los fondos (antes 2.4:1) |

En la misma versión también hay correcciones compatibles: aire parejo en los
desplegables, el header desktop en anchos chicos, áreas táctiles de 24 × 24 y
un mini gráfico opcional en la Amount Summary Card. Están en CHANGELOG.md.

**Pasos numerados más legibles.** En el stepper numerado (y en la pantalla
de éxito que lo usa), el paso hecho muestra un check en lugar del número, sobre el verde más
oscuro del botón principal, y
el número de los pasos pendientes se ve en gris oscuro. Antes esos números
tenían un contraste de 2.8:1 y 1.84:1, por debajo del mínimo de 4.5:1. La API
no cambia.

## También en esta entrega: ilustraciones y hoja inferior

`AAIllustration` es un componente nuevo: 8 escenas para estados vacíos,
confirmaciones, errores y bienvenidas (en Figma, página Illustration). Usa
las ilustraciones Humaaans de Pablo Stanley, de dominio público (CC0), con
el color de marca del DS, y se adapta al modo oscuro. No cambia nada de lo
que ya existe: solo aparece donde alguien lo agregue. Cada escena se
descarga recién cuando se muestra, así que no suma peso a las pantallas que
no la usan. El estado vacío (`AAEmptyState`) puede mostrar una de estas
escenas en lugar del ícono, si se le pasa `illustration`.

La hoja inferior mobile (`AABottomSheet`) ahora también sirve para contenido
libre, como un formulario corto (en Figma, componente "Bottom Sheet" en la
página Context Menu). Suma dos opciones, `padded` y `fixed`, que no cambian
nada si no se usan. Además, si el contenido no entra en la pantalla, ahora
hace scroll en lugar de salirse.

## Dónde puede impactar

- Badges dentro de filas o cajas de alto fijo hechas en la aplicación (no en
  el DS): pueden crecer 4 px o recortarse.
- Campos `variant="secondary"` o `"tertiary"` (el label flota arriba, afuera de la caja):
  ocupan 2 px más.
- Spinners con porcentaje en espacios muy angostos.
- Pantallas con esos componentes en error: el fondo pasa a rojo claro y el
  borde de los campos, a un rojo más oscuro.
- Capturas de pantalla o tests visuales de las aplicaciones: van a mostrar
  diferencias.

## Cómo migrar

1. Instalar la 2.0.0 en una rama: `npm i @mmejiasv/aa-design-system@2`.
2. Revisar las pantallas con badges, spinners con porcentaje y campos
   secondary o tertiary.
3. Si un badge tiene que conservar su medida dentro de una fila de alto fijo,
   bajarlo un tamaño: `size="large"` pasa a `"medium"`, que mide lo mismo que
   el Large anterior.
4. Si una aplicación necesita el aspecto anterior por ahora, puede quedarse
   en 1.29.x: no se le aplica ningún cambio.

## Qué necesitamos de ustedes

- Que nos confirmen que recibieron el aviso y si coordinan la actualización
  con alguna aplicación en particular.
- Observaciones sobre los componentes nuevos de la 1.29.0, si las hay.
- Validación de Tecnología o Producto para `AAIllustration` y para la hoja
  inferior con contenido libre (`AABottomSheet`), lo nuevo de esta entrega
  (ver "También en esta entrega"). Salieron en la 2.0.0 sin esa
  validación; si piden cambios, los sumamos en una versión siguiente.

Registramos su respuesta en CHANGELOG.md.
