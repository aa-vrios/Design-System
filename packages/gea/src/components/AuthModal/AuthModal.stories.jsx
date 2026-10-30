// Historias de Storybook. El componente vive en ./AuthModal.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Button } from "@mui/material";
import { AAAuthModal } from "./AuthModal";

export default {
  title: "Feedback/Auth Modal",
  component: AAAuthModal,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: "Modal de ingreso y registro compuesto con piezas del DS. Vistas: login, signup-welcome, signup, google-phone, forgot-password, forgot-password-sent, reset-password y verify. Valida al enviar, muestra errores por campo y del servidor, y bloquea el envío mientras la promesa está pendiente o sin conexión." },
      story: { inline: false, height: "820px" },
    },
  },
};

const wait = (ms, value) => new Promise((r) => setTimeout(() => r(value), ms));
const fail = (ms, message) => new Promise((_, rej) => setTimeout(() => rej(new Error(message)), ms));
const handlers = {
  onLogin: () => wait(900),
  onSignup: () => wait(900),
  onGoogle: () => wait(900, { needsPhone: true }),
  onGooglePhone: () => wait(900),
  onForgotPassword: () => wait(900),
  onResetPassword: () => wait(900),
  onVerify: () => wait(900),
  onResend: () => wait(300),
};
const WELCOME = { title: "Lorem ipsum dolor sit amet", subtitle: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", benefits: ["Lorem ipsum dolor sit amet", "Consectetur adipiscing elit", "Sed do eiusmod tempor"], cta: "Lorem ipsum" };
const NOTE = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.";

const Demo = ({ label = "Abrir", ...props }) => {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button variant="contained" onClick={() => setOpen(true)}>{label}</Button>
      <AAAuthModal open={open} onClose={() => setOpen(false)} footerNote={NOTE} welcome={WELCOME} {...handlers} {...props} />
    </>
  );
};
const story = (props, name) => { const S = () => <Demo {...props} />; S.storyName = name; return S; };

export const LoginDesktop = story({ breakpoint: "desktop", defaultView: "login" }, "Login · Desktop");
export const LoginMobile = story({ breakpoint: "mobile", defaultView: "login" }, "Login · Mobile");
LoginMobile.parameters = { viewport: { defaultViewport: "mobile1" } };
export const SignupWelcomeDesktop = story({ breakpoint: "desktop", defaultTab: "signup", showWelcome: true }, "Signup · Welcome · Desktop");
export const SignupWelcomeMobile = story({ breakpoint: "mobile", defaultTab: "signup", showWelcome: true }, "Signup · Welcome · Mobile");
export const SignupDesktop = story({ breakpoint: "desktop", defaultView: "signup" }, "Signup · Desktop");
export const SignupMobile = story({ breakpoint: "mobile", defaultView: "signup" }, "Signup · Mobile");
export const GooglePhoneDesktop = story({ breakpoint: "desktop", defaultView: "google-phone" }, "Google · Phone · Desktop");
export const GooglePhoneMobile = story({ breakpoint: "mobile", defaultView: "google-phone" }, "Google · Phone · Mobile");
export const ForgotDesktop = story({ breakpoint: "desktop", defaultView: "forgot-password" }, "Forgot Password · Desktop");
export const ForgotMobile = story({ breakpoint: "mobile", defaultView: "forgot-password" }, "Forgot Password · Mobile");
export const ForgotSentDesktop = story({ breakpoint: "desktop", defaultView: "forgot-password-sent", initialValues: { email: "lorem@ipsum.com" } }, "Forgot Password · Sent · Desktop");
export const ForgotSentMobile = story({ breakpoint: "mobile", defaultView: "forgot-password-sent", initialValues: { email: "lorem@ipsum.com" } }, "Forgot Password · Sent · Mobile");
export const ResetDesktop = story({ breakpoint: "desktop", defaultView: "reset-password" }, "Reset Password · Desktop");
export const ResetMobile = story({ breakpoint: "mobile", defaultView: "reset-password" }, "Reset Password · Mobile");
export const VerifyDesktop = story({ breakpoint: "desktop", defaultView: "verify", verifyDestination: "11 0000-0000" }, "Verify · Desktop");
export const VerifyMobile = story({ breakpoint: "mobile", defaultView: "verify", verifyDestination: "11 0000-0000" }, "Verify · Mobile");

export const Prefilled = story({ breakpoint: "desktop", defaultView: "signup", initialValues: { name: "Lorem", phone: "1100000000", email: "lorem@ipsum.com" } }, "Con valores precargados");
export const ValidationErrors = () => {
  React.useEffect(() => { const id = setTimeout(() => document.querySelector("form button[type=submit]")?.click(), 400); return () => clearTimeout(id); }, []);
  return <Demo breakpoint="desktop" defaultView="signup" />;
};
ValidationErrors.storyName = "Con errores de validación";
export const WrongCredentials = story({ breakpoint: "desktop", defaultView: "login", serverError: { view: "login", message: "El email o la contraseña no coinciden." } }, "Error del servidor · Credenciales");
export const AccountExists = story({ breakpoint: "desktop", defaultView: "signup", initialValues: { name: "Lorem", phone: "1100000000" }, serverError: { view: "signup", message: "Ya hay una cuenta con este teléfono.", action: "login" } }, "Error del servidor · Cuenta existente");
export const RateLimited = story({ breakpoint: "desktop", defaultView: "login", serverError: { view: "login", title: "Demasiados intentos", message: "Por seguridad, espera un momento antes de volver a intentar.", retryAfter: 30 } }, "Error del servidor · Demasiados intentos");
export const ExpiredCode = story({ breakpoint: "desktop", defaultView: "verify", serverError: { view: "verify", message: "El código venció. Pide uno nuevo." } }, "Error del servidor · Código vencido");
export const GoogleFailed = story({ breakpoint: "desktop", defaultView: "login", onGoogle: () => fail(800, "No pudimos conectar con Google. Intenta de nuevo.") }, "Google cancelado o fallido (tocar el botón)");
export const Loading = story({ breakpoint: "desktop", defaultView: "login", initialValues: { email: "lorem@ipsum.com" }, onLogin: () => wait(60000) }, "Con carga (completar y continuar)");
export const SignupWithPassword = story({ breakpoint: "desktop", defaultView: "signup", signupPassword: true }, "Signup con contraseña");
export const WithoutGoogle = story({ breakpoint: "desktop", defaultView: "login", hasGoogle: false }, "Sin Google");
