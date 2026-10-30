import React from "react";
import { Rating, Stack, Typography, Paper, Box } from "@mui/material";
import { Star, StarBorder } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AAAvatarListItem } from "../Avatar/Avatar";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

// Feedback — página "Feedback" del Figma (revisado 2026-10-15):
//   Rating Row (44:230): XS/S/M/L = estrellas de 12/16/20/24, medios pasos.
//     Llena y media: icon-warning. Vacía: icon-tertiary en contorno
//     (2026-10-21, antes no llegaban a 3:1).
//   Rating Summary (44:2173): padding 12, gap 4 — promedio 40/56 SemiBold,
//     Rating Row Medium y "(N reviews)" 12/16 Regular text-tertiary. Sin
//     barras de distribución (no existen en el master).
//   Review Card (46:1044): 296 de ancho, padding 16, radius 8, borde
//     border-subtle. Arriba: Avatar List Item (Model 1, Small) + Rating Row
//     XS a la derecha; abajo (padding-top 16) el comentario 12/18 Regular (Body/Small)
//     text-primary y un slot de foto de 100×100.
export const SIZES = { xs: 12, sm: 16, md: 20, lg: 24 };

// Este archivo no tenía i18n en absoluto (encontrado al auditar por qué
// "todos los textos" seguían en español al cambiar a inglés vía el toggle
// del toolbar) — la reseña, la fecha/ubicación y el conteo de reseñas
// estaban hardcodeados en español sin pasar por useLocale()/STR, a
// diferencia de prácticamente el resto del DS. El nombre propio ("María
// González") no se traduce — es un dato, no copy de UI.
export const STR = {
  reviewCount: { es: "(32 reseñas)", en: "(32 reviews)" },
  reviews: { es: (n) => `(${n} ${n === 1 ? "reseña" : "reseñas"})`, en: (n) => `(${n} ${n === 1 ? "review" : "reviews"})` },
  ratingOf: { es: (v) => `${v} de 5 estrellas`, en: (v) => `${v} out of 5 stars` },
  reviewDate: { es: "Marzo 2026 · Villa La Angostura", en: "March 2026 · Villa La Angostura" },
  reviewBody: {
    es: "Excelente cabaña, tal cual las fotos. El anfitrión respondió todas nuestras consultas al instante. Volveríamos sin dudarlo.",
    en: "Excellent cabin, exactly like the photos. The host answered all our questions instantly. We'd come back without hesitation.",
  },
};

export const AARating = ({ size = "md", ...props }) => (
  <Rating
    precision={0.5}
    icon={<Star fontSize="inherit" />}
    emptyIcon={<StarBorder fontSize="inherit" />}
    sx={{
      fontSize: SIZES[size],
      // Revisión 2026-10-21 (contraste 3:1 en light y dark): llena y media
      // icon-warning, vacía icon-tertiary.
      color: tokens.v["icon-warning"],
      "& .MuiRating-iconEmpty": { color: tokens.v["icon-tertiary"] },
    }}
    {...props}
  />
);

/**
 * AARatingSummary — Rating Summary (44:2173): promedio grande, estrellas
 * Medium y cantidad de reseñas.
 * @param {number} value  promedio (0–5)
 * @param {number} totalReviews
 */
export const AARatingSummary = ({ value = 4, totalReviews = 32 }) => {
  const { locale } = useLocale();
  return (
    <Stack sx={{ p: "12px", gap: "4px", alignItems: "center", width: "fit-content" }}>
      <Typography sx={{ fontSize: 40, lineHeight: "48px", fontWeight: 600, color: tokens.text.primary, height: 44, display: "flex", alignItems: "center" }}>
        {/* Formato del idioma: "4,9" en español, "4.9" en inglés. */}
        {value.toLocaleString(locale === "en" ? "en-US" : "es-AR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
      </Typography>
      <AARating size="md" value={value} readOnly aria-label={STR.ratingOf[locale](value.toLocaleString(locale === "en" ? "en-US" : "es-AR"))} />
      <Typography sx={{ fontSize: 12, lineHeight: "16px", color: tokens.text.tertiary }}>{STR.reviews[locale](totalReviews)}</Typography>
    </Stack>
  );
};

/**
 * AAReviewCard — Review Card (46:1044): autor (Avatar List Item Small),
 * estrellas XS, comentario y foto opcional de 100×100.
 */
// width: 296 del master por defecto; "100%" para grillas y carruseles.
export const AAReviewCard = ({ name, supportingText, avatarPhoto, verified = true, rating = 5, children, photo, photoAlt = "", width = 296, sx }) => (
  <Paper elevation={0} sx={{ width, maxWidth: "100%", boxSizing: "border-box", p: "15px", border: `1px solid ${tokens.border.subtle}`, borderRadius: "8px", ...sx }}>
    <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "flex-start" }}>
      <AAAvatarListItem name={name} supportingText={supportingText} photo={avatarPhoto} size="small" layout="stacked" verified={verified} weight="regular" />
      <AARating size="xs" value={rating} readOnly />
    </Stack>
    <Stack direction="row" sx={{ pt: "16px", gap: "10px", alignItems: "flex-start" }}>
      <Typography component="div" sx={{ flex: 1, fontSize: 12, lineHeight: "18px", letterSpacing: "0.2px", color: tokens.text.primary }}>
        {children}
      </Typography>
      {photo && <Box component="img" src={photo} alt={photoAlt} sx={{ width: 100, height: 100, borderRadius: "8px", objectFit: "cover", flexShrink: 0 }} />}
    </Stack>
  </Paper>
);
