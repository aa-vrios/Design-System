import React, { useState } from "react";
import { Box, Button, Stack } from "@mui/material";
import { AACoachmark } from "./Coachmark";

export default { title: "Feedback/Coachmark", component: AACoachmark, tags: ["autodocs"],
  parameters: { docs: { description: { component: "Globo de un recorrido guiado que señala una parte de la pantalla (tour de bienvenida de la Central de Datos). 1.29.0." } } } };

const PASOS = [
  { title: "Tu central", text: "Acá ves los indicadores de tu equipo, actualizados cada mañana." },
  { title: "Filtros", text: "Elegí el período y el área para cambiar todos los gráficos a la vez." },
  { title: "Catálogo", text: "Si no sabés qué mide un número, buscalo en el catálogo de métricas." },
];
export const Recorrido = () => {
  const [els, setEls] = useState([]);
  const [step, setStep] = useState(0);
  const [open, setOpen] = useState(true);
  return (
    <Box sx={{ minHeight: 360, pt: 2 }}>
      <Stack direction="row" spacing={2}>
        {["Mi central", "Filtros", "Catálogo"].map((l, i) => <Button key={l} ref={(el) => { if (el && els[i] !== el) setEls((a) => { const n = [...a]; n[i] = el; return n; }); }} variant="outlined">{l}</Button>)}
        <Button variant="text" onClick={() => { setStep(0); setOpen(true); }}>Ver la guía</Button>
      </Stack>
      <AACoachmark open={open} anchorEl={els[step]} step={step + 1} total={PASOS.length} title={PASOS[step].title}
        onNext={() => setStep((s) => s + 1)} onBack={() => setStep((s) => s - 1)} onClose={() => setOpen(false)}>
        {PASOS[step].text}
      </AACoachmark>
    </Box>
  );
};
