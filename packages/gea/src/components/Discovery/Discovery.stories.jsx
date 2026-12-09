// Historias de Storybook. Los componentes viven en ./*.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import { figmaLinkMarkdown } from "../../figma";
import React, { useState } from "react";
import { Box, Stack } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { PlaceOutlined } from "@mui/icons-material";
import { PHOTOS } from "../../assets/photos";
import { AASearchForm } from "../Search/Search";
import {
  AALoginPrompt, AANewsletterCard, AAAppPromoCard, AAHero, AADestinationCard, AARegionCard, AAPromoCard,
  AAResultsToolbar, AAMapPreview, AAMapMarker, AASearchSummary, AALinkGrid, AAOfferCard,
} from "./Discovery";
import { AADestinationsMenu, AADestinationsMenuButton, AASortControl, aaDestinationOptions } from "./DestinationsMenu";
import { AAAutocomplete } from "../Autocomplete/Autocomplete";
import { AAHeader } from "../Header/Header";
import { AAToast } from "../Toast/Toast";
import { AAOfferTable, AAPhotoStrip } from "./OfferTable";
import { AACommentForm } from "./CommentForm";
import { AATestimonialSlider, AAArticleCard, AAArticleMeta, AAProse, AAStepSection } from "./Content";

export default {
  title: "Booking/Home y búsqueda",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1738:7")}\n\n` + "Piezas de la home, la búsqueda y los contenidos relevadas en alquilerargentina.com (1.28.8). Los links aceptan `href`, o `to` con `linkComponent` (el Link del router).",
      },
    },
  },
};

const REGIONS = [
  { title: "Costa atlántica", image: PHOTOS[10].src, links: ["Mar del Plata", "Miramar", "Monte Hermoso", "Necochea", "Pinamar", "Villa Gesell"].map((l) => ({ label: l, href: "#" })) },
  { title: "Patagonia", image: PHOTOS[11].src, links: ["Bariloche", "El Calafate", "El Bolsón", "Las Grutas", "Ushuaia", "Villa La Angostura"].map((l) => ({ label: l, href: "#" })) },
  { title: "Centro del país", image: PHOTOS[5].src, links: ["Ciudad de Córdoba", "Mina Clavero", "Rosario", "Villa Carlos Paz"].map((l) => ({ label: l, href: "#" })), groups: [{ title: "Norte", links: [{ label: "San Salvador de Jujuy", href: "#" }, { label: "Ciudad de Salta", href: "#" }] }] },
  { title: "Cuyo", image: PHOTOS[4].src, links: ["Chacras de Coria", "Ciudad de Mendoza", "San Rafael", "Villa de Merlo"].map((l) => ({ label: l, href: "#" })) },
];

// 1.29.0: el aviso de arriba es un AAToast Brand a lo ancho (AAAnnouncementBar
// queda obsoleto).
export const AnnouncementAndLogin = () => {
  const [bar, setBar] = useState(true);
  return (
    <Stack spacing={3}>
      {bar && <AAToast tone="brand" title="¡Descargá la app y llevá tu escapada en el bolsillo!" autoDismissMs={null} width="100%" wrapTitle onClose={() => setBar(false)} />}
      <AALoginPrompt onClose={() => {}} onFacebook={() => {}} onGoogle={() => {}} onDismiss={() => {}} />
    </Stack>
  );
};

// 1.29.0: "Destinos populares" es un Autocomplete con las regiones como
// grupos (aaDestinationOptions); en el header va en `destinationSearch`.
export const DestinationSearch = () => {
  const options = aaDestinationOptions(REGIONS);
  const search = <AAAutocomplete size="large" placeholder="Destinos populares" options={options} groupBy={(o) => o.region} groupHeaders getOptionLabel={(o) => o.label ?? ""} sx={{ width: "100%" }} />;
  return (
    <Stack spacing={4}>
      <AAHeader design="commercial" breakpoint="desktop" destinationSearch={search} />
      <Box sx={{ width: 320 }}><AAAutocomplete size="large" label="Destino" placeholder="Buscá un destino" options={options} groupBy={(o) => o.region} groupHeaders getOptionLabel={(o) => o.label ?? ""} sx={{ width: "100%" }} /></Box>
    </Stack>
  );
};
DestinationSearch.storyName = "Destinos populares (Autocomplete)";

