// Único archivo de Figma del DS AA (source of truth de diseño, distinto del
// prototipo interactivo "Figma Make" que se linkea aparte desde cases.js en
// el portfolio). node-id acepta tanto "19:1082" (como aparece en Figma) como
// "19-1082" (formato de URL) — se normaliza acá para no repetir el replace
// en cada story.
export const FIGMA_FILE_URL = "https://www.figma.com/design/TWzG4DJssyGQBPeNoDak7J/AA---Design-System-V2-2026";

export function figmaNodeUrl(nodeId) {
  const dash = nodeId.replace(":", "-");
  return `${FIGMA_FILE_URL}?node-id=${dash}&m=dev`;
}

// markdown embebible en parameters.docs.description.component de cada story
// — nodeId es opcional: sin verificar contra la API no linkeamos a un frame
// específico, mejor el archivo completo que un node-id inventado.
export function figmaLinkMarkdown(nodeId) {
  const url = nodeId ? figmaNodeUrl(nodeId) : FIGMA_FILE_URL;
  const label = nodeId ? "Ver en Figma →" : "Ver en Figma (archivo completo) →";
  return `[${label}](${url})`;
}
