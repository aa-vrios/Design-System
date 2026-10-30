import React from "react";
import { Button, Stack, Typography, CircularProgress } from "@mui/material";
import { Send as SendIcon, Add as AddIcon, Delete as DeleteIcon, ArrowForward as ArrowForwardIcon } from "@mui/icons-material";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

// Encontrado al auditar por qué el toggle de idioma no cambiaba "todos los
// textos": las secciones de íconos (startIcon/endIcon) tenían labels
// hardcodeados en una MEZCLA de inglés y español ("Add item"/"Send"/
// "Delete" al lado de "Continuar"/"Enviar"/"Agregar"/"Eliminar"), ninguno
// reactivo a useLocale() — a diferencia del resto de labels de esta story
// ("Primary"/"Secondary"/etc.), que son nombres técnicos de variant (no
// copy real) y quedan en inglés a propósito, esto sí era contenido real.
const STR = {
  iconLeft: { es: "Ícono a la izquierda (startIcon)", en: "Icon on the left (startIcon)" },
  iconRight: { es: "Ícono a la derecha (endIcon)", en: "Icon on the right (endIcon)" },
  addItem: { es: "Agregar ítem", en: "Add item" },
  send: { es: "Enviar", en: "Send" },
  delete: { es: "Eliminar", en: "Delete" },
  loading: { es: "Cargando…", en: "Loading…" },
  continue_: { es: "Continuar", en: "Continue" },
  add: { es: "Agregar", en: "Add" },
  seeMore: { es: "Ver más", en: "See more" },
};

export default {
  title: "Actions/Button",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("13:240") } } },
  argTypes: {
    variant:  { control: "select", options: ["contained", "secondary", "soft", "outlined", "text", "link"] },
    color:    { control: "select", options: ["primary", "error", "warning", "success", "info", "neutral"] },
    size:     { control: "select", options: ["small", "medium", "large", "extraLarge"] },
    disabled: { control: "boolean" },
    loading:  { control: "boolean" },
    label:    { control: "text" },
  },
  args: {
    variant:  "contained",
    color:    "primary",
    size:     "medium",
    disabled: false,
    loading:  false,
    label:    "Button",
  },
};

export const AllVariants = () => {
  const { t } = useLocale();
  return (
  <Stack spacing={4}>
    <Section label="6 variantes — brand tone">
      {/* alignItems:"center" — sin esto, Link (alto fijo 20px) quedaba
          pegado arriba de la fila en vez de centrado contra los demás
          botones (40px): Stack/flexbox por default alinea al inicio del
          eje cruzado a los ítems con alto propio fijo, no los centra. */}
      <Stack direction="row" spacing={1.5} useFlexGap sx={{ alignItems: "center", flexWrap: "wrap" }}>
        <Button variant="contained" color="primary">Primary</Button>
        <Button variant="secondary" color="primary">Secondary</Button>
        <Button variant="soft"      color="primary">Soft</Button>
        <Button variant="outlined"  color="primary">Tertiary</Button>
        <Button variant="text"      color="primary">Ghost</Button>
        <Button variant="link"      color="primary">Link</Button>
        <Button variant="contained" color="primary" disabled>Disabled</Button>
      </Stack>
    </Section>

    <Section label="Matriz completa — 6 variantes × 6 tonos">
      <Stack spacing={1.5}>
        {["primary", "error", "warning", "success", "info", "neutral"].map((color) => (
          <Stack key={color} direction="row" spacing={1.5} useFlexGap sx={{ alignItems: "center", flexWrap: "wrap" }}>
            <Typography sx={{ fontSize: 12, color: "text.secondary", width: 60, textTransform: "capitalize" }}>{color}</Typography>
            <Button variant="contained" color={color} size="small">Primary</Button>
            <Button variant="secondary" color={color} size="small">Secondary</Button>
            <Button variant="soft"      color={color} size="small">Soft</Button>
            <Button variant="outlined"  color={color} size="small">Tertiary</Button>
            <Button variant="text"      color={color} size="small">Ghost</Button>
            <Button variant="link"      color={color} size="small">Link</Button>
          </Stack>
        ))}
      </Stack>
    </Section>

    <Section label="Sizes">
      <Stack direction="row" spacing={1.5} useFlexGap sx={{ alignItems: "center", flexWrap: "wrap" }}>
        <Button variant="contained" color="primary" size="small">Small</Button>
        <Button variant="contained" color="primary" size="medium">Medium</Button>
        <Button variant="contained" color="primary" size="large">Large</Button>
        <Button variant="contained" color="primary" size="extraLarge">Extra Large</Button>
      </Stack>
    </Section>

    <Section label="Inverse Color — Tertiary / Ghost / Link sobre fondo oscuro">
      {/* Solo Brand × Tertiary/Ghost/Link existen con Inverse Color en el
          master. Hover/Active: overlay blanco (ver theme.js). */}
      <Stack direction="row" spacing={1.5} useFlexGap sx={{ alignItems: "center", flexWrap: "wrap", p: 3, borderRadius: "12px", background: "#141414", width: "fit-content" }}>
        {["small", "medium", "large", "extraLarge"].map((size) => (
          <Stack key={size} direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Button variant="outlined" color="inverse" size={size}>Tertiary</Button>
            <Button variant="text"     color="inverse" size={size}>Ghost</Button>
            <Button variant="link"     color="inverse" size={size}>Link</Button>
          </Stack>
        ))}
      </Stack>
    </Section>

    <Section label={t(STR.iconLeft)}>
      {/* alignItems:"center" acá también — Link (20px) al lado de botones
          de 40px, mismo motivo que la fila de "6 variantes" arriba. */}
      <Stack direction="row" spacing={1.5} useFlexGap sx={{ alignItems: "center", flexWrap: "wrap" }}>
        <Button variant="contained" startIcon={<AddIcon />}>{t(STR.addItem)}</Button>
        <Button variant="outlined"  startIcon={<SendIcon />}>{t(STR.send)}</Button>
        <Button variant="text"      startIcon={<DeleteIcon />} color="error">{t(STR.delete)}</Button>
        <Button variant="link"      startIcon={<SendIcon />}>{t(STR.send)}</Button>
        <Button
          variant="contained"
          startIcon={<CircularProgress size={14} color="inherit" />}
          disabled
        >
          {t(STR.loading)}
        </Button>
      </Stack>
    </Section>

    <Section label={t(STR.iconRight)}>
      <Stack direction="row" spacing={1.5} useFlexGap sx={{ alignItems: "center", flexWrap: "wrap" }}>
        <Button variant="contained" endIcon={<ArrowForwardIcon />}>{t(STR.continue_)}</Button>
        <Button variant="outlined"  endIcon={<SendIcon />}>{t(STR.send)}</Button>
        <Button variant="secondary" endIcon={<AddIcon />}>{t(STR.add)}</Button>
        <Button variant="text"      endIcon={<DeleteIcon />} color="error">{t(STR.delete)}</Button>
        <Button variant="link"      endIcon={<ArrowForwardIcon />}>{t(STR.seeMore)}</Button>
      </Stack>
    </Section>
  </Stack>
  );
};
AllVariants.storyName = "All variants";

export const Playground = ({ label, loading, ...args }) => (
  <Button
    {...args}
    startIcon={loading ? <CircularProgress size={16} color="inherit" /> : undefined}
    disabled={args.disabled || loading}
  >
    {label}
  </Button>
);

const Section = ({ label, children }) => (
  <div>
    <Typography
      sx={{
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: "text.secondary",
        mb: 1.5,
      }}
    >
      {label}
    </Typography>
    {children}
  </div>
);
