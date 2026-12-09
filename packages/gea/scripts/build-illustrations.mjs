// Genera src/components/Illustration/illustrationArt.js desde Humaaans
// (Pablo Stanley, CC0 — https://www.humaaans.com), y con eso un módulo por
// escena en src/components/Illustration/art/ (<escena>.js + index.js con los
// cargadores). AAIllustration carga cada escena recién cuando se usa: una
// app que muestra solo "success" no descarga las otras siete.
//
// Uso: node scripts/build-illustrations.mjs [carpeta]
//   Sin carpeta usa assets/humaaans (las piezas originales que usan las
//   escenas). Con carpeta, la "Flat Assets" del pack completo de Humaaans.
//
// Qué hace:
//   - toma los fondos (Single Pieces/Scene) y las figuras (Humaaans/*.svg)
//     que usan las escenas de abajo;
//   - cambia cada color de Humaaans por la variable de Figma del rol que le
//     toca (`illustration-*`, colección semántica, modos Light y Dark), como
//     `style="fill:var(--sb-v-illustration-…, #valor-light)"`: con AAProvider
//     o en el Storybook toma el modo activo; sin provider queda en light;
//   - en las figuras deja fijos los grises de la ropa; en los fondos el
//     blanco pasa a illustration-paper;
//   - deja los tonos de piel, el blanco de las figuras y las sombras (#000 con opacidad)
//     como vienen;
//   - quita ids que nadie referencia, redondea números a 2 decimales y deja
//     `__UID__` en los ids que sí se usan (máscaras), para que el componente
//     los haga únicos por instancia.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { figmaVarsLight } from "../src/figmaVars.js";

const SRC = process.argv[2] ?? path.resolve("assets/humaaans");
const OUT = path.resolve("src/components/Illustration/illustrationArt.js");

// Color de Humaaans → rol (variable `illustration-<rol>`)
const MAP = {
  "#89C5CC": "primary", "#2B44FF": "primary",
  "#69A1AC": "primary-strong", "#1F28CF": "primary-strong", "#5C63AB": "primary-strong",
  "#2026A2": "primary-deep", "#2F3676": "primary-deep",
  "#8991DC": "primary-mid", "#C1DEE2": "primary-soft",
  "#FF4133": "secondary", "#FF9B21": "secondary",
  "#DB2721": "secondary-strong", "#E87613": "secondary-strong",
  "#191847": "ink", "#323337": "ink", "#2C2C2C": "ink",
  "#C5CFD6": "line", "#CBCBCB": "line",
  "#DDE3E9": "line-soft", "#E4E4E4": "line-soft",
  "#AFB9C5": "mute", "#F2F2F2": "surface",
};

// Escenas: fondo + figuras [archivo, x, y, escala, espejo, cambio?] y,
// opcional, `decor` (dibujo propio entre el fondo y las figuras). Lienzo
// 740 × 680. `cambio` = { body, at }: reemplaza el torso de la figura por la
// pieza Single Pieces/Body/<body>.svg, ubicada en `at` (coordenadas de la
// figura). Así se arman poses que el pack no trae completas.
const HIGH_FIVE = { body: "Pointing Up", at: [40, 112] };

// Festejo de success: papel picado y destellos alrededor de las manos que
// chocan (370, 306). Dibujo propio del DS; {rol} = variable illustration-*.
const CONFETTI = [
  ...[[300, 190, 6, "secondary"], [440, 168, 5, "primary"], [372, 136, 7, "primary-mid"], [248, 250, 4, "secondary-strong"], [496, 238, 6, "secondary"], [330, 116, 4, "primary-strong"], [424, 214, 4, "primary-deep"], [512, 150, 4, "primary-mid"], [226, 176, 5, "primary"]]
    .map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="{${c}}"/>`),
  ...[[284, 148, 25, "primary"], [462, 126, -30, "secondary"], [402, 182, 60, "primary-strong"], [238, 210, -15, "primary-mid"], [508, 192, 40, "secondary-strong"], [350, 90, 15, "secondary"]]
    .map(([x, y, a, c]) => `<rect x="${x - 5}" y="${y - 8}" width="10" height="16" rx="2" transform="rotate(${a} ${x} ${y})" fill="{${c}}"/>`),
  `<path d="M340 170 l8 -8 l8 8 l8 -8 l8 8" fill="none" stroke="{secondary-strong}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  `<path d="M450 262 l8 -8 l8 8 l8 -8" fill="none" stroke="{primary}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  ...[[-150, 34], [-90, 40], [-30, 34]].map(([deg, len]) => {
    const r = (deg * Math.PI) / 180, x1 = 370 + Math.cos(r) * 34, y1 = 290 + Math.sin(r) * 34;
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${(x1 + Math.cos(r) * len * 0.6).toFixed(1)}" y2="${(y1 + Math.sin(r) * len * 0.6).toFixed(1)}" stroke="{secondary}" stroke-width="5" stroke-linecap="round"/>`;
  }),
].join("");

