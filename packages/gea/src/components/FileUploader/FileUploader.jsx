import React, { useRef, useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { ImageOutlined, InsertDriveFileOutlined, DeleteOutlined, ErrorOutlineOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AAIconButton } from "../IconButton/IconButton";
import { AASpinner } from "../Spinner/Spinner";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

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
// Status=Error: borde punteado button-outline-error-border y, 4 px debajo,
// el Helper Text Tone=Error (ícono 12 + texto 12/16 SemiBold, gap 2).
export const AAFileUploader = ({ accept = "image/jpeg", multiple = true, disabled: disabledProp = false, loading = false, error = false, errorText, onFiles, title, helper, forceState, width = 360, "aria-label": ariaLabel, id }) => {
  const t = tokens;
  const { t: tr } = useLocale();
  const disabled = disabledProp || loading;
  const input = useRef(null);
  const [hover, setHover] = useState(false);
  const [drag, setDrag] = useState(false);
  const active = forceState === "hover" || hover || drag;
  const take = (list) => { if (!disabled && list?.length) onFiles?.(Array.from(list)); };
  const errId = errorText && id ? `${id}-error` : undefined;
  return (
    <>
    <Box
      id={id}
      role="button"
      aria-invalid={error || undefined}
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
        width, maxWidth: "100%", boxSizing: "border-box", p: "40px 16px", borderRadius: "8px",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", textAlign: "center",
        border: `1px dashed ${disabledProp ? t.v["button-outline-disabled-border"] : error ? t.v["button-outline-error-border"] : t.border.default}`,
        background: loading ? t.background.surface : disabled ? t.v["button-secondary-disabled-bg"] : active ? t.background.subtle : t.background.surface,
        cursor: loading ? "progress" : disabled ? "not-allowed" : "pointer", transition: "background-color 150ms ease",
        "&:focus-visible": { outline: `2px solid ${t.brand.border}`, outlineOffset: "2px" },
      }}
    >
      <Box sx={{ width: 48, height: 48, borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center", background: disabledProp ? t.action.disabledBg : t.v["background-soft-default-primary"] }}>
        {loading ? <AASpinner size="lg" /> : <ImageOutlined sx={{ fontSize: 24, color: disabled ? t.text.disabled : t.brand.border }} />}
      </Box>
      <Typography sx={{ fontSize: 16, lineHeight: "24px", fontWeight: 700, color: disabledProp ? t.text.disabled : t.text.primary }}>
        {title ?? tr(STR.title)}
      </Typography>
      <Typography sx={{ fontSize: 12, lineHeight: "16px", fontWeight: 400, color: disabledProp ? t.text.disabled : t.text.secondary }}>
        {helper ?? tr(STR.helper)}
      </Typography>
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
        <ErrorOutlineOutlined aria-hidden sx={{ fontSize: 12, color: t.chips.error.text, flexShrink: 0 }} />
        <Typography component="span" sx={{ fontSize: 12, lineHeight: "16px", fontWeight: 600, color: t.chips.error.text }}>{errorText}</Typography>
      </Box>
    )}
    </>
  );
};
