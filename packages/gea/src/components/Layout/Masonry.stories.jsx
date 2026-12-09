import React from "react";
import { Box } from "@mui/material";
import { AAMasonry } from "./Masonry";
import { AAReviewCard } from "../Feedback/Feedback";

export default { title: "Foundation/Masonry", component: AAMasonry, tags: ["autodocs"],
  parameters: { docs: { description: { component: "Grilla de alturas distintas sin huecos (Masonry de MUI Lab). 1.29.0." } } } };

const TEXTOS = ["Excelente lugar, muy limpio.", "La casa es tal cual las fotos. El anfitrión respondió rápido y nos dejó todo listo para llegar tarde. Volveríamos sin dudar.", "Muy buena ubicación, cerca de la playa y de los comercios.", "Lindo, aunque el wifi andaba lento.", "Todo impecable. La pileta climatizada fue lo mejor del viaje y los chicos la disfrutaron mucho.", "Recomendable."];
export const Resenas = () => (
  <Box sx={{ maxWidth: 960 }}>
    <AAMasonry columns={3} minColumnWidth={260}>
      {TEXTOS.map((t, i) => <AAReviewCard key={i} name={["Lucía", "Martín", "Sol", "Juan", "Ana", "Pedro"][i]} rating={5 - (i % 2)} supportingText="nov 2026" width="100%">{t}</AAReviewCard>)}
    </AAMasonry>
  </Box>
);
Resenas.storyName = "Reseñas";
