import React from "react";
import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { SHADOW } from "../Marketing/Marketing";
import { AAPrice } from "./Price";

export const STR = {
  perNight: { es: "Precio por noche", en: "Price per night" },
  pickDates: { es: "Elegí fechas para ver disponibilidad y precio", en: "Choose dates to see availability and price" },
  checkIn: { es: "Llegada", en: "Check-in" },
  checkOut: { es: "Salida", en: "Check-out" },
  guests: { es: "Huéspedes", en: "Guests" },
  unit: { es: "Unidad seleccionada", en: "Selected unit" },
  choose: { es: "Elegir fecha", en: "Choose date" },
  reserve: { es: "Reservar", en: "Book" },
  contact: { es: "Contactar al alojamiento", en: "Contact the host" },
  previous: { es: "Antes", en: "Before" },
  loading: { es: "Cargando", en: "Loading" },
};

// Booking Card (1.28.8, auditoría de alquilerargentina.com): la card de
// reserva fija al costado de la ficha.
//   Card background-surface, radius 16, sombra card, padding 24, gap 16.
//   Campos agrupados en una caja con borde 1px border-default y radius 8:
//   Precio por noche (o la invitación a elegir fechas), Llegada | Salida,
//   Huéspedes y Unidad. Cada celda es un botón (abre el selector de fechas,
//   el de huéspedes o baja a las unidades): label 12/16 text-secondary y
//   valor 14/20 SemiBold (sin valor: "Elegir fecha" en text-tertiary).
//   Debajo, Reservar (Primary Large, ancho completo) y Contactar
//   (Secondary Large) y, con fechas, el AAPriceBreakdown (`breakdown`).
// En mobile se usa AABookingBar (barra fija abajo) y la card va en el flujo.
export const AABookingCard = ({
  price,
  previousPrice,
  priceLabel,
  pricePlaceholder,
  checkIn,
  checkOut,
  guests,
  unit,
  onDatesClick,
  onGuestsClick,
  onUnitClick,
  onReserve,
  onContact,
  reserveLabel,
  contactLabel,
  reserveDisabled = false,
  loading = false,
  breakdown,
  sticky = false,
  width = 340,
  sx,
}) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const cell = (label, value, onClick, placeholder) => (
    <FieldCell label={label} value={value} placeholder={placeholder ?? t(STR.choose)} onClick={onClick} />
  );
  return (
    <Box component="aside" aria-label={t(STR.reserve)}
      sx={[{
        width, maxWidth: "100%", boxSizing: "border-box", p: "24px", borderRadius: "16px",
        background: v["background-surface"], boxShadow: SHADOW.card, display: "flex", flexDirection: "column", gap: "16px",
        ...(sticky && { position: "sticky", top: 96 }),
      }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box sx={{ border: `1px solid ${v["border-default"]}`, borderRadius: "8px", overflow: "hidden" }}>
        <Box sx={{ p: "8px 12px", borderBottom: `1px solid ${v["border-default"]}` }}>
          <Typography sx={{ ...tx(12, 16), color: v["text-secondary"] }}>{priceLabel ?? t(STR.perNight)}</Typography>
          {price ? (
            <AAPrice amount={price} previous={previousPrice} size="large" />
          ) : (
            <Box component="button" type="button" onClick={onDatesClick}
              sx={{ all: "unset", cursor: "pointer", ...tx(14, 20), fontWeight: 600, color: v["action-primary"], borderRadius: "4px", "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "2px" } }}>
              {pricePlaceholder ?? t(STR.pickDates)}
            </Box>
          )}
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: `1px solid ${v["border-default"]}` }}>
          <Box sx={{ borderRight: `1px solid ${v["border-default"]}` }}>{cell(t(STR.checkIn), checkIn, onDatesClick)}</Box>
          {cell(t(STR.checkOut), checkOut, onDatesClick)}
        </Box>
        <Box sx={unit !== undefined ? { borderBottom: `1px solid ${v["border-default"]}` } : undefined}>{cell(t(STR.guests), guests, onGuestsClick)}</Box>
        {unit !== undefined && cell(t(STR.unit), unit, onUnitClick)}
      </Box>
      <Box sx={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <Button variant="contained" color="primary" size="large" fullWidth onClick={onReserve} disabled={reserveDisabled || loading} aria-busy={loading || undefined}
          startIcon={loading ? <CircularProgress size={16} color="inherit" aria-label={t(STR.loading)} /> : undefined}>
          {reserveLabel ?? t(STR.reserve)}
        </Button>
        {onContact && <Button variant="secondary" color="primary" size="large" fullWidth onClick={onContact}>{contactLabel ?? t(STR.contact)}</Button>}
      </Box>
      {breakdown}
    </Box>
  );
};


const FieldCell = ({ label, value, placeholder, onClick }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const empty = value === undefined || value === null || value === "";
  return (
    <Box component={onClick ? "button" : "div"} type={onClick ? "button" : undefined} onClick={onClick}
      sx={{
        all: "unset", boxSizing: "border-box", display: "flex", flexDirection: "column", width: "100%", p: "8px 12px", cursor: onClick ? "pointer" : "default",
        "&:hover": onClick ? { background: v["background-subtle"] } : undefined,
        "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "-2px" },
      }}>
      <Box component="span" sx={{ ...tx(12, 16), color: v["text-secondary"] }}>{label}</Box>
      <Box component="span" sx={{ ...tx(14, 20), fontWeight: empty ? 400 : 600, color: v[empty ? "text-tertiary" : "text-primary"], overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{empty ? placeholder : value}</Box>
    </Box>
  );
};

// Booking Bar: la barra fija de mobile (la web: "Elegí fechas para ver
// disponibilidad y precio" + Reservar). Fondo background-surface, sombra
// Bar Bottom, padding 12/16. Con `price`: precio 16/24 Bold + `priceCaption`
// (ej. "por noche · 4 noches"); sin precio, el link a elegir fechas.
export const AABookingBar = ({
  price,
  priceCaption,
  placeholder,
  onDatesClick,
  onReserve,
  reserveLabel,
  reserveDisabled = false,
  position = "fixed",
  sx,
}) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  return (
    <Box data-position={position}
      sx={[{
        ...(position === "fixed" ? { position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 1100 } : { position: "static", width: "100%" }),
        boxSizing: "border-box", background: v["background-surface"], boxShadow: SHADOW.barBottom, p: "12px 16px",
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px",
      }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box sx={{ minWidth: 0 }}>
        {price ? (
          <>
            <Typography sx={{ ...tx(16, 24), fontWeight: 700, color: v["text-primary"] }}>{price}</Typography>
            {priceCaption && <Typography sx={{ ...tx(12, 16), color: v["text-secondary"] }}>{priceCaption}</Typography>}
          </>
        ) : (
          <Box component="button" type="button" onClick={onDatesClick}
            sx={{ all: "unset", cursor: "pointer", ...tx(14, 20), color: v["text-primary"], textDecoration: "underline", textUnderlineOffset: "2px", borderRadius: "4px", "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "2px" } }}>
            {placeholder ?? t(STR.pickDates)}
          </Box>
        )}
      </Box>
      <Button variant="contained" color="primary" size="medium" onClick={onReserve} disabled={reserveDisabled} sx={{ flexShrink: 0, minWidth: 140 }}>
        {reserveLabel ?? t(STR.reserve)}
      </Button>
    </Box>
  );
};
