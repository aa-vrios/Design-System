import React from "react";
import { Stack } from "@mui/material";
import { AAAvatarGroup } from "./AvatarGroup";

export default { title: "Data Display/Avatar Group", component: AAAvatarGroup, tags: ["autodocs"],
  parameters: { docs: { description: { component: "Avatares superpuestos con \"+N\" (AvatarGroup de MUI). 1.29.0." } } } };

const P = [{ name: "Marco Mejías" }, { name: "Lucía Paz" }, { name: "Juan Ruiz" }, { name: "Ana Gómez" }, { name: "Sol Díaz" }, { name: "Pedro Sosa" }];
export const Tamanos = () => (
  <Stack spacing={3}>
    {["small", "medium", "large"].map((s) => <AAAvatarGroup key={s} size={s} people={P} />)}
    <AAAvatarGroup people={P.slice(0, 3)} />
    <AAAvatarGroup people={P} max={3} spacing="small" total={24} />
  </Stack>
);
Tamanos.storyName = "Tamaños, máximo y total";
