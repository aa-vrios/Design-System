import React from "react";
import { Box, Button, CircularProgress, Tooltip } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { AAToast } from "../Toast/Toast";
import { SHADOW } from "../Marketing/Marketing";
import { AAIconButton } from "../IconButton/IconButton";
import { AAStateIcon } from "../../lib/StateIcon";

export const STR = {
  cancel: { es: "Cancelar", en: "Cancel" },
  back: { es: "Anterior", en: "Back" },
  next: { es: "Siguiente", en: "Next" },
  loading: { es: "Cargando", en: "Loading" },
};

// Form Footer — página "Form Footer" del Figma (master 1433:78,
// 2026-10-26). Pie fijo de formulario:
//   Fondo background-surface, sombra Shadow/Bar Bottom. Padding 16 arriba y
//   abajo; 24 a los lados en desktop y 16 en mobile. Gap 12 entre el aviso
//   y los botones.
//   Izquierda: Button Tertiary neutral (Cancelar). Derecha: Secondary
//   (Anterior) y Primary (Siguiente), gap 8. Large en desktop, Medium en
//   mobile.
//   Aviso opcional (Has Notice): el Toast del DS en tono error o warning, a
//   ancho completo, sin sombra ni cierre.
// startActions (1.28.4, pedido de Gandalf): acciones extra a la izquierda,
// después de Cancelar (ej. "¿Dudas?" con ícono, "Guardar y salir").
// [{ key, label, icon, activeIcon, onClick, ariaLabel, disabled }]. Desktop:
// Button Ghost Brand (con el ícono adelante). Mobile: las que tienen ícono
// pasan a Icon Button Ghost Brand con tooltip (el label es el nombre) para
// que entren; las que no, Button Ghost Medium.
// position: "fixed" (default) lo pega al borde inferior de la ventana;
// "static" lo deja en el flujo (Storybook, maquetas). "inline" (1.28.5): los
// mismos botones al final del contenido, sin barra (sin fondo, sombra ni
// padding), al ancho de su contenedor; para pantallas que no scrollean,
// donde el pie fijo aleja la acción del contenido. Va como <div>, no como
// <footer>, para no sumar un landmark dentro de la página.
export const AAFormFooter = ({
  onCancel, onBack, onNext,
  cancelLabel, backLabel, nextLabel,
  backDisabled = false, nextDisabled = false, nextLoading = false,
  // hasNext=false oculta "Siguiente" (ej. pantalla de vista previa con solo
  // Cancelar y Anterior). Figma: Has Next.
  hasNext = true,
  notice, // { tone: "error" | "warning", title, text }
  startActions = [],
  breakpoint = "desktop",
  position = "fixed",
  sx,
}) => {
  const { t } = useLocale();
  const mobile = breakpoint === "mobile";
  const size = mobile ? "medium" : "large";
  const V = tokens.v;
  const inline = position === "inline";
  return (
    <Box
      component={inline ? "div" : "footer"}
      data-position={position}
      sx={[inline ? {
        position: "static", width: "100%", display: "flex", flexDirection: "column", gap: "12px", boxSizing: "border-box",
      } : {
        position, left: 0, right: 0, bottom: 0, zIndex: 1100,
        background: V["background-surface"], boxShadow: SHADOW.barBottom,
        p: mobile ? "16px" : "16px 24px", display: "flex", flexDirection: "column", gap: "12px", boxSizing: "border-box",
      }, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      {notice && (
        <AAToast tone={notice.tone ?? "error"} size="small" title={notice.title} hasCloseButton={false} autoDismissMs={null} width="100%" wrapTitle sx={{ boxShadow: "none" }}>
          {notice.text}
        </AAToast>
      )}
      {/* Si no entra todo en una fila (mobile con startActions), Anterior y
          Siguiente bajan a una segunda línea alineada a la derecha. */}
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", "& .MuiButton-root": { whiteSpace: "nowrap" } }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0 }}>
          {onCancel && <Button variant="outlined" color="neutral" size={size} onClick={onCancel}>{cancelLabel ?? t(STR.cancel)}</Button>}
          {startActions.map((a, i) => (mobile && a.icon ? (
            <Tooltip key={a.key ?? a.label ?? i} title={a.label} disableInteractive>
              <Box component="span" aria-label={null} aria-labelledby={null} sx={{ display: "inline-flex" }}>
                <AAIconButton size={size} variant="ghost" tone="brand" icon={a.icon} activeIcon={a.activeIcon}
                  aria-label={a.ariaLabel ?? a.label} onClick={a.onClick} disabled={a.disabled} />
              </Box>
            </Tooltip>
          ) : (
            <Button key={a.key ?? a.label ?? i} variant="text" color="primary" size={size} onClick={a.onClick} disabled={a.disabled}
              aria-label={a.ariaLabel} startIcon={a.icon ? <AAStateIcon icon={a.icon} activeIcon={a.activeIcon} /> : undefined}>
              {a.label}
            </Button>
          )))}
        </Box>
        <Box sx={{ display: "flex", gap: "8px", ml: "auto" }}>
          {onBack && <Button variant="secondary" color="primary" size={size} onClick={onBack} disabled={backDisabled}>{backLabel ?? t(STR.back)}</Button>}
          {hasNext && (
          <Button
              variant="contained" color="primary" size={size} onClick={onNext}
              disabled={nextDisabled || nextLoading} aria-busy={nextLoading || undefined}
              startIcon={nextLoading ? <CircularProgress size={16} color="inherit" aria-label={t(STR.loading)} /> : undefined}
            >
              {nextLabel ?? t(STR.next)}
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  );
};
