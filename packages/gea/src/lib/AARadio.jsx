import React from "react";
import { Radio } from "@mui/material";

// Radio del DS: tamaños del master (Base Component _ Checkbox & Radio Button
// 140:1753) — medium = 20px (default), large = 24px. El Radio de MUI no
// acepta size="large" (su ícono interno solo admite small/medium y avisa
// en consola), así que large se resuelve con el tamaño del ícono.
export const AARadio = React.forwardRef(function AARadio({ size = "medium", sx, ...props }, ref) {
  if (size !== "large") return <Radio ref={ref} size={size} sx={sx} {...props} />;
  return <Radio ref={ref} size="medium" sx={[{ "& .MuiSvgIcon-root": { fontSize: 24 } }, ...(Array.isArray(sx) ? sx : [sx])]} {...props} />;
});
