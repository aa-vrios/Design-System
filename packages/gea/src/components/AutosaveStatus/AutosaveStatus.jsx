import React, { useEffect, useState } from "react";
import { Box, Button, Tooltip, Typography } from "@mui/material";
import { CheckCircle, ErrorOutlineOutlined, CloudOffOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AASpinner } from "../Spinner/Spinner";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";

export const STR = {
  saved: { es: "Guardado", en: "Saved" },
  saving: { es: "Guardando…", en: "Saving…" },
  error: { es: "No se pudo guardar", en: "Could not save" },
  offline: { es: "Sin conexión", en: "Offline" },
  retry: { es: "Reintentar", en: "Retry" },
  savedAgo: {
    es: (ago) => `Guardado automáticamente ${ago}`,
    en: (ago) => `Saved automatically ${ago}`,
  },
  ago: {
    es: (min) => (min < 1 ? "hace un momento" : min < 60 ? `hace ${min} min` : `hace ${Math.floor(min / 60)} h`),
    en: (min) => (min < 1 ? "just now" : min < 60 ? `${min} min ago` : `${Math.floor(min / 60)} h ago`),
  },
};

// Autosave Status — set 1670:60 de la página "Autosave Status" (1670:4),
// leído 2026-11-06: Status (Saved, Saving, Error, Offline) × Compact.
//   Fila centrada, gap 4: ícono 16 + texto Caption/Medium/Regular 12/16 (0.3).
//   Saved   → check_circle Filled icon-success, "Guardado" text-secondary.
//   Saving  → Spinner Small, "Guardando…" text-secondary.
//   Error   → error_outline icon-error, "No se pudo guardar" alert-error-text
//             y Button Link Small Brand "Reintentar" (con `onRetry`).
//   Offline → cloud_off icon-tertiary, "Sin conexión" text-secondary.
//   Compact = solo el ícono: el texto queda para lectores de pantalla y en
//   el tooltip (en Compact no hay "Reintentar", como en el master).
// Tooltip con el tiempo desde `savedAt` ("Guardado automáticamente hace 5
// min"), que se recalcula cada 30 s. role="status" (aria-live polite).
const ICON = {
  saved: { Icon: CheckCircle, color: "icon-success" },
  error: { Icon: ErrorOutlineOutlined, color: "icon-error" },
  offline: { Icon: CloudOffOutlined, color: "icon-tertiary" },
};
const hidden = { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" };

const useNow = (active) => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(timer);
  }, [active]);
  return now;
};

export const AAAutosaveStatus = ({ status = "saved", savedAt, compact = false, labels = {}, onRetry, id }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const now = useNow(Boolean(savedAt));
  // comfortable (1.28.7): 12/16 → 14/20.
  const tx = useTextSize();
  const key = status === "saving" || status === "error" || status === "offline" ? status : "saved";
  const text = labels[key] ?? t(STR[key]);
  const at = savedAt ? new Date(savedAt).getTime() : null;
  const ago = at ? (labels.savedAgo ?? t(STR.savedAgo))(t(STR.ago)(Math.max(0, Math.floor((now - at) / 60000)))) : null;
  const tip = [compact && text, ago].filter(Boolean).join(" · ");
  const icon = ICON[key];
  const content = (
    <Box id={id} role="status" tabIndex={tip ? 0 : undefined} data-status={key}
      sx={{ display: "inline-flex", alignItems: "center", gap: "4px", position: "relative", borderRadius: "4px", "&:focus-visible": { outline: `2px solid ${v["action-primary"]}`, outlineOffset: "2px" } }}>
      {icon ? <icon.Icon aria-hidden sx={{ fontSize: 16, color: v[icon.color] }} /> : <AASpinner size="sm" />}
      <Typography component="span" sx={compact ? hidden : { ...tx(12, 16), letterSpacing: "0.3px", fontWeight: 400, whiteSpace: "nowrap", color: v[key === "error" ? "alert-error-text" : "text-secondary"] }}>
        {text}
      </Typography>
    </Box>
  );
  return (
    <Box sx={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
      {tip ? <Tooltip title={tip} describeChild>{content}</Tooltip> : content}
      {key === "error" && !compact && onRetry && (
        <Button variant="link" size="small" onClick={onRetry}>{labels.retry ?? t(STR.retry)}</Button>
      )}
    </Box>
  );
};
