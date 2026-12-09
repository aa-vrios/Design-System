// Validaciones por defecto (se pueden pisar con `validate`).
export const onlyDigits = (s) => (s || "").replace(/\D/g, "");
export const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((s || "").trim());
export const isPhone = (s, min = 10, max = 13) => { const d = onlyDigits(s); return d.length >= min && d.length <= max; };
export const normUser = (u) => (isEmail(u) ? u.trim().toLowerCase() : onlyDigits(u));

export const VIEWS_OF_TAB = { login: ["login", "forgot-password", "forgot-password-sent", "reset-password"], signup: ["signup-welcome", "signup", "google-phone"] };
export const tabOf = (view) => (VIEWS_OF_TAB.signup.includes(view) ? "signup" : "login");
