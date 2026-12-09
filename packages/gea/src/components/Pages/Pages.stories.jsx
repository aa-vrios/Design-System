// Plantillas de página (1.28.11): las pantallas de alquilerargentina.com
// armadas solo con componentes del DS, para copiar la estructura en la web.
// Son historias (no se exportan en el paquete). En Figma: página "Web
// Alquiler Argentina" (sección Pantallas).
import React, { useState } from "react";
import { Box, Stack, Typography, useMediaQuery } from "@mui/material";
import {
  BookmarkBorder, EventAvailableOutlined, WorkspacePremiumOutlined, ParkOutlined, DirectionsCarOutlined, PoolOutlined,
  OutdoorGrillOutlined, TvOutlined, FireplaceOutlined, PersonOutlined, BedOutlined, BathtubOutlined,
  HighlightOffOutlined, PaidOutlined, LoginOutlined, LogoutOutlined, PlaceOutlined, LocalOfferOutlined,
} from "@mui/icons-material";
import { PHOTOS } from "../../assets/photos";
import { figmaLinkMarkdown } from "../../figma";
import { varTokens as tokens } from "../../theme";
import { AAHeader } from "../Header/Header";
import { AAFooter } from "../Footer/Footer";
import { AASearchForm } from "../Search/Search";
import { AASearchResultCard } from "../SearchResultCard/SearchResultCard";
import { AABreadcrumb } from "../Breadcrumb/Breadcrumb";
import { AAAccordion } from "../Accordion/Accordion";
import { AAPagination } from "../Pagination/Pagination";
import { AAStepper } from "../Stepper/Stepper";
import { AADescriptionList } from "../DescriptionList/DescriptionList";
import { AAToast } from "../Toast/Toast";
import { AAFeatureCard } from "../Marketing/Marketing";
import { AARatingSummary, AAReviewCard, AARating } from "../Feedback/Feedback";
import { AAPriceBreakdown } from "../Booking/PriceBreakdown";
import { AABookingCard, AABookingBar } from "../Booking/BookingCard";
import { AAUnitOptionCard } from "../Booking/UnitOptionCard";
import { AAPolicySection, AAPolicyItem } from "../Booking/PolicyBlock";
import { AAFilterPanel, AAFilterSection, AAFilterHighlight, AAFilterCheckboxGroup, AAPriceRangeFilter } from "../Filters/FilterPanel";
import { AAListingGallery } from "../Listing/ListingGallery";
import { AAHighlightsBar, AAExpandableText, AAHostCard, AARatingBreakdown, AAAISummaryCard, AALocationMap, AABookingSummaryCard } from "../Listing/ListingParts";
import { AAAmenityGrid } from "../Listing/Amenities";
import {
  AAHero, AADestinationCard, AARegionCard, AAPromoCard, AANewsletterCard, AAAppPromoCard,
  AAResultsToolbar, AAMapPreview, AASearchSummary, AALinkGrid,
} from "../Discovery/Discovery";
import { AASortControl } from "../Discovery/DestinationsMenu";

export default {
  title: "Páginas/Alquiler Argentina",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1753:371")}\n\nPlantillas de la web armadas solo con componentes del DS (home, resultados, ficha y checkout). Son ejemplos de estructura: copiar el orden y las props, y reemplazar los datos por los reales. Se adaptan al ancho (desktop ≥ 900 px).`,
      },
    },
  },
};

const useBp = () => (useMediaQuery("(min-width:900px)", { noSsr: true }) ? "desktop" : "mobile");
const Container = ({ children, sx }) => <Box sx={[{ width: "100%", maxWidth: 1200, mx: "auto", px: { xs: "16px", md: "24px" }, boxSizing: "border-box" }, ...(Array.isArray(sx) ? sx : [sx])]}>{children}</Box>;
const Section = ({ title, children, subtle }) => (
  <Box component="section" sx={{ py: { xs: 4, md: 8 }, background: subtle ? tokens.v["background-subtle"] : "transparent" }}>
    <Container>
      {title && <Typography component="h2" variant="h4" sx={{ mb: 3, fontWeight: 600 }}>{title}</Typography>}
      {children}
    </Container>
  </Box>
);
const Grid = ({ min = 280, children }) => <Box sx={{ display: "grid", gridTemplateColumns: `repeat(auto-fill, minmax(min(${min}px, 100%), 1fr))`, gap: "24px" }}>{children}</Box>;
const city = (l) => ({ label: l, href: "#" });

