import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { Box, Button, Checkbox, CircularProgress, Link, Stack, Typography, useMediaQuery } from "@mui/material";
import { PersonOutlined, VisibilityOutlined, VisibilityOffOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { AAModal } from "../Modal/Modal";
import { AATabs } from "../Tab/Tab";
import { AASocialLoginButton } from "../SocialLoginButton/SocialLoginButton";
import { AADivider } from "../Divider/Divider";
import { AATextField, AAHelperText } from "../TextField/TextField";
import { AAIconButton } from "../IconButton/IconButton";
import { AAToast } from "../Toast/Toast";
import { Isotype } from "../Logo/Logo";
import { AACheckList } from "../Marketing/Marketing";
import { AABrandIcon } from "../BrandIcon/BrandIcon";
import { slots } from "../../lib/muiCompat";

// Textos por defecto (español neutro). Gandalf pasa los suyos por `texts`.
export const STR = {
  es: {
    headerTitle: "Para seguir, ingresa o crea tu cuenta",
    tabsLabel: "Ingresar o crear cuenta",
    tabLogin: "Ingresar", tabSignup: "Crear cuenta",
    google: "Continuar con Google", googleLoading: "Conectando con Google…",
    or: "o",
    userLabel: "Email o teléfono", userPlaceholder: "tu@email.com",
    userHelp: "Usa el email o el teléfono con el que creaste tu cuenta.",
    passwordLabel: "Contraseña", passwordPlaceholder: "Tu contraseña",
    passwordHelp: "Distingue mayúsculas y minúsculas.",
    showPassword: "Mostrar contraseña", hidePassword: "Ocultar contraseña",
    capsLock: "Bloq Mayús está activado.",
    forgotLink: "¿Olvidaste tu contraseña?",
    nameLabel: "Nombre", namePlaceholder: "Tu nombre",
    nameHelp: "Así te vamos a llamar cuando te contactemos.",
    phoneLabel: "Teléfono", phonePlaceholder: "Código de área + número",
    phoneHelp: "Sin 0 ni 15. Ej.: 11 2345 6789. Lo usamos para validar tu cuenta.",
    emailLabel: "Email", emailPlaceholder: "tu@email.com",
    emailHelp: "Opcional. Te enviamos ahí los avisos de tu cuenta.",
    signupPasswordPlaceholder: "Mínimo 8 caracteres",
    signupPasswordHelp: "Usa al menos 8 caracteres.",
    forgotHelp: "El mismo que usas para ingresar.",
    codeHelp: "Si no llega en unos minutos, revisa el spam o pide uno nuevo.",
    termsLabel: "Acepto los {0} y la {1}.",
    continue: "Continuar", send: "Enviar", back: "Volver", backToLogin: "Volver a ingresar",
    googlePhoneTitle: "Conectaste tu cuenta de Google",
    googlePhoneText: "Para terminar, deja un teléfono de contacto. Lo usamos para validar tu publicación.",
    forgotTitle: "Recupera tu contraseña",
    forgotText: "Ingresa tu email o teléfono y te enviamos un link para crear una contraseña nueva.",
    forgotSentTitle: "Revisa tu email o tus mensajes",
    forgotSentText: (user) => `Te enviamos un link a ${user} para crear una contraseña nueva. Si no lo ves, revisa la carpeta de spam.`,
    resetTitle: "Crea una contraseña nueva",
    newPasswordLabel: "Contraseña nueva", confirmPasswordLabel: "Repite la contraseña",
    save: "Guardar contraseña",
    verifyTitle: "Ingresa el código",
    verifyText: (dest) => `Te enviamos un código de 6 dígitos a ${dest}.`,
    codeLabel: "Código de verificación", codePlaceholder: "000000",
    resend: "Reenviar código", resendIn: (s) => `Reenviar código en ${s} s`,
    changeDest: "Cambiar el dato",
    verify: "Verificar",
    retryIn: (s) => `Podrás intentarlo de nuevo en ${s} s.`,
    offline: "No hay conexión a internet. Revisa tu conexión e intenta de nuevo.",
    unexpected: "Algo salió mal. Intenta de nuevo en unos minutos.",
    errUserEmpty: "Ingresa tu email o teléfono.",
    errUserFormat: "Revisa el formato: tu@email.com o código de área + número.",
    errPassword: "Ingresa tu contraseña.",
    errName: "Ingresa tu nombre.",
    errPhone: "Ingresa un teléfono válido: código de área + número (10 dígitos o más).",
    errEmail: "Revisa el formato del email.",
    errTerms: "Para continuar, acepta los términos y la política de privacidad.",
    errCode: "Ingresa los 6 dígitos del código.",
    errNewPassword: "Usa al menos 8 caracteres.",
    errConfirm: "Las contraseñas no coinciden.",
  },
  en: {
    headerTitle: "To continue, log in or create your account",
    tabsLabel: "Log in or create account",
    tabLogin: "Log in", tabSignup: "Create account",
    google: "Continue with Google", googleLoading: "Connecting to Google…",
    or: "or",
    userLabel: "Email or phone", userPlaceholder: "you@email.com",
    userHelp: "Use the email or phone you signed up with.",
    passwordLabel: "Password", passwordPlaceholder: "Your password",
    passwordHelp: "Case sensitive.",
    showPassword: "Show password", hidePassword: "Hide password",
    capsLock: "Caps Lock is on.",
    forgotLink: "Forgot your password?",
    nameLabel: "Name", namePlaceholder: "Your name",
    nameHelp: "This is how we'll address you when we contact you.",
    phoneLabel: "Phone", phonePlaceholder: "Area code + number",
    phoneHelp: "Area code + number. We use it to validate your account.",
    emailLabel: "Email", emailPlaceholder: "you@email.com",
    emailHelp: "Optional. We'll send your account notices there.",
    signupPasswordPlaceholder: "At least 8 characters",
    signupPasswordHelp: "Use at least 8 characters.",
    forgotHelp: "The same one you use to log in.",
    codeHelp: "If it doesn't arrive in a few minutes, check spam or request a new one.",
    termsLabel: "I accept the {0} and the {1}.",
    continue: "Continue", send: "Send", back: "Back", backToLogin: "Back to log in",
    googlePhoneTitle: "You connected your Google account",
    googlePhoneText: "To finish, leave a contact phone. We use it to validate your listing.",
    forgotTitle: "Recover your password",
    forgotText: "Enter your email or phone and we'll send you a link to create a new password.",
    forgotSentTitle: "Check your email or messages",
    forgotSentText: (user) => `We sent a link to ${user} to create a new password. If you don't see it, check your spam folder.`,
    resetTitle: "Create a new password",
    newPasswordLabel: "New password", confirmPasswordLabel: "Repeat the password",
    save: "Save password",
    verifyTitle: "Enter the code",
    verifyText: (dest) => `We sent a 6-digit code to ${dest}.`,
    codeLabel: "Verification code", codePlaceholder: "000000",
    resend: "Resend code", resendIn: (s) => `Resend code in ${s} s`,
    changeDest: "Change it",
    verify: "Verify",
    retryIn: (s) => `You can try again in ${s} s.`,
    offline: "No internet connection. Check your connection and try again.",
    unexpected: "Something went wrong. Try again in a few minutes.",
    errUserEmpty: "Enter your email or phone.",
    errUserFormat: "Check the format: you@email.com or area code + number.",
    errPassword: "Enter your password.",
    errName: "Enter your name.",
    errPhone: "Enter a valid phone: area code + number (10 digits or more).",
    errEmail: "Check the email format.",
    errTerms: "To continue, accept the terms and the privacy policy.",
    errCode: "Enter the 6 digits of the code.",
    errNewPassword: "Use at least 8 characters.",
    errConfirm: "The passwords don't match.",
  },
};
const WELCOME = {
  es: { title: "Lorem ipsum dolor sit amet", subtitle: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", benefits: ["Lorem ipsum dolor sit amet", "Consectetur adipiscing elit", "Sed do eiusmod tempor"], cta: "Continuar" },
  en: { title: "Lorem ipsum dolor sit amet", subtitle: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", benefits: ["Lorem ipsum dolor sit amet", "Consectetur adipiscing elit", "Sed do eiusmod tempor"], cta: "Continue" },
};
const TERMS_LINKS = {
  es: [{ label: "términos y condiciones", href: "#" }, { label: "política de privacidad", href: "#" }],
  en: [{ label: "terms and conditions", href: "#" }, { label: "privacy policy", href: "#" }],
};

// Validaciones por defecto (se pueden pisar con `validate`).
export const onlyDigits = (s) => (s || "").replace(/\D/g, "");
export const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((s || "").trim());
export const isPhone = (s, min = 10, max = 13) => { const d = onlyDigits(s); return d.length >= min && d.length <= max; };
const normUser = (u) => (isEmail(u) ? u.trim().toLowerCase() : onlyDigits(u));

const VIEWS_OF_TAB = { login: ["login", "forgot-password", "forgot-password-sent", "reset-password"], signup: ["signup-welcome", "signup", "google-phone"] };
const tabOf = (view) => (VIEWS_OF_TAB.signup.includes(view) ? "signup" : "login");

// Auth Modal — página "Modal" del Figma (set "Auth Modal", 2026-10-27).
// Modal de ingreso y registro compuesto con piezas del DS: AAModal (sin pie,
// cuerpo con scroll), AATabs, AASocialLoginButton, AADivider, AATextField
// (label arriba), AAButton, Isotype, AACheckList, Checkbox, AAIconButton,
// AAToast inline, AAHelperText y Link. Ver la tabla de props en AI-USAGE.md.
export const AAAuthModal = ({
  open,
  onClose,
  breakpoint = "auto",
  view: viewProp,
  defaultView,
  onViewChange,
  tab: tabProp,
  defaultTab = "login",
  onTabChange,
  initialValues = {},
  onLogin, onSignup, onGoogle, onGooglePhone, onForgotPassword, onResetPassword, onVerify, onResend,
  validate,
  serverError,
  texts = {},
  welcome,
  showWelcome = false,
  footerNote,
  termsLabel,
  termsLinks,
  requireTerms = true,
  requireVerification = false,
  verifyDestination,
  resendSeconds = 30,
  hasGoogle = true,
  signupPassword = false,
  sx,
}) => {
  const { locale } = useLocale();
  const T = { ...(STR[locale] ?? STR.es), ...texts };
  const W = { ...(WELCOME[locale] ?? WELCOME.es), ...welcome };
  const up = useMediaQuery((theme) => theme.breakpoints.up("sm"), { noSsr: true });
  const desktop = breakpoint === "auto" ? up : breakpoint === "desktop";
  const size = desktop ? "large" : "medium";
  const uid = useId().replace(/:/g, "");
  const idOf = (k) => `aa-auth-${uid}-${k}`;

  // Vista y pestaña: controladas o internas.
  const firstView = defaultView ?? (defaultTab === "signup" ? (showWelcome ? "signup-welcome" : "signup") : "login");
  const [innerView, setInnerView] = useState(firstView);
  const view = viewProp ?? innerView;
  const [returnView, setReturnView] = useState("login");
  const tab = tabProp ?? tabOf(view);

  const [values, setValues] = useState(() => ({
    user: initialValues.email || initialValues.phone || "",
    password: "", name: initialValues.name || "", phone: initialValues.phone || "", email: initialValues.email || "",
    signupPassword: "", googlePhone: initialValues.phone || "", forgotUser: initialValues.email || initialValues.phone || "",
    code: "", newPassword: "", confirmPassword: "", terms: false,
  }));
  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e?.target ? (e.target.type === "checkbox" ? e.target.checked : e.target.value) : e }));
  const [attempted, setAttempted] = useState({});
  const [pending, setPending] = useState(null); // vista con promesa pendiente
  const [googleLoading, setGoogleLoading] = useState(false);
  const [innerError, setInnerError] = useState(null);
  const [showPw, setShowPw] = useState(false);
  const [caps, setCaps] = useState(false);
  const [sentTo, setSentTo] = useState("");
  const [resendLeft, setResendLeft] = useState(0);
  const [retryLeft, setRetryLeft] = useState(0);
  const [online, setOnline] = useState(typeof navigator === "undefined" ? true : navigator.onLine !== false);

  const goTo = useCallback((v) => {
    if (viewProp === undefined) setInnerView(v);
    onViewChange?.(v);
    setInnerError(null);
    setShowPw(false);
    // Los errores de cada vista se muestran recién al enviarla: al cambiar
    // de vista se limpian los intentos anteriores.
    setAttempted({});
  }, [viewProp, onViewChange]);

  // Al abrir: vuelve a la vista inicial y precarga los valores nuevos.
  useEffect(() => {
    if (!open) return;
    setAttempted({}); setInnerError(null); setPending(null); setGoogleLoading(false);
    setValues((v) => ({
      ...v,
      user: v.user || initialValues.email || initialValues.phone || "",
      name: v.name || initialValues.name || "",
      phone: v.phone || initialValues.phone || "",
      email: v.email || initialValues.email || "",
      googlePhone: v.googlePhone || initialValues.phone || "",
      forgotUser: v.forgotUser || initialValues.email || initialValues.phone || "",
    }));
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  // Sin conexión: aviso automático y envío bloqueado.
  useEffect(() => {
    const on = () => setOnline(true), off = () => setOnline(false);
    window.addEventListener("online", on); window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);

  // Contadores (reenviar código y bloqueo por intentos).
  useEffect(() => {
    if (resendLeft <= 0 && retryLeft <= 0) return undefined;
    const id = setTimeout(() => { setResendLeft((s) => Math.max(0, s - 1)); setRetryLeft((s) => Math.max(0, s - 1)); }, 1000);
    return () => clearTimeout(id);
  }, [resendLeft, retryLeft]);
  useEffect(() => { if (serverError?.retryAfter) setRetryLeft(serverError.retryAfter); }, [serverError]);

  // ── Validación ─────────────────────────────────────────────────────
  const defaultErrors = (v) => {
    const e = {};
    if (v === "login") {
      e.user = !values.user.trim() ? T.errUserEmpty : !isEmail(values.user) && !isPhone(values.user) ? T.errUserFormat : "";
      e.password = !values.password ? T.errPassword : "";
    } else if (v === "signup") {
      e.name = !values.name.trim() ? T.errName : "";
      e.phone = onlyDigits(values.phone).length < 10 ? T.errPhone : "";
      e.email = values.email && !isEmail(values.email) ? T.errEmail : "";
      if (signupPassword) e.signupPassword = values.signupPassword.length < 8 ? T.errNewPassword : "";
      if (requireTerms) e.terms = !values.terms ? T.errTerms : "";
    } else if (v === "google-phone") {
      e.googlePhone = onlyDigits(values.googlePhone).length < 10 ? T.errPhone : "";
    } else if (v === "forgot-password") {
      e.forgotUser = !values.forgotUser.trim() ? T.errUserEmpty : !isEmail(values.forgotUser) && !isPhone(values.forgotUser) ? T.errUserFormat : "";
    } else if (v === "verify") {
      e.code = onlyDigits(values.code).length !== 6 ? T.errCode : "";
    } else if (v === "reset-password") {
      e.newPassword = values.newPassword.length < 8 ? T.errNewPassword : "";
      e.confirmPassword = values.confirmPassword !== values.newPassword ? T.errConfirm : "";
    }
    return e;
  };
  const errorsOf = (v) => ({ ...defaultErrors(v), ...(validate?.(v, values) ?? {}) });
  const errors = errorsOf(view);
  const err = (k) => (attempted[view] && errors[k]) || "";
  const ORDER = ["user", "password", "name", "phone", "email", "signupPassword", "terms", "googlePhone", "forgotUser", "code", "newPassword", "confirmPassword"];

  // Foco en el primer campo con error al intentar enviar.
  const focusFirstError = (errs) => {
    const k = ORDER.find((x) => errs[x]);
    if (k) setTimeout(() => document.getElementById(idOf(k))?.focus(), 0);
  };

  const run = async (v, fn, onOk) => {
    setInnerError(null);
    if (!online) { setInnerError({ view: v, message: T.offline }); return; }
    if (retryLeft > 0) return;
    setPending(v);
    try {
      const res = await fn?.();
      onOk?.(res);
    } catch (e) {
      if (!e?.silent) setInnerError({ view: v, message: e?.message && e.message !== "undefined" ? e.message : T.unexpected });
    } finally {
      setPending(null);
    }
  };

  const submit = (v) => (e) => {
    e?.preventDefault?.();
    if (pending) return;
    setAttempted((a) => ({ ...a, [v]: true }));
    const errs = errorsOf(v);
    if (Object.values(errs).some(Boolean)) { focusFirstError(errs); return; }
    const afterAuth = (dest) => {
      if (requireVerification) { setSentTo(dest); setResendLeft(resendSeconds); setReturnView(v); goTo("verify"); }
    };
    if (v === "login") {
      const user = normUser(values.user);
      run(v, () => onLogin?.({ user, password: values.password }), (res) => { if (res?.needsVerification || requireVerification) afterAuth(values.user.trim()); });
    } else if (v === "signup") {
      const data = { name: values.name.trim(), phone: onlyDigits(values.phone), email: values.email.trim().toLowerCase(), termsAccepted: values.terms };
      if (signupPassword) data.password = values.signupPassword;
      run(v, () => onSignup?.(data), (res) => { if (res?.needsVerification || requireVerification) afterAuth(verifyDestination ?? (values.phone.trim() || values.email.trim())); });
    } else if (v === "google-phone") {
      run(v, () => onGooglePhone?.(onlyDigits(values.googlePhone)));
    } else if (v === "forgot-password") {
      const user = normUser(values.forgotUser);
      run(v, () => onForgotPassword?.(user), () => { setSentTo(values.forgotUser.trim()); goTo("forgot-password-sent"); });
    } else if (v === "verify") {
      run(v, () => onVerify?.(onlyDigits(values.code)));
    } else if (v === "reset-password") {
      run(v, () => onResetPassword?.({ password: values.newPassword }), () => goTo("login"));
    }
  };

  const google = () => {
    if (googleLoading || pending) return;
    setInnerError(null);
    if (!online) { setInnerError({ view, message: T.offline }); return; }
    setGoogleLoading(true);
    Promise.resolve(onGoogle?.())
      .then((res) => { if (res?.needsPhone) { setReturnView(view); goTo("google-phone"); } })
      .catch((e) => { if (!e?.silent) setInnerError({ view, message: e?.message || T.unexpected }); })
      .finally(() => setGoogleLoading(false));
  };

  const resend = () => {
    if (resendLeft > 0) return;
    setResendLeft(resendSeconds);
    Promise.resolve(onResend?.()).catch((e) => setInnerError({ view: "verify", message: e?.message || T.unexpected }));
  };

  // Verificación: al completar los 6 dígitos se envía solo (también al pegar).
  const onCode = (e) => {
    const code = onlyDigits(e.target.value).slice(0, 6);
    setValues((v) => ({ ...v, code }));
    if (code.length === 6 && !pending) setTimeout(() => document.getElementById(idOf("verify-submit"))?.click(), 0);
  };

  const changeTab = (t) => {
    onTabChange?.(t);
    setAttempted({});
    setInnerError(null);
    goTo(t === "login" ? "login" : showWelcome ? "signup-welcome" : "signup");
  };

  // Error a mostrar en la vista actual: el del servidor (prop) o uno interno.
  const shownError = (!online && { view, message: T.offline })
    || (serverError && (!serverError.view || serverError.view === view) ? serverError : null)
    || (innerError?.view === view ? innerError : null);
  const errorAction = shownError?.action === "login"
    ? { label: T.tabLogin, onClick: () => { setValues((v) => ({ ...v, user: v.email || v.phone || v.user })); changeTab("login"); } }
    : shownError?.action;

  // Mientras hay una promesa pendiente no se cierra (no se pierde el envío).
  const close = () => { if (!pending) onClose?.(); };

  // ── Piezas ─────────────────────────────────────────────────────────
  // Text Field Primary con label flotante (Figma: Variant=Primary, Has Top
  // Label apagado): en reposo el label hace de placeholder y con foco o valor
  // sube al borde (Input Label). El error de validación tiene prioridad
  // sobre la ayuda del campo.
  const field = (k, { helperText, helperTone, onChange, ...props }) => (
    <AATextField
      key={k}
      {...props}
      id={idOf(k)}
      variant="primary"
      size={size}
      labelPlacement="floating"
      width="100%"
      value={values[k]}
      onChange={onChange ?? set(k)}
      error={Boolean(err(k))}
      helperText={err(k) || helperText}
      helperTone={err(k) ? "error" : helperTone}
      disabled={Boolean(pending)}
    />
  );
  const passwordField = (k, label, autoComplete, placeholder, help) => field(k, {
    label, placeholder, autoComplete, required: false,
    type: showPw ? "text" : "password",
    onKeyUp: (e) => setCaps(Boolean(e.getModifierState?.("CapsLock"))),
    onBlur: () => setCaps(false),
    helperText: caps ? T.capsLock : help,
    helperTone: caps ? "warning" : "neutral",
    endAdornment: (
      <AAIconButton
        size={desktop ? "medium" : "small"} variant="ghost"
        icon={showPw ? VisibilityOffOutlined : VisibilityOutlined}
        aria-label={showPw ? T.hidePassword : T.showPassword}
        onClick={() => setShowPw((s) => !s)}
      />
    ),
  });
  const primary = (label, v, extra = {}) => {
    const busy = pending === v;
    return (
      <Button
        id={idOf(`${v}-submit`)}
        type="submit" variant="contained" color="primary" size={size} fullWidth
        disabled={busy || retryLeft > 0 || !online}
        aria-busy={busy || undefined}
        startIcon={busy ? <CircularProgress size={16} color="inherit" /> : undefined}
        {...extra}
      >
        {label}
      </Button>
    );
  };
  const errorToast = shownError && (
    <AAToast
      tone="error" size="medium" title={shownError.title ?? shownError.message} width="100%" wrapTitle
      hasCloseButton={false} autoDismissMs={null} sx={{ boxShadow: "none" }}
      ctaLabel={errorAction?.label} onCta={errorAction?.onClick} closeOnCta={false}
    >
      {shownError.title ? shownError.message : retryLeft > 0 ? T.retryIn(retryLeft) : undefined}
    </AAToast>
  );
  const note = (() => {
    const n = typeof footerNote === "object" && footerNote !== null && !React.isValidElement(footerNote) ? footerNote[view] : footerNote;
    return n ? <Typography sx={{ fontSize: 14, lineHeight: "20px", letterSpacing: "0.1px", color: tokens.v["text-secondary"] }}>{n}</Typography> : null;
  })();
  const linkBtn = (label, onClick, extra = {}) => (
    // Button Link Medium del master (12/20 Bold, subrayado), no un Link suelto.
    <Button variant="link" color="primary" size="medium" type="button" onClick={onClick} {...extra} sx={{ alignSelf: "flex-start", ...extra.sx }}>{label}</Button>
  );
  const googleBlock = hasGoogle && (
    <>
      <AASocialLoginButton provider="google" size={size} fullWidth onClick={google} disabled={googleLoading || Boolean(pending)} aria-busy={googleLoading || undefined}>
        {googleLoading ? T.googleLoading : T.google}
      </AASocialLoginButton>
      <AADivider label={T.or} />
    </>
  );
  const heading = (title, text, icon) => (
    <Stack sx={{ gap: "8px" }}>
      <Stack direction="row" sx={{ alignItems: "center", gap: "12px" }}>
        {icon}
        <Typography component="h3" sx={{ fontSize: 18, lineHeight: "24px", fontWeight: 700, color: tokens.v["text-primary"] }}>{title}</Typography>
      </Stack>
      {text && <Typography sx={{ fontSize: 14, lineHeight: "20px", letterSpacing: "0.1px", color: tokens.v["text-secondary"] }}>{text}</Typography>}
    </Stack>
  );
  const form = (v, children) => (
    // key por vista: sin ella React reutiliza el botón del DOM que ocupa el
    // mismo lugar (el link "¿Olvidaste tu contraseña?" de Login pasaba a ser
    // el "Enviar" de Forgot Password en medio del clic y enviaba el form).
    <Box component="form" key={v} noValidate onSubmit={submit(v)}>
      <Stack sx={{ gap: "20px" }}>{children}</Stack>
    </Box>
  );
  const terms = () => {
    const links = termsLinks ?? TERMS_LINKS[locale] ?? TERMS_LINKS.es;
    const tpl = termsLabel ?? T.termsLabel;
    const parts = typeof tpl === "string" ? tpl.split(/(\{\d\})/) : [tpl];
    const termsErr = err("terms");
    return (
      <Stack sx={{ gap: "4px" }}>
        <Stack direction="row" sx={{ alignItems: "flex-start", gap: "4px", ml: "-9px" }}>
          <Checkbox
            id={idOf("terms")} checked={values.terms} onChange={set("terms")} disabled={Boolean(pending)}
            {...slots({ input: { "aria-invalid": Boolean(termsErr) || undefined, "aria-describedby": termsErr ? idOf("terms-error") : undefined, "aria-required": requireTerms || undefined } }, { input: "inputProps" })}
            sx={{ p: "9px" }}
          />
          <Typography component="label" htmlFor={idOf("terms")} sx={{ fontSize: 14, lineHeight: "20px", letterSpacing: "0.1px", color: tokens.v["text-primary"], pt: "10px", cursor: "pointer" }}>
            {parts.map((p, i) => {
              const m = typeof p === "string" && p.match(/^\{(\d)\}$/);
              const l = m && links[Number(m[1])];
              return l ? <Link key={i} href={l.href} target={l.target ?? "_blank"} rel="noopener noreferrer" onClick={l.onClick}>{l.label}</Link> : <React.Fragment key={i}>{p}</React.Fragment>;
            })}
          </Typography>
        </Stack>
        {termsErr && <AAHelperText tone="error" id={idOf("terms-error")}>{termsErr}</AAHelperText>}
      </Stack>
    );
  };

  // ── Vistas ─────────────────────────────────────────────────────────
  const views = {
    login: () => form("login", <>
      {googleBlock}
      {field("user", { label: T.userLabel, placeholder: T.userPlaceholder, autoComplete: "username", inputMode: "email", helperText: T.userHelp, helperTone: "neutral" })}
      {passwordField("password", T.passwordLabel, "current-password", T.passwordPlaceholder, T.passwordHelp)}
      {linkBtn(T.forgotLink, () => { setValues((x) => ({ ...x, forgotUser: x.forgotUser || x.user })); goTo("forgot-password"); })}
      {errorToast}
      {primary(T.continue, "login")}
      {note}
    </>),
    "signup-welcome": () => (
      <Stack sx={{ gap: "20px", alignItems: "center", textAlign: "center" }}>
        <Isotype height={48} />
        <Typography component="h3" sx={{ fontSize: 24, lineHeight: "32px", fontWeight: 700, color: tokens.v["text-primary"] }}>{W.title}</Typography>
        <Typography sx={{ fontSize: 14, lineHeight: "20px", letterSpacing: "0.1px", color: tokens.v["text-secondary"] }}>{W.subtitle}</Typography>
        <Box sx={{ alignSelf: "stretch", textAlign: "left", background: tokens.v["background-soft-default-primary"], borderRadius: "8px", p: "16px" }}>
          <AACheckList items={W.benefits} />
        </Box>
        <Button variant="contained" color="primary" size={size} fullWidth onClick={() => goTo("signup")}>{W.cta}</Button>
      </Stack>
    ),
    signup: () => form("signup", <>
      {googleBlock}
      {field("name", { label: T.nameLabel, placeholder: T.namePlaceholder, required: true, autoComplete: "given-name", helperText: T.nameHelp, helperTone: "neutral" })}
      {field("phone", { label: T.phoneLabel, placeholder: T.phonePlaceholder, required: true, type: "tel", autoComplete: "tel", inputMode: "tel", helperText: T.phoneHelp, helperTone: "neutral" })}
      {field("email", { label: T.emailLabel, placeholder: T.emailPlaceholder, type: "email", autoComplete: "email", helperText: T.emailHelp, helperTone: "neutral" })}
      {signupPassword && passwordField("signupPassword", T.passwordLabel, "new-password", T.signupPasswordPlaceholder, T.signupPasswordHelp)}
      {requireTerms !== null && terms()}
      {errorToast}
      {primary(T.continue, "signup")}
      {note}
    </>),
    "google-phone": () => form("google-phone", <>
      {heading(T.googlePhoneTitle, T.googlePhoneText, <AABrandIcon brand="google" size={24} decorative />)}
      {field("googlePhone", { label: T.phoneLabel, placeholder: T.phonePlaceholder, required: true, type: "tel", autoComplete: "tel", inputMode: "tel", helperText: T.phoneHelp, helperTone: "neutral" })}
      {errorToast}
      {primary(T.continue, "google-phone")}
      {linkBtn(T.back, () => goTo(returnView))}
    </>),
    "forgot-password": () => form("forgot-password", <>
      {heading(T.forgotTitle, T.forgotText)}
      {field("forgotUser", { label: T.userLabel, placeholder: T.userPlaceholder, autoComplete: "username", helperText: T.forgotHelp, helperTone: "neutral" })}
      {errorToast}
      {primary(T.send, "forgot-password")}
      {linkBtn(T.backToLogin, () => goTo("login"))}
    </>),
    "forgot-password-sent": () => (
      <Stack sx={{ gap: "20px" }}>
        <Box role="status">{heading(T.forgotSentTitle, T.forgotSentText(sentTo || values.forgotUser || "…"))}</Box>
        <Button variant="secondary" color="primary" size={size} fullWidth onClick={() => goTo("login")}>{T.backToLogin}</Button>
      </Stack>
    ),
    "reset-password": () => form("reset-password", <>
      {heading(T.resetTitle)}
      {passwordField("newPassword", T.newPasswordLabel, "new-password", T.signupPasswordPlaceholder, T.signupPasswordHelp)}
      {passwordField("confirmPassword", T.confirmPasswordLabel, "new-password", "")}
      {errorToast}
      {primary(T.save, "reset-password")}
      {linkBtn(T.backToLogin, () => goTo("login"))}
    </>),
    verify: () => form("verify", <>
      {heading(T.verifyTitle, T.verifyText(verifyDestination ?? (sentTo || values.phone || values.email || values.user || "…")))}
      {field("code", { label: T.codeLabel, placeholder: T.codePlaceholder, autoComplete: "one-time-code", inputMode: "numeric", pattern: "[0-9]*", maxLength: 6, onChange: onCode, helperText: T.codeHelp, helperTone: "neutral" })}
      {errorToast}
      {primary(T.verify, "verify")}
      <Stack direction="row" sx={{ justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
        {linkBtn(resendLeft > 0 ? T.resendIn(resendLeft) : T.resend, resend, { disabled: resendLeft > 0, "aria-live": "polite", sx: { ...(resendLeft > 0 && { color: tokens.v["text-disabled"], cursor: "default", textDecoration: "none" }) } })}
        {linkBtn(T.changeDest, () => goTo(returnView))}
      </Stack>
    </>),
  };

  return (
    <AAModal
      open={Boolean(open)}
      onClose={close}
      breakpoint={desktop ? "desktop" : "mobile"}
      width={desktop ? 580 : "calc(100vw - 32px)"}
      icon={PersonOutlined}
      headerTitle={T.headerTitle}
      bodyTitle={null}
      hasCta={false}
    >
      <Box sx={[{ fontSize: 14, lineHeight: "20px" }, ...(Array.isArray(sx) ? sx : [sx])]}>
        <Box sx={{ mb: "24px" }}>
          <AATabs
            items={[{ value: "login", label: T.tabLogin }, { value: "signup", label: T.tabSignup }]}
            value={tab}
            onChange={changeTab}
            size="medium"
            fullWidth
            ariaLabel={T.tabsLabel}
            idPrefix={idOf("tab")}
          />
        </Box>
        <Box role="tabpanel" id={`${idOf("tab")}-panel-${tab}`} aria-labelledby={`${idOf("tab")}-${tab}`}>
          {(views[view] ?? views.login)()}
        </Box>
      </Box>
    </AAModal>
  );
};
