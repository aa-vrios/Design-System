// Historias de Storybook. El componente vive en ./SearchResultCard.jsx (es lo
// que exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Stack } from "@mui/material";
import { figmaLinkMarkdown } from "../../figma";
import { AASearchResultCard } from "./SearchResultCard";
import { photos as samplePhotos } from "../../assets/photos";

export default {
  title: "Cards/Search Result Card",
  component: AASearchResultCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1699:723")}

Card de un alojamiento en los resultados del buscador, con la misma información y estructura que la web (alquilerargentina.com, relevada el 08/11/2026), armada con piezas del DS: Badge (Gold, Destacado, tipo de reserva y cancelación flexible), Icon Button (favorito), Dot (fotos) y Button ("Mostrar precios").

Lo que varía según el alojamiento: \`badge\` ("gold", "featured" o nada), \`rating\` ({ value, count }) o \`isNew\` (o nada), \`booking\` ("instant", "online" o nada) \`cancellation\` ("flexible", "free" o "none") y \`promo\` ("lastMinute", "flexibleStay" o "none"). Con fechas: \`price\` ({ amount, label: "por noche, 2 personas" }) o \`priceOnRequest\`, y \`action\` ("contact" o "book"; sin fechas, "showPrices"). \`breakpoint\`: "desktop" (fila de 192 de alto) o "mobile" (columna de 358).`,
      },
    },
  },
};


// Los datos de la web el 08/11/2026 (Villa Carlos Paz).
const CASES = [
  { name: "Casonas del Lago VCP", location: "Villa Carlos Paz", badge: "gold", isNew: true, type: "Complejo", guests: 2, booking: "online", cancellation: "flexible" },
  { name: "Casa Amanecer Serrano - Piscina Exclusiva", location: "Villa Carlos Paz", badge: "gold", rating: { value: "5,0", count: 40 }, type: "Casa", guests: 5, cancellation: "flexible" },
  { name: "Complejo Terrazze I", location: "Villa Carlos Paz", type: "Complejo", guests: 5 },
  { name: "Deptos Miralejos 7", location: "Villa Carlos Paz", badge: "featured", rating: { value: "4,9", count: 107 }, type: "Departamento", guests: 5, booking: "instant", cancellation: "flexible" },
  { name: "Mirador de Luz Complejo de Cabañas", location: "Villa Santa Cruz Del Lago", badge: "gold", rating: { value: "5,0", count: 156 }, type: "Cabaña", guests: 3, booking: "instant" },
];

let seed = 0;
const Card = (props) => {
  const [fav, setFav] = useState(false);
  const [from] = useState(() => (seed += 3));
  return <AASearchResultCard photos={samplePhotos(9, from)} favorite={fav} onFavoriteChange={setFav} {...props} />;
};

export const Desktop = () => (
  <Stack spacing={2} sx={{ width: 848, maxWidth: "100%" }}>
    {CASES.map((c) => <Card key={c.name} {...c} />)}
  </Stack>
);
Desktop.storyName = "Desktop (variantes de la web)";

// Desktop en una caja angosta (1.29.0): sigue horizontal; por debajo
// de 720 la foto baja a 200 y la acción pasa abajo de la info.
export const DesktopAngosta = () => (
  <Stack spacing={2} sx={{ width: 560, maxWidth: "100%" }}>
    {CASES.slice(0, 3).map((c) => <Card key={c.name} {...c} />)}
  </Stack>
);
DesktopAngosta.storyName = "Desktop en una caja angosta (560)";

export const Mobile = () => (
  <Stack spacing={2} sx={{ width: 358, maxWidth: "100%" }}>
    {CASES.map((c) => <Card key={c.name} {...c} breakpoint="mobile" />)}
  </Stack>
);
Mobile.storyName = "Mobile (variantes de la web)";

// Con fechas (búsquedas del 08/11/2026: Villa Carlos Paz, Bariloche).
const DATED = [
  { name: "Departamento Los Algarrobos", location: "Villa Carlos Paz", promo: "lastMinute", rating: { value: "5,0", count: 27 }, type: "Departamento", guests: 6, price: { amount: "$120.000", label: "por noche, 6 personas" }, action: "contact" },
  { name: "Duplex exclusivo frente al río", location: "Villa Carlos Paz", promo: "flexibleStay", type: "Dúplex", guests: 5, cancellation: "free", price: { amount: "$90.000", label: "por noche, 2 personas" }, action: "contact" },
  { name: "La Glicina", location: "Villa Carlos Paz", rating: { value: "4,9", count: 17 }, type: "Departamento", guests: 3, booking: "online", price: { amount: "$85.000", label: "por noche, 2 personas" }, action: "book" },
  { name: "Casona esquina", location: "Villa Carlos Paz", badge: "gold", rating: { value: "5,0", count: 15 }, type: "Casa", guests: 6, cancellation: "free", price: { amount: "$200.000", label: "por noche, 6 personas" }, action: "contact" },
  { name: "Nahuel Departamentos", location: "San Carlos De Bariloche", badge: "featured", rating: { value: "4,9", count: 32 }, type: "Departamento", guests: 6, booking: "instant", cancellation: "flexible", priceOnRequest: true, action: "contact" },
];

export const DesktopWithDates = () => (
  <Stack spacing={2} sx={{ width: 848, maxWidth: "100%" }}>
    {DATED.map((c) => <Card key={c.name} {...c} />)}
  </Stack>
);
DesktopWithDates.storyName = "Desktop con fechas (precio, Contactar, Reservar)";

export const MobileWithDates = () => (
  <Stack spacing={2} sx={{ width: 358, maxWidth: "100%" }}>
    {DATED.map((c) => <Card key={c.name} {...c} breakpoint="mobile" />)}
  </Stack>
);
MobileWithDates.storyName = "Mobile con fechas";
