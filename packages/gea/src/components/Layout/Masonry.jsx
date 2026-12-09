import React, { Children } from "react";
import { Box } from "@mui/material";

// Masonry (1.29.0, Masonry de MUI Lab): grilla de alturas distintas sin
// huecos (fotos, reseñas, notas). Columnas de al menos `minColumnWidth`
// (240) y como mucho `columns` (3); si la caja es angosta, quedan menos.
// gap (16). Los ítems se ordenan de arriba hacia abajo por columna (CSS
// columns), así el orden de lectura y de foco es el del código.
export const AAMasonry = ({ children, columns = 3, minColumnWidth = 240, gap = 16, sx }) => (
  <Box sx={[{ columnCount: columns, columnWidth: `${minColumnWidth}px`, columnGap: `${gap}px` }, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}>
    {Children.toArray(children).map((c, i) => (
      <Box key={i} data-masonry-item sx={{ breakInside: "avoid", mb: `${gap}px`, display: "flow-root" }}>{c}</Box>
    ))}
  </Box>
);
