import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { ImageOutlined, DescriptionOutlined, Close, Refresh, DeleteOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AAIconButton } from "../IconButton/IconButton";
import { AAProgressBar } from "../Progress/Progress";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";

export const STR = {
  uploading: { es: "Subiendo… {progress} %", en: "Uploading… {progress}%" },
  error: { es: "No se pudo subir el archivo", en: "The file could not be uploaded" },
  cancel: { es: "Cancelar subida de {name}", en: "Cancel upload of {name}" },
  replace: { es: "Subir de nuevo {name}", en: "Upload {name} again" },
  retry: { es: "Reintentar {name}", en: "Retry {name}" },
  remove: { es: "Borrar {name}", en: "Delete {name}" },
  progress: { es: "Progreso de {name}", en: "{name} progress" },
};

const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");

// Tamaño legible: 2516582 → "2,4 MB" (es) / "2.4 MB" (en).
export const formatFileSize = (bytes, locale = "es") => {
  if (typeof bytes !== "number" || !isFinite(bytes) || bytes < 0) return "";
  const units = ["B", "KB", "MB", "GB"];
  let i = 0;
  let n = bytes;
  while (n >= 1024 && i < units.length - 1) { n /= 1024; i++; }
  const fmt = new Intl.NumberFormat(locale === "en" ? "en-US" : "es-AR", { maximumFractionDigits: i === 0 ? 0 : 1 });
  return `${fmt.format(n)} ${units[i]}`;
};

// File Uploader Item — set "File Uploader Item" de la página File Uploader
// (nodo 1662:159, leído 2026-11-06): Type (Image, Document) × State
// (Uploading, Uploaded, Error). 360 × 72 en el master; acá ocupa el ancho del
// contenedor (`width` opcional).
//   Fila: padding 12, gap 12, radius-md (8), borde 1px border-default sobre
//   background-surface. Error: alert-error-border sobre alert-error-bg.
//   Alto fijo 72 como el master: en Uploading el bloque de texto (52) se
//   centra y pisa 2px del padding, igual que en Figma.
//   Preview 48 × 48 radius-sm (6), ícono 24:
//     Image → la foto (object-fit cover); sin foto, background-subtle con
//             "image" en icon-tertiary.
//     Document → background-soft-default-primary con "description" en
//             icon-action-primary.
//     Error → fondo button-ghost-error-active con el ícono en icon-error
//             (sin la foto), en Image y Document (master 2026-11-18).
//   Info (gap 4): nombre Label/Large/SemiBold 14/20 (0.2) text-primary, una
//   línea con elipsis; meta Caption/Medium/Regular 12/16 (0.3) text-secondary
//   (Error: alert-error-text). Uploading suma la Progress Bar Brand al ancho
//   de la columna.
//   Acciones (gap 4): Icon Button Small Ghost. Uploading → Cancelar (close,
//   Brand); Uploaded → Subir de nuevo (refresh, Brand) y Borrar (delete,
//   Error); Error → Reintentar (refresh, Brand) y Borrar.
// Preview por Type (las claves son los valores de `type`).
const PREVIEW = {
  image: { bg: "background-subtle", icon: "icon-tertiary", Icon: ImageOutlined },
  document: { bg: "background-soft-default-primary", icon: "icon-action-primary", Icon: DescriptionOutlined },
};

