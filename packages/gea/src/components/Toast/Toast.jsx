import React from "react";
import { Stack, Typography, Button, Box, IconButton, useMediaQuery } from "@mui/material";
import { WarningAmber, ErrorOutlineOutlined, Check, InfoOutlined, HelpOutlineOutlined, Close } from "@mui/icons-material";
import { useState, useEffect, useRef } from "react";
import { varTokens as tokens } from "../../theme";
import { Isotype } from "../Logo/Logo";
import { useLocale } from "../../i18n/LocaleContext";
import { useComfortable } from "../../lib/Density";

export const STR = {
  newMessageTitle: { es: "Nuevo mensaje", en: "New message" },
  newMessageBody: { es: "Sofía te escribió sobre la Cabaña del Bosque.", en: "Sofía messaged you about Cabaña del Bosque." },
  replyLater: { es: "Responder más tarde", en: "Reply later" },
  understood: { es: "Entendido", en: "Got it" },
  bookingRemovedBody: { es: "La reserva se quitó de tu calendario.", en: "The booking was removed from your calendar." },
  placeholderBody: { es: "Este es un texto de marcador de posición para el toast. Reemplace este texto.", en: "This is placeholder text for the toast. Replace this text." },
  couldNotCancel: { es: "No se pudo cancelar", en: "Couldn't cancel" },
  retry: { es: "Reintentar", en: "Retry" },
  cancelError: { es: "Hubo un error al cancelar la reserva. Este toast no se cierra solo.", en: "There was an error cancelling the booking. This toast won't close on its own." },
  bookingRemoved: { es: "Reserva eliminada", en: "Booking removed" },
  undo: { es: "Deshacer", en: "Undo" },
  removedFromList: { es: "La reserva fue eliminada de tu lista.", en: "The booking was removed from your list." },
  changesSaved: { es: "Cambios guardados", en: "Changes saved" },
  view: { es: "Ver", en: "View" },
  newVersion: { es: "Nueva versión disponible", en: "New version available" },
  update: { es: "Actualizar", en: "Update" },
  presets: {
    es: {
      success: { title: "Reserva confirmada", body: "Tu reserva fue procesada correctamente." },
      info:    { title: "Nuevo mensaje", body: "Tienes una consulta nueva de un huésped." },
      warning: { title: "Vence pronto", body: "Esta solicitud vence en menos de 2 horas." },
      error:   { title: "No se pudo guardar", body: "Revisa tu conexión e intenta de nuevo." },
      neutral: { title: "Aviso", body: "Hay una actualización disponible para tu perfil." },
    },
    en: {
      success: { title: "Booking confirmed", body: "Your booking was processed successfully." },
      info:    { title: "New message", body: "You have a new inquiry from a guest." },
      warning: { title: "Expiring soon", body: "This request expires in less than 2 hours." },
      error:   { title: "Couldn't save", body: "Check your connection and try again." },
      neutral: { title: "Notice", body: "There's an update available for your profile." },
    },
  },
  liveDemoIntro: {
    es: <>Los toasts <b>sin CTA</b> se cierran solos a los 5s. Los que tienen{" "}<b>CTA</b> ("Deshacer") se quedan en pantalla hasta que hagas click en la acción o en la X — nunca se cierran solos.</>,
    en: <>Toasts <b>without a CTA</b> close on their own after 5s. Those with a{" "}<b>CTA</b> ("Undo") stay on screen until you click the action or the X — they never close on their own.</>,
  },
  autoSuffix: { es: "(auto)", en: "(auto)" },
  closeNotification: { es: "Cerrar notificación", en: "Close notification" },
  withCtaNoAutoClose: { es: "Con CTA (no se cierra solo)", en: "With CTA (doesn't auto-close)" },
};

