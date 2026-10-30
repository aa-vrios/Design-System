// Tests de componentes (npm test). jsdom + Testing Library; no afecta el
// build de la librería ni el del Storybook.
import { defineConfig } from "vitest/config";

export default defineConfig({
  esbuild: { jsx: "automatic" },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{js,jsx}"],
    // MUI importa react-transition-group con rutas de carpeta que Node no
    // resuelve en ESM: se procesa con Vite en vez de cargarlo directo.
    server: { deps: { inline: [/@mui\//] } },
  },
});