export const AAFileUploaderItem = ({
  file,
  name: nameProp,
  type: typeProp,
  src,
  previewSrc,
  alt = "",
  size,
  sizeLabel,
  status = "uploaded",
  progress = 0,
  errorText,
  onCancel,
  onReplace,
  onRetry,
  onRemove,
  labels = {},
  width = "100%",
  role,
  id,
}) => {
  const tx = useTextSize(); // comfortable (1.28.7): texto mínimo 14/20.
  const t = tokens.v;
  const { t: tr, locale } = useLocale();
  const name = nameProp ?? file?.name ?? "";
  const inferred = file?.type?.startsWith("image/") ? "image" : file ? "document" : "image";
  const type = typeProp ?? inferred;
  const preview = PREVIEW[type] ?? PREVIEW.image;
  const isImage = preview === PREVIEW.image;
  const isError = status === "error";
  const isUploading = status === "uploading";
  const pct = Math.round(Math.max(0, Math.min(100, Number(progress) || 0)));

  // Vista previa de un File de imagen sin `src`: URL temporal que se libera
  // al desmontar o cambiar de archivo.
  const [objectUrl, setObjectUrl] = useState(null);
  useEffect(() => {
    if (src || previewSrc || !isImage || !file || typeof URL === "undefined" || !URL.createObjectURL) return undefined;
    const url = URL.createObjectURL(file);
    setObjectUrl(url);
    return () => { URL.revokeObjectURL(url); setObjectUrl(null); };
  }, [file, src, previewSrc, isImage]);
  const photo = isImage ? (src ?? previewSrc ?? objectUrl) : null;
  const [broken, setBroken] = useState(false);
  useEffect(() => setBroken(false), [photo]);
  // Error (master 2026-11-18): fondo de error con el ícono, sin la foto.
  const showPhoto = Boolean(photo) && !broken && !isError;

  const label = (key) => {
    const custom = labels[key];
    if (typeof custom === "function") return custom(name);
    if (typeof custom === "string") return custom;
    return fill(tr(STR[key]), { name }).trim();
  };

  const meta = isUploading
    ? fill(tr(STR.uploading), { progress: pct })
    : isError
      ? (errorText ?? tr(STR.error))
      : (sizeLabel ?? formatFileSize(size ?? file?.size, locale));

  const Icon = preview.Icon;
  const iconColor = t[isError ? "icon-error" : preview.icon];

  return (
    <Box
      id={id}
      role={role}
      data-status={status}
      sx={{
        width, maxWidth: "100%", height: 72, boxSizing: "border-box",
        display: "flex", alignItems: "center", gap: "12px", p: "12px",
        borderRadius: `${tokens.radius.md}px`,
        border: `1px solid ${isError ? t["alert-error-border"] : t["border-default"]}`,
        background: isError ? t["alert-error-bg"] : t["background-surface"],
      }}
    >
      <Box
        data-part="preview"
        sx={{
          width: 48, height: 48, flexShrink: 0, borderRadius: `${tokens.radius.sm}px`, overflow: "hidden",
          display: "flex", alignItems: "center", justifyContent: "center",
          background: isError ? t["button-ghost-error-active"] : t[preview.bg],
        }}
      >
        {showPhoto
          ? <Box component="img" src={photo} alt={alt} onError={() => setBroken(true)} sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          : <Icon aria-hidden sx={{ fontSize: 24, color: iconColor }} />}
      </Box>
      <Box sx={{ flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", gap: "4px" }}>
        <Typography
          component="span"
          title={name}
          sx={{ fontSize: 14, lineHeight: "20px", fontWeight: 600, letterSpacing: "0.2px", color: t["text-primary"], overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
        >
          {name}
        </Typography>
        <Typography
          component="span"
          aria-live="polite"
          aria-atomic="true"
          sx={{ ...tx(12, 16), fontWeight: 400, letterSpacing: "0.3px", color: isError ? t["alert-error-text"] : t["text-secondary"] }}
        >
          {meta}
        </Typography>
        {isUploading && <AAProgressBar value={pct} width="100%" label={label("progress")} />}
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: "4px", flexShrink: 0 }}>
        {isUploading && (
          <AAIconButton size="small" variant="ghost" tone="brand" icon={Close} aria-label={label("cancel")} onClick={onCancel} />
        )}
        {!isUploading && (
          <AAIconButton size="small" variant="ghost" tone="brand" icon={Refresh} aria-label={label(isError ? "retry" : "replace")} onClick={isError ? onRetry : onReplace} />
        )}
        {!isUploading && (
          <AAIconButton size="small" variant="ghost" tone="error" icon={DeleteOutlined} aria-label={label("remove")} onClick={onRemove} />
        )}
      </Box>
    </Box>
  );
};
