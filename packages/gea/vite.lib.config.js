// Build de la librería (@alquiler-argentina/gea). El Storybook usa su
// propio build; esto genera dist/ para publicar.
import { defineConfig } from "vite";
import { resolve } from "node:path";
import { readdirSync } from "node:fs";

// React, MUI y Emotion los pone cada proyecto (peerDependencies): así no se
// duplican y el tema se comparte con el resto de la app.
const external = [/^react($|\/)/, /^react-dom($|\/)/, /^@mui\//, /^@emotion\//];

// Una entrada por componente (src/entries, generadas por scripts/gen-entries.mjs)
// más el índice completo. preserveModules deja cada módulo en su archivo: el
// tema y los tokens se comparten entre entradas en vez de copiarse en cada una.
const input = {
  index: resolve(__dirname, "src/index.js"),
  ...Object.fromEntries(
    readdirSync(resolve(__dirname, "src/entries")).map((f) => [`entries/${f.replace(/\.js$/, "")}`, resolve(__dirname, "src/entries", f)]),
  ),
};

// dist/ sin "type" (como el esm/ de MUI 5): con "module", webpack (Next) toma el default de MUI 5 en CJS
// como el objeto `exports` y el SSR rompe. Repite sideEffects porque webpack lee el package.json más cercano
const distScope = {
  name: "dist-scope",
  generateBundle() {
    this.emitFile({ type: "asset", fileName: "package.json", source: '{ "sideEffects": false }\n' });
  },
};

export default defineConfig({
  plugins: [distScope],
  esbuild: { jsx: "automatic" },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: true,
    // Logos de marca, badges de tiendas y fotos de avatar van embebidos en
    // el JS: el proyecto no necesita configurar nada para servirlos.
    assetsInlineLimit: 100_000_000,
    lib: { entry: input, formats: ["es", "cjs"] },
    rollupOptions: {
      external,
      // Sin esto quedan `import "@mui/material"` sueltos donde el uso se eliminó (solo lo usaban las stories)
      treeshake: { moduleSideEffects: "no-external" },
      output: [
        { format: "es", preserveModules: true, preserveModulesRoot: "src", entryFileNames: "[name].js" },
        { format: "cjs", preserveModules: true, preserveModulesRoot: "src", entryFileNames: "[name].cjs", exports: "named" },
      ],
    },
  },
});
