// Historias de Storybook. El componente vive en ./Feedback.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { PHOTOS } from "../../assets/photos";
import { Stack, Typography, Box } from "@mui/material";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  SIZES,
  STR,
  AARating,
  AARatingSummary,
  AAReviewCard,
} from "./Feedback";

export default {
  // "Feedback" era el nombre de la página de Figma, pero el contenido real
  // es el componente Rating (estrellas) — "Feedback" es una categoría de UI
  // (toasts, alerts, snackbars), no el nombre de este control puntual, así
  // que pasa a llamarse por lo que es, siguiendo el nombre que usa el propio
  // MUI (`Rating`) y Material Design.
  title: "Data Display/Rating",
  tags: ["autodocs"],
  excludeStories: ["AARatingSummary", "AAReviewCard"],
  argTypes: {
    value: { control: { type: "number", min: 0, max: 5, step: 0.5 } },
    size: { control: "select", options: ["xs", "sm", "md", "lg"] },
    readOnly: { control: "boolean" },
  },
  args: { value: 3.5, size: "md", readOnly: false },
  parameters: { docs: { description: { component: figmaLinkMarkdown("44:230") } } },
};

export const RatingRow = () => (
  <Stack spacing={2}>
    {Object.keys(SIZES).map((size) => (
      <Stack key={size} direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography variant="caption" sx={{ width: 80, color: "text.secondary" }}>
          {size.toUpperCase()} · {SIZES[size]}px
        </Typography>
        <AARating size={size} value={3.5} readOnly />
      </Stack>
    ))}
  </Stack>
);
RatingRow.storyName = "Rating Row (tamaños)";

export const Playground = (args) => <AARating {...args} />;

export const RatingSummary = () => <AARatingSummary value={4} totalReviews={32} />;

export const ReviewCard = ({ photo = PHOTOS[0].src }) => {
  const { t } = useLocale();
  return (
    <AAReviewCard name="María González" supportingText={t(STR.reviewDate)} rating={5} photo={photo} photoAlt={PHOTOS[0].alt}>
      {t(STR.reviewBody)}
    </AAReviewCard>
  );
};

// width="100%": la tarjeta llena su columna (grillas y carruseles).
export const ReviewCardFluid = () => (
  <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 2, maxWidth: 720 }}>
    {[0, 1].map((i) => (
      <AAReviewCard key={i} width="100%" name="Lorem ipsum" supportingText="Dolor sit amet" rating={5}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus.
      </AAReviewCard>
    ))}
  </Box>
);
ReviewCardFluid.storyName = "Review Card de ancho libre (width=100%)";

// 1.28.8 (auditoría de alquilerargentina.com): reseñas de Google y lista de
// reseñas de la ficha.
export const GoogleReviews = () => (
  <Stack spacing={4} sx={{ maxWidth: 1200 }}>
    <AARatingSummary layout="inline" value={4.9} totalReviews={9011} />
    <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px" }}>
      <AAReviewCard variant="google" width="100%" name="Leonel Criscione" supportingText="hace 2 días" avatarPhoto={PHOTOS[3].src}>Tuvimos una excelente estadía en CalmaMar. Un lugar muy tranquilo, ideal para descansar y desconectarse. Disfrutamos mucho de nuestra estadía y de la tranquilidad de la zona. ¡Muy recomendable!</AAReviewCard>
      <AAReviewCard variant="google" width="100%" name="Teo Polanco" supportingText="hace 3 semanas">Las últimas 5 veces que viajé reservé por esta página porque es cómoda: encontrás los mejores precios y podés filtrar fácilmente las búsquedas.</AAReviewCard>
    </Box>
  </Stack>
);

export const ReviewList = () => (
  <Stack spacing={3} sx={{ width: 760, maxWidth: "100%" }}>
    <AAReviewCard variant="list" width="100%" name="Marisa Boldrin" supportingText="Abril de 2026" rating={4}>Lindo, moderno. Equipado con lo justo. Buena respuesta de la anfitriona. Nos gustó.</AAReviewCard>
    <AAReviewCard variant="list" width="100%" name="Yesica Ortigoza" supportingText="Febrero de 2026" rating={5}>Somos una pareja con un nene de 2 años, la pasamos muy bien, cómodos y relajados. Volveríamos sin dudas.</AAReviewCard>
  </Stack>
);