// Toast — verificado vía Figma API (nodo 313:4242, 12 variantes: 6 tonos ×
// Medium/Small — "brand" faltaba). Dos correcciones sobre la versión anterior:
//   1. El ícono de Success es un check simple ("check"), no un círculo con
//      check adentro — la versión anterior usaba CheckCircleOutlineOutlined.
//   2. El fondo usa el tono "soft" semántico sólido (ej. warning.soft
//      #fff4e5), NO el softBg de chips (que lleva alpha, #fff4e5cc) — visto
//      al comparar el hex real del fill contra ambos candidatos. El BORDE sí
//      es el de chips (ej. chips.warning.border #ffcc80), que es distinto
//      del border semántico plano (tokens.warning.border sería #ffa726,
//      no matchea) — cada toast mezcla dos grupos de tokens distintos.
// Slot oculto "Button" (CTA) — encontrado como capa `visible:false`, en
// realidad son DOS instancias ocultas en cada una de las 10 variantes: una
// en la fila del título (al lado del botón de cerrar) y otra debajo del
// cuerpo de texto. El botón del CTA (alto 20, fs14/fw700, subrayado, main→
// hover→active por tono) es EXACTAMENTE el "Button" `variant="link"` que ya
// existe en el DS (ver theme.js, MuiButton) — mismos números, así que en vez
// de reimplementarlo lo reusa directo en vez de un Typography clickeable
// suelto. El contenedor no tiene alto fijo en ningún lado: crece con el
// contenido solo (sin CTA/sin cuerpo/con ambos, el alto sale del layout).
//   Con cuerpo de texto → el CTA va ABAJO del cuerpo (footer).
//   Sin cuerpo de texto → el CTA va al lado del botón de cerrar, en la
//   misma fila que el título (slot alternativo, confirmado por el usuario).
// `bodyColor`: los 4 tonos semánticos (warning/error/success/info) NO
// redefinen su fondo "soft" para dark mode (mismo límite ya documentado en
// tokensDark.js — "se completan con los valores light") — el fondo queda
// SIEMPRE pastel claro sin importar el tema. Si el cuerpo de texto usara
// `tokens.text.primary` (que sí es reactivo: blanco en dark), quedaría casi
// invisible sobre ese fondo claro en dark mode — bug real, confirmado
// visualmente. Por eso el cuerpo va en un gris oscuro FIJO para esos 4
// tonos. Neutral es la excepción: su fondo SÍ es `background.default`
// (reactivo, se oscurece de verdad en dark mode), así que ahí el cuerpo
// tiene que seguir siendo reactivo (`text.primary`) para mantenerse legible.
// `btnColor`: el color que entiende el prop `color` de MUI Button —
// warning/error/success/info matchean 1:1 con el tono del toast. "neutral"
// no es un color registrado en la paleta (el Button de este DS solo tiene
// primary/error/warning/success/info) así que ese CTA no le pasa `color` y
// en cambio se sobreescribe a mano vía `sx` con el mismo text.disabled que
// ya usaba antes.
export const TONES = {
  // "brand" — 6to tono real (nodo 313:4242, verificado vía API), faltaba
  // por completo. bg/border/color siguen el mismo patrón que los otros 4
  // tonos semánticos, sobre la escala brand en vez de una escala de feedback.
  // El ícono NO es un genérico (antes un Circle relleno de @mui/icons-
  // material, inventado): el master nestea una instancia real de "AA -
  // Isotype" — se renderiza aparte más abajo (`tone === "brand"`), Icon
  // queda sin usar acá pero se mantiene por consistencia de forma con el
  // resto de TONES.
  // Bindings del master (2026-10-16): fondo button-ghost-*-hover, borde
  // chip-*-border, título e ícono chip-*-text, cuerpo text-primary. En dark
  // el toast se oscurece (antes quedaba con los colores light fijos).
  brand:   { bg: tokens.v["button-ghost-hover"], border: tokens.brand.outline,          color: tokens.chips.primary.text, bodyColor: tokens.text.primary, btnColor: "primary", Icon: null },
  warning: { bg: tokens.warning.btnGhostHover, border: tokens.chips.warning.border, color: tokens.chips.warning.text, bodyColor: tokens.text.primary, btnColor: "warning", Icon: WarningAmber },
  error:   { bg: tokens.error.btnGhostHover,   border: tokens.chips.error.border,   color: tokens.chips.error.text,   bodyColor: tokens.text.primary, btnColor: "error",   Icon: ErrorOutlineOutlined },
  success: { bg: tokens.success.btnGhostHover, border: tokens.chips.success.border, color: tokens.chips.success.text, bodyColor: tokens.text.primary, btnColor: "success", Icon: Check },
  info:    { bg: tokens.info.btnGhostHover,    border: tokens.chips.info.border,    color: tokens.chips.info.text,    bodyColor: tokens.text.primary, btnColor: "info",    Icon: InfoOutlined },
  // Neutral es el único tono donde el CTA usa un color distinto (más apagado,
  // text.disabled) al de título/ícono/cierre (text.secondary) — verificado,
  // no es un error de extracción: así está en las 10 variantes reales.
  neutral: { bg: tokens.chips.neutral.softBg, border: tokens.chips.neutral.border, color: tokens.text.secondary, bodyColor: tokens.text.primary, ctaColor: tokens.text.disabled, btnColor: null, Icon: HelpOutlineOutlined },
};