const SCENES = {
  success: { title: "Listo", bg: "Plants", decor: CONFETTI, figs: [["standing-3", 80, 200, 0.95, false, HIGH_FIVE], ["standing-13", 300, 200, 0.95, true, HIGH_FIVE]] },
  empty: { title: "Sin resultados", bg: "Wireframe", figs: [["standing-12", 400, 200, 0.95, true]] },
  error: { title: "Algo salió mal", bg: "Whiteboard", figs: [["standing-17", 420, 200, 0.95, true]] },
  welcome: { title: "Bienvenida", bg: "Home", figs: [["standing-15", 230, 200, 0.95, false]] },
  booking: { title: "Reserva confirmada", bg: "Home", figs: [["sitting-1", 70, 270, 0.95, false], ["standing-5", 400, 200, 0.95, true]] },
  advisor: { title: "Hablar con un asesor", bg: "Plants", figs: [["sitting-7", 60, 270, 0.95, false], ["sitting-4", 340, 270, 0.95, true]] },
  upload: { title: "Cargando tu alojamiento", bg: "Wireframe", figs: [["sitting-6", 380, 270, 0.95, true]] },
  offline: { title: "Sin conexión", bg: "Plants", figs: [["standing-2", 220, 200, 0.95, false]] },
};

const clean = (id) => id.replace(/[^A-Za-z0-9_-]/g, "_");
const round = (s) => s.replace(/-?\d+\.\d{3,}/g, (n) => String(Number(Number(n).toFixed(2))));

// En las figuras, los grises son ropa y objetos: quedan fijos (valor light)
// para que no se oscurezcan en dark. En los fondos, el blanco es papel o
// pantalla y pasa a illustration-paper.
const FIXED_IN_FIGURES = new Set(["line", "line-soft", "mute", "surface"]);

// Fin del elemento <g …> que empieza en `start` (balancea <g> y </g>).
function gEnd(s, start) {
  let depth = 0;
  for (const m of s.slice(start).matchAll(/<g\b[^>]*?(\/?)>|<\/g>/g)) {
    if (m[0].startsWith("</g")) depth--;
    else if (!m[0].endsWith("/>")) depth++;
    if (depth === 0) return start + m.index + m[0].length;
  }
  throw new Error("<g> sin cerrar");
}
const innerSvg = (s) => s.slice(s.indexOf(">", s.indexOf("<svg")) + 1, s.lastIndexOf("</svg>"));

function swapBody(s, { body, at }) {
  const i = s.indexOf('<g id="Body/');
  if (i < 0) throw new Error("La figura no tiene torso para reemplazar");
  const piece = innerSvg(fs.readFileSync(path.join(SRC, `Single Pieces/Body/${body}.svg`), "utf8"));
  return s.slice(0, i) + `<g id="Body/swap" transform="translate(${at[0]},${at[1]})">${piece}</g>` + s.slice(gEnd(s, i));
}

const roleVar = (role) => {
  const v = `illustration-${role}`;
  if (!figmaVarsLight[v]) throw new Error(`Falta la variable ${v} en src/figmaVars.js`);
  return `var(--sb-v-${v},${figmaVarsLight[v]})`;
};
const decorToSvg = (d) => d.replace(/\s(fill|stroke)="\{([a-z-]+)\}"/g, (_, prop, role) => ` style="${prop}:${roleVar(role)}"`);