const RESULTS = [
  { name: "Paz y Relax", location: "Mar del Plata", rating: { value: "5,0", count: 52 }, booking: "instant", cancellation: "flexible", photos: [PHOTOS[1], PHOTOS[2]] },
  { name: "Quaramar", location: "Mar del Plata", rating: { value: "4,8", count: 4 }, booking: "online", photos: [PHOTOS[3], PHOTOS[4]], price: { amount: "$80.000", previous: "$95.000" } },
  { name: "Complejo Tekis", location: "Mar del Plata", isNew: true, booking: "online", cancellation: "free", photos: [PHOTOS[5], PHOTOS[6]] },
];

export const Home = () => {
  const bp = useBp();
  return (
    <Box>
      <AAHeader breakpoint={bp} />
      {/* 1.29.0: el aviso de arriba es un Toast Brand a lo ancho (antes Announcement Bar). */}
      <AAToast tone="brand" size={bp === "mobile" ? "small" : "medium"} title="¡Descargá la app y llevá tu escapada en el bolsillo!" autoDismissMs={null} width="100%" wrapTitle onClose={() => {}} />
      <AAHero breakpoint={bp} image={PHOTOS[11].src} title="Encontrá tu próximo destino" subtitle="Pagá en pesos y sin comisiones.">
        <AASearchForm breakpoint={bp} />
      </AAHero>
      <Section title="Destinos más visitados">
        <Grid>
          <AADestinationCard name="Carlos Paz" count={398} image={PHOTOS[5].src} href="#" />
          <AADestinationCard name="Mar del Plata" count={150} image={PHOTOS[10].src} href="#" />
          <AADestinationCard name="Bariloche" count={124} image={PHOTOS[11].src} href="#" />
        </Grid>
        <Box sx={{ mt: 3 }}>
          <Grid min={340}>
            <AARegionCard breakpoint={bp} title="Costa atlántica" image={PHOTOS[10].src} links={["Mar del Plata", "Miramar", "Pinamar", "Villa Gesell"].map(city)} />
            <AARegionCard breakpoint={bp} title="Patagonia" image={PHOTOS[11].src} links={["Bariloche", "El Calafate", "Ushuaia"].map(city)} />
            <AARegionCard breakpoint={bp} title="Centro del país" image={PHOTOS[5].src} links={["Córdoba", "Mina Clavero", "Villa Carlos Paz"].map(city)} />
          </Grid>
        </Box>
      </Section>
      <Section subtle>
        <Grid min={220}>
          {[["Precios en pesos", "Accedé a anuncios con tarifas en moneda local."], ["Sin comisiones", "Realizá el pago sin costos extras."], ["Sin intermediarios", "Trato directo con los anfitriones."], ["Anfitriones verificados", "Reservá con identidad verificada."]].map(([t, d]) => (
            <AAFeatureCard key={t} title={t} description={d} />
          ))}
        </Grid>
      </Section>
      <Section>
        <Grid min={340}>
          <AAPromoCard image={PHOTOS[4].src} title="Quiero viajar" text="Reservá y pagá directo al anfitrión, sin intermediarios." action={{ label: "Reservar online", onClick: () => {} }} />
          <AAPromoCard image={PHOTOS[9].src} title="Quiero publicar" text="Sumá tu alojamiento y aumentá tus ingresos." action={{ label: "Convertirme en partner", onClick: () => {} }} />
        </Grid>
      </Section>
      <Section title="Qué opinan los turistas sobre Alquiler Argentina en Google" subtle>
        <Box sx={{ mb: 3 }}><AARatingSummary layout="inline" value={4.9} totalReviews={9011} /></Box>
        <Grid min={300}>
          {["Leonel Criscione", "Santiago R.", "Teo Polanco"].map((n) => (
            <AAReviewCard key={n} variant="google" width="100%" name={n} supportingText="hace 2 días">Excelente estadía. Un lugar muy tranquilo, ideal para descansar. ¡Muy recomendable!</AAReviewCard>
          ))}
        </Grid>
      </Section>
      <Section>
        <Grid min={340}>
          <AAAppPromoCard appStoreHref="#" googlePlayHref="#" />
          <AANewsletterCard onSubmit={() => {}} />
        </Grid>
      </Section>
      <AAFooter breakpoint={bp} />
    </Box>
  );
};

