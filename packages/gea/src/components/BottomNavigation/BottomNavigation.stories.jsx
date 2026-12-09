import React, { useState } from "react";
import { Box } from "@mui/material";
import { SearchOutlined, Search, FavoriteBorder, Favorite, CalendarMonthOutlined, CalendarMonth, ChatBubbleOutlineOutlined, ChatBubble, PersonOutlined, Person } from "@mui/icons-material";
import { AABottomNavigation } from "./BottomNavigation";

export default { title: "Navigation/Bottom Navigation", component: AABottomNavigation, tags: ["autodocs"],
  parameters: { docs: { description: { component: "Barra de destinos principales al pie, en mobile (BottomNavigation de MUI). 1.29.0." } } } };

const ITEMS = [
  { key: "buscar", label: "Buscar", icon: SearchOutlined, activeIcon: Search },
  { key: "favoritos", label: "Favoritos", icon: FavoriteBorder, activeIcon: Favorite },
  { key: "reservas", label: "Reservas", icon: CalendarMonthOutlined, activeIcon: CalendarMonth },
  { key: "mensajes", label: "Mensajes", icon: ChatBubbleOutlineOutlined, activeIcon: ChatBubble, badge: 3, badgeLabel: "3 sin leer" },
  { key: "perfil", label: "Perfil", icon: PersonOutlined, activeIcon: Person, badge: true, badgeLabel: "Completá tu perfil" },
];
export const Mobile = () => {
  const [v, setV] = useState("buscar");
  return <Box sx={{ width: 390, maxWidth: "100%" }}><AABottomNavigation items={ITEMS} value={v} onChange={setV} /></Box>;
};
export const SoloActivoConTexto = () => {
  const [v, setV] = useState("reservas");
  return <Box sx={{ width: 390, maxWidth: "100%" }}><AABottomNavigation items={ITEMS.slice(0, 4)} value={v} onChange={setV} showLabels="selected" /></Box>;
};
SoloActivoConTexto.storyName = "Texto solo en el activo";
