import React, { useId, useRef, useState } from "react";
import { Box, Button, Tooltip, Typography } from "@mui/material";
import { AutoAwesome } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AATextField, AAHelperText } from "../TextField/TextField";
import { AAFieldLabel } from "../FieldLabel/FieldLabel";
import { AAIconButton } from "../IconButton/IconButton";
import { AASpinner } from "../Spinner/Spinner";
import { AAChipGroup } from "../Chip/ChipGroup";
import { useLocale } from "../../i18n/LocaleContext";

export const STR = {
  action: { es: "Escribir con IA", en: "Write with AI" },
  loadingAction: { es: "Escribiendo…", en: "Writing…" },
  loading: { es: "Escribiendo una sugerencia con IA…", en: "Writing a suggestion with AI…" },
  suggestionTitle: { es: "Sugerencia con IA", en: "AI suggestion" },
  optionsTitle: { es: "Opciones con IA", en: "AI options" },
  use: { es: "Usar este texto", en: "Use this text" },
  another: { es: "Otra versión", en: "Another version" },
  moreOptions: { es: "Otras opciones", en: "More options" },
  discard: { es: "Descartar", en: "Discard" },
  error: { es: "No se pudo escribir con IA. Intenta de nuevo.", en: "Could not write with AI. Try again." },
};
// texts.note (1.28.2, pedido de Gandalf): aclaración opcional entre el
// contenido y los botones del panel, en "text" y "options" (Body Small 12/18
// text-secondary). Sin default: si no se pasa, no se muestra. Sugerido:
// "Revisa el texto y ajústalo: tú decides qué se publica."

// AI Assist Field — set 1669:1104 de la página Text Field (16:3888), leído
// 2026-11-07: Breakpoint (Desktop 482 = Text Field Large; Mobile 343 =
// Medium) × State (Idle, Loading, Suggestion, Options, Error) × Action
// Placement (Label, Field).
//   Columna gap 8: Field Label (o el label flotante del campo) → Text Field
//   → panel de IA o Helper Text de error.
//   Action Placement=Label: Button Link Small Brand con auto_awesome
//   ("Escribir con IA"; en Loading "Escribiendo…" deshabilitado) en el Field
//   Label. Mide 18: el bloque label + campo mide lo mismo con y sin la acción
//   (20 + 8 + campo).
//   Action Placement=Field: Icon Button Small Ghost con auto_awesome al final
//   del campo, con tooltip y aria-label; en Loading muestra el Spinner Small
//   y queda aria-busy. No cambia el alto del campo.
//   Panel: padding 16, gap 12, radius-md, background-soft-default-primary.
//     Loading: Spinner Small + texto Body/Medium/Regular text-secondary.
//     Suggestion: header (auto_awesome 20 icon-action-primary + título
//     Label/Large/SemiBold) + texto Body/Medium text-primary + Button Small
//     Primary "Usar este texto", Ghost "Otra versión", Ghost Neutral
//     "Descartar".
//     Options: header + Chip Group (Medium Outline Primary; elegir uno pone
//     el texto) + Ghost "Otras opciones" y Ghost Neutral "Descartar".
//   Error: Helper Text tone error; la acción sigue disponible para reintentar.
// Nunca reemplaza lo escrito hasta que la persona elige. Al usar o descartar,
// el foco vuelve al campo.
const SIZE = {
  desktop: "large",
  mobile: "medium",
};
const SpinnerIcon = () => <AASpinner size="sm" />;

