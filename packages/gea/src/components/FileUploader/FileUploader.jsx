import React, { useRef, useState } from "react";
import { Box, Typography } from "@mui/material";
import { ImageOutlined, ErrorOutlineOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AASpinner } from "../Spinner/Spinner";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize, useComfortable } from "../../lib/Density";

export const STR = {
  title: { es: "Arrastra tus fotos o haz clic para subirlas", en: "Drag your photos here or click to upload" },
  helper: {
    es: "Formato JPG o JPEG, con una resolución mínima de 1024 × 683 píxeles o un tamaño de al menos 1 MB.",
    en: "JPG or JPEG format, with a minimum resolution of 1024 × 683 pixels or a size of at least 1 MB.",
  },
  remove: { es: "Quitar", en: "Remove" },
  uploaded: { es: "archivos listos", en: "files ready" },
  rejected: { es: "no es un formato válido", en: "is not a valid format" },
};

// File Uploader — página "File Uploader" del Figma (master 995:7323,
// revisado 2026-10-15): variantes State (Default/Hover/Loading/Error) × Is Disabled.
//   Caja 360×198: fondo background-surface, borde 1px border-default
//   PUNTEADO (dash 6/6), radius 8, padding 40/16, gap 8, todo centrado.
//   Ícono: círculo de 48 con fondo background-soft-default-primary y padding 12, Icon
//   Semantic Large (24) Brand — "image".
//   Título 16/24 Bold text-primary · ayuda 10/14 Regular text-secondary.
//   Hover (y arrastrando un archivo encima): fondo background-subtle.
//   Disabled: fondo button-secondary-disabled-bg, borde
//   button-outline-disabled-border, círculo action-disabled-bg, textos
//   text-disabled.
// Toda la zona es un botón (Enter/Espacio abren el selector) y además
// acepta drag & drop. Los archivos aceptados se listan debajo.
// Revisión 2026-10-17: `width` (default 360, acepta "100%"); `aria-label`
// propio cuando hay varios uploaders en la misma pantalla.
// Status=Loading (master 2026-10-21): Spinner Large en el círculo, que
// mantiene su fondo de marca; la zona queda bloqueada (aria-busy).
// Status=Error: fondo alert-error-bg (2026-12-01), borde punteado
// button-outline-error-border y, 4 px debajo,
// el Helper Text Tone=Error (ícono 12 + texto 12/16 SemiBold, gap 2).
// variant="compact" (1.28.1, para el Photo Album con fotos): una fila de 64
// (padding 12/16 con el borde adentro, gap 12): círculo de 40 con ícono 20,
// y a la derecha título 14/20 Bold (Label L) + ayuda 12/16, alineados a la izquierda.
// Mismos estados, colores y accesibilidad que el default.
export const AAFileUploader = ({ variant = "default", accept = "image/jpeg", multiple = true, disabled: disabledProp = false, loading = false, error = false, errorText, onFiles, title, helper, forceState, width = 360, "aria-label": ariaLabel, id }) => {
  const t = tokens;
  const { t: tr } = useLocale();
  // comfortable (1.28.7): helper y error 12/16 → 14/20 (ícono 16).
  const tx = useTextSize();
  const comfortable = useComfortable();
  const disabled = disabledProp || loading;
  const input = useRef(null);
  const [hover, setHover] = useState(false);
  const [drag, setDrag] = useState(false);
  const active = forceState === "hover" || hover || drag;
  const take = (list) => { if (!disabled && list?.length) onFiles?.(Array.from(list)); };
  const errId = errorText && id ? `${id}-error` : undefined;
  const compact = variant === "compact";
  return (
    <>
    <Box
      id={id}
      role="button"
      // El error se anuncia con aria-describedby (aria-invalid no aplica al
      // rol button).
      aria-describedby={errId}
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      aria-busy={loading || undefined}
      aria-label={ariaLabel ?? `${title ?? tr(STR.title)}. ${helper ?? tr(STR.helper)}`}
      onClick={() => !disabled && input.current?.click()}
      onKeyDown={(e) => { if (!disabled && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); input.current?.click(); } }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onDragOver={(e) => { e.preventDefault(); if (!disabled) setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); take(e.dataTransfer.files); }}
      sx={{
        width, maxWidth: "100%", boxSizing: "border-box", borderRadius: "8px", display: "flex", alignItems: "center",
        ...(compact
          ? { p: "11px 15px", flexDirection: "row", gap: "12px", textAlign: "left" }
          : { p: "40px 16px", flexDirection: "column", gap: "8px", textAlign: "center" }),
        border: `1px dashed ${disabledProp ? t.v["button-outline-disabled-border"] : error ? t.v["button-outline-error-border"] : t.border.default}`,
        background: loading ? t.background.surface : disabled ? t.v["button-secondary-disabled-bg"] : active ? t.background.subtle : error ? t.v["alert-error-bg"] : t.background.surface,
        cursor: loading ? "progress" : disabled ? "not-allowed" : "pointer", transition: "background-color 150ms ease",
        "&:focus-visible": { outline: `2px solid ${t.brand.border}`, outlineOffset: "2px" },
      }}
    >
      <Box sx={{ width: compact ? 40 : 48, height: compact ? 40 : 48, flexShrink: 0, borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center", background: disabledProp ? t.action.disabledBg : t.v["background-soft-default-primary"] }}>
        {loading ? <AASpinner size={compact ? "md" : "lg"} /> : <ImageOutlined sx={{ fontSize: compact ? 20 : 24, color: disabled ? t.text.disabled : t.brand.border }} />}
      </Box>
      <Box sx={compact ? { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "2px" } : { display: "contents" }}>
        <Typography sx={{ fontSize: compact ? 14 : 16, lineHeight: compact ? "20px" : "24px", fontWeight: 700, letterSpacing: compact ? "0.2px" : undefined, color: disabledProp ? t.text.disabled : t.text.primary }}>
          {title ?? tr(STR.title)}
        </Typography>
        {helper !== null && (
          <Typography sx={{ ...tx(12, 16), fontWeight: 400, color: disabledProp ? t.text.disabled : t.text.secondary }}>
            {helper ?? tr(STR.helper)}
          </Typography>
        )}
      </Box>
      <input
        ref={input}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        hidden
        onChange={(e) => { take(e.target.files); e.target.value = ""; }}
      />
    </Box>
    {error && errorText && (
      <Box id={errId} sx={{ mt: "4px", display: "flex", alignItems: "center", gap: "2px" }}>
        <ErrorOutlineOutlined aria-hidden sx={{ fontSize: comfortable ? 16 : 12, color: t.chips.error.text, flexShrink: 0 }} />
        <Typography component="span" sx={{ ...tx(12, 16), fontWeight: 600, color: t.chips.error.text }}>{errorText}</Typography>
      </Box>
    )}
    </>
  );
};
