import React from "react";
import { Box } from "@mui/material";
import { AAEmptyState } from "@alquiler-argentina/gea/EmptyState";
import { AAButton } from "@alquiler-argentina/gea/Button";

// Reemplazar por el diseño. Solo componentes de Gea, tema y tokens.
export default function Prototipo() {
  return (
    <Box sx={{ maxWidth: 1200, mx: "auto", p: { xs: 2, md: 4 }, display: "grid", gap: 3, justifyItems: "center" }}>
      <AAEmptyState title="Prototipo listo" description="Reemplaza este contenido por el diseño." />
      <AAButton variant="contained">Continuar</AAButton>
    </Box>
  );
}
