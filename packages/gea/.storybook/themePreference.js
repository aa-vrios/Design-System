// Sin dependencia de React — usado tanto desde manager.js (bundle propio de
// Storybook, sin nuestro React) como importado por usePrefersDarkMode.js
// (que sí corre en el preview, con React). Mantenerlo separado evita que
// manager.js arrastre un import de "react" que su propio builder no
// necesariamente resuelve igual que el del preview.
export const getPrefersDarkMode = () =>
  typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)").matches
    : false;
