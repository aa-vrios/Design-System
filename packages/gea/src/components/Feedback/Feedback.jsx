import React from "react";
import { Rating, Stack, Typography, Paper, Box } from "@mui/material";
import { Star, StarBorder } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AAAvatarListItem, AAAvatar } from "../Avatar/Avatar";
import { GoogleBrandIcon } from "../Menu/Menu";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";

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
  opinions: { es: (n) => `${n.toLocaleString("es-AR")} ${n === 1 ? "opinión" : "opiniones"}`, en: (n) => `${n.toLocaleString("en-US")} ${n === 1 ? "review" : "reviews"}` },
  google: { es: "Reseña de Google", en: "Google review" },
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
 * @prop {number} value  promedio (0–5)
 * @prop {number} totalReviews
 */
// layout="inline" (1.28.8, auditoría de alquilerargentina.com: "4.9 ★★★★★
// 9.011 opiniones" en el encabezado de las reseñas de Google): promedio
// 32/40, estrellas Medium y "9.011 opiniones" 16/24 text-secondary en una
// fila (gap 16). `countLabel` reemplaza el texto de la cantidad.
export const AARatingSummary = ({ value = 4, totalReviews = 32, layout = "stacked", countLabel }) => {
  const tx = useTextSize(); // comfortable (1.28.7): texto mínimo 14/20.
  const { locale } = useLocale();
  const avg = value.toLocaleString(locale === "en" ? "en-US" : "es-AR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  if (layout === "inline") {
    return (
      <Stack direction="row" sx={{ alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
        <Typography sx={{ fontSize: 32, lineHeight: "40px", fontWeight: 400, color: tokens.text.secondary }}>{avg}</Typography>
        <AARating size="lg" value={value} readOnly aria-label={STR.ratingOf[locale](avg)} />
        <Typography sx={{ ...tx(16, 24), color: tokens.text.secondary }}>{countLabel ?? STR.opinions[locale](totalReviews)}</Typography>
      </Stack>
    );
  }
  return (
    <Stack sx={{ p: "12px", gap: "4px", alignItems: "center", width: "fit-content" }}>
      <Typography sx={{ fontSize: 40, lineHeight: "48px", fontWeight: 600, color: tokens.text.primary, height: 44, display: "flex", alignItems: "center" }}>
        {/* Formato del idioma: "4,9" en español, "4.9" en inglés. */}
        {avg}
      </Typography>
      <AARating size="md" value={value} readOnly aria-label={STR.ratingOf[locale](value.toLocaleString(locale === "en" ? "en-US" : "es-AR"))} />
      <Typography sx={{ ...tx(12, 16), color: tokens.text.tertiary }}>{STR.reviews[locale](totalReviews)}</Typography>
    </Stack>
  );
};

/**
 * AAReviewCard — Review Card (46:1044): autor (Avatar List Item Small),
 * estrellas XS, comentario y foto opcional de 100×100.
 */
// width: 296 del master por defecto; "100%" para grillas y carruseles.
// variant (1.28.8, auditoría de alquilerargentina.com):
//   "card" (default): el master.
//   "google": reseña de Google de la home y de Reseñas. Card con sombra card
//   y radius 8; avatar de 64 montado sobre el borde superior (-32), logo G
//   arriba a la derecha (con "Reseña de Google" para lectores), nombre 20/28
//   SemiBold, fecha relativa (`supportingText`) 16/24 text-secondary,
//   estrellas Small y el texto 16/24 recortado a `lines` (5) líneas.
//   "list": reseña dentro de la ficha, sin card: avatar Medium (foto o
//   iniciales) + nombre 16/24 SemiBold, fecha 12/16 y estrellas XS; el texto
//   16/24 debajo.
export const AAReviewCard = ({ name, supportingText, avatarPhoto, verified = true, rating = 5, children, photo, photoAlt = "", width = 296, variant = "card", lines = 5, sx }) => {
  const tx = useTextSize(); // comfortable (1.28.7): texto mínimo 14/20.
  const { locale } = useLocale();
  const initials = (name ?? "").trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const avatar = (size) => (avatarPhoto ? <AAAvatar size={size} type="image" photo={avatarPhoto} /> : <AAAvatar size={size} type="initials" initials={initials} />);
  if (variant === "google") {
    return (
      <Box component="article" sx={{ width, maxWidth: "100%", boxSizing: "border-box", position: "relative", pt: "32px", ...sx }}>
        {/* Avatar de 64 (más grande que los tamaños de AAAvatar): foto o
            iniciales sobre tint, como el Avatar del DS. */}
        <Box aria-hidden sx={{ position: "absolute", top: 0, left: 16, width: 64, height: 64, borderRadius: "50%", overflow: "hidden", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: tokens.tint.bg, color: tokens.v["button-outline-text"], fontSize: 24, fontWeight: 600, boxShadow: `0 0 0 2px ${tokens.background.surface}` }}>
          {avatarPhoto ? <Box component="img" src={avatarPhoto} alt="" sx={{ width: "100%", height: "100%", objectFit: "cover" }} /> : initials}
        </Box>
        <Paper elevation={0} sx={{ p: "40px 16px 24px", borderRadius: "8px", boxShadow: "0 2px 8px rgba(20,20,20,0.12)", display: "flex", flexDirection: "column", gap: "8px", height: "100%", boxSizing: "border-box" }}>
          <Box sx={{ position: "absolute", top: 48, right: 16 }} role="img" aria-label={STR.google[locale]}><GoogleBrandIcon size={24} /></Box>
          <Typography component="h3" sx={{ m: 0, ...tx(20, 28), fontWeight: 600, color: tokens.text.primary, pr: "32px" }}>{name}</Typography>
          {supportingText && <Typography sx={{ ...tx(16, 24), color: tokens.text.secondary }}>{supportingText}</Typography>}
          <AARating size="sm" value={rating} readOnly aria-label={STR.ratingOf[locale](rating)} />
          <Typography component="div" sx={{ ...tx(16, 24), color: tokens.text.primary, display: "-webkit-box", WebkitLineClamp: lines, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{children}</Typography>
        </Paper>
      </Box>
    );
  }
  if (variant === "list") {
    return (
      <Box component="article" sx={{ width, maxWidth: "100%", display: "flex", flexDirection: "column", gap: "12px", ...sx }}>
        <Stack direction="row" sx={{ alignItems: "center", gap: "12px" }}>
          {avatar("medium")}
          <Box>
            <Typography component="h3" sx={{ m: 0, ...tx(16, 24), fontWeight: 600, color: tokens.text.primary }}>{name}</Typography>
            {supportingText && <Typography sx={{ ...tx(12, 16), color: tokens.text.secondary }}>{supportingText}</Typography>}
            <AARating size="xs" value={rating} readOnly aria-label={STR.ratingOf[locale](rating)} />
          </Box>
        </Stack>
        <Typography component="div" sx={{ ...tx(16, 24), color: tokens.text.primary }}>{children}</Typography>
      </Box>
    );
  }
  return (
  <Paper elevation={0} sx={{ width, maxWidth: "100%", boxSizing: "border-box", p: "15px", border: `1px solid ${tokens.border.subtle}`, borderRadius: "8px", ...sx }}>
    <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "flex-start" }}>
      <AAAvatarListItem name={name} supportingText={supportingText} photo={avatarPhoto} size="small" layout="stacked" verified={verified} weight="regular" />
      <AARating size="xs" value={rating} readOnly />
    </Stack>
    <Stack direction="row" sx={{ pt: "16px", gap: "10px", alignItems: "flex-start" }}>
      <Typography component="div" sx={{ flex: 1, ...tx(12, 18), letterSpacing: "0.2px", color: tokens.text.primary }}>
        {children}
      </Typography>
      {photo && <Box component="img" src={photo} alt={photoAlt} sx={{ width: 100, height: 100, borderRadius: "8px", objectFit: "cover", flexShrink: 0 }} />}
    </Stack>
  </Paper>
  );
};
