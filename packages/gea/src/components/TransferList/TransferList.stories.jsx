import React, { useState } from "react";
import { Box } from "@mui/material";
import { AATransferList } from "./TransferList";

export default { title: "Inputs/Transfer List", component: AATransferList, tags: ["autodocs"],
  parameters: { docs: { description: { component: "Pasar elementos de una lista a otra (Transfer List de MUI). 1.29.0." } } } };

const COLS = ["Localidad", "Noches", "Ingreso", "Egreso", "Precio", "Canal", "Puntaje", "Comercial"].map((l) => ({ value: l.toLowerCase(), label: l }));
export const ColumnasDelReporte = () => {
  const [v, setV] = useState(["localidad", "precio"]);
  return <Box sx={{ maxWidth: 640 }}><AATransferList options={COLS} value={v} onChange={setV} titles={["Columnas disponibles", "En el reporte"]} height={240} /></Box>;
};
ColumnasDelReporte.storyName = "Columnas del reporte";
