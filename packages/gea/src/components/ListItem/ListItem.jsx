import React, { useId } from "react";
import { Box, Button, Tooltip, Typography } from "@mui/material";
import { DeleteOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AABadge } from "../Badge/Badge";
import { AAIconButton } from "../IconButton/IconButton";
import { AAHelperText } from "../TextField/TextField";
import { useLocale } from "../../i18n/LocaleContext";
import { useComfortable } from "../../lib/Density";

export const STR = {
  complete: { es: "Completo", en: "Complete" },
  incomplete: { es: "Incompleto", en: "Incomplete" },
  error: { es: "Con error", en: "Has errors" },
  edit: { es: "Editar", en: "Edit" },
  completeAction: { es: "Completar", en: "Complete" },
  fix: { es: "Corregir", en: "Fix" },
  remove: { es: (title) => `Quitar ${title}`, en: (title) => `Remove ${title}` },
};

// List Item — set 1678:184 de la página "List Item" (1678:4), leído
// 2026-11-07: Status (Complete, Incomplete, Error) × Breakpoint (Desktop 720
// una fila; Mobile 343 con las acciones debajo).
//   Card background-surface, borde 1px border-default (Error: fondo
//   alert-error-bg desde 2026-12-01 y borde alert-error-border), radius-md, padding 16, gap 8.
//   Info (gap 4): título Label/Large/SemiBold + Badge Medium Filled Soft
//   (Success "Completo" / Warning "Incompleto" / Error "Con error", gap 8) y
//   resumen Caption/Medium/Regular text-secondary.
//   Acciones (gap 4): Button Small (Complete: Secondary "Editar";
//   Incomplete: Primary "Completar"; Error: Primary "Corregir") + Icon Button
//   Small Ghost Error "delete". Desktop: a la derecha (gap 16); Mobile:
//   debajo (gap 12).
//   Error: Helper Text tone error con la causa.
// `actions` (1.28.1, pedido de Gandalf): acciones extra entre la principal y
// Quitar, ej. Duplicar. [{ key, label, icon, onClick, disabled }]: con
// `icon`, Icon Button Small Ghost Brand con tooltip y aria-label "<label>
// <título>"; sin ícono, Button Small Tertiary con el texto.
// actionSize (1.28.5): tamaño de los botones. "small" (default, el master);
// "auto" = el del breakpoint (Large en desktop, Medium en mobile), para que
// la acción no quede más chica que los botones de alrededor; o "medium" /
// "large". Los Icon Button siguen el mismo tamaño.
const STATUS = {
  complete: { tone: "success", label: "complete", action: "edit", variant: "secondary" },
  incomplete: { tone: "warning", label: "incomplete", action: "completeAction", variant: "contained" },
  error: { tone: "error", label: "error", action: "fix", variant: "contained" },
};

export const AAListItem = ({
  title,
  summary,
  status = "complete",
  statusLabel,
  actionLabel,
  onAction,
  actions = [],
  onRemove,
  removeLabel,
  errorText,
  breakpoint = "desktop",
  actionSize = "small",
  // role="listitem" cuando va dentro de un role="list".
  role,
  id,
}) => {
  const v = tokens.v;
  const { t } = useLocale();
  const uid = useId();
  const base = id ?? `aa-li-${uid.replace(/:/g, "")}`;
  const s = STATUS[status] ?? STATUS.complete;
  const mobile = breakpoint === "mobile";
  const isError = status === "error";
  // comfortable (1.28.5): resumen 14/20 (los botones ya miden 48 por el tema).
  const comfortable = useComfortable();
  const bs = actionSize === "auto" ? (mobile ? "medium" : "large") : actionSize;
  const name = typeof title === "string" ? title : "";
  return (
    <Box
      id={id}
      role={role}
      aria-labelledby={`${base}-title`}
      data-status={status}
      sx={{
        boxSizing: "border-box", width: "100%", p: "16px", display: "flex", flexDirection: "column", gap: "8px",
        borderRadius: `${tokens.radius.md}px`, background: isError ? v["alert-error-bg"] : v["background-surface"],
        border: `1px solid ${isError ? v["alert-error-border"] : v["border-default"]}`,
      }}
    >
      {/* Desktop en cajas angostas: si las acciones no entran junto al texto
          (mínimo 200), bajan a otra línea en vez de aplastar el título. */}
      <Box sx={{ display: "flex", flexDirection: mobile ? "column" : "row", flexWrap: mobile ? "nowrap" : "wrap", alignItems: mobile ? "stretch" : "center", gap: mobile ? "12px" : "12px 16px" }}>
        <Box sx={{ flex: mobile ? 1 : "1 1 200px", minWidth: 0, display: "flex", flexDirection: "column", gap: "4px" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0 }}>
            <Typography id={`${base}-title`} component="span" sx={{ fontSize: 14, lineHeight: "20px", fontWeight: 600, letterSpacing: "0.2px", color: v["text-primary"], overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", minWidth: 0 }}>
              {title}
            </Typography>
            <AABadge size="small" variant="primary" tone={s.tone} sx={{ flexShrink: 0 }}>{statusLabel ?? t(STR[s.label])}</AABadge>
          </Box>
          {summary && (
            <Typography component="span" sx={{ fontSize: comfortable ? 14 : 12, lineHeight: comfortable ? "20px" : "16px", letterSpacing: "0.3px", color: v["text-secondary"] }}>{summary}</Typography>
          )}
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: "4px", flexShrink: 0 }}>
          {onAction !== null && (
            <Button size={bs} variant={s.variant} onClick={onAction} aria-describedby={`${base}-title`}>
              {actionLabel ?? t(STR[s.action])}
            </Button>
          )}
          {actions.map((a, i) => (a.icon ? (
            <Tooltip key={a.key ?? a.label ?? i} title={a.label} disableInteractive>
              <Box component="span" aria-label={null} aria-labelledby={null} sx={{ display: "inline-flex" }}>
                <AAIconButton size={bs} variant="ghost" tone="brand" icon={a.icon} disabled={a.disabled}
                  aria-label={a["aria-label"] ?? `${a.label} ${name}`.trim()} onClick={a.onClick} />
              </Box>
            </Tooltip>
          ) : (
            <Button key={a.key ?? a.label ?? i} size={bs} variant="outlined" onClick={a.onClick} disabled={a.disabled}
              aria-label={a["aria-label"]} aria-describedby={a["aria-label"] ? undefined : `${base}-title`}>
              {a.label}
            </Button>
          )))}
          {onRemove && (
            <AAIconButton size={bs} variant="ghost" tone="error" icon={DeleteOutlined}
              aria-label={removeLabel ?? t(STR.remove)(name).trim()} onClick={onRemove} />
          )}
        </Box>
      </Box>
      {isError && errorText && <AAHelperText tone="error">{errorText}</AAHelperText>}
    </Box>
  );
};