// `size`: NO sigue el tamaño del toast — re-verifiqué las propiedades reales
// de la instancia oculta "Button" en el JSON de Figma (`componentProperties`)
// y en las 4 instancias (header + footer, en Toast Medium Y Toast Small) el
// CTA está fijo en `Size=Small`. Había asumido antes que debía acoplarse al
// tamaño del toast (medium↔medium, small↔small) — esa suposición era
// incorrecta, corregido acá con el dato real en vez de una inferencia.
export const ToastCta = ({ tone, label, onClick }) => {
  const t = TONES[tone];
  const isNeutral = t.btnColor === null;
  return (
    <Button
      variant="link"
      size="small"
      color={t.btnColor ?? undefined}
      onClick={onClick}
      sx={{
        flexShrink: 0,
        ...(isNeutral && {
          color: t.ctaColor,
          "&:hover": { background: tokens.background.subtle, color: t.ctaColor },
          "&:active": { background: tokens.action.disabledBg, color: t.ctaColor },
        }),
      }}
    >
      {label}
    </Button>
  );
};

// Medido en el master 313:4242 (2026-10-15). Regla de Marco: el master
// manda sobre las variables Toast/* (360/12/16 y textos 14/13, que no
// coinciden con lo dibujado):
//   ancho 280 · radius 8 · padding 12 · borde 1 · sombra 0 2 2 rgba(0,0,0,.2)
//   Medium: ícono 20, título 12/16 SemiBold, cuerpo 12/16 Regular, gap 12
//   Small:  ícono 16, título 12/16 SemiBold, cuerpo 12/16 Regular, gap 4
//   (2026-10-29: Small subió de 10/14 y 8/12 a 12/16, mínimo legible del DS;
//   sigue más compacto que Medium por el ícono y el gap)
//   cierre: Icon Button Ghost con ícono 16 en ambos tamaños.
export const SIZES = {
  medium: { icon: 20, titleFs: 12, titleLh: 16, bodyFs: 12, bodyLh: 16, rowGap: 12, closeIcon: 16 },
  small:  { icon: 16, titleFs: 12, titleLh: 16, bodyFs: 12, bodyLh: 16, rowGap: 4,  closeIcon: 16 },
};

// Reglas de cierre (2026-10-27, práctica general del DS):
//   · Feedback sin acción ("Guardado"): se cierra solo a los 5 s.
//   · Con "Deshacer" (actionLabel): 5 s por defecto, con pausa por foco o
//     puntero. autoDismissMs lo cambia y null lo deja hasta que se cierra
//     (con X): para personas mayores, null o 15000+ (WCAG 2.2.1).
//   · Con CTA (primaryCtaLabel / secondaryCtaLabel / ctaLabel) o aviso
//     contextual: sin cierre automático y siempre con X. Si un proyecto
//     necesita timer, autoDismissMs de 30000 o más (menos se ignora), con la
//     misma pausa.
//   · tone="error" nunca se cierra solo.
// Toasts flotantes: arriba por defecto (placement="top"), debajo del header
// sticky; "bottom" solo si arriba tapa algo crítico. En mobile abajo
// compiten con el teclado, las barras fijas y los gestos del sistema.
export const AUTO_DISMISS_MS = 5000;
export const MIN_CTA_DISMISS_MS = 30000;
// Entrada: --motion-duration-complex (300) + emphasized; salida:
// --motion-duration-standard (200). Los ms son para el timer de onClose.
export const ENTER_MS = 300;
export const EXIT_MS = 200;

