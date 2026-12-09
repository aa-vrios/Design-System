// Historias de Storybook. El componente vive en ./Select.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Stack, Typography, Divider, Box, Button } from "@mui/material";
import {
  Share,
  Edit,
  EditOutlined,
  ContentCopy,
  Archive,
  Visibility,
  Delete,
  DownloadOutlined,
  CancelOutlined,
  OpenInNew,
} from "@mui/icons-material";
import { useState } from "react";
import { varTokens as tokens } from "../../theme";
import { ReservationsCard } from "../Cards/Cards";
import { RangeMonthGrid } from "../Calendar/Calendar";
import { AAAutocomplete } from "../Autocomplete/Autocomplete";
import { AATextField } from "../TextField/TextField";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  OptionRow,
  Card,
  BottomSheetModal,
} from "./Select";

export default {
  title: "Inputs/Select",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("149:10392") } } },
};

export const States = () => {
  const { t } = useLocale();
  return (
    <Stack direction="row" spacing={4} sx={{ alignItems: "flex-start" }}>
      <Card>
        <OptionRow label={t(STR.viewListing)} icon={Visibility} />
        <OptionRow label={t(STR.edit)} icon={Edit} />
        <OptionRow label={t(STR.duplicate)} icon={ContentCopy} />
        <OptionRow label={t(STR.share)} icon={Share} />
        <OptionRow label={t(STR.archive)} icon={Archive} />
        <Divider sx={{ my: 0.5 }} />
        <OptionRow label={t(STR.delete)} icon={Delete} tone="error" />
      </Card>
      <Card>
        {[0, 1, 2].map((i) => <OptionRow key={i} withCheckbox checked={i === 0} />)}
        <Divider sx={{ my: 0.5 }} />
        {[0, 1, 2].map((i) => <OptionRow key={i} withRadio checked={i === 1} />)}
      </Card>
    </Stack>
  );
};
States.storyName = "Context menu";

export const EstadosDeOpcion = () => {
  const { t } = useLocale();
  return (
    <Stack direction="row" spacing={4} sx={{ alignItems: "flex-start" }}>
      <Card>
        <OptionRow label="Default" icon={Visibility} />
        <OptionRow label="Hover" icon={Edit} state="hover" />
        <OptionRow label="Active" icon={ContentCopy} state="active" />
        <OptionRow label="Error" icon={Delete} tone="error" state="error" />
        <OptionRow label="Error Hover" icon={Delete} tone="error" state="errorHover" />
      </Card>
      <Card>
        <OptionRow label={t(STR.mediumPy)} icon={Visibility} size="medium" />
        <OptionRow label={t(STR.largePy)} icon={Visibility} size="large" />
        <OptionRow label={t(STR.withSubmenu)} icon={Archive} hasSubmenu />
      </Card>
      <Card>
        <OptionRow label={t(STR.share)} icon={Share} badge={t(STR.newBadge)} />
        <OptionRow label={t(STR.download)} icon={DownloadOutlined} trailingIcon={OpenInNew} hasDivider />
        <OptionRow label={t(STR.edit)} icon={Edit} hasDivider />
        <OptionRow label={t(STR.duplicate)} withCheckbox checked />
      </Card>
    </Stack>
  );
};
EstadosDeOpcion.storyName = "Estados, tamaños y slots de opción (Badge / Trailing Icon / Divider)";

export const BottomSheet = () => {
  const { t } = useLocale();
  return (
    <div style={{ width: 360, background: tokens.background.surface, borderRadius: "16px 16px 0 0", border: `1px solid ${tokens.border.subtle}`, padding: "16px 0 12px" }}>
      <div style={{ width: 70, height: 6, borderRadius: 3, background: tokens.border.default, margin: "0 auto 16px" }} />
      <Typography sx={{ fontSize: 16, lineHeight: "24px", fontWeight: 700, px: "24px", py: "12px" }}>{t(STR.title)}</Typography>
      <OptionRow label={t(STR.viewListing)} icon={Visibility} />
      <OptionRow label={t(STR.edit)} icon={Edit} />
      <OptionRow label={t(STR.duplicate)} icon={ContentCopy} />
      <OptionRow label={t(STR.share)} icon={Share} />
      <Divider sx={{ my: 0.5 }} />
      <OptionRow label={t(STR.delete)} icon={Delete} tone="error" />
    </div>
  );
};
BottomSheet.storyName = "Bottom sheet (mobile)";