const SORT = [{ value: "rec", label: "Recomendados" }, { value: "low", label: "Menor precio" }, { value: "high", label: "Mayor precio" }, { value: "rating", label: "Mejor valoración" }];

export const Resultados = () => {
  const bp = useBp();
  const mobile = bp === "mobile";
  const [sort, setSort] = useState("rec");
  const [filters, setFilters] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [pop, setPop] = useState([]);
  const [price, setPrice] = useState([11700, 913600]);
  const filterContent = (
    <>
      <AAFilterHighlight />
      <AAFilterSection title="Populares"><AAFilterCheckboxGroup value={pop} onChange={setPop} options={[{ value: "pileta", label: "Pileta" }, { value: "mascotas", label: "Viajo con mascotas" }, { value: "wifi", label: "Wi-Fi" }]} /></AAFilterSection>
      <AAFilterSection title="Rango de precios (por noche)"><AAPriceRangeFilter min={11700} max={913600} step={100} value={price} onChange={setPrice} format={(n) => `$${n.toLocaleString("es-AR")}`} /></AAFilterSection>
    </>
  );
  return (
    <Box>
      <AAHeader breakpoint={bp} />
      {mobile ? (
        <>
          <Box sx={{ p: 2 }}><AASearchSummary destination="Mar del Plata, Buenos Aires" details="Elegir fechas • 2 personas" onClick={() => {}} /></Box>
          <AAResultsToolbar onFilter={() => setFilters(true)} onSort={() => setSheet(true)} onMap={() => {}} />
          <AAFilterPanel variant="sheet" open={filters} onClose={() => setFilters(false)} resultCount={150} onApply={() => setFilters(false)} onClear={() => {}}>{filterContent}</AAFilterPanel>
          <AASortControl variant="sheet" open={sheet} onClose={() => setSheet(false)} options={SORT} value={sort} onChange={setSort} />
        </>
      ) : (
        <Box sx={{ py: 2, background: tokens.v["background-soft-default-primary"] }}><Container><AASearchForm breakpoint="desktop" defaultValues={{ destination: "Mar del Plata, Buenos Aires" }} /></Container></Box>
      )}
      <Container sx={{ py: 3 }}>
        <Box sx={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>
          {!mobile && (
            <Stack spacing={2} sx={{ flexShrink: 0 }}>
              <AAMapPreview image={PHOTOS[11].src} onClick={() => {}} />
              <AAFilterPanel resultCount={150} onApply={() => {}} onClear={() => {}}>{filterContent}</AAFilterPanel>
            </Stack>
          )}
          <Stack spacing={3} sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 2, flexWrap: "wrap" }}>
              <Box>
                <AABreadcrumb size={mobile ? "small" : "medium"} items={[{ label: "Buenos Aires", href: "#" }, { label: "Mar del Plata" }]} />
                <Typography component="h1" variant={mobile ? "h5" : "h4"} sx={{ fontWeight: 600 }}>Alquileres temporarios en Mar del Plata</Typography>
                <Typography variant="body2" color="text.secondary">150 opciones disponibles (+20 km)</Typography>
              </Box>
              {!mobile && <AASortControl options={SORT} value={sort} onChange={setSort} />}
            </Box>
            {RESULTS.map((r) => <AASearchResultCard key={r.name} breakpoint={bp} width="100%" {...r} onAction={() => {}} onFavoriteChange={() => {}} />)}
            <AANewsletterCard layout="inline" buttonLabel="Quiero recibir ideas para viajar" onSubmit={() => {}} />
            <Box sx={{ display: "flex", justifyContent: "center" }}><AAPagination count={10} /></Box>
            <Box>
              <Typography component="h2" variant="h6" sx={{ mb: 1, fontWeight: 600 }}>Preguntas frecuentes</Typography>
              <Stack spacing={1}>
                {["¿Cuánto cuesta en promedio una noche en Mar del Plata?", "¿Todos los hospedajes cuentan con Wi-Fi?", "¿Se aceptan mascotas?"].map((q) => <AAAccordion key={q} breakpoint={bp} title={q} wrapTitle>Depende de la temporada y del tipo de alojamiento.</AAAccordion>)}
              </Stack>
            </Box>
            <AALinkGrid breakpoint={bp} title="Localidades cercanas a Mar del Plata" icon={PlaceOutlined} links={["Villa Gesell", "Pinamar", "Tandil", "Necochea", "Mar Azul", "San Clemente del Tuyú"].map(city)} />
          </Stack>
        </Box>
      </Container>
      <AAFooter breakpoint={bp} />
    </Box>
  );
};