export const DestinationsMenu = () => (
  <Stack spacing={4}>
    <Box><AADestinationsMenuButton regions={REGIONS} /></Box>
    <AADestinationsMenu regions={REGIONS} />
    <Box sx={{ width: 360 }}><AADestinationsMenu variant="list" regions={REGIONS} /></Box>
  </Stack>
);
DestinationsMenu.storyName = "Destinations Menu (obsoleto: usar el Autocomplete)";

export const Hero = () => (
  <Stack spacing={4}>
    <AAHero image={PHOTOS[11].src} title="Encontrá tu próximo destino" subtitle="Pagá en pesos y sin comisiones.">
      <AASearchForm breakpoint="desktop" />
    </AAHero>
    <AAHero breakpoint="mobile" image={PHOTOS[11].src} title="Encontrá tu próximo destino" subtitle="Pagá en pesos y sin comisiones." sx={{ width: 390 }}>
      <AASearchForm breakpoint="mobile" />
    </AAHero>
  </Stack>
);

export const Cards = () => (
  <Stack spacing={5} sx={{ maxWidth: 1200 }}>
    <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
      <AADestinationCard name="Carlos Paz" count={398} image={PHOTOS[5].src} href="#" />
      <AADestinationCard name="Mar del Plata" count={150} image={PHOTOS[10].src} href="#" />
      <AADestinationCard name="Bariloche" count={124} image={PHOTOS[11].src} href="#" />
    </Box>
    <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "24px" }}>
      {REGIONS.slice(0, 3).map((r) => <AARegionCard key={r.title} {...r} />)}
    </Box>
    <Box sx={{ width: 300 }}><AARegionCard breakpoint="mobile" {...REGIONS[0]} /></Box>
    <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "24px" }}>
      <AAPromoCard image={PHOTOS[4].src} title="Quiero viajar" text="Reservá a través de la plataforma y pagá directo al anfitrión, sin intermediarios ni costos ocultos." action={{ label: "Reservar online", onClick: () => {} }} />
      <AAPromoCard image={PHOTOS[9].src} title="Quiero publicar" text="Sumá tu alojamiento a Alquiler Argentina y aumentá tus ingresos." action={{ label: "Convertirme en partner", onClick: () => {} }} />
    </Box>
  </Stack>
);

export const NewsletterAndApp = () => {
  const [status, setStatus] = useState("idle");
  return (
    <Stack spacing={3} sx={{ maxWidth: 1200 }}>
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: "24px" }}>
        <AAAppPromoCard appStoreHref="#" googlePlayHref="#" />
        <AANewsletterCard status={status} onSubmit={() => setStatus("done")} />
      </Box>
      <AANewsletterCard layout="inline" buttonLabel="Quiero recibir ideas para viajar" onSubmit={() => {}} />
    </Stack>
  );
};

const SORT = [{ value: "rec", label: "Recomendados" }, { value: "pq", label: "Precio/Calidad" }, { value: "low", label: "Menor precio" }, { value: "high", label: "Mayor precio" }, { value: "rating", label: "Mejor valoración" }, { value: "reviews", label: "N° de comentarios" }];

