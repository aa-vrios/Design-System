// Genera una entrada por componente a partir de src/index.js, para que los
// proyectos importen de a uno: `import { AAEmptyState } from "@alquiler-argentina/gea/EmptyState"`.
//
// src/index.js sigue siendo la única lista que se mantiene a mano: este script
// agrupa sus `export { … } from "…"` por carpeta de componente, escribe
// src/entries/<Nombre>.js y actualiza `exports` en package.json. Corre antes
// de cada build (ver `build:lib`).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const index = fs.readFileSync(path.join(root, "src/index.js"), "utf8");

// Módulos que no están en src/components/<Nombre>/: nombre de la entrada a mano.
const NAMED = {
  "./lib/AAProvider": "Provider",
  "./lib/AARadio": "Radio",
  "./lib/StateIcon": "StateIcon",
  "./theme": "theme",
  "./i18n/LocaleContext": "Provider",
  "./figma": "figma",
  "./lib/Density": "Provider",
  "./lib/format": "format",
  "./lib/useAAFormat": "format",
};

const groups = new Map();
const add = (name, line) => groups.set(name, [...(groups.get(name) || []), line]);

for (const [, names, from] of index.matchAll(/export\s*\{([^}]*)\}\s*from\s*"([^"]+)";/g)) {
  const specs = names.split(",").map((s) => s.trim()).filter(Boolean);
  if (from === "@mui/material") {
    // Componentes de MUI estilados solo por el tema (AAButton, AALink, …). Por nombre desde el barrel:
    // el `default` de `@mui/material/Button` llega como objeto al SSR de Next con MUI 5 (CJS)
    for (const spec of specs) add(spec.split(/\s+as\s+/)[0], `export { ${spec} } from "@mui/material";`);
    continue;
  }
  const comp = from.match(/^\.\/components\/([^/]+)\//);
  const name = comp ? comp[1] : NAMED[from];
  if (!name) throw new Error(`gen-entries: no sé a qué entrada va "${from}" (sumalo a NAMED)`);
  add(name, `export { ${specs.join(", ")} } from "../${from.slice(2)}";`);
}

const dir = path.join(root, "src/entries");
fs.rmSync(dir, { recursive: true, force: true });
fs.mkdirSync(dir);
const entries = [...groups.keys()].sort();
for (const name of entries) {
  fs.writeFileSync(path.join(dir, `${name}.js`), `// Generado por scripts/gen-entries.mjs desde src/index.js. No editar.\n${groups.get(name).join("\n")}\n`);
}

const pkgPath = path.join(root, "package.json");
const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
const exp = (base) => ({ types: `./dist/types/${base}.d.ts`, import: `./dist/${base}.js`, require: `./dist/${base}.cjs` });
pkg.exports = {
  ".": exp("index"),
  ...Object.fromEntries(entries.map((n) => [`./${n}`, exp(`entries/${n}`)])),
  "./tokens/*": "./tokens/*",
  "./AI-USAGE.md": "./AI-USAGE.md",
  "./package.json": "./package.json",
};
// TS con moduleResolution "node" (apollo) ignora `exports`: los tipos de cada entrada van por acá
pkg.typesVersions = { "*": Object.fromEntries(entries.map((n) => [n, [`dist/types/entries/${n}.d.ts`]])) };
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
console.log(`gen-entries: ${entries.length} entradas → ${entries.join(", ")}`);
