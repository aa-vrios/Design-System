// Historias de Storybook. Los componentes viven en ./*.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import { figmaLinkMarkdown } from "../../figma";
import React, { useState } from "react";
import { Box, Stack } from "@mui/material";
import {
  BookmarkBorder, EventAvailableOutlined, WorkspacePremiumOutlined, ParkOutlined, DirectionsCarOutlined, PoolOutlined,
  OutdoorGrillOutlined, TvOutlined, FireplaceOutlined, KitchenOutlined, HomeOutlined, ChairOutlined, RoomServiceOutlined,
} from "@mui/icons-material";
import { PHOTOS } from "../../assets/photos";
import { varTokens as tokens } from "../../theme";
import { AAListingGallery, AAGalleryModal } from "./ListingGallery";
import { AAHighlightsBar, AAExpandableText, AAHostCard, AARatingBreakdown, AAAISummaryCard, AALocationMap, AABookingSummaryCard } from "./ListingParts";
import { AAAmenityGrid } from "./Amenities";
import { AAPriceBreakdown } from "../Booking/PriceBreakdown";
import { AAAutocomplete } from "../Autocomplete/Autocomplete";

export default {
  title: "Booking/Ficha del alojamiento",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1738:8")}\n\n` + "Piezas de la ficha del alojamiento relevadas en alquilerargentina.com (1.28.8): galería, distintivos, descripción expandible, anfitrión, servicios, valoraciones, resumen con IA, ubicación y el resumen del checkout.",
      },
    },
  },
};

export const Gallery = () => {
  const [open, setOpen] = useState(false);
  const [fav, setFav] = useState(false);
  return (
    <Stack spacing={4}>
      <AAListingGallery photos={PHOTOS} onOpen={() => setOpen(true)} sx={{ maxWidth: 1200 }} />
      <AAListingGallery breakpoint="mobile" photos={PHOTOS} onOpen={() => setOpen(true)} onShare={() => {}} favorite={fav} onFavoriteChange={setFav} sx={{ width: 390 }} />
      <AAGalleryModal open={open} onClose={() => setOpen(false)} groups={[{ title: "Tipología 1", photos: PHOTOS.slice(0, 5) }, { title: "Tipología 2", photos: PHOTOS.slice(5, 10) }]} />
    </Stack>
  );
};

export const HighlightsAndDescription = () => (
  <Stack spacing={4} sx={{ width: 800, maxWidth: "100%" }}>
    <AAHighlightsBar items={[{ icon: BookmarkBorder, label: "Destacado" }, { icon: EventAvailableOutlined, label: "Reserva inmediata", color: tokens.v["icon-success"] }, { icon: WorkspacePremiumOutlined, label: "Gold", color: tokens.v["icon-warning"] }]} />
    <AAExpandableText>
      {"Tu refugio en Bariloche, a pasos del lago.\nImaginá despertarte rodeado de naturaleza, disfrutar de un desayuno al aire libre y terminar el día con una rica parrilla, mientras el paisaje de Bariloche te acompaña.\nNuestras cabañas están ubicadas a metros de Playa Serena, una de las playas más lindas y tranquilas de Bariloche, en un entorno natural privilegiado donde podés disfrutar del lago, la montaña y la tranquilidad. Las cabañas se encuentran dentro de un amplio terreno de 700 m², con espacios verdes y todo lo necesario para disfrutar al aire libre."}
    </AAExpandableText>
  </Stack>
);

export const HostCard = () => (
  <Stack spacing={3}>
    <AAHostCard name="Andrea" since="4 años y 5 meses en la plataforma" verified badge={{ title: "Anfitrión estrella", description: "Se destacan por brindar una experiencia brillante: responden rápido y acompañan a sus huéspedes desde el primer contacto." }} stats={[{ label: "Reservas efectivas", value: "80%" }, { label: "Tiempo promedio de respuesta", value: "2hs" }]} sx={{ width: 800, maxWidth: "100%" }} />
    <AAHostCard breakpoint="mobile" name="Sofía" photo={PHOTOS[3].src} since="1 mes en la plataforma" verified sx={{ width: 358 }} />
  </Stack>
);

const AMENITIES = [
  { icon: ParkOutlined, label: "Parque" }, { icon: DirectionsCarOutlined, label: "Cochera" }, { icon: PoolOutlined, label: "Piscina" },
  { icon: OutdoorGrillOutlined, label: "Asador" }, { icon: TvOutlined, label: "Televisión" }, { icon: FireplaceOutlined, label: "Calefacción" }, { icon: KitchenOutlined, label: "Cocina" },
];
const CATEGORIES = [
  { title: "Instalaciones", icon: HomeOutlined, items: [{ label: "Parque", detail: "Amplio jardín, parrilla, con mesas y reposeras." }, { label: "Cochera", detail: "Estacionamiento en el predio." }, { label: "Asador" }, { label: "Piscina", available: false }] },
  { title: "Equipamientos", icon: ChairOutlined, items: [{ label: "Televisión" }, { label: "Calefacción", detail: "Caldera con radiadores" }, { label: "Ventilador" }, { label: "Cocina", detail: "A gas" }] },
  { title: "Servicios", icon: RoomServiceOutlined, items: [{ label: "Ropa de cama" }, { label: "Ropa blanca" }] },
];

