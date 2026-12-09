// Historias de Storybook. El componente vive en ./FilterPanel.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import { figmaLinkMarkdown } from "../../figma";
import React, { useState } from "react";
import { Button, Stack } from "@mui/material";
import {
  AAFilterPanel, AAFilterSection, AAFilterHighlight, AAFilterCheckboxGroup, AAFilterCounter, AAFilterToggle, AAPriceRangeFilter,
} from "./FilterPanel";
import { AAFilterBar } from "./FilterBar";
import { AAAutocomplete } from "../Autocomplete/Autocomplete";

export default {
  title: "Booking/Filtros",
  component: AAFilterPanel,
  tags: ["autodocs"],
  excludeStories: [],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("1738:6")}\n\n` + "Panel de filtros de la búsqueda (1.28.8, relevado de alquilerargentina.com): card lateral en desktop y pantalla completa en mobile, con pie fijo Aplicar (N) / Borrar filtros. Las secciones son piezas sueltas que van como children.",
      },
    },
  },
};

const money = (n) => `$${n.toLocaleString("es-AR")}`;

const Content = () => {
  const [popular, setPopular] = useState(false);
  const [pop, setPop] = useState([]);
  const [types, setTypes] = useState(["dptos"]);
  const [offers, setOffers] = useState(false);
  const [price, setPrice] = useState([11700, 913600]);
  return (
    <>
      <AAFilterHighlight checked={popular} onChange={setPopular} />
      <AAFilterSection title="Populares">
        <AAFilterCheckboxGroup value={pop} onChange={setPop} options={[{ value: "pileta", label: "Pileta" }, { value: "mascotas", label: "Viajo con mascotas" }, { value: "cochera", label: "Cochera" }, { value: "wifi", label: "Wi-Fi" }]} />
      </AAFilterSection>
      <AAFilterSection title="Tipo de alojamiento">
        <AAFilterCheckboxGroup value={types} onChange={setTypes} options={[{ value: "cabanas", label: "Cabañas y bungalows", count: 48 }, { value: "casas", label: "Casas y chalets", count: 31 }, { value: "dptos", label: "Departamentos y dúplex", count: 66 }]} />
      </AAFilterSection>
      <AAFilterSection title="Cantidad de ambientes">
        <AAFilterCounter label="Baños" />
        <AAFilterCounter label="Habitaciones" />
      </AAFilterSection>
      <AAFilterToggle label="Ofertas" checked={offers} onChange={setOffers} />
      <AAFilterSection title="Rango de precios (por noche)">
        <AAPriceRangeFilter min={11700} max={913600} step={100} value={price} onChange={setPrice} format={money} />
      </AAFilterSection>
    </>
  );
};

export const Desktop = () => (
  <AAFilterPanel resultCount={150} onApply={() => {}} onClear={() => {}}><Content /></AAFilterPanel>
);

export const Mobile = () => {
  const [open, setOpen] = useState(false);
  return (
    <Stack sx={{ alignItems: "flex-start" }}>
      <Button variant="secondary" onClick={() => setOpen(true)}>Filtrar</Button>
      <AAFilterPanel variant="sheet" open={open} onClose={() => setOpen(false)} resultCount={150} onApply={() => setOpen(false)} onClear={() => {}}><Content /></AAFilterPanel>
    </Stack>
  );
};

Desktop.parameters = { docs: { description: { story: figmaLinkMarkdown("1742:538") } } };

Mobile.parameters = { docs: { description: { story: figmaLinkMarkdown("1742:538") } } };

// Filter Bar (1.29.0): la fila de filtros de "Ofertas imperdibles". Los
// selects son AAAutocomplete (con la cantidad en la opción) y el precio,
// AAPriceRangeFilter.
export const FilterBar = () => {
  const [price, setPrice] = useState([0, 5850000]);
  const fields = (
    <>
      <AAAutocomplete label="Tipo de oferta" placeholder="Todas" options={["Oferta flexible", "Ofertas imperdibles"]} />
      <AAAutocomplete label="Provincia" placeholder="Todas" options={["Buenos Aires (94)", "Córdoba (141)", "Entre Ríos (3)", "Mendoza (16)", "Neuquén (1)", "Río Negro (22)", "San Luis (8)"]} />
      <AAAutocomplete label="Capacidad" placeholder="Cualquiera" options={Array.from({ length: 12 }, (_, i) => `${i + 1} ${i ? "personas" : "persona"}`)} />
      <AAAutocomplete label="Mes" placeholder="Cualquiera" options={["Noviembre 2026", "Diciembre 2026", "Enero 2027", "Febrero 2027", "Marzo 2027", "Abril 2027"]} />
      <AAPriceRangeFilter min={0} max={5850000} step={50000} value={price} onChange={setPrice} format={money} />
    </>
  );
  return (
    <Stack spacing={4}>
      <AAFilterBar breakpoint="desktop" widths={[null, null, null, null, 260]} onApply={() => {}} onClear={() => setPrice([0, 5850000])}>{fields.props.children}</AAFilterBar>
      <Stack sx={{ width: 360 }}><AAFilterBar breakpoint="mobile" onApply={() => {}}>{fields.props.children}</AAFilterBar></Stack>
    </Stack>
  );
};
FilterBar.storyName = "Filter Bar (Ofertas)";

