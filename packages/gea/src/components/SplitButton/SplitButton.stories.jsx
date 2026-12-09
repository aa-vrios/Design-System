import React, { useState } from "react";
import { Stack } from "@mui/material";
import { AASplitButton } from "./SplitButton";

export default { title: "Actions/Split Button", component: AASplitButton, tags: ["autodocs"],
  parameters: { docs: { description: { component: "Acción principal con sus variantes en un menú (Split button de MUI). 1.29.0." } } } };

const OPS = [{ key: "publish", label: "Publicar" }, { key: "draft", label: "Guardar borrador" }, { key: "schedule", label: "Programar" }];
export const Variantes = () => {
  const [a, setA] = useState("publish");
  const [b, setB] = useState("draft");
  return (
    <Stack direction="row" spacing={3} sx={{ pb: 20 }}>
      <AASplitButton options={OPS} value={a} onSelect={setA} />
      <AASplitButton options={OPS} value={b} onSelect={setB} variant="outlined" />
      <AASplitButton options={OPS} value="publish" disabled />
    </Stack>
  );
};
