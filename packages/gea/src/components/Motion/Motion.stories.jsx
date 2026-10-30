// Historias de Storybook. Los componentes viven en ./Motion.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import { AAReveal, AACountUp, AAWordReveal, aaZoomSx } from "./Motion";
import { AAStatCard, AAStatGroup } from "../Marketing/Marketing";

export default {
  title: "Foundation/Motion",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Movimiento sobre las variables de motion (AA_MOTION, --motion-duration-*, --motion-easing-*). Todo entra una sola vez al aparecer en pantalla y respeta \"reducir movimiento\". Usa \"Repetir\" para verlo de nuevo." } } },
};

// Remonta los hijos para volver a ver la animación.
const Replay = ({ children }) => {
  const [k, setK] = useState(0);
  return (
    <Stack spacing={3} sx={{ alignItems: "flex-start" }}>
      <Button variant="secondary" size="small" onClick={() => setK((x) => x + 1)}>Repetir</Button>
      <Box key={k} sx={{ width: "100%" }}>{children}</Box>
    </Stack>
  );
};

const card = { p: 3, borderRadius: "16px", border: "1px solid", borderColor: "divider", width: 220 };

export const Reveal = () => (
  <Replay>
    <Stack direction="row" spacing={2}>
      {[0, 80, 160].map((d) => <AAReveal key={d} delay={d}><Box sx={card}>Lorem ipsum · {d} ms</Box></AAReveal>)}
    </Stack>
  </Replay>
);
Reveal.storyName = "AAReveal (escalonado con delay)";

export const CountUp = () => (
  <Replay>
    <Stack direction="row" spacing={4} sx={{ fontSize: 32, fontWeight: 700 }}>
      {["+90 mil", "$86.000", "4,9 ★", "19.658"].map((v) => <AACountUp key={v} value={v} />)}
    </Stack>
  </Replay>
);
CountUp.storyName = "AACountUp";

export const StatsAnimated = () => (
  <Replay>
    <Stack direction="row" spacing={2}>
      <AAStatCard animated value="+90 mil" label="lorem ipsum dolor" sx={{ width: 240 }} />
      <AAStatGroup animated header="Lorem ipsum" stats={[{ value: "19.658", label: "lorem ipsum" }, { value: "$86.000", label: "dolor sit" }, { value: "4,9 ★", label: "amet" }]} sx={{ width: 358 }} />
    </Stack>
  </Replay>
);
StatsAnimated.storyName = "Stat Card y Stat Group con animated";

export const WordReveal = () => (
  <Replay>
    <Typography variant="h3" component="h2"><AAWordReveal>Lorem ipsum dolor sit amet consectetur</AAWordReveal></Typography>
  </Replay>
);
WordReveal.storyName = "AAWordReveal (palabra por palabra)";

export const Zoom = () => (
  <Replay>
    <Box sx={{ width: 420, height: 260, borderRadius: "16px", overflow: "hidden" }}>
      <Box sx={{ ...aaZoomSx, width: "100%", height: "100%", background: "linear-gradient(135deg, #5ba6ac, #125356)" }} />
    </Box>
  </Replay>
);
Zoom.storyName = "Zoom lento (aaZoomSx)";