export const AAToast = ({
  tone = "success",
  size = "medium",
  title = "Title",
  children,
  // Slots reales del master (313:4242): "Primary CTA" = Link en la fila
  // del título, junto al cierre; "Secondary CTA" = Link debajo del cuerpo;
  // "Has Close Button" y "Has Body" son booleanos independientes.
  // `ctaLabel` (API anterior) sigue funcionando: sin cuerpo cae en el slot
  // Primary y con cuerpo en el Secondary.
  ctaLabel,
  onCta,
  primaryCtaLabel,
  onPrimaryCta,
  secondaryCtaLabel,
  onSecondaryCta,
  hasCloseButton = true,
  onClose,
  // null (o 0) = persistente: no se cierra solo aunque tenga onClose; la X
  // lo cierra igual. Sin valor se aplican las reglas de cierre de arriba.
  autoDismissMs,
  // Revisión 2026-10-17 (uso real en proyectos):
  icon,              // ícono propio (elemento o componente) en lugar del del tono
  wrapTitle = false, // el título del master es de una línea; true permite varias
  width = 280,       // ancho del master; acepta "100%"
  closeOnCta = true, // false: el CTA solo corre su acción y el aviso queda (solo la X lo cierra)
  // Revisión 2026-10-26 (Gandalf): toast flotante abajo con "Deshacer".
  //   placement="bottom": fijo abajo y centrado (bottomOffset px desde el
  //   borde; en mobile, el alto de la barra inferior + 16).
  //   actionLabel/onAction: acción tipo "Deshacer". A diferencia de ctaLabel,
  //   SÍ se cierra sola a los autoDismissMs (5s), pero el timer se pausa
  //   mientras el toast tiene foco o el puntero encima, para que se pueda
  //   llegar a la acción con teclado.
  //   placement="top" (2026-10-27, default recomendado para flotantes):
  //   fijo arriba y centrado, debajo del header sticky. topOffset por defecto
  //   92 en desktop (76 + 16) y 76 en mobile (64 + 12).
  //   enterDelay (ms): para avisos que aparecen al cargar la página.
  placement = "inline",
  bottomOffset = 24,
  topOffset,
  enterDelay = 0,
  // open (controlado, 2026-10-27): al pasar a false corre la salida animada
  // (--motion-duration-standard) y después llama a onClose. Para cerrar un
  // aviso por otra acción (ej. la persona empieza a completar el formulario)
  // sin que desaparezca de golpe. Sin open, el toast se maneja solo.
  open,
  actionLabel,
  onAction,
  sx,
}) => {
  const { t: tr } = useLocale();
  const t = TONES[tone];
  // comfortable (1.28.7): título 14/20 SemiBold y cuerpo 14/20.
  const comfortable = useComfortable();
  const s0 = SIZES[size] ?? SIZES.medium;
  const s = comfortable ? { ...s0, titleFs: 14, titleLh: 20, bodyFs: 14, bodyLh: 20 } : s0;
  const hasBody = Boolean(children);
  const ctaText = ctaLabel ?? actionLabel;
  const onCtaFn = onCta ?? onAction;
  const primaryLabel = primaryCtaLabel ?? (!hasBody ? ctaText : undefined);
  const secondaryLabel = secondaryCtaLabel ?? (hasBody ? ctaText : undefined);
  // Las acciones tipo "Deshacer" (actionLabel) no bloquean el cierre automático.
  const blocksAutoDismiss = Boolean(primaryCtaLabel || secondaryCtaLabel || ctaLabel);
  const bottom = placement === "bottom";
  const top = placement === "top";
  const floating = top || bottom;
  const wide = useMediaQuery("(min-width:900px)", { noSsr: true });
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)", { noSsr: true });
  const topPx = topOffset ?? (wide ? 92 : 76);
  // Cierre automático según las reglas: error nunca; con CTA solo con un
  // autoDismissMs explícito de 30 s o más; el resto, 5 s por defecto.
  const dismissMs = tone === "error" ? null
    : blocksAutoDismiss ? (autoDismissMs && autoDismissMs >= MIN_CTA_DISMISS_MS ? autoDismissMs : null)
    : autoDismissMs === undefined ? AUTO_DISMISS_MS : autoDismissMs;
  // Con CTA o persistente, siempre con X.
  const showClose = hasCloseButton || (floating && (blocksAutoDismiss || !dismissMs));

  // Entrada: arranca desplazado/invisible y en el siguiente frame (más
  // enterDelay) anima a su posición final. Con reducir movimiento, directo.
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    let raf;
    const go = () => { raf = requestAnimationFrame(() => setEntered(true)); };
    const id = setTimeout(go, reduced ? 0 : enterDelay);
    return () => { clearTimeout(id); cancelAnimationFrame(raf); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Salida: en vez de desmontar de golpe al llamar onClose, primero corre
  // la animación de salida (closingRef evita dispararla 2 veces si, por
  // ej., el usuario clickea la X justo cuando el timer de 5s también
  // dispara) y recién después avisa al padre — así cualquier consumidor que
  // saque el toast de una lista al recibir onClose ve la salida ya jugada,
  // sin tener que manejar la animación él mismo.
  const closingRef = useRef(false);
  const [closing, setClosing] = useState(false);
  const [gone, setGone] = useState(open === false);
  const requestClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    setTimeout(() => { setGone(true); onClose?.(); }, reduced ? 0 : EXIT_MS);
  };
  // Modo controlado: false → salida animada; true otra vez → vuelve a entrar.
  useEffect(() => {
    if (open === false && !gone) requestClose();
    if (open === true && gone) { closingRef.current = false; setClosing(false); setGone(false); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Pausa: con foco adentro o el puntero encima el timer se detiene y, al
  // salir, vuelve a contar desde cero.
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const paused = focused || hovered;
  useEffect(() => {
    if (!onClose || !dismissMs || paused || !entered) return;
    const timer = setTimeout(requestClose, dismissMs);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dismissMs, paused, entered]);

  const visible = entered && !closing;
  // El click en el CTA corre la acción del consumidor (ej. deshacer) Y
  // además cierra el toast con la misma animación de salida que la X — no
  // uno de los dos por separado, un CTA clickeado ya cumplió su propósito.
  const handlePrimary = () => { (onPrimaryCta ?? onCtaFn)?.(); if (closeOnCta) requestClose(); };
  const handleSecondary = () => { (onSecondaryCta ?? onCtaFn)?.(); if (closeOnCta) requestClose(); };

  const CustomIcon = icon && !React.isValidElement(icon) ? icon : null;
  if (gone) return null;
  return (
    <Box
      role={tone === "error" ? "alert" : "status"}
      onFocus={() => setFocused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      sx={[{
        // Flotante: por debajo de los modales (1300).
        ...(bottom && { position: "fixed", left: "50%", bottom: bottomOffset, zIndex: 1200 }),
        ...(top && { position: "fixed", left: "50%", top: topPx, zIndex: 1200 }),
        width, maxWidth: floating ? "calc(100vw - 32px)" : "100%",
        background: t.bg,
        border: `1px solid ${t.border}`,
        borderRadius: "8px",
        padding: "11px", // 12 del master con el borde de 1px interior
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        boxSizing: "border-box",
        boxShadow: "0 2px 2px rgba(0,0,0,0.2)",
        opacity: visible ? 1 : 0,
        // Entrada: arriba baja 16 px; abajo sube 16 px; inline como antes.
        transform: `${floating ? "translateX(-50%) " : ""}${visible ? "translateY(0) scale(1)" : top ? "translateY(-16px)" : bottom ? "translateY(16px)" : "translateY(10px) scale(0.98)"}`,
        transition: closing
          ? "opacity var(--motion-duration-standard, 200ms) var(--motion-easing-standard, ease), transform var(--motion-duration-standard, 200ms) var(--motion-easing-standard, ease)"
          : "opacity var(--motion-duration-complex, 300ms) var(--motion-easing-emphasized, ease), transform var(--motion-duration-complex, 300ms) var(--motion-easing-emphasized, ease)",
        "@media (prefers-reduced-motion: reduce)": { transition: "none", transform: floating ? "translateX(-50%)" : "none" },
      }, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      <Stack direction="row" sx={{ alignItems: "center", gap: "8px", mb: hasBody ? `${s.rowGap}px` : 0 }}>
        <Stack direction="row" sx={{ alignItems: "center", gap: "4px", flex: 1, minWidth: 0 }}>
          {icon ? (
            CustomIcon ? <CustomIcon sx={{ fontSize: s.icon, color: t.color, flexShrink: 0 }} /> : <Box sx={{ display: "inline-flex", flexShrink: 0, "& svg": { fontSize: s.icon } }}>{icon}</Box>
          ) : tone === "brand" ? (
            <Isotype height={s.icon} color="full" />
          ) : (
            <t.Icon sx={{ fontSize: s.icon, color: t.color, flexShrink: 0 }} />
          )}
          <Typography
            sx={{
              fontSize: s.titleFs, lineHeight: `${s.titleLh}px`, fontWeight: 600, color: t.color, letterSpacing: 0.1,
              ...(wrapTitle ? { overflowWrap: "anywhere" } : { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }),
            }}
          >
            {title}
          </Typography>
        </Stack>
        {/* Sin cuerpo de texto, el CTA se muestra acá, al lado de cerrar
            (slot alternativo verificado en el master) — con cuerpo, va
            abajo del texto (footer, más abajo). */}
        {primaryLabel && <ToastCta tone={tone} label={primaryLabel} onClick={handlePrimary} />}
        {/* Antes un <Close onClick> suelto — sin foco de teclado, sin nombre
            accesible, y un target clickeable de apenas 13-16px (el tamaño
            del glyph), bien por debajo del mínimo de 24×24 de WCAG 2.5.8. Un
            IconButton real agranda el área táctil con padding invisible sin
            tocar el tamaño visual del ícono, y suma aria-label + foco.
            A propósito NO es AAIconButton (IconButton.stories.jsx): ese
            componente es un botón cuadrado standalone de 32/40/48px con
            fondo/borde propio por tono×variante — un patrón de Figma
            distinto al de un glyph de cierre inline dentro de una card ya
            coloreada por su propio tono. Forzarlo acá agrandaría el target
            más de lo que el layout ya verificado (padding 16px, fila con
            gap 8px) previó, y no tiene tono "neutral" en su escala. Mismo
            criterio en TextField (ícono de limpiar) y en Foundations/Icons
            (botones de descarga/copia): son glyphs de utilidad inline, no
            instancias del Icon Button del DS. */}
        {showClose && <IconButton
          size="small"
          onClick={requestClose}
          aria-label={tr(STR.closeNotification)}
          sx={{ p: 0.5, flexShrink: 0, color: t.color, "&:hover": { color: t.color, background: "rgba(0,0,0,0.06)" } }}
        >
          <Close sx={{ fontSize: s.closeIcon }} />
        </IconButton>}
      </Stack>
      {hasBody && (
        <Typography sx={{ fontSize: s.bodyFs, lineHeight: `${s.bodyLh}px`, letterSpacing: 0.1, color: t.bodyColor }}>
          {children}
        </Typography>
      )}
      {secondaryLabel && (
        <Box sx={{ mt: `${s.rowGap}px` }}>
          <ToastCta tone={tone} label={secondaryLabel} onClick={handleSecondary} />
        </Box>
      )}
    </Box>
  );
};
