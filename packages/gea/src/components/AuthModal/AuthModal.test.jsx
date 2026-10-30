import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent, waitFor } from "@testing-library/react";
import { AAProvider } from "../../lib/AAProvider";
import { AAAuthModal } from "./AuthModal";

afterEach(cleanup);
const r = (ui) => render(<AAProvider>{ui}</AAProvider>);
const submit = () => fireEvent.click(screen.getByRole("button", { name: /^(Continuar|Enviar|Verificar|Guardar contraseña)$/ }));

describe("AAAuthModal", () => {
  it("login: valida al enviar, marca aria-invalid y llama a onLogin normalizado", async () => {
    const onLogin = vi.fn(() => Promise.resolve());
    r(<AAAuthModal open breakpoint="desktop" onLogin={onLogin} />);
    expect(screen.getByRole("tablist", { name: "Ingresar o crear cuenta" })).toBeTruthy();
    expect(screen.queryByText("Ingresa tu email o teléfono.")).toBeNull();
    submit();
    expect(screen.getByText("Ingresa tu email o teléfono.")).toBeTruthy();
    expect(screen.getByLabelText("Email o teléfono").getAttribute("aria-invalid")).toBe("true");
    fireEvent.change(screen.getByLabelText("Email o teléfono"), { target: { value: " Lorem@Ipsum.com " } });
    fireEvent.change(screen.getByLabelText("Contraseña"), { target: { value: "secreto" } });
    submit();
    await waitFor(() => expect(onLogin).toHaveBeenCalledWith({ user: "lorem@ipsum.com", password: "secreto" }));
  });
  it("muestra y oculta la contraseña", () => {
    r(<AAAuthModal open breakpoint="desktop" />);
    const pw = screen.getByLabelText("Contraseña");
    expect(pw.getAttribute("type")).toBe("password");
    fireEvent.click(screen.getByRole("button", { name: "Mostrar contraseña" }));
    expect(screen.getByLabelText("Contraseña").getAttribute("type")).toBe("text");
  });
  it("signup: exige términos y precarga valores", async () => {
    const onSignup = vi.fn(() => Promise.resolve());
    r(<AAAuthModal open breakpoint="desktop" defaultView="signup" initialValues={{ name: "Ana", phone: "11 2222-3333" }} onSignup={onSignup} />);
    expect(screen.getByLabelText(/Nombre/).value).toBe("Ana");
    submit();
    expect(screen.getByText("Para continuar, acepta los términos y la política de privacidad.")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox"));
    submit();
    await waitFor(() => expect(onSignup).toHaveBeenCalledWith({ name: "Ana", phone: "1122223333", email: "", termsAccepted: true }));
  });
  it("error del servidor con acción Ingresar cambia de pestaña y lleva el dato", () => {
    r(<AAAuthModal open breakpoint="desktop" defaultView="signup" initialValues={{ phone: "1122223333" }} serverError={{ view: "signup", message: "Ya hay una cuenta con este teléfono.", action: "login" }} />);
    expect(screen.getByRole("alert")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Ingresar" }));
    expect(screen.getByLabelText("Email o teléfono").value).toBe("1122223333");
  });
  it("Google sin teléfono pasa a pedirlo; olvidé mi contraseña confirma el envío", async () => {
    r(<AAAuthModal open breakpoint="desktop" onGoogle={() => Promise.resolve({ needsPhone: true })} onForgotPassword={() => Promise.resolve()} />);
    fireEvent.click(screen.getByRole("button", { name: "Continuar con Google" }));
    await screen.findByText("Conectaste tu cuenta de Google");
    fireEvent.click(screen.getByRole("button", { name: "Volver" }));
    fireEvent.click(screen.getByRole("button", { name: "¿Olvidaste tu contraseña?" }));
    fireEvent.change(screen.getByLabelText("Email o teléfono"), { target: { value: "ana@mail.com" } });
    submit();
    await screen.findByText("Revisa tu email o tus mensajes");
  });
  it("al pasar a otra vista no muestra errores hasta enviarla", () => {
    const onForgotPassword = vi.fn(() => Promise.resolve());
    r(<AAAuthModal open breakpoint="desktop" onForgotPassword={onForgotPassword} />);
    submit();
    expect(screen.getByText("Ingresa tu email o teléfono.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "¿Olvidaste tu contraseña?" }));
    expect(screen.getByRole("button", { name: "Enviar" })).toBeTruthy();
    expect(screen.queryByText("Ingresa tu email o teléfono.")).toBeNull();
    expect(screen.getByLabelText("Email o teléfono").getAttribute("aria-invalid")).not.toBe("true");
    expect(onForgotPassword).not.toHaveBeenCalled();
    submit();
    expect(screen.getByText("Ingresa tu email o teléfono.")).toBeTruthy();
  });
  it("verify: el código es numérico, one-time-code y se envía solo al completar 6 dígitos", async () => {
    const onVerify = vi.fn(() => Promise.resolve());
    r(<AAAuthModal open breakpoint="desktop" defaultView="verify" onVerify={onVerify} />);
    const code = screen.getByLabelText("Código de verificación");
    expect(code.getAttribute("autocomplete")).toBe("one-time-code");
    expect(code.getAttribute("inputmode")).toBe("numeric");
    fireEvent.change(code, { target: { value: "12 34 56" } });
    await waitFor(() => expect(onVerify).toHaveBeenCalledWith("123456"));
  });
});
