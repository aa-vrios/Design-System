import React from "react";
import { CircularProgress, Box, Stack, Typography, Button } from "@mui/material";
import { useState, useEffect } from "react";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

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
// "Has Count" del master: el porcentaje mide 3/4/5/6/7px (line-height 12).
export const COUNT_FS = { xs: 3, sm: 4, md: 5, lg: 6, xl: 7 };
export const BRAND = tokens.brand.border;

export function AASpinner({ size = "md", count = null }) {
  const px = SIZES[size] || SIZES.md;
  return (
    <Box sx={{ position: "relative", width: px, height: px, display: "inline-flex" }}>
      <CircularProgress size={px} thickness={4.5} sx={{ color: BRAND }} />
      {count !== null && (
        <Box sx={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Typography sx={{ fontSize: COUNT_FS[size] ?? COUNT_FS.md, color: tokens.text.primary, fontFamily: '"Plus Jakarta Sans", sans-serif', lineHeight: "12px" }}>
            {count}%
          </Typography>
        </Box>
      )}
    </Box>
  );
}
