import React, { useRef, useState } from "react";

// Panel de handoff: HTML renderizado real + CSS computado real de cada
// story, para un equipo que no trabaja en React/MUI y necesita los estilos
// crudos (no solo el JSX que ya muestra el "Show code" nativo de
// Storybook). Colapsado por defecto — la captura del DOM/estilos se hace
// recién al abrir el panel (onToggle), no en cada render de la story.
const STYLE_PROPS = [
  "display", "position", "box-sizing",
  "width", "height", "padding", "margin",
  "background-color", "background-image", "color",
  "border", "border-radius", "box-shadow", "outline",
  "font-family", "font-size", "font-weight", "line-height", "letter-spacing",
  "text-align", "text-decoration", "text-transform",
  "flex-direction", "align-items", "justify-content", "gap",
  "cursor", "transition",
];

// Formateador de indentado simple vía regex — no es un parser DOM completo,
// pero alcanza para que el HTML capturado sea legible en el panel en vez de
// un string de una sola línea.
function prettyPrintHtml(html) {
  const lines = html.replace(/></g, ">\n<").split("\n");
  let depth = 0;
  const out = [];
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    const isClosing = /^<\//.test(line);
    const isVoidOrSelfClosing = /\/>$|^<(br|img|input|hr|meta|link)\b[^>]*>$/i.test(line);
    const isOpenCloseSameLine = /^<[^/][^>]*>.*<\/[^>]+>$/.test(line);
    if (isClosing) depth = Math.max(0, depth - 1);
    out.push("  ".repeat(depth) + line);
    if (!isClosing && !isVoidOrSelfClosing && !isOpenCloseSameLine) depth += 1;
  }
  return out.join("\n");
}

// Clases `css-xxxxx` son hashes de Emotion (MUI) — cambian entre builds y no
// sirven como selector estable para que un dev los copie; se filtran, se
// usan las clases semánticas reales (MuiButton-root, MuiButton-contained…).
function extractCss(root) {
  const seen = new Set();
  const blocks = [];
  const walk = (el) => {
    if (el.nodeType !== 1 || blocks.length >= 30) return;
    const tag = el.tagName.toLowerCase();
    const classes = (el.getAttribute("class") || "")
      .split(/\s+/)
      .filter(Boolean)
      .filter((c) => !/^css-/.test(c));
    const selector = classes.length ? `.${classes.join(".")}` : tag;
    if (!seen.has(selector)) {
      seen.add(selector);
      const cs = getComputedStyle(el);
      const decls = STYLE_PROPS
        .map((p) => [p, cs.getPropertyValue(p)])
        .filter(([, v]) => v && v !== "none" && v !== "normal" && v !== "auto" && v !== "0px")
        .map(([p, v]) => `  ${p}: ${v};`)
        .join("\n");
      if (decls) blocks.push(`${selector} {\n${decls}\n}`);
    }
    for (const child of el.children) walk(child);
  };
  walk(root);
  return blocks.join("\n\n");
}

const PANEL_LABEL = { fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#a6a6a6", marginBottom: 4 };
const PANEL_CODE = { margin: 0, padding: 12, background: "#141414", color: "#f2f2f2", borderRadius: 6, fontSize: 11, lineHeight: 1.5, overflow: "auto", maxHeight: 320, fontFamily: "'SF Mono', Menlo, monospace" };

export const CodeInspector = ({ children }) => {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const [snapshot, setSnapshot] = useState(null);

  const handleToggle = (e) => {
    const isOpen = e.target.open;
    setOpen(isOpen);
    if (isOpen && ref.current) {
      setSnapshot({
        html: prettyPrintHtml(ref.current.innerHTML),
        css: extractCss(ref.current),
      });
    }
  };

  return (
    <div>
      <div ref={ref}>{children}</div>
      <details onToggle={handleToggle} style={{ marginTop: 24, border: "1px solid #e0e0e0", borderRadius: 8, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        <summary style={{ cursor: "pointer", padding: "10px 14px", fontSize: 12, fontWeight: 700, color: "#595959", userSelect: "none" }}>
          {"</>"} HTML / CSS renderizado (para handoff)
        </summary>
        {open && snapshot && (
          <div style={{ padding: "0 14px 14px", display: "flex", flexDirection: "column", gap: 12 }}>
            <div>
              <div style={PANEL_LABEL}>HTML</div>
              <pre style={PANEL_CODE}><code>{snapshot.html}</code></pre>
            </div>
            <div>
              <div style={PANEL_LABEL}>CSS (computado, valores reales)</div>
              <pre style={PANEL_CODE}><code>{snapshot.css}</code></pre>
            </div>
            <div style={{ fontSize: 10, color: "#a6a6a6" }}>
              Nota: contenido que se portea fuera del árbol (dropdowns/menús/tooltips abiertos de MUI) no aparece acá — solo el markup que vive dentro del contenedor de la story.
            </div>
          </div>
        )}
      </details>
    </div>
  );
};
