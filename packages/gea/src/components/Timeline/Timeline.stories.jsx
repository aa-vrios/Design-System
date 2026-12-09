import React from "react";
import { Box, Stack } from "@mui/material";
import { EventAvailableOutlined, PaymentsOutlined, ChatBubbleOutlineOutlined, CheckCircleOutlined } from "@mui/icons-material";
import { AATimeline } from "./Timeline";

export default { title: "Data Display/Timeline", component: AATimeline, tags: ["autodocs"],
  parameters: { docs: { description: { component: "Secuencia de eventos en el tiempo (Timeline de MUI Lab). 1.29.0." } } } };

const RESERVA = [
  { key: 1, time: "18 nov · 09:12", title: "Consulta recibida", description: "4 noches, 2 personas", tone: "neutral" },
  { key: 2, time: "18 nov · 10:40", title: "Respuesta del anfitrión", tone: "neutral" },
  { key: 3, time: "19 nov · 15:02", title: "Seña pagada", description: "30 % del total", tone: "success" },
  { key: 4, time: "Hoy", title: "Esperando la confirmación", tone: "primary", current: true },
];
export const Historial = () => <Box sx={{ maxWidth: 420 }}><AATimeline ariaLabel="Historial de la reserva" items={RESERVA} /></Box>;

export const ConIconosYAlternado = () => (
  <Stack spacing={6} sx={{ maxWidth: 640 }}>
    <AATimeline ariaLabel="Historial con íconos" items={[
      { key: 1, time: "18 nov", title: "Consulta", icon: ChatBubbleOutlineOutlined },
      { key: 2, time: "19 nov", title: "Seña pagada", icon: PaymentsOutlined, tone: "success" },
      { key: 3, time: "20 nov", title: "Reserva confirmada", icon: EventAvailableOutlined, tone: "primary" },
      { key: 4, time: "26 nov", title: "Estadía terminada", icon: CheckCircleOutlined },
    ]} />
    <AATimeline ariaLabel="Historial alternado" position="alternate" items={RESERVA} />
  </Stack>
);
ConIconosYAlternado.storyName = "Con íconos y alternado";