const LINES = [{ label: "Alojamiento por 4 noches", amount: "$320.000" }, { label: "Descuento", amount: "-$40.000", tone: "discount" }];

export const Ficha = () => {
  const bp = useBp();
  const mobile = bp === "mobile";
  const [unit, setUnit] = useState("a");
  return (
    <Box sx={{ pb: mobile ? "80px" : 0 }}>
      <AAHeader breakpoint={bp} />
      {mobile && <AAListingGallery breakpoint="mobile" photos={PHOTOS} onOpen={() => {}} onShare={() => {}} onFavoriteChange={() => {}} />}
      <Container sx={{ py: 3 }}>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <AARating size="sm" value={5} readOnly />
          <Typography component="h1" variant={mobile ? "h5" : "h3"} sx={{ fontWeight: 600 }}>Huala Patagónico</Typography>
          <AABreadcrumb size="small" items={[{ label: "Río Negro", href: "#" }, { label: "San Carlos de Bariloche", href: "#" }, { label: "Cabañas" }]} />
        </Stack>
        {!mobile && <AAListingGallery photos={PHOTOS} onOpen={() => {}} sx={{ mb: 3 }} />}
        <Box sx={{ display: "flex", gap: "60px", alignItems: "flex-start" }}>
          <Stack spacing={5} sx={{ flex: 1, minWidth: 0 }}>
            <AAHighlightsBar items={[{ icon: BookmarkBorder, label: "Destacado" }, { icon: EventAvailableOutlined, label: "Reserva inmediata" }, { icon: WorkspacePremiumOutlined, label: "Gold" }]} />
            <Box>
              <Typography component="h2" variant="h5" sx={{ mb: 2, fontWeight: 600 }}>Sobre Huala Patagónico</Typography>
              <AAExpandableText>{"Tu refugio en Bariloche, a pasos del lago.\nImaginá despertarte rodeado de naturaleza y terminar el día con una rica parrilla, mientras el paisaje de Bariloche te acompaña. Las cabañas están dentro de un terreno de 700 m², con espacios verdes y todo lo necesario para disfrutar al aire libre."}</AAExpandableText>
            </Box>
            <AAHostCard breakpoint={bp} name="Andrea" since="4 años y 5 meses en la plataforma" verified badge={{ title: "Anfitrión estrella" }} stats={[{ label: "Reservas efectivas", value: "80%" }, { label: "Tiempo promedio de respuesta", value: "2hs" }]} />
            <AAAmenityGrid breakpoint={bp} items={[{ icon: ParkOutlined, label: "Parque" }, { icon: DirectionsCarOutlined, label: "Cochera" }, { icon: PoolOutlined, label: "Piscina" }, { icon: OutdoorGrillOutlined, label: "Asador" }, { icon: TvOutlined, label: "Televisión" }, { icon: FireplaceOutlined, label: "Calefacción" }]} />
            <Box>
              <Typography component="h2" variant="h5" sx={{ mb: 2, fontWeight: 600 }}>Opciones disponibles</Typography>
              <Stack role="radiogroup" aria-label="Opciones disponibles" spacing={2}>
                {[["a", "Tipología 1", 1], ["b", "Tipología 2", 2]].map(([k, n, i]) => (
                  <AAUnitOptionCard key={k} breakpoint={bp} name={n} photo={PHOTOS[i].src} photoAlt={PHOTOS[i].alt} specs={[{ icon: PersonOutlined, label: "4 personas máx." }, { icon: BedOutlined, label: "1 habitación" }, { icon: BathtubOutlined, label: "1 baño" }]} conditions={[{ icon: HighlightOffOutlined, label: "Cancelación estricta" }, { icon: PaidOutlined, label: "Adelanto 30 %" }]} onShowPrices={() => {}} selected={unit === k} onSelect={() => setUnit(k)} />
                ))}
              </Stack>
            </Box>
            <Box>
              <Typography component="h2" variant="h5" sx={{ mb: 2, fontWeight: 600 }}>Valoraciones de Huala Patagónico</Typography>
              <Stack spacing={3}>
                <AARatingBreakdown value={4.9} total={28} distribution={{ 5: 24, 4: 4 }} />
                <AAAISummaryCard title="Qué dicen los turistas de Huala Patagónico" items={[{ topic: "Comodidad", text: "La cabaña es muy cómoda y tiene todo lo necesario." }, { topic: "Ubicación", text: "Cerca de paseos, el cerro y comercios." }]} onFeedback={() => {}} />
                <AAReviewCard variant="list" width="100%" name="Marisa Boldrin" supportingText="Abril de 2026" rating={4}>Lindo, moderno. Buena respuesta de la anfitriona.</AAReviewCard>
              </Stack>
            </Box>
            <AALocationMap title="Ubicación de Huala Patagónico" address="Río Negro, San Carlos de Bariloche" map={<img src={PHOTOS[11].src} alt="Mapa de la zona (ejemplo)" />} mapsUrl="https://maps.google.com/?q=Bariloche" />
            <AAPolicySection breakpoint={bp} title="Condiciones de la reserva">
              <AAPolicyItem icon={PaidOutlined} title="Pago anticipado" description="30 % de seña; el saldo lo abonás en el ingreso." />
              <AAPolicyItem icon={LoginOutlined} title="Check-in" description="15:00 hs" />
              <AAPolicyItem icon={LogoutOutlined} title="Check-out" description="10:00 hs" />
            </AAPolicySection>
          </Stack>
          {!mobile && <AABookingCard sticky price="$70.000" previousPrice="$80.000" checkIn="22/11/2026" checkOut="26/11/2026" guests="2 personas" unit="Tipología 1" onDatesClick={() => {}} onGuestsClick={() => {}} onReserve={() => {}} onContact={() => {}} breakdown={<AAPriceBreakdown lines={LINES} total="$280.000" />} />}
        </Box>
      </Container>
      <AAFooter breakpoint={bp} />
      {mobile && <AABookingBar onDatesClick={() => {}} onReserve={() => {}} />}
    </Box>
  );
};

