// Genera src/figmaVars.js desde los exports de variables de Figma
// (tokens/light.tokens.json y tokens/dark.tokens.json, colección
// "Tokens - Semantic Colors"). Cada variable queda con su nombre de Figma
// (ej. "button-primary-error-bg") y su valor en cada modo, para que los
// componentes apunten a la misma variable que el master.
//
// Uso: node scripts/figma-vars.mjs   (después de re-exportar los JSON)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const load = (f) => JSON.parse(fs.readFileSync(path.join(root, "tokens", f), "utf8"));

const flatten = (obj, prefix = []) => {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (k.startsWith("$")) continue;
    if (v && typeof v === "object" && "$value" in v) out[[...prefix, k].join(".")] = v.$value;
    else if (v && typeof v === "object") Object.assign(out, flatten(v, [...prefix, k]));
  }
  return out;
};

const toHex = (val, all, seen = 0) => {
  if (typeof val === "string" && val.startsWith("{")) {
    if (seen > 10) throw new Error("alias circular " + val);
    const key = val.slice(1, -1);
    if (!(key in all)) throw new Error("alias sin resolver " + val);
    return toHex(all[key], all, seen + 1);
  }
  if (val && typeof val === "object" && "hex" in val) {
    const hex = val.hex.toLowerCase();
    const a = val.alpha ?? 1;
    return a < 1 ? hex + Math.round(a * 255).toString(16).padStart(2, "0") : hex;
  }
  return null;
};

const build = (file) => {
  const all = flatten(load(file));
  const out = {};
  const seen = new Map();
  for (const [key, val] of Object.entries(all)) {
    const hex = toHex(val, all);
    if (!hex) continue;
    const parts = key.split(".");
    let name = parts.at(-1);
    // Nombres repetidos (ej. Chips/Neutral/chip-primary-bg) llevan el grupo.
    if (seen.has(name) && seen.get(name) !== key) name = `${parts.at(-2).toLowerCase()}-${name}`;
    seen.set(parts.at(-1), seen.get(parts.at(-1)) ?? key);
    out[name] = hex;
  }
  return out;
};

const light = build("light.tokens.json");
const dark = build("dark.tokens.json");
const header = `// GENERADO por scripts/figma-vars.mjs desde tokens/*.tokens.json — no editar a mano.
// Variables semánticas de color del Figma (colección "Tokens - Semantic
// Colors"), con su nombre original, en modo Light y Dark.
`;
fs.writeFileSync(
  path.join(root, "src", "figmaVars.js"),
  header + `export const figmaVarsLight = ${JSON.stringify(light, null, 2)};\n\nexport const figmaVarsDark = ${JSON.stringify(dark, null, 2)};\n`
);
console.log("variables:", Object.keys(light).length, "light /", Object.keys(dark).length, "dark");
