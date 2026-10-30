// Historias de Storybook. El componente vive en ./Carousel.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Box } from "@mui/material";
import { LocationOnOutlined, PaymentsOutlined, PersonOutlined, HomeOutlined } from "@mui/icons-material";
import { figmaLinkMarkdown } from "../../figma";
import { AACarousel } from "./Carousel";
import { AAReviewCard } from "../Feedback/Feedback";
import { AAFeatureCard } from "../Marketing/Marketing";

export default {
  title: "Data Display/Carousel",
  component: AACarousel,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Carril horizontal de cards de cualquier tipo. Avanza solo cada 5s (se pausa con el puntero, el foco o el botón de pausa) y los puntos marcan la card visible. " + figmaLinkMarkdown("1463:1415") } } },
};

const TEXT = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.";
const reviews = ["Lorem I.", "Dolor S.", "Amet C.", "Adipiscing E.", "Sed D."].map((n) => (
  <AAReviewCard key={n} name={n} supportingText="Lorem ipsum, dolor">“{TEXT}”</AAReviewCard>
));
const features = [LocationOnOutlined, PaymentsOutlined, PersonOutlined, HomeOutlined, LocationOnOutlined].map((icon, i) => (
  <AAFeatureCard key={i} type="iconCircle" variant="elevated" icon={icon} title="Lorem ipsum dolor" description={TEXT} />
));

export const Mobile = () => <Box sx={{ width: 390 }}><AACarousel aria-label="Lorem ipsum">{reviews.slice(0, 3)}</AACarousel></Box>;
Mobile.storyName = "Mobile (Review Card)";

export const Desktop = () => <Box sx={{ width: 1200, maxWidth: "100%" }}><AACarousel breakpoint="desktop" aria-label="Lorem ipsum">{reviews}</AACarousel></Box>;
Desktop.storyName = "Desktop (Review Card)";

export const OtherCards = () => <Box sx={{ width: 1200, maxWidth: "100%" }}><AACarousel breakpoint="desktop" perView={3} aria-label="Lorem ipsum">{features}</AACarousel></Box>;
OtherCards.storyName = "Desktop con Feature Card (3 por vista)";

export const NoAutoPlay = () => <Box sx={{ width: 390 }}><AACarousel autoPlay={false} aria-label="Lorem ipsum">{reviews.slice(0, 3)}</AACarousel></Box>;
NoAutoPlay.storyName = "Sin avance automático";

export const NoPagination = () => <Box sx={{ width: 390 }}><AACarousel hasPagination={false} autoPlay={false} aria-label="Lorem ipsum">{reviews.slice(0, 3)}</AACarousel></Box>;
NoPagination.storyName = "Sin puntos";
