// Historias de Storybook. El componente vive en ./Feedback.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Rating, Stack, Typography, Paper, Box } from "@mui/material";
import { Star, StarBorder } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AAAvatarListItem } from "../Avatar/Avatar";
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
RatingSummary.storyName = "Rating Summary";

export const ReviewCard = ({ photo }) => {
  const { t } = useLocale();
  return (
    <AAReviewCard name="María González" supportingText={t(STR.reviewDate)} rating={5} photo={photo}>
      {t(STR.reviewBody)}
    </AAReviewCard>
  );
};
ReviewCard.storyName = "Review Card";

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
