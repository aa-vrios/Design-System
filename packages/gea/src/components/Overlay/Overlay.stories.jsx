import React, { useRef, useState } from "react";
import { Box, Button, Stack } from "@mui/material";
import { InfoOutlined } from "@mui/icons-material";
import { AABackdrop, AAPopover } from "./Overlay";
import { AAIconButton } from "../IconButton/IconButton";

export default { title: "Feedback/Backdrop y Popover", component: AAPopover, tags: ["autodocs"],
  parameters: { docs: { description: { component: "Backdrop: bloquea la página mientras algo se procesa. Popover: contenido flotante anclado a un elemento (Backdrop y Popover de MUI). 1.29.0." } } } };

export const Popover = () => {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  return (
    <Box sx={{ minHeight: 260 }}>
      <Box component="span" ref={ref} sx={{ display: "inline-flex" }}>
        <AAIconButton variant="ghost" icon={InfoOutlined} aria-label="Qué es la tasa de conversión" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)} />
      </Box>
      <AAPopover open={open} anchorEl={ref.current} onClose={() => setOpen(false)} title="Tasa de conversión" closeButton
        footer={<Button size="small" variant="text" onClick={() => setOpen(false)}>Entendido</Button>}>
        Porcentaje de consultas que terminan en una reserva confirmada en el mismo mes. Se calcula sobre las consultas con fechas.
      </AAPopover>
    </Box>
  );
};

export const Backdrop = () => {
  const [open, setOpen] = useState(false);
  return (
    <Stack direction="row" spacing={2}>
      <Button variant="contained" onClick={() => { setOpen(true); setTimeout(() => setOpen(false), 2500); }}>Publicar alojamiento</Button>
      <AABackdrop open={open} label="Publicando tu alojamiento…" />
    </Stack>
  );
};
