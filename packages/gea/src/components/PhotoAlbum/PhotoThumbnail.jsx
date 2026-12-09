import React, { useId, useLayoutEffect, useRef, useState } from "react";
import { Box, Checkbox, Popover, Tooltip, Typography } from "@mui/material";
import {
  ImageOutlined, BrokenImageOutlined, DeleteOutlined, ChevronLeft, ChevronRight,
  StarBorder, Star, Refresh, MoreVert, WarningAmberOutlined,
} from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AAIconButton } from "../IconButton/IconButton";
import { AABadge } from "../Badge/Badge";
import { AASpinner } from "../Spinner/Spinner";
import { Card as ContextMenu, OptionRow } from "../Select/Select";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { slots } from "../../lib/muiCompat";

export const STR = {
  cover: { es: "Portada", en: "Cover" },
  photo: { es: "Foto", en: "Photo" },
  error: { es: "Archivo inválido", en: "Invalid file" },
  warning: { es: "Revisa esta foto", en: "Check this photo" },
  uploading: { es: "Subiendo foto", en: "Uploading photo" },
  select: { es: "Seleccionar foto", en: "Select photo" },
  remove: { es: "Quitar foto", en: "Remove photo" },
  moveBefore: { es: "Mover antes", en: "Move before" },
  moveAfter: { es: "Mover después", en: "Move after" },
  setCover: { es: "Usar como portada", en: "Use as cover" },
  isCover: { es: "Es la portada", en: "Current cover" },
  replace: { es: "Cambiar foto", en: "Replace photo" },
  more: { es: "Más acciones", en: "More actions" },
};

// Photo Thumbnail — set 1664:234 de la página "Photo Album" (1664:4), leído
// 2026-11-06: Size (Large 160 desktop, Medium 96 mobile: 3 por fila) × State (Default,
// Hover, Selected, Dragging, Uploading, Error, Disabled) + Is Cover.
//   Cuadrada, radius-md (8), fondo background-subtle; la foto llena todo
//   (object-fit cover). Sin foto: ícono image 32 en icon-tertiary centrado.
//   Badge "Portada": Small Filled Primary, a 8 del borde abajo a la izquierda.
//   Hover / foco adentro (en pantallas táctiles siempre): scrim
//   background-scrim, Checkbox base 40 × 40 arriba a la izquierda, Quitar
//   arriba a la derecha a 6 y, en Large, la fila Mover antes · Usar como
//   portada · Cambiar · Mover después (gap 4) centrada a 8 del borde de abajo;
//   en Medium, "Más acciones" abajo a la derecha a 6, que abre un menú con el
//   resto. Los Icon Button son Small Tertiary Inverse (borde inverse-border).
//   El badge se oculta mientras se ven las acciones, como en el master.
//   Selected: borde 2px action-primary por dentro + checkbox marcado.
//   Dragging: borde 2px action-primary + Shadow/Floating (0 2 4 #00000040).
//   Hover / Selected: detrás del checkbox, un fondo background-surface de
//   22 × 22 (radius 4, a 9 del borde) para que se lea sobre el scrim y la foto.
//   Uploading: velo background-surface al 85 % (se lee la foto debajo) +
//   Spinner Large (24) centrado.
//   Error: borde 2px alert-error-border, fondo alert-error-bg, broken_image
//   24 icon-error y texto Caption/Medium/SemiBold alert-error-text (Large:
//   una línea de 96 con elipsis; Medium: hasta 2 líneas de 76, centradas;
//   el bloque va 6,5 por debajo del centro), Quitar Ghost Error.
//   Disabled: opacity 0,4, sin acciones.
//   Warning (1.28.5, Has Warning): avisa sin bloquear (foto vertical, oscura,
//   poca resolución). Borde 2px button-outline-warning-border, círculo de 20
//   chip-warning-filled-bg con warning_amber 14 chip-warning-filled-icon
//   arriba a la derecha a 8, y tooltip con el texto. Las acciones siguen; al
//   verse, el ícono se corre a la izquierda de Quitar. Error manda sobre
//   warning; Selected y Dragging mandan sobre su borde.
// El borde va en una capa encima de la foto: así nada se corre 2px al
// seleccionar (en el master las capas tampoco se mueven).
export const SIZES = { large: 160, medium: 96 };
// featured (1.28.4, portada destacada del álbum): ocupa 2 × 2 celdas de la
// grilla (Large 160 + 12 + 160 = 332; Medium 96 + 8 + 96 = 200) y lleva
// borde brand-primary de 2. Selección, arrastre y error mandan sobre ese borde.
export const FEATURED = { large: 332, medium: 200 };
const SHADOW_FLOATING = "0 2px 4px rgba(0, 0, 0, 0.25)";
const ALL_ACTIONS = ["select", "remove", "moveBefore", "setCover", "replace", "moveAfter"];

