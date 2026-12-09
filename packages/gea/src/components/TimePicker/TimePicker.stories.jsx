import React, { useState } from "react";
import { Stack } from "@mui/material";
import { AATimePicker } from "./TimePicker";

export default { title: "Inputs/Time Picker", component: AATimePicker, tags: ["autodocs"],
  parameters: { docs: { description: { component: "Elegir un horario de una lista (Time Picker de MUI X). 1.29.0." } } } };

export const CheckIn = () => {
  const [a, setA] = useState("14:00");
  const [b, setB] = useState();
  return (
    <Stack direction="row" spacing={3} sx={{ minHeight: 340 }}>
      <AATimePicker label="Check-in desde" value={a} onChange={setA} min="10:00" max="22:00" />
      <AATimePicker label="Horario de llamada" value={b} onChange={setB} min="09:00" max="18:00" step={15} isDisabled={(t) => t >= "13:00" && t < "14:00"} />
    </Stack>
  );
};
CheckIn.storyName = "Check-in y llamada";
