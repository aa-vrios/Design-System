import React from "react";
import { Box, Button, CircularProgress } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { AAToast } from "../Toast/Toast";
import { SHADOW } from "../Marketing/Marketing";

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
// position: "fixed" (default) lo pega al borde inferior de la ventana;
// "static" lo deja en el flujo (Storybook, maquetas).
export const AAFormFooter = ({
  onCancel, onBack, onNext,
  cancelLabel, backLabel, nextLabel,
  backDisabled = false, nextDisabled = false, nextLoading = false,
  // hasNext=false oculta "Siguiente" (ej. pantalla de vista previa con solo
  // Cancelar y Anterior). Figma: Has Next.
  hasNext = true,
  notice, // { tone: "error" | "warning", title, text }
  breakpoint = "desktop",
  position = "fixed",
  sx,
}) => {
  const { t } = useLocale();
  const mobile = breakpoint === "mobile";
  const size = mobile ? "medium" : "large";
  const V = tokens.v;
  return (
    <Box
      component="footer"
      sx={[{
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
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
        {onCancel ? (
          <Button variant="outlined" color="neutral" size={size} onClick={onCancel}>{cancelLabel ?? t(STR.cancel)}</Button>
        ) : <span />}
        <Box sx={{ display: "flex", gap: "8px" }}>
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