export const SearchTools = () => {
  const [sort, setSort] = useState("rec");
  const [sheet, setSheet] = useState(false);
  const [sel, setSel] = useState(null);
  return (
    <Stack spacing={4}>
      <AASortControl options={SORT} value={sort} onChange={setSort} />
      <Box sx={{ width: 390 }}>
        <Stack spacing={1.5} sx={{ p: 2 }}>
          <AASearchSummary destination="Mar del Plata, Buenos Aires" details="Elegir fechas • 2 personas" onClick={() => {}} />
        </Stack>
        <AAResultsToolbar onFilter={() => {}} onSort={() => setSheet(true)} onMap={() => {}} filterCount={2} />
        <AASortControl variant="sheet" open={sheet} onClose={() => setSheet(false)} options={SORT} value={sort} onChange={setSort} />
      </Box>
      <AAMapPreview image={PHOTOS[11].src} onClick={() => {}} />
      <Stack direction="row" spacing={2} sx={{ alignItems: "flex-start", p: 2, background: tokens.v["background-subtle"], borderRadius: "16px", width: "fit-content" }}>
        {["$80.000", "$55.000", "$200.000"].map((p) => <AAMapMarker key={p} label={p} selected={sel === p} onClick={() => setSel(p)} ariaLabel={`Alojamiento de ${p} por noche`} />)}
        <AAMapMarker type="cluster" count={7} onClick={() => {}} />
      </Stack>
      <AALinkGrid title="Localidades cercanas a Mar del Plata" icon={PlaceOutlined} links={["Villa Gesell", "San Clemente del Tuyú", "Tandil", "Pinamar", "Mar Azul", "Necochea", "San Bernardo del Tuyú", "Valeria del Mar", "Santa Clara del Mar"].map((l) => ({ label: l, href: "#" }))} sx={{ maxWidth: 1200 }} />
    </Stack>
  );
};

export const Content = () => (
  <Stack spacing={5} sx={{ maxWidth: 1200 }}>
    <AATestimonialSlider title="Lo que dicen nuestros anfitriones" text="Descubrí por qué cada vez más personas nos eligen para publicar sus alojamientos." action={{ label: "Convertirme en partner", onClick: () => {} }}
      items={[{ name: "Laura Gómez", role: "Anfitriona en Villa Carlos Paz", quote: "Desde que publico en Alquiler Argentina tengo reservas todo el año y trato directo con los huéspedes." }, { name: "Martín Rodríguez", role: "Complejo en Bariloche", quote: "La sincronización con Booking y Airbnb me ahorra horas por semana." }]} />
    <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px" }}>
      <AAArticleCard href="#" image={PHOTOS[11].src} title="Explorá la Patagonia argentina: aventura, naturaleza y paisajes inolvidables" excerpt="La estadía perfecta en la Patagonia: los destinos que harán tu viaje inolvidable." />
      <AAArticleCard href="#" image={PHOTOS[10].src} tags={["Destinos", "Tips"]} title="Buenos Aires en diciembre: qué hacer y dónde alojarse" meta="hace 1 semana" />
    </Box>
    <AAStepSection step={1} title="Ingresá y elegí tus preferencias de viaje" media={<img src={PHOTOS[1].src} alt="" />}>
      Entrá a alquilerargentina.com, escribí el destino, las fechas y la cantidad de personas, y tocá Buscar.
    </AAStepSection>
    <AAStepSection step={2} reverse title="Filtrá y compará" media={<img src={PHOTOS[2].src} alt="" />}>
      Usá los filtros para encontrar el alojamiento ideal y compará precios y condiciones.
    </AAStepSection>
  </Stack>
);

AnnouncementAndLogin.parameters = { docs: { description: { story: figmaLinkMarkdown("1744:31") } } };

DestinationsMenu.parameters = { docs: { description: { story: figmaLinkMarkdown("1744:313") } } };

Hero.parameters = { docs: { description: { story: figmaLinkMarkdown("1744:199") } } };

Cards.parameters = { docs: { description: { story: figmaLinkMarkdown("1744:200") } } };

NewsletterAndApp.parameters = { docs: { description: { story: figmaLinkMarkdown("1744:165") } } };

SearchTools.parameters = { docs: { description: { story: figmaLinkMarkdown("1742:539") } } };

Content.parameters = { docs: { description: { story: figmaLinkMarkdown("1745:96") } } };

