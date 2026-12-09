import React from "react";
import { CircularProgress } from "@mui/material";
import { Box } from "@mui/material";
import { Typography } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useComfortable } from "../../lib/Density";

export const STR = {
  lWithCount: { es: "L con count", en: "L with count" },
  xlWithCount: { es: "XL con count", en: "XL with count" },
  publishing: { es: "Publicando…", en: "Publishing…" },
  publishListing: { es: "Publicar alojamiento", en: "Publish listing" },
  loadingBookings: { es: "Cargando tus reservas…", en: "Loading your bookings…" },
};

/*
 * Spinner — réplica del Figma (página "Spinner"):
 * arco en icon-action-primary #5eadb4 (Action/Primary, no el button-fill
 * #5faab0 que tenía antes — verificado leyendo el binding real del Vector
 * vía API), tamaños según icon tokens XS 12 / S 16 / M 20 / L 24 / XL 32,
 * con variante hasCount (porcentaje centrado en text-primary, Plus Jakarta
 * Sans).
 */
export const SIZES = { xs: 12, sm: 16, md: 20, lg: 24, xl: 32 };
// Medidas viejas del porcentaje adentro del anillo (hasta 1.29.0); se conserva el export.
export const COUNT_FS = { xs: 3, sm: 4, md: 5, lg: 6, xl: 7 };
export const BRAND = tokens.brand.border;

export function AASpinner({ size = "md", count = null }) {
  const px = SIZES[size] || SIZES.md;
  // Piso de 12px: el porcentaje ya no va adentro del anillo (medía 3–7 px,
  // ilegible); va al costado en 12/16, o 14/20 en densidad cómoda.
  const comfortable = useComfortable();
  if (count !== null) {
    return (
      <Box sx={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
        <CircularProgress size={px} thickness={4.5} sx={{ color: BRAND }} />
        <Typography component="span" sx={{ fontSize: comfortable ? 14 : 12, lineHeight: comfortable ? "20px" : "16px", color: tokens.text.primary, fontFamily: '"Plus Jakarta Sans", sans-serif' }}>{count}%</Typography>
      </Box>
    );
  }
  return (
    <Box sx={{ position: "relative", width: px, height: px, display: "inline-flex" }}>
      <CircularProgress size={px} thickness={4.5} sx={{ color: BRAND }} />
    </Box>
  );
}
