// Historias de Storybook. El componente vive en ./Tab.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import {
  HomeOutlined,
  CalendarMonthOutlined,
  ChatBubbleOutlineOutlined,
  StarBorder,
  ExpandMore,
} from "@mui/icons-material";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  AATab,
  AATabs,
} from "./Tab";

// Etiqueta de las grillas de la historia (no es parte del DS).
const Caption = ({ children }) => (
  <Typography sx={{ fontSize: 12, fontWeight: 600, letterSpacing: 0.4, textTransform: "uppercase", color: "text.secondary" }}>{children}</Typography>
);

export default {
  title: "Navigation/Tab",
  tags: ["autodocs"],
  excludeStories: ["AATab", "AATabs"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("18:888")}

Pestañas para alternar entre vistas hermanas dentro de una misma pantalla (ej. el panel del anfitrión). Implementan el patrón WAI-ARIA *Tabs*: \`role="tablist"/"tab"/"tabpanel"\`, flechas ←/→, Home/End y Supr para quitar una pestaña removible. Transición de fondo/borde: 150 ms ease.`,
      },
    },
  },
};

// Matriz completa del master: tamaño × estado (+ deshabilitado).
export const AllVariants = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={2}>
      {["small", "medium", "large"].map((size) => (
        <Stack key={size} spacing={1}>
          <Caption>{size}</Caption>
          <Stack direction="row" spacing={2} sx={{ alignItems: "flex-end" }}>
            {["default", "hover", "active"].map((st) => (
              <Stack key={st} spacing={0.5} sx={{ alignItems: "center" }}>
                <AATab label={t(STR.tab)} size={size} forceState={st} selected={st === "active"} />
                <Typography sx={{ fontSize: 12, color: "text.secondary" }}>{st}</Typography>
              </Stack>
            ))}
            <Stack spacing={0.5} sx={{ alignItems: "center" }}>
              <AATab label={t(STR.tab)} size={size} disabled />
              <Typography sx={{ fontSize: 12, color: "text.secondary" }}>disabled</Typography>
            </Stack>
          </Stack>
        </Stack>
      ))}
    </Stack>
  );
};
AllVariants.storyName = "All variants — Size × State";

export const Playground = ({ label, size, selected, disabled, hasLeadingIcon, hasTrailingIcon, isRemovable }) => (
  <AATab
    label={label} size={size} selected={selected} disabled={disabled}
    leadingIcon={hasLeadingIcon ? HomeOutlined : undefined}
    trailingIcon={hasTrailingIcon ? ExpandMore : undefined}
    onRemove={isRemovable ? () => {} : undefined}
  />
);
Playground.argTypes = {
  label: { control: "text" },
  size: { control: "inline-radio", options: ["small", "medium", "large"] },
  selected: { control: "boolean" },
  disabled: { control: "boolean" },
  hasLeadingIcon: { control: "boolean" },
  hasTrailingIcon: { control: "boolean" },
  isRemovable: { control: "boolean" },
};
Playground.args = { label: "Tab", size: "medium", selected: false, disabled: false, hasLeadingIcon: false, hasTrailingIcon: false, isRemovable: false };

// Uso real: navegación del panel del anfitrión, con íconos y una pestaña
// deshabilitada. Usar el teclado: ←/→ cambian de pestaña.
export const HostDashboard = () => {
  const { t } = useLocale();
  const [value, setValue] = useState("0");
  const labels = t(STR.hostTabs);
  const icons = [HomeOutlined, CalendarMonthOutlined, ChatBubbleOutlineOutlined, StarBorder];
  const items = labels.map((label, i) => ({ value: String(i), label, icon: icons[i], disabled: i === 3 }));
  return (
    <Box sx={{ maxWidth: 560 }}>
      <AATabs items={items} value={value} onChange={setValue} size="medium" ariaLabel="Panel" fullWidth idPrefix="host" />
      {items.map((it, i) => (
        <Box
          key={it.value}
          role="tabpanel"
          id={`host-panel-${it.value}`}
          aria-labelledby={`host-${it.value}`}
          hidden={value !== it.value}
          sx={{ p: 2, fontSize: 14 }}
        >
          {i === 3 ? t(STR.soon) : t(STR.panels)[i]}
        </Box>
      ))}
    </Box>
  );
};
HostDashboard.storyName = "Panel del anfitrión (con teclado)";

// Pestañas removibles (Is Removable): filtros de búsqueda aplicados.
export const RemovableFilters = () => {
  const { t, locale } = useLocale();
  const all = STR.filters[locale].map((label, i) => ({ value: String(i), label, removable: true }));
  const [items, setItems] = useState(all);
  const [value, setValue] = useState("0");
  const remove = (v) => {
    const next = items.filter((it) => it.value !== v);
    setItems(next);
    if (v === value && next.length) setValue(next[0].value);
  };
  return (
    <Stack spacing={1} sx={{ alignItems: "flex-start" }}>
      {items.length
        ? <AATabs items={items} value={value} onChange={setValue} onRemove={remove} size="small" ariaLabel="Filtros" idPrefix="filters" />
        : <Typography variant="body2" sx={{ color: "text.secondary" }}>{t(STR.noFilters)}</Typography>}
    </Stack>
  );
};
RemovableFilters.storyName = "Removibles (filtros)";

export const Sizes = () => {
  const { t } = useLocale();
  const items = t(STR.hostTabs).slice(0, 3).map((label, i) => ({ value: String(i), label }));
  const [v, setV] = useState({ small: "0", medium: "0", large: "0" });
  return (
    <Stack spacing={2}>
      {["small", "medium", "large"].map((size) => (
        <Stack key={size} spacing={0.5}>
          <Caption>{size}</Caption>
          <AATabs items={items} value={v[size]} onChange={(x) => setV({ ...v, [size]: x })} size={size} ariaLabel={size} idPrefix={`sz-${size}`} />
        </Stack>
      ))}
    </Stack>
  );
};

// Scrollable (1.29.0): las pestañas se desplazan adentro de su caja.
export const Scrollable = () => {
  const items = ["Resumen", "Reservas", "Calendario", "Precios", "Fotos", "Reseñas", "Mensajes", "Documentación", "Pagos"].map((l) => ({ value: l, label: l }));
  const [v, setV] = React.useState("Resumen");
  return (
    <div style={{ maxWidth: 360 }}>
      <AATabs items={items} value={v} onChange={setV} scrollable ariaLabel="Secciones del alojamiento" />
    </div>
  );
};
Scrollable.storyName = "Scrollable (no entran en la caja)";

// Contador y vertical (1.29.0).
export const ContadorYVertical = () => {
  const items = [{ value: "todas", label: "Todas", count: 24 }, { value: "pendientes", label: "Pendientes", count: 3, countLabel: "3 pendientes" }, { value: "confirmadas", label: "Confirmadas", count: 21 }];
  const [a, setA] = React.useState("pendientes");
  const [b, setB] = React.useState("todas");
  return (
    <Stack direction="row" spacing={6} sx={{ alignItems: "flex-start" }}>
      <AATabs items={items} value={a} onChange={setA} size="medium" ariaLabel="Reservas" idPrefix="cnt" />
      <Box sx={{ width: 220 }}><AATabs items={items} value={b} onChange={setB} size="medium" orientation="vertical" ariaLabel="Reservas (vertical)" idPrefix="vert" /></Box>
    </Stack>
  );
};
ContadorYVertical.storyName = "Contador y vertical";
