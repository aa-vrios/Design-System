import React, { useId, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { AATextField, AAHelperText } from "../TextField/TextField";

export const STR = {
  title: { es: "Dejá un comentario", en: "Leave a comment" },
  replyTo: { es: (n) => `Respondiendo a ${n}`, en: (n) => `Replying to ${n}` },
  cancelReply: { es: "Cancelar respuesta", en: "Cancel reply" },
  comment: { es: "Comentario", en: "Comment" },
  commentPh: { es: "Contanos qué te pareció", en: "Tell us what you think" },
  name: { es: "Nombre", en: "Name" },
  email: { es: "Correo electrónico", en: "Email" },
  emailNote: { es: "No se publica.", en: "It won't be published." },
  submit: { es: "Publicar comentario", en: "Post comment" },
  required: { es: "Completá este campo.", en: "Fill in this field." },
  invalidEmail: { es: "Ingresá un correo válido (ej.: nombre@mail.com).", en: "Enter a valid email (e.g. name@mail.com)." },
  done: { es: "¡Gracias! Tu comentario se publica cuando lo revisemos.", en: "Thanks! Your comment will be published once reviewed." },
  error: { es: "No pudimos enviar el comentario. Probá de nuevo.", en: "We couldn't send your comment. Try again." },
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Comment Form (1.29.0, blog de alquilerargentina.com: "Deja un
// comentario"): título 20/28 SemiBold, Comentario (multilínea), Nombre y
// Correo (en fila en desktop, ancho completo en mobile vía wrap) y "Publicar
// comentario" (Button Primary Large). Valida al enviar, en español neutro y
// con el campo marcado (error + helperText): vacío → "Completá este campo.",
// correo inválido → "Ingresá un correo válido (ej.: nombre@mail.com)." y
// lleva el foco al primer campo con error. `replyTo` (nombre) muestra
// "Respondiendo a …" con "Cancelar respuesta" (`onCancelReply`).
// `status`: "idle" | "loading" (botón deshabilitado) | "done" (mensaje de
// éxito en vez del formulario) | "error" (aviso arriba del botón).
// onSubmit({ comment, name, email }). `notice`: texto legal opcional.
export const AACommentForm = ({ onSubmit, status = "idle", replyTo, onCancelReply, title, notice, doneText, errorText, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const id = useId();
  const [values, setValues] = useState({ comment: "", name: "", email: "" });
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => { const val = e?.target ? e.target.value : e; setValues((s) => ({ ...s, [k]: val })); if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined })); };
  const submit = (e) => {
    e.preventDefault();
    const next = {};
    for (const k of ["comment", "name", "email"]) if (!values[k].trim()) next[k] = t(STR.required);
    if (!next.email && !EMAIL.test(values.email.trim())) next.email = t(STR.invalidEmail);
    setErrors(next);
    const first = ["comment", "name", "email"].find((k) => next[k]);
    if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
    onSubmit?.({ comment: values.comment.trim(), name: values.name.trim(), email: values.email.trim() });
  };
  const head = (
    <Box sx={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
      <Typography component="h2" id={`${id}-title`} sx={{ m: 0, ...tx(20, 28), fontWeight: 600, color: v["text-primary"] }}>{title ?? t(STR.title)}</Typography>
      {replyTo && (
        <Typography component="span" sx={{ ...tx(14, 20), color: v["text-secondary"] }}>
          {t(STR.replyTo)(replyTo)}{" · "}
          <Button variant="link" size="small" onClick={onCancelReply} sx={{ verticalAlign: "baseline", p: 0, minWidth: 0 }}>{t(STR.cancelReply)}</Button>
        </Typography>
      )}
    </Box>
  );
  if (status === "done") {
    return (
      <Box component="section" aria-labelledby={`${id}-title`} sx={[{ display: "flex", flexDirection: "column", gap: "12px" }, ...(Array.isArray(sx) ? sx : [sx])]}>
        {head}
        <Typography role="status" sx={{ ...tx(16, 24), color: v["text-primary"] }}>{doneText ?? t(STR.done)}</Typography>
      </Box>
    );
  }
  return (
    <Box component="form" noValidate onSubmit={submit} aria-busy={status === "loading" || undefined} aria-labelledby={`${id}-title`} sx={[{ display: "flex", flexDirection: "column", gap: "16px" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {head}
      <AATextField id={`${id}-comment`} label={t(STR.comment)} labelPlacement="top" placeholder={t(STR.commentPh)} multiline rows={4} required width="100%" size="large"
        value={values.comment} onChange={set("comment")} error={!!errors.comment} helperText={errors.comment} helperTone={errors.comment ? "error" : "info"} />
      <Box sx={{ display: "flex", gap: "16px", flexWrap: "wrap", "& > *": { flex: "1 1 240px" } }}>
        <AATextField id={`${id}-name`} label={t(STR.name)} labelPlacement="top" placeholder={t(STR.name)} required width="100%" size="large" autoComplete="name"
          value={values.name} onChange={set("name")} error={!!errors.name} helperText={errors.name} helperTone={errors.name ? "error" : "info"} />
        <AATextField id={`${id}-email`} label={t(STR.email)} labelPlacement="top" placeholder="nombre@mail.com" required width="100%" size="large" type="email" autoComplete="email"
          value={values.email} onChange={set("email")} error={!!errors.email} helperText={errors.email ?? t(STR.emailNote)} helperTone={errors.email ? "error" : "info"} />
      </Box>
      {notice && <Typography sx={{ ...tx(12, 16), color: v["text-secondary"] }}>{notice}</Typography>}
      {status === "error" && <Box role="alert"><AAHelperText tone="error">{errorText ?? t(STR.error)}</AAHelperText></Box>}
      <Box>
        <Button type="submit" variant="contained" color="primary" size="large" disabled={status === "loading"}>{t(STR.submit)}</Button>
      </Box>
    </Box>
  );
};
