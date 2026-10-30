// Tokens del modo DARK que no tienen variable semántica en el Figma. El
// resto de los grupos (brand, text, chips…) se arma en theme.js desde
// figmaVarsDark, igual que el light.
export const tokensDark = {
  // Escala Secondary (dorado) en dark.
  brandSecondary: {
    main: "#d9a626",
    hover: "#e1b546",
    active: "#eacd86",
    deep: "#f2e1b5",
    light: "#725a1d",
    softHover: "#eacd86",
    soft: "#4f3f17",
    border: "#987620",
  },
  // Chip neutral (gris), sin variables Chip/* propias.
  chipNeutral: { bg: "#404040", border: "#404040", text: "#c9c9c9", softBg: "#595959cc" },
};