export const Checkout = () => {
  const bp = useBp();
  const mobile = bp === "mobile";
  return (
    <Box>
      <AAHeader breakpoint={bp} />
      <Container sx={{ py: 4, maxWidth: 1084 }}>
        <AAStepper variant="numbered" current={0} steps={[{ label: "Resumen" }, { label: "Tus datos" }, { label: "Confirmar" }]} sx={{ mb: 4 }} />
        <Box sx={{ display: "flex", flexDirection: mobile ? "column-reverse" : "row", gap: "48px", alignItems: "flex-start" }}>
          <Stack spacing={4} sx={{ flex: 1, minWidth: 0, width: "100%" }}>
            <Typography component="h1" variant={mobile ? "h5" : "h4"} sx={{ fontWeight: 600 }}>Solicitar reserva</Typography>
            <AAToast tone="success" title="Este alojamiento tiene reserva inmediata pagando con transferencia." hasCloseButton={false} autoDismissMs={null} width="100%" wrapTitle />
            <AAToast tone="warning" icon={<LocalOfferOutlined />} title="¡No te pierdas esta oferta! Reservá ahora y ahorrá $40.000." hasCloseButton={false} autoDismissMs={null} width="100%" wrapTitle />
            <Box>
              <Typography component="h2" variant="h6" sx={{ mb: 2, fontWeight: 600 }}>Detalles de tu estadía</Typography>
              <AADescriptionList columns={1} items={[{ title: "Fechas", value: "22 nov – 26 nov", onClick: () => {} }, { title: "Huéspedes", value: "2 adultos", onClick: () => {} }]} />
            </Box>
            <AAPolicySection breakpoint={bp} title="Política de cancelación" columns={1}>
              <AAPolicyItem icon={HighlightOffOutlined} title="Cancelación estricta" description="Seña no reembolsable." />
            </AAPolicySection>
          </Stack>
          <AABookingSummaryCard name="Huala Patagónico" location="Río Negro / San Carlos de Bariloche" rating="4,9" photo={PHOTOS[1].src} photoAlt={PHOTOS[1].alt} unit="Tipología 1" unitDetails="4 personas máx. • 1 habitación • 1 baño" sx={{ width: mobile ? "100%" : 340, flexShrink: 0, boxSizing: "border-box" }}>
            <AAPriceBreakdown size="small" lines={LINES} total="$280.000" after={[{ label: "Seña 30 %", amount: "$84.000" }, { label: "Saldo al ingresar", amount: "$196.000" }]} />
          </AABookingSummaryCard>
        </Box>
      </Container>
      <AAFooter breakpoint={bp} variant="minimal" />
    </Box>
  );
};