export const Blog = () => (
  <Stack spacing={4} sx={{ maxWidth: 820 }}>
    <AAArticleCard variant="overlay" href="#" image={PHOTOS[10].src} tags={["Destinos", "Tips"]} title="Buenos Aires en diciembre: qué hacer y dónde alojarse" meta="hace 1 semana" />
    <AAArticleMeta date="2 nov a las 12:52" author="Martín Ortiz" />
    <AAProse>
      <p>Entre vistas al lago, barrios con movimiento y fábricas con historia, Bariloche tiene muy buenas opciones para salir a tomar una pinta durante todo el año.</p>
      <ul><li>La mayoría de los bares se concentra entre el centro y el oeste de la ciudad.</li><li>Para moverte, podés usar auto, remis o colectivo.</li></ul>
      <h2>1. Blest</h2>
      <p>Blest es otro nombre histórico de la cerveza artesanal en Bariloche. <a href="https://www.alquilerargentina.com/R%C3%ADo-Negro/San-Carlos-De-Bariloche/">Ver alojamientos cerca</a>.</p>
      <h3>¿Cuándo conviene ir?</h3>
      <p>Primavera, verano y otoño son ideales para combinar cerveza con paseos y atardeceres.</p>
    </AAProse>
  </Stack>
);
Blog.parameters = { docs: { description: { story: figmaLinkMarkdown("1738:5") } } };

export const Offers = () => (
  <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "24px", maxWidth: 1200 }}>
    {[["Sur del Bosque", "San Carlos de Bariloche", "$70.000", "$90.000", "22 % OFF", 11], ["Casonas del Lago", "Villa Carlos Paz", "$55.000", "$65.000", "15 % OFF", 1], ["Quaramar", "Mar del Plata", "$48.000", "$60.000", "20 % OFF", 3], ["Dúplex de Miriam", "San Bernardo", "$40.000", "$50.000", "20 % OFF", 2]].map(([n, l, p, o, d, i]) => (
      <AAOfferCard key={n} name={n} location={l} price={p} previousPrice={o} discount={d} priceCaption="por noche" image={PHOTOS[i].src} imageAlt={PHOTOS[i].alt} href="https://www.alquilerargentina.com/ofertas-imperdibles/" />
    ))}
  </Box>
);

// Offer Table (1.29.0): "Ofertas imperdibles" de alquilerargentina.com.
const OFFERS = [
  ["Arroyo de los Patos", 2, "sáb. 21/11", "lun. 23/11", 2, "$70.000", 22],
  ["Villa Carlos Paz", 2, "vie. 27/11", "dom. 29/11", 2, "$98.000", 13],
  ["San Rafael", 2, "sáb. 21/11", "lun. 23/11", 4, "$100.000", 118],
  ["Villa Gesell", 3, "vie. 20/11", "lun. 23/11", 4, "$200.000", 31],
  ["Mar del Plata", 3, "vie. 20/11", "lun. 23/11", 4, "$225.000", 18],
].map(([location, nights, checkIn, checkOut, guests, price, photoCount], i) => ({
  id: i, location, nights, checkIn, checkOut, guests, price, photoCount, href: "#",
  photos: [PHOTOS[(i * 3) % PHOTOS.length], PHOTOS[(i * 3 + 1) % PHOTOS.length], PHOTOS[(i * 3 + 2) % PHOTOS.length]],
}));
export const OfferTable = () => {
  const [page, setPage] = useState(1);
  return (
    <Stack spacing={5}>
      <AAOfferTable breakpoint="desktop" rows={OFFERS} page={page} pageCount={10} onPageChange={setPage} />
      <Box sx={{ width: 360 }}><AAOfferTable breakpoint="mobile" rows={OFFERS.slice(0, 3)} /></Box>
      <Stack direction="row" spacing={2}><AAPhotoStrip photos={OFFERS[0].photos} total={22} /><AAPhotoStrip photos={OFFERS[1].photos.slice(0, 2)} /></Stack>
    </Stack>
  );
};
OfferTable.storyName = "Offer Table (Ofertas imperdibles)";

// Comment Form (1.29.0): comentarios del blog.
export const CommentForm = () => {
  const [status, setStatus] = useState("idle");
  return (
    <Stack spacing={5} sx={{ maxWidth: 720 }}>
      <AACommentForm status={status} onSubmit={() => { setStatus("loading"); setTimeout(() => setStatus("done"), 800); }} notice="Los comentarios se revisan antes de publicarse." />
      <AACommentForm replyTo="Martín" onCancelReply={() => {}} status="error" />
    </Stack>
  );
};
CommentForm.storyName = "Comment Form (blog)";

