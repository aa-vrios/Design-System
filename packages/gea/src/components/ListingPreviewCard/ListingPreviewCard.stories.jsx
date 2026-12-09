// Historias de Storybook. El componente vive en ./ListingPreviewCard.jsx (es
// lo que exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { PHOTOS } from "../../assets/photos";
import { Box, Stack } from "@mui/material";
import { figmaLinkMarkdown } from "../../figma";
import { AATextField } from "../TextField/TextField";
import { AAListingPreviewCard } from "./ListingPreviewCard";

export default {
  title: "Cards/Listing Preview Card",
  component: AAListingPreviewCard,
  tags: ["autodocs"],
  excludeStories: ["AAListingPreviewCard"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1679:563")}

Vista previa de la publicación mientras se carga. \`layout\`: "vertical" (foto arriba) o "compact" (foto de 104 al lado, para el costado del wizard y mobile). Si falta un dato muestra su texto guía en gris (\`placeholders\` para cambiarlos). Con \`highlightOnChange\` hace un destello suave 400 ms después del último cambio (sin destello con prefers-reduced-motion).`,
      },
    },
  },
};

const DATA = { photo: PHOTOS[0].src, photoAlt: PHOTOS[0].alt, name: "Lorem ipsum dolor", type: "Lorem", location: "Ipsum, dolor", price: { amount: "$ 45.000" }, amenities: ["Lorem", "Ipsum dolor", "Sit amet"], benefits: ["Lorem ipsum dolor sit amet", "Lorem ipsum dolor sit amet"] };

export const MasterVariants = () => (
  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3, alignItems: "flex-start" }}>
    <AAListingPreviewCard {...DATA} />
    <AAListingPreviewCard />
    <AAListingPreviewCard {...DATA} layout="compact" showBenefits={false} />
    <AAListingPreviewCard layout="compact" />
  </Box>
);
MasterVariants.storyName = "Master variants — Layout × State";

// Se actualiza mientras se escribe, con destello.
export const LiveUpdate = () => {
  const [name, setName] = useState("");
  return (
    <Stack direction="row" spacing={3} sx={{ flexWrap: "wrap", alignItems: "flex-start" }}>
      <AATextField label="Lorem ipsum" labelPlacement="top" value={name} onValueChange={setName} width={284} />
      <AAListingPreviewCard {...DATA} name={name} layout="compact" />
    </Stack>
  );
};
LiveUpdate.storyName = "Actualización en vivo";

// benefitsTitle y benefitsEmpty (1.28.2).
export const BenefitsTitle = () => (
  <Stack direction="row" spacing={3} sx={{ alignItems: "flex-start", flexWrap: "wrap" }}>
    <AAListingPreviewCard photo={PHOTOS[4].src} photoAlt={PHOTOS[4].alt} name="Cabaña del Lago" type="Cabaña" location="Villa Carlos Paz, Córdoba" price={{ amount: "$ 45.000" }} amenities={["Pileta", "Wifi"]} benefits={["Aparece en Google", "Reservas con pago seguro"]} benefitsTitle="Tu publicación incluye" />
    <AAListingPreviewCard benefitsTitle="Tu publicación incluye" benefitsEmpty="Elige comodidades o sube una foto para ver qué más incluye." />
  </Stack>
);
BenefitsTitle.storyName = "Beneficios con título";
