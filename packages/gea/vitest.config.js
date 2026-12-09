// Tests de componentes (npm test). jsdom + Testing Library; no afecta el
// build de la librería ni el del Storybook.
import { defineConfig } from "vitest/config";

export default defineConfig({
  esbuild: { jsx: "automatic" },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{js,jsx}"],
    exclude: ["src/**/*.browser.test.{js,jsx}", "node_modules/**"],
    // MUI importa react-transition-group con rutas de carpeta que Node no
    // resuelve en ESM: se procesa con Vite en vez de cargarlo directo.
    server: { deps: { inline: [/@mui\//] } },
    // Procesar MUI archivo por archivo es lento: con la suite completa en
    // paralelo, un test que solo tarda 2 s pasaba los 5 s por defecto.
    testTimeout: 15000,
    // Mismo margen para hooks (render en beforeEach, etc.).
    hookTimeout: 15000,
    // Reusar los workers entre archivos (1.28.13): cada archivo arrancaba un
    // jsdom y volvía a transformar MUI. Los tests limpian con cleanup y no
    // dependen de estado de módulo.
    isolate: true,
  },
});
