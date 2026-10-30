import { addons } from "@storybook/manager-api";
import { create } from "@storybook/theming";
import { getPrefersDarkMode } from "./themePreference";

const BRAND = {
  brandTitle: "AA Design System — Marco Mejías",
  brandUrl: "https://marcomejias.vercel.app",
};
const THEME = {
  light: create({ base: "light", ...BRAND }),
  dark: create({ base: "dark", ...BRAND }),
};
const resolve = (mode) => (mode === "auto" ? (getPrefersDarkMode() ? "dark" : "light") : mode);

// Al arrancar, `api.getGlobals()` todavía no reflejó el `globals=theme:x`
// persistido en la URL (Storybook lo sincroniza un instante después) —
// devuelve el default declarado en preview.jsx ("auto") aunque la URL diga
// "dark". Leer la URL a mano evita ese desfasaje, que si no se generaba un
// loop de reloads infinito (ver nota más abajo).
function readThemeFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const pair = (params.get("globals") || "").split(";").find((kv) => kv.startsWith("theme:"));
  return pair ? pair.split(":")[1] : "auto";
}

// Set inicial: si el modo persistido/URL ya es "dark" (o "auto" con el SO en
// dark), arrancar directo en el tema oscuro — así no hay flash de tema claro
// antes de que el addon de abajo aplique el que corresponde.
addons.setConfig({ theme: THEME[resolve(readThemeFromUrl())] });

// El toggle Light/Dark/Auto (globals.theme, definido en preview.jsx) hasta
// ahora solo cambiaba el CONTENIDO del story — el <iframe> donde vive el
// componente. La interfaz propia de Storybook (sidebar CON LA LISTA DE
// COMPONENTES, toolbar, panel de addons) vive en este archivo aparte con
// un tema fijo, sin escuchar ese toggle — quedaba blanca aunque el story
// estuviera en dark.
//
// Probado y confirmado: `addons.setConfig({ theme })` SÍ aplica bien en el
// mount inicial, pero llamado de nuevo DESPUÉS de ese mount — ej. al tocar
// el toggle en vivo — NO re-renderiza los paneles ya montados (sidebar,
// panel de controles): quedan con el tema viejo aunque `setConfig` se haya
// llamado. Es una limitación real del manager de Storybook 8.6, no un error
// en cómo se escucha el evento (se probó primero un listener suelto sobre
// `addons.getChannel()`, y este patrón con `addons.register`+`api.on` — el
// recomendado — ninguno de los dos re-renderiza el árbol ya montado en
// vivo). Solución práctica: cuando el tema resuelto cambia después del
// mount inicial, forzar un reload — la URL ya persiste `globals=theme:x`,
// así que al recargar la misma story se abre de nuevo con el tema correcto
// ya aplicado desde el arranque.
//
// OJO — bug ya resuelto que vale dejar documentado: la primera versión leía
// el estado inicial con `api.getGlobals()` (no la URL), que en ese momento
// todavía reportaba el default "auto" aunque la URL ya dijera "dark" — el
// evento legítimo que llegaba un instante después con el valor real
// "dark" se interpretaba entonces como un cambio post-mount y disparaba un
// reload; ese reload volvía a arrancar con el mismo `api.getGlobals()`
// desactualizado, y volvía a reloadear — un loop infinito. Se resolvió
// leyendo el valor inicial de la URL directamente (arriba) en vez de
// `api.getGlobals()`, que solo se usa para los cambios de SO en "Auto".
addons.register("aa-theme-sync", (api) => {
  let lastResolved = resolve(readThemeFromUrl());
  const applyTheme = (mode) => {
    const resolved = resolve(mode);
    if (resolved === lastResolved) return;
    lastResolved = resolved;
    window.location.reload();
  };
  api.on("globalsUpdated", ({ globals }) => applyTheme(globals?.theme ?? "auto"));
  // Si el toggle está en "Auto" y el usuario cambia el modo de su SO en
  // vivo (sin tocar nada acá), también hay que re-resolver.
  if (typeof window !== "undefined" && window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", () => applyTheme(api.getGlobals()?.theme ?? "auto"));
  }
});
