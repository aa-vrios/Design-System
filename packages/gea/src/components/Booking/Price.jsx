import React from "react";
import { Box, Typography } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";

export const STR = {
  before: { es: "Antes", en: "Before" },
};

const HIDDEN = { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" };

// Tamaños del monto: small 16/24, medium 18/24, large 20/28 (Bold). El
// precio anterior va en 14/20 text-tertiary tachado; la aclaración
// (`caption`, ej. "por noche") en 12/16 text-secondary.
const SIZES = { small: [16, 24], medium: [18, 24], large: [20, 28] };

// Price (1.28.11): el precio de las cards y de la reserva, en un solo lugar.
// `amount` ("$70.000", ya formateado), `previous` (tachado, anunciado como
// "Antes: $90.000"), `caption` y `size`. `layout`: "inline" (monto, anterior
// y aclaración en una fila con wrap) o "stacked" (la aclaración debajo, como
// en la card de resultados). Lo usan AAOfferCard, AABookingCard,
// AAUnitOptionCard y AASearchResultCard.
export const AAPrice = ({ amount, previous, caption, size = "large", layout = "inline", sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const [fs, lh] = SIZES[size] ?? SIZES.large;
  const prev = previous && (
    <Typography component="s" sx={{ ...tx(14, 20), color: v["text-tertiary"], whiteSpace: "nowrap" }}>
      <Box component="span" sx={HIDDEN}>{t(STR.before)}: </Box>{previous}
    </Typography>
  );
  const cap = caption && <Typography component="span" sx={{ ...tx(12, 16), color: v["text-secondary"] }}>{caption}</Typography>;
  return (
    <Box data-price sx={[{ display: "flex", flexDirection: layout === "stacked" ? "column" : "row", alignItems: layout === "stacked" ? "flex-start" : "baseline", columnGap: "8px", flexWrap: "wrap" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box sx={{ display: "flex", alignItems: "baseline", gap: "8px", flexWrap: "wrap" }}>
        <Typography component="span" sx={{ ...tx(fs, lh), fontWeight: 700, color: v["text-primary"], whiteSpace: "nowrap" }}>{amount}</Typography>
        {prev}
      </Box>
      {cap}
    </Box>
  );
};
