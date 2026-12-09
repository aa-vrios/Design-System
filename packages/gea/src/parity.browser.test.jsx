// Paridad Figma ↔ código (1.28.11): las medidas raíz de cada master
// (scripts/figma-specs.json) contra el componente renderizado en Chrome.
// Padding = distancia del borde exterior al contenido. En los masters que
// incluyen el borde en el layout (el default de Figma) eso es padding +
// borde; en los que no, el padding solo (la spec ya trae la distancia
// efectiva). En el DOM se compara padding + borde.
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup } from "@testing-library/react";
import specs from "../scripts/figma-specs.json";
import {
  AAProvider, AABookingCard, AABookingBar, AAGuestsPicker, AAFilterPanel, AAHostCard, AAAISummaryCard, AANewsletterCard,
  AAAppPromoCard, AAOfferCard, AALocationMap, AAArticleMeta, AALoginPrompt, AAAnnouncementBar, AASearchSummary, AAMapPreview,
  AAIconButton, AAChip, AAQuantityStepper, AAEmptyState, AAPlanCard, AASelectableCard, AADescriptionList, AAListItem,
  AAFileUploaderItem, AAPhotoThumbnail, AADivider, AACheckbox, AATextField, AAAutocomplete, AAListingPreviewCard, AASearchResultCard, AAFormFooter, AAModal,
} from "./index";

afterEach(cleanup);

const CASES = {
  BookingCard: [<AABookingCard key="a" guests="2 personas" onReserve={() => {}} />, "aside"],
  BookingBar: [<AABookingBar key="a" position="static" onReserve={() => {}} />, "[data-position]"],
  GuestsPicker: [<AAGuestsPicker key="a" variant="inline" />, "[data-guests-picker]"],
  FilterPanel: [<AAFilterPanel key="a" onApply={() => {}}>x</AAFilterPanel>, "section"],
  HostCard: [<AAHostCard key="a" name="Andrea" />, "section"],
  AISummaryCard: [<AAAISummaryCard key="a" title="T" items={[{ text: "x" }]} />, "section"],
  NewsletterCard: [<AANewsletterCard key="a" />, "section"],
  AppPromoCard: [<AAAppPromoCard key="a" />, "section"],
  OfferCard: [<AAOfferCard key="a" name="Quaramar" price="$1" />, "article"],
  LocationMapField: [<AALocationMap key="a" variant="field" />, "[data-state]"],
  ArticleMeta: [<AAArticleMeta key="a" date="2 nov" author="Ana" />, ":scope > div"],
  LoginPrompt: [<AALoginPrompt key="a" onGoogle={() => {}} />, "[role=dialog]"],
  AnnouncementBar: [<AAAnnouncementBar key="a">Aviso</AAAnnouncementBar>, "[role=region]"],
  SearchSummary: [<AASearchSummary key="a" destination="Mar del Plata" />, "button"],
  MapPreview: [<AAMapPreview key="a" />, ":scope > div"],
  // 1.28.13: masters de uso diario (y los que cambiaron sin revisión capa
  // por capa en la 1.28.0: Text Field, Quantity Stepper, Empty State).
  IconButton: [<AAIconButton key="a" size="small" aria-label="Editar" />, "button"],
  // En código "solid" = Filled del master (el default "filled" es Filled Soft).
  Chip: [<AAChip key="a" size="small" variant="solid" label="Lorem" />, ":scope > *"],
  QuantityStepper: [<AAQuantityStepper key="a" size="small" />, ":scope > *"],
  EmptyState: [<AAEmptyState key="a" title="Sin resultados" description="Probá con otras fechas." />, ":scope > *"],
  PlanCard: [<AAPlanCard key="a" name="Plan" items={["A"]} />, ":scope > *"],
  SelectableCard: [<AASelectableCard key="a" label="Pileta" />, ":scope > *"],
  DescriptionList: [<AADescriptionList key="a" items={[{ label: "A", value: "1" }, { label: "B", value: "2" }]} />, ":scope > *"],
  ListItem: [<AAListItem key="a" title="Tipología 1" />, ":scope > *"],
  FileUploaderItem: [<AAFileUploaderItem key="a" name="foto.jpg" />, ":scope > *"],
  PhotoThumbnail: [<AAPhotoThumbnail key="a" size="large" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="Foto" />, ":scope > *"],
  // La caja del campo (capa Input del master): el abuelo del <input>.
  TextField: [<AATextField key="a" size="small" placeholder="Lorem" />, (c) => c.querySelector("input").parentElement.parentElement],
  Autocomplete: [<AAAutocomplete key="a" size="small" placeholder="Lorem" options={["a"]} />, (c) => c.querySelector("input").parentElement.parentElement],
  ListingPreviewCard: [<AAListingPreviewCard key="a" title="Huala" />, ":scope > *"],
  SearchResultCard: [<AASearchResultCard key="a" name="Huala" />, ":scope > *"],
  FormFooter: [<AAFormFooter key="a" onNext={() => {}} />, ":scope > *"],
  Modal: [<AAModal key="a" open onClose={() => {}} headerTitle="T" bodyTitle="B" />, "doc:.MuiDialog-paper"],
  Divider: [<AADivider key="a" />, ":scope > *"],
  // Área táctil de 40 del Checkbox & Radio _ Base (1.28.0).
  Checkbox: [<AACheckbox key="a" inputProps={{ "aria-label": "Pileta" }} />, (c) => c.querySelector("input").parentElement],
};

const px = (v) => Math.round(parseFloat(v) || 0);

describe("paridad con los masters de Figma", () => {
  for (const [name, spec] of Object.entries(specs)) {
    if (name.startsWith("_")) continue;
    it(`${name} (${spec.node})`, () => {
      const [ui, sel] = CASES[name];
      const { container } = render(<AAProvider>{ui}</AAProvider>);
      const el = typeof sel === "function" ? sel(container) : sel.startsWith("doc:") ? document.querySelector(sel.slice(4)) : container.querySelector(sel);
      expect(el, `${name}: no se encontró ${sel}`).toBeTruthy();
      const cs = getComputedStyle(el);
      const b = [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth].map(px);
      // padding null = el master reparte el padding en capas internas que el
      // código arma distinto (se comparan alto, radio y borde).
      // Un borde transparente ocupa lugar (cuenta en el padding) pero no se ve:
      // no es un stroke.
      const transparent = cs.borderTopColor === "rgba(0, 0, 0, 0)" || cs.borderTopColor === "transparent";
      const got = { stroke: transparent ? 0 : Math.max(...b) };
      const want = { stroke: spec.stroke };
      if (spec.padding) {
        got.padding = [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].map(px).map((p, i) => p + b[i]);
        want.padding = spec.padding;
      }
      if (spec.gap && cs.display.includes("flex")) { got.gap = px(cs.rowGap === "normal" ? 0 : cs.rowGap) || px(cs.columnGap); want.gap = spec.gap; }
      if (spec.radius !== null && spec.radius !== undefined) { got.radius = px(cs.borderTopLeftRadius); want.radius = spec.radius; }
      if (spec.height) { got.height = Math.round(el.getBoundingClientRect().height); want.height = spec.height; }
      if (spec.width) { got.width = Math.round(el.getBoundingClientRect().width); want.width = spec.width; }
      if (spec.minHeight) { got.minHeight = Math.max(px(cs.minHeight), Math.round(el.getBoundingClientRect().height) >= spec.minHeight ? spec.minHeight : 0); want.minHeight = spec.minHeight; }
      expect(got).toEqual(want);
    });
  }
});