function load(rel, key, isBg, change) {
  let s = fs.readFileSync(path.join(SRC, rel), "utf8");
  if (change) s = swapBody(s, change);
  const viewBox = s.match(/viewBox="([^"]+)"/)[1];
  let body = s.slice(s.indexOf(">", s.indexOf("<svg")) + 1, s.lastIndexOf("</svg>"));
  body = body.replace(/<title>[\s\S]*?<\/title>|<desc>[\s\S]*?<\/desc>|<!--[\s\S]*?-->/g, "");
  // ids referenciados: se conservan con prefijo único; el resto se quita
  const used = new Set([...body.matchAll(/url\(#([^)]+)\)|href="#([^"]+)"/g)].map((m) => m[1] || m[2]));
  const pre = `__UID__-${key}-`;
  body = body.replace(/\sid="([^"]+)"/g, (_, id) => (used.has(id) ? ` id="${pre}${clean(id)}"` : ""));
  body = body.replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${pre}${clean(id)})`);
  body = body.replace(/xlink:href="#([^"]+)"/g, (_, id) => `href="#${pre}${clean(id)}"`);
  // colores → variables, juntando fill y stroke de cada etiqueta en un style
  body = body.replace(/<([a-zA-Z]+)([^>]*?)(\/?)>/g, (tag, name, attrs, close) => {
    const style = [];
    const rest = attrs.replace(/\s(fill|stroke)="(#[0-9A-Fa-f]{6})"/g, (m, prop, hex) => {
      const role = MAP[hex.toUpperCase()] ?? (isBg && hex.toUpperCase() === "#FFFFFF" ? "paper" : null);
      if (!role) return m;
      const v = `illustration-${role}`;
      if (!figmaVarsLight[v]) throw new Error(`Falta la variable ${v} en src/figmaVars.js`);
      if (!isBg && FIXED_IN_FIGURES.has(role)) return ` ${prop}="${figmaVarsLight[v]}"`;
      style.push(`${prop}:var(--sb-v-${v},${figmaVarsLight[v]})`);
      return "";
    });
    return `<${name}${rest}${style.length ? ` style="${style.join(";")}"` : ""}${close}>`;
  });
  body = round(body).replace(/>\s+</g, "><").replace(/\s{2,}/g, " ").trim();
  return { viewBox, body };
}

const bgs = {};
const figs = {};
for (const sc of Object.values(SCENES)) {
  bgs[sc.bg] ??= load(`Single Pieces/Scene/${sc.bg}.svg`, `bg-${sc.bg}`, true);
  sc.figs = sc.figs.map(([f, x, y, k, flip, change]) => {
    const key = change ? `${f}~${clean(change.body).toLowerCase()}` : f;
    figs[key] ??= load(`Humaaans/${f}.svg`, key, false, change);
    return [key, x, y, k, flip];
  });
  if (sc.decor) sc.decor = round(decorToSvg(sc.decor));
}

const out = `// GENERADO por scripts/build-illustrations.mjs — no editar a mano.
// Arte: Humaaans de Pablo Stanley (CC0 1.0, https://www.humaaans.com),
// recoloreado con las variables illustration-* del DS de AA.
export const ILLUSTRATION_BACKGROUNDS = ${JSON.stringify(bgs, null, 1)};
export const ILLUSTRATION_FIGURES = ${JSON.stringify(figs, null, 1)};
export const ILLUSTRATION_SCENES = ${JSON.stringify(SCENES, null, 1)};
`;
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, out);
console.log(`${path.relative(process.cwd(), OUT)}: ${(out.length / 1024).toFixed(0)} KB, ${Object.keys(SCENES).length} escenas`);

// Un módulo por escena, ya armado (fondo + papel picado + figuras), con
// __UID__ en los ids para que cada instancia los haga únicos.
const ART = path.resolve("src/components/Illustration/art");
fs.mkdirSync(ART, { recursive: true });
for (const f of fs.readdirSync(ART)) if (f.endsWith(".js")) fs.rmSync(path.join(ART, f));
const { illustrationSvg } = await import(`${pathToFileURL(path.resolve("src/components/Illustration/illustrationSvg.js")).href}?t=${Date.now()}`);
const head = "// GENERADO por scripts/build-illustrations.mjs — no editar a mano.\n// Arte: Humaaans de Pablo Stanley (CC0 1.0), recoloreado para el DS de AA.\n";
const names = Object.keys(SCENES);
for (const n of names) {
  const svg = illustrationSvg(n, "__UID__");
  fs.writeFileSync(path.join(ART, `${n}.js`), `${head}export default ${JSON.stringify(svg)};\n`);
  console.log(`  art/${n}.js: ${(svg.length / 1024).toFixed(0)} KB`);
}
fs.writeFileSync(path.join(ART, "index.js"), `${head}// Cargadores: cada escena es un chunk aparte en el build de la librería.
export const ILLUSTRATION_NAMES = ${JSON.stringify(names)};
export const ILLUSTRATION_LOADERS = {
${names.map((n) => `  ${JSON.stringify(n)}: () => import("./${n}.js"),`).join("\n")}
};
`);