// Ejemplo interactivo pedido: en mobile, tocar los 3 puntos de la
// ReservationsCard real (no un mockup) abre este menú como modal desde
// abajo, con el contenido de atrás atenuado — en vez del Menu anclado que
// usa por defecto en desktop (Cards.stories.jsx). `onMoreClick` en
// ReservationsCard es opcional y no cambia el comportamiento default.
export const MobileActionSheet = () => {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <Box
      sx={{
        position: "relative", width: 360, height: 640, mx: "auto", overflow: "hidden",
        background: tokens.background.default, border: `1px solid ${tokens.border.subtle}`, borderRadius: 2,
      }}
    >
      <Box sx={{ p: 2 }}>
        <ReservationsCard width={309} onMoreClick={() => setOpen(true)} />
      </Box>
      <BottomSheetModal menu open={open} onClose={close} title={t(STR.bookingOptions)}>
        <OptionRow label={t(STR.viewBooking)} icon={Visibility} onClick={close} />
        <OptionRow label={t(STR.editDates)} icon={EditOutlined} onClick={close} />
        <OptionRow label={t(STR.downloadReceipt)} icon={DownloadOutlined} onClick={close} />
        <Divider sx={{ my: 0.5 }} />
        <OptionRow label={t(STR.cancelBooking)} icon={CancelOutlined} tone="error" onClick={close} />
      </BottomSheetModal>
    </Box>
  );
};
MobileActionSheet.storyName = "Bottom sheet interactivo (mobile, desde Card)";

// Variante real "Breakpoint=Calendar" del Context Menu (mismo master
// 149:10392, junto a Desktop/Mobile) — leída de la API: el mismo bottom
// sheet de arriba (drag handle + título), pero en vez de una lista de
// OptionRow nestea una instancia real de "Calendar" (componentId 758:8610,
// el date-range picker de Calendar.stories.jsx — de ahí RangeMonthGrid
// importado, no reinventado acá) + un botón CTA de confirmación. Antes esta
// combinación no existía: BottomSheetModal solo se probaba con opciones.
export const CalendarBottomSheet = () => {
  const { t } = useLocale();
  const [open, setOpen] = useState(true);
  return (
    <Box
      sx={{
        position: "relative", width: 360, height: 560, mx: "auto", overflow: "hidden",
        background: tokens.background.default, border: `1px solid ${tokens.border.subtle}`, borderRadius: 2,
      }}
    >
      {!open && (
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%" }}>
          <Button variant="outlined" onClick={() => setOpen(true)}>{t(STR.openDatePicker)}</Button>
        </Box>
      )}
      <BottomSheetModal open={open} onClose={() => setOpen(false)} title={t(STR.selectDates)}>
        <Box sx={{ display: "flex", justifyContent: "center", py: 1.5 }}>
          <RangeMonthGrid size={40} />
        </Box>
        <Box sx={{ px: 1.5, pt: 1.5 }}>
          <Button variant="contained" size="medium" fullWidth onClick={() => setOpen(false)}>
            {t(STR.confirmDates)}
          </Button>
        </Box>
      </BottomSheetModal>
    </Box>
  );
};
CalendarBottomSheet.storyName = "Bottom sheet — selector de fechas (mobile)";

// Contenido libre: componente "Bottom Sheet" de Figma (1958:772) con un
// formulario corto en el slot Content. `padded` da el padding 8/24/12 y el
// gap 16 del slot; si no entra, el contenido hace scroll. Caso de Gandalf:
// en mobile, el CTA de una card de planes abre el formulario sin perder la
// página de atrás.
export const FormBottomSheet = () => {
  const [open, setOpen] = useState(true);
  return (
    <Box
      sx={{
        position: "relative", width: 360, height: 640, mx: "auto", overflow: "hidden",
        background: tokens.background.default, border: `1px solid ${tokens.border.subtle}`, borderRadius: 2,
      }}
    >
      {!open && (
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%" }}>
          <Button variant="contained" onClick={() => setOpen(true)}>Lorem ipsum</Button>
        </Box>
      )}
      <BottomSheetModal padded open={open} onClose={() => setOpen(false)} title="Lorem ipsum dolor sit amet">
        <AATextField label="Lorem" placeholder="Lorem" width="100%" />
        <AATextField label="Ipsum" placeholder="Ipsum" width="100%" />
        <AATextField label="Dolor" placeholder="Dolor" width="100%" />
        <Button variant="contained" size="medium" fullWidth onClick={() => setOpen(false)}>Lorem ipsum</Button>
      </BottomSheetModal>
    </Box>
  );
};
FormBottomSheet.storyName = "Bottom sheet con contenido libre (formulario, mobile)";

// Selector de formulario con el componente del DS (Autocomplete), no con el
// Select nativo de MUI, que no tiene el estilo del master.
export const SearchFilters = () => {
  const { t } = useLocale();
  const options = [t(STR.house), t(STR.apartment), t(STR.cabin)];
  const [tipo, setTipo] = useState(options[0]);
  return (
    <Box sx={{ width: 240 }}>
      <AAAutocomplete label={t(STR.propertyType)} options={options} value={tipo} onChange={(_, v) => setTipo(v)} disableClearable />
    </Box>
  );
};
SearchFilters.storyName = "Select de formulario";

export const Playground = () => <SearchFilters />;