export const AAAIAssistField = ({
  label,
  value: controlled,
  defaultValue = "",
  onValueChange,
  onGenerate,
  onAccept,
  mode = "text",
  actionLabel,
  // "auto": "label" con labelPlacement="top"; "field" con label flotante.
  actionPlacement = "auto",
  labelPlacement = "top",
  texts = {},
  breakpoint = "desktop",
  size,
  width = "100%",
  multiline = false,
  required,
  description,
  id,
  ...fieldProps
}) => {
  const v = tokens.v;
  const { t } = useLocale();
  const uid = useId();
  const inputId = id ?? `aa-ai-${uid.replace(/:/g, "")}`;
  const panelId = `${inputId}-ai`;
  const [inner, setInner] = useState(defaultValue);
  const value = controlled ?? inner;
  const setValue = (next) => { if (controlled === undefined) setInner(next); onValueChange?.(next); };
  const [state, setState] = useState("idle");
  const [suggestion, setSuggestion] = useState(null);
  const [version, setVersion] = useState(0);
  const run = useRef(0);
  const wrap = useRef(null);
  const T = (k) => texts[k] ?? t(STR[k]);
  const placement = actionPlacement === "field" || actionPlacement === "label" ? actionPlacement : actionPlacement === "auto" && labelPlacement !== "top" ? "field" : "label";
  const fieldSize = size ?? SIZE[breakpoint] ?? "large";
  const loading = state === "loading";

  const generate = async (nextVersion = version + 1) => {
    if (!onGenerate || loading) return;
    const ticket = ++run.current;
    setVersion(nextVersion);
    setState("loading");
    try {
      const res = await onGenerate(nextVersion, value);
      if (ticket !== run.current) return;
      const list = Array.isArray(res) ? res.filter(Boolean) : res ? [res] : [];
      if (!list.length) throw new Error("vacío");
      setSuggestion(list);
      setState(mode === "options" ? "options" : "suggestion");
    } catch {
      if (ticket === run.current) setState("error");
    }
  };
  const focusField = () => setTimeout(() => wrap.current?.querySelector("input, textarea")?.focus(), 0);
  const accept = (text) => { setValue(text); onAccept?.(text); setState("idle"); setSuggestion(null); focusField(); };
  const discard = () => { run.current++; setState("idle"); setSuggestion(null); focusField(); };

  const linkAction = (
    <Button variant="link" size="small" startIcon={<AutoAwesome />} disabled={loading} aria-busy={loading || undefined}
      aria-controls={panelId} onClick={() => generate()} sx={{ height: 18 }}>
      {loading ? T("loadingAction") : actionLabel ?? T("action")}
    </Button>
  );
  const fieldAction = (
    <Tooltip title={actionLabel ?? T("action")} disableInteractive>
      <Box component="span" aria-label={null} aria-labelledby={null} sx={{ display: "inline-flex" }}>
        <AAIconButton size="small" variant="ghost" tone="brand" icon={loading ? SpinnerIcon : AutoAwesome}
          aria-label={actionLabel ?? T("action")} aria-busy={loading} onClick={() => generate()} />
      </Box>
    </Tooltip>
  );

  const panel = state === "loading" || state === "suggestion" || state === "options";
  const btn = { size: "small" };
  return (
    <Box ref={wrap} data-ai-state={state} sx={{ width, maxWidth: "100%", display: "flex", flexDirection: "column" }}>
      {placement === "label" && label && (
        <AAFieldLabel htmlFor={inputId} required={required} description={description} action={onGenerate ? linkAction : undefined} sx={{ mb: "8px" }}>
          {label}
        </AAFieldLabel>
      )}
      <AATextField
        {...fieldProps}
        id={inputId}
        size={fieldSize}
        width="100%"
        multiline={multiline}
        required={required}
        label={placement === "label" ? undefined : label}
        labelPlacement={placement === "label" ? "top" : labelPlacement}
        value={value}
        onValueChange={setValue}
        error={fieldProps.error || state === "error"}
        endAdornment={placement === "field" && onGenerate ? fieldAction : fieldProps.endAdornment}
        {...(state === "error" && { "aria-describedby": `${inputId}-ai-error` })}
        {...(placement === "label" && typeof label === "string" && { "aria-label": undefined, "aria-labelledby": undefined })}
      />
      {/* Región viva siempre montada (vacía no ocupa lugar): anuncia el panel. */}
      <Box id={panelId} aria-live="polite">
        {panel && (
          <Box sx={{ mt: "8px", p: "16px", borderRadius: `${tokens.radius.md}px`, background: v["background-soft-default-primary"], display: "flex", flexDirection: "column", gap: "12px" }}>
            {loading ? (
              <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <AASpinner size="sm" />
                <Typography component="span" sx={{ fontSize: 14, lineHeight: "20px", letterSpacing: "0.1px", color: v["text-secondary"] }}>{T("loading")}</Typography>
              </Box>
            ) : (
              <>
                <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <AutoAwesome aria-hidden sx={{ fontSize: 20, color: v["icon-action-primary"] }} />
                  <Typography component="span" sx={{ fontSize: 14, lineHeight: "20px", fontWeight: 600, letterSpacing: "0.2px", color: v["text-primary"] }}>
                    {T(state === "options" ? "optionsTitle" : "suggestionTitle")}
                  </Typography>
                </Box>
                {state === "suggestion" ? (
                  <Typography sx={{ fontSize: 14, lineHeight: "20px", letterSpacing: "0.1px", color: v["text-primary"], whiteSpace: "pre-wrap" }}>{suggestion?.[0]}</Typography>
                ) : (
                  <AAChipGroup size="medium" variant="outline" selectedStyle="active" aria-label={T("optionsTitle")}
                    options={(suggestion ?? []).map((s) => ({ value: s, label: s }))} value={null} onChange={accept} />
                )}
                {texts.note && (
                  <Typography id={`${panelId}-note`} sx={{ fontSize: 12, lineHeight: "18px", letterSpacing: "0.2px", color: v["text-secondary"] }}>{texts.note}</Typography>
                )}
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {state === "suggestion" && <Button {...btn} variant="contained" onClick={() => accept(suggestion?.[0] ?? "")}>{T("use")}</Button>}
                  <Button {...btn} variant="text" onClick={() => generate()}>{T(state === "options" ? "moreOptions" : "another")}</Button>
                  <Button {...btn} variant="text" color="neutral" onClick={discard}>{T("discard")}</Button>
                </Box>
              </>
            )}
          </Box>
        )}
      </Box>
      {state === "error" && <AAHelperText tone="error" id={`${inputId}-ai-error`} sx={{ mt: "8px" }}>{T("error")}</AAHelperText>}
    </Box>
  );
};