// Icon Button con tooltip. El span recibe el ref que necesita el Tooltip;
// aria-label/labelledby en null para que el Tooltip no se los ponga al span
// (el nombre ya lo tiene el botón).
const Action = ({ title, ...props }) => (
  <Tooltip title={title} disableInteractive>
    <Box component="span" aria-label={null} aria-labelledby={null} sx={{ display: "inline-flex" }}>
      <AAIconButton size={"small"} aria-label={title} {...props} />
    </Box>
  </Tooltip>
);

export const AAPhotoThumbnail = ({
  src,
  alt = "",
  // "large" (160), "medium" (96) o "auto": sale de `breakpoint`.
  size = "auto",
  breakpoint = "desktop",
  cover = false,
  featured = false,
  coverLabel,
  selected = false,
  onSelectChange,
  onReplace,
  onRemove,
  onMoveBefore,
  onMoveAfter,
  onSetCover,
  canMoveBefore = true,
  canMoveAfter = true,
  actions = ALL_ACTIONS,
  labels = {},
  loading = false,
  error = false,
  errorText,
  warning = false,
  warningText,
  disabled = false,
  draggable = false,
  dragging: draggingProp = false,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDragLeave,
  onDrop,
  forceState,
  id,
}) => {
  const tx = useTextSize(); // comfortable (1.28.7): texto mínimo 14/20.
  const v = tokens.v;
  const { t: tr } = useLocale();
  const sz = size === "large" || size === "medium" ? size : breakpoint === "mobile" ? "medium" : "large";
  const px = featured ? FEATURED[sz] : SIZES[sz];
  const isLarge = sz === "large";
  const [dragSelf, setDragSelf] = useState(false);
  const dragging = draggingProp || dragSelf || forceState === "dragging";
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [broken, setBroken] = useState(false);
  const [lastSrc, setLastSrc] = useState(src);
  if (src !== lastSrc) { setLastSrc(src); setBroken(false); }
  const errId = useId();
  const warnId = useId();
  const errRef = useRef(null);
  const [errCut, setErrCut] = useState(false);

  const L = (key) => labels[key] ?? tr(STR[key]);
  const has = (key) => actions.includes(key);
  const busy = loading && !error;
  const interactive = !disabled && !busy && !error && !dragging;
  const errorMsg = errorText ?? tr(STR.error);
  const showWarning = warning && !error && !busy;
  const warningMsg = warningText ?? tr(STR.warning);
  const coverText = coverLabel ?? tr(STR.cover);
  const groupLabel = labels.group ?? [alt || tr(STR.photo), cover ? coverText : null].filter(Boolean).join(", ");

  useLayoutEffect(() => {
    const el = errRef.current;
    setErrCut(Boolean(el) && (el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight));
  }, [errorMsg, error, sz]);

  const showBadge = cover && !busy && !error;
  const ring = error ? v["alert-error-border"] : (selected || dragging) ? v["action-primary"] : showWarning ? v["button-outline-warning-border"] : featured ? v["brand-primary"] : null;
  // Acciones visibles: hover real, foco adentro, forceState="hover" o
  // pantalla táctil (sin hover).
  const reveal = {
    "& [data-reveal]": { opacity: 1, pointerEvents: "auto" },
    "& [data-cover-badge]": { opacity: 0 },
    ...(actions.includes("remove") && { "& [data-warning-icon]": { top: 10, right: 38 } }),
  };
  const close = () => setMenuAnchor(null);
  const run = (fn) => () => { close(); fn?.(); };

  return (
    <Box
      id={id}
      role="group"
      aria-label={groupLabel}
      aria-busy={busy || undefined}
      aria-disabled={disabled || undefined}
      aria-describedby={error ? errId : showWarning ? warnId : undefined}
      data-warning={showWarning || undefined}
      data-state={disabled ? "disabled" : error ? "error" : busy ? "uploading" : dragging ? "dragging" : selected ? "selected" : forceState ?? "default"}
      draggable={draggable && !disabled ? true : undefined}
      onDragStart={(e) => { if (!draggable || disabled) return; setDragSelf(true); onDragStart?.(e); }}
      onDragEnd={(e) => { setDragSelf(false); onDragEnd?.(e); }}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      sx={{
        position: "relative", width: px, height: px, flexShrink: 0, boxSizing: "border-box",
        borderRadius: `${tokens.radius.md}px`, overflow: "hidden",
        background: v["background-subtle"],
        opacity: disabled ? 0.4 : 1,
        boxShadow: dragging ? SHADOW_FLOATING : "none",
        cursor: draggable && !disabled ? (dragging ? "grabbing" : "grab") : "default",
        transition: "box-shadow 150ms ease",
        "@media (prefers-reduced-motion: reduce)": { transition: "none", "& *": { transition: "none !important" } },
        ...(interactive && {
          "&:hover, &:focus-within": reveal,
          "@media (hover: none)": reveal,
          ...(forceState === "hover" && reveal),
        }),
      }}
    >
      {src && !broken && !error ? (
        <Box component="img" src={src} alt="" draggable={false} onError={() => setBroken(true)}
          sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      ) : !error && !busy && (
        <ImageOutlined aria-hidden sx={{ position: "absolute", top: (px - 32) / 2, left: (px - 32) / 2, fontSize: 32, color: v["icon-tertiary"] }} />
      )}

      {/* Scrim: siempre en Uploading; con las acciones, solo cuando se ven. */}
      {(busy || interactive) && (
        <Box aria-hidden {...(busy ? {} : { "data-reveal": true })}
          sx={{ position: "absolute", inset: 0, background: v[busy ? "background-surface" : "background-scrim"], opacity: busy ? 0.85 : 0, transition: "opacity 150ms ease" }} />
      )}
      {error && <Box aria-hidden sx={{ position: "absolute", inset: 0, background: v["alert-error-bg"] }} />}

      {busy && (
        <Box role="status" aria-label={L("uploading")} sx={{ position: "absolute", top: (px - 24) / 2, left: (px - 24) / 2, display: "flex" }}>
          <AASpinner size={"lg"} />
        </Box>
      )}

      {error && (
        <Box sx={{ position: "absolute", inset: 0, pt: "13px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px" }}>
          <BrokenImageOutlined aria-hidden sx={{ fontSize: 24, color: v["icon-error"] }} />
          <Tooltip title={errCut ? errorMsg : ""} disableInteractive>
            <Typography ref={errRef} id={errId} component="span"
              sx={{
                width: isLarge ? 96 : 76, ...tx(12, 16), fontWeight: 600, letterSpacing: "0.3px", color: v["alert-error-text"], textAlign: "center", overflow: "hidden",
                ...(isLarge ? { whiteSpace: "nowrap", textOverflow: "ellipsis" } : { display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflowWrap: "anywhere" }),
              }}>
              {errorMsg}
            </Typography>
          </Tooltip>
        </Box>
      )}

      {showBadge && (
        <Box data-cover-badge sx={{ position: "absolute", left: 8, bottom: 8, display: "flex", transition: "opacity 150ms ease" }}>
          <AABadge size={"small"} variant="solid" tone="primary">{coverText}</AABadge>
        </Box>
      )}

      {/* Borde de Selected / Dragging / Error, por dentro y encima de la foto. */}
      {ring && <Box aria-hidden sx={{ position: "absolute", inset: 0, borderRadius: "inherit", border: `2px solid ${ring}`, pointerEvents: "none" }} />}

      {showWarning && (
        <Tooltip title={warningMsg} disableInteractive>
          {/* El foco va en el span (los SVG de MUI son aria-hidden); su
              aria-label es también la descripción del grupo. */}
          <Box
            component="span"
            data-warning-icon
            id={warnId}
            tabIndex={0}
            role="img"
            aria-label={warningMsg}
            sx={{
              position: "absolute", top: 8, right: 8, width: 20, height: 20, borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center", cursor: "help",
              background: v["chip-warning-filled-bg"], color: v["chip-warning-filled-icon"],
              transition: "top 150ms ease, right 150ms ease",
              "&:focus-visible": { outline: `2px solid ${v["action-primary"]}`, outlineOffset: "2px" },
            }}
          >
            <WarningAmberOutlined aria-hidden sx={{ fontSize: 14 }} />
          </Box>
        </Tooltip>
      )}

      {/* Checkbox: visible con hover o seleccionado. */}
      {!disabled && !busy && !error && has("select") && (
        <Box {...(selected ? {} : { "data-reveal": true })}
          sx={{ position: "absolute", top: 0, left: 0, opacity: selected ? 1 : 0, pointerEvents: selected ? "auto" : "none", transition: "opacity 150ms ease" }}>
          <Box aria-hidden sx={{ position: "absolute", top: 9, left: 9, width: 22, height: 22, borderRadius: "4px", background: v["background-surface"] }} />
          <Checkbox
            checked={selected}
            onChange={(e) => onSelectChange?.(e.target.checked)}
            {...slots({ input: { "aria-label": labels.select ?? tr(STR.select) } }, { input: "inputProps" })}
            sx={{ p: "10px", borderRadius: 0, position: "relative" }}
          />
        </Box>
      )}

      {error && has("remove") && (
        <Box sx={{ position: "absolute", top: 6, right: 6 }}>
          <Action title={L("remove")} variant="ghost" tone="error" icon={DeleteOutlined} onClick={onRemove} />
        </Box>
      )}

      {interactive && (
        <>
          {has("remove") && (
            <Box data-reveal sx={{ position: "absolute", top: 6, right: 6, opacity: 0, pointerEvents: "none", transition: "opacity 150ms ease" }}>
              <Action title={L("remove")} variant="tertiary" inverse icon={DeleteOutlined} onClick={onRemove} />
            </Box>
          )}
          {isLarge ? (
            <Box data-reveal sx={{ position: "absolute", left: 0, right: 0, bottom: 8, display: "flex", justifyContent: "center", gap: "4px", opacity: 0, pointerEvents: "none", transition: "opacity 150ms ease" }}>
              {has("moveBefore") && <Action title={L("moveBefore")} variant="tertiary" inverse icon={ChevronLeft} disabled={!canMoveBefore} onClick={onMoveBefore} />}
              {has("setCover") && <Action title={L(cover ? "isCover" : "setCover")} variant="tertiary" inverse icon={cover ? Star : StarBorder} activeIcon={Star} onClick={cover ? undefined : onSetCover} />}
              {has("replace") && <Action title={L("replace")} variant="tertiary" inverse icon={Refresh} onClick={onReplace} />}
              {has("moveAfter") && <Action title={L("moveAfter")} variant="tertiary" inverse icon={ChevronRight} disabled={!canMoveAfter} onClick={onMoveAfter} />}
            </Box>
          ) : ["moveBefore", "setCover", "replace", "moveAfter"].some(has) && (
            <Box data-reveal sx={{ position: "absolute", right: 6, bottom: 6, opacity: menuAnchor ? 1 : 0, pointerEvents: menuAnchor ? "auto" : "none", transition: "opacity 150ms ease" }}>
              <Action title={L("more")} variant="tertiary" inverse icon={MoreVert} onClick={(e) => setMenuAnchor(e.currentTarget)} />
            </Box>
          )}
        </>
      )}

      <Popover
        open={Boolean(menuAnchor)}
        anchorEl={menuAnchor}
        onClose={close}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{ paper: { sx: { background: "transparent", boxShadow: "none", mt: "4px" } } }}
      >
        {/* autoFocus del menú (no del DOM): al abrirlo, el foco va al primer
            ítem, como pide el patrón ARIA de menú. */}
        {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
        <ContextMenu width={200} autoFocus onClose={close} aria-label={L("more")}>
          {has("replace") && <OptionRow icon={Refresh} label={L("replace")} onClick={run(onReplace)} />}
          {has("moveBefore") && canMoveBefore && <OptionRow icon={ChevronLeft} label={L("moveBefore")} onClick={run(onMoveBefore)} />}
          {has("moveAfter") && canMoveAfter && <OptionRow icon={ChevronRight} label={L("moveAfter")} onClick={run(onMoveAfter)} />}
          {has("setCover") && !cover && <OptionRow icon={StarBorder} label={L("setCover")} onClick={run(onSetCover)} />}
        </ContextMenu>
      </Popover>
    </Box>
  );
};