export const Amenities = () => (
  <Stack spacing={5}>
    <AAAmenityGrid items={AMENITIES} categories={CATEGORIES} sx={{ width: 800, maxWidth: "100%" }} />
    <AAAmenityGrid breakpoint="mobile" items={AMENITIES} categories={CATEGORIES} sx={{ width: 358 }} />
  </Stack>
);

export const Reviews = () => {
  const [fb, setFb] = useState(null);
  return (
    <Stack spacing={4} sx={{ width: 800, maxWidth: "100%" }}>
      <AARatingBreakdown value={4.9} total={28} distribution={{ 5: 24, 4: 4, 3: 0, 2: 0, 1: 0 }} />
      <AAAISummaryCard title="Qué dicen los turistas de Huala Patagónico" feedback={fb} onFeedback={setFb} items={[
        { topic: "Comodidad y equipamiento", text: "La cabaña es muy cómoda y cuenta con todo lo necesario para una estadía agradable." },
        { topic: "Atención de los dueños", text: "Son amables, atentos y se ocupan de que los huéspedes tengan una excelente experiencia." },
        { topic: "Ubicación privilegiada", text: "Cerca de paseos, el cerro, supermercados y comercios." },
      ]} />
    </Stack>
  );
};

export const Location = () => (
  <AALocationMap title="Ubicación de Huala Patagónico" address="Río Negro, San Carlos de Bariloche" mapsUrl="https://maps.google.com/?q=Bariloche"
    map={<img src={PHOTOS[11].src} alt="Mapa de la zona (ejemplo)" />} sx={{ width: 800, maxWidth: "100%" }} />
);

export const CheckoutSummary = () => (
  <AABookingSummaryCard name="Huala Patagónico" location="Río Negro / San Carlos de Bariloche" rating="4,9" photo={PHOTOS[1].src} photoAlt={PHOTOS[1].alt}
    unit="Tipología 1" unitDetails="4 personas máx. • 1 habitación • 1 baño" sx={{ width: 340 }}>
    <AAPriceBreakdown size="small" lines={[{ label: "Alojamiento por 4 noches", amount: "$320.000" }, { label: "Descuento", amount: "-$40.000", tone: "discount" }]} total="$280.000" after={[{ label: "Seña 30 %", amount: "$84.000" }, { label: "Saldo al ingresar", amount: "$196.000" }]} />
  </AABookingSummaryCard>
);

Gallery.parameters = { docs: { description: { story: figmaLinkMarkdown("1743:68") } } };

HighlightsAndDescription.parameters = { docs: { description: { story: figmaLinkMarkdown("1743:83") } } };

HostCard.parameters = { docs: { description: { story: figmaLinkMarkdown("1743:221") } } };

Amenities.parameters = { docs: { description: { story: figmaLinkMarkdown("1743:333") } } };

Reviews.parameters = { docs: { description: { story: figmaLinkMarkdown("1743:362") } } };

Location.parameters = { docs: { description: { story: figmaLinkMarkdown("1743:459") } } };

CheckoutSummary.parameters = { docs: { description: { story: figmaLinkMarkdown("1741:1553") } } };

// variant="field" (1.28.12): el mapa del campo de dirección, pegado al
// Autocomplete.
export const AddressField = () => {
  const [value, setValue] = useState(null);
  return (
    <Stack spacing={4} sx={{ width: 420, maxWidth: "100%" }}>
      <Box>
        <AAAutocomplete size="large" attachedBottom label="Dirección" placeholder="Calle y número" options={["Av. Bustillo 12500, Bariloche", "Mitre 300, Bariloche"]} value={value} onChange={(_, v) => setValue(v)} sx={{ width: "100%" }} />
        <AALocationMap variant="field" attached size="large" height={140} map={value ? <img src={PHOTOS[11].src} alt={`Mapa de ${value}`} /> : null} />
      </Box>
      {/* Dirección no encontrada: el campo en error y el mapa con su aviso.
          El mensaje va en el mapa (errorText), no en el helperText del campo,
          para no cortar la caja. */}
      <Box>
        <AAAutocomplete size="large" attachedBottom error label="Dirección" placeholder="Calle y número" options={[]} defaultValue="Calle Falsa 123" freeSolo sx={{ width: "100%" }} />
        <AALocationMap variant="field" attached size="large" height={120} error />
      </Box>
      <AALocationMap variant="field" height={80} />
      <AALocationMap variant="field" height={120} loading />
      <AALocationMap variant="field" height={200} map={<img src={PHOTOS[11].src} alt="Mapa de la zona (ejemplo)" />} />
    </Stack>
  );
};
AddressField.parameters = { docs: { description: { story: figmaLinkMarkdown("1738:8") } } };
