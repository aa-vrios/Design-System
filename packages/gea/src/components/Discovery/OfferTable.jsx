import React from "react";
import { Box, Button, Typography, useMediaQuery } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { AAPrice } from "../Booking/Price";
import { AAPagination } from "../Pagination/Pagination";

export const STR = {
  caption: { es: "Ofertas imperdibles", en: "Unmissable deals" },
  location: { es: "Localidad", en: "Location" },
  nights: { es: "Noches", en: "Nights" },
  checkIn: { es: "Ingreso", en: "Check-in" },
  checkOut: { es: "Egreso", en: "Check-out" },
  guests: { es: "Capacidad", en: "Guests" },
  price: { es: "Precio", en: "Price" },
  photos: { es: "Fotos", en: "Photos" },
  action: { es: "¡Lo quiero!", en: "I want it!" },
  more: { es: (n) => `+${n}`, en: (n) => `+${n}` },
  morePhotos: { es: (n) => `y ${n} fotos más`, en: (n) => `and ${n} more photos` },
  nightsN: { es: (n) => (n === 1 ? "1 noche" : `${n} noches`), en: (n) => (n === 1 ? "1 night" : `${n} nights`) },
  guestsN: { es: (n) => (n === 1 ? "1 persona" : `${n} personas`), en: (n) => (n === 1 ? "1 guest" : `${n} guests`) },
  empty: { es: "No hay ofertas con estos filtros.", en: "No deals match these filters." },
  to: { es: "al", en: "to" },
  actionAria: { es: (l, loc, a, b) => `${l} — ${loc}, ${a} al ${b}`, en: (l, loc, a, b) => `${l} — ${loc}, ${a} to ${b}` },
};

const HIDDEN = { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" };

// Photo Strip (1.29.0): tira de miniaturas de una oferta. Muestra hasta
// `max` fotos de `size` (40, radius 6) con 4 de separación; si hay más
// (`total`), la última lleva "+N" sobre background-scrim. Las fotos son
// decorativas: el "+N" se anuncia como "y N fotos más".
export const AAPhotoStrip = ({ photos = [], total, max = 3, size = 40, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const shown = photos.slice(0, max);
  const rest = Math.max(0, (total ?? photos.length) - shown.length);
  return (
    <Box sx={[{ display: "flex", gap: "4px", flexShrink: 0 }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {shown.map((p, i) => (
        <Box key={i} sx={{ position: "relative", width: size, height: size, borderRadius: "6px", overflow: "hidden", background: v["background-subtle"], flexShrink: 0 }}>
          <Box component="img" src={p.src} alt="" sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          {i === shown.length - 1 && rest > 0 && (
            <Box sx={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: v["background-scrim"], color: v["text-inverse"], ...tx(12, 16), fontWeight: 600 }}>
              <span aria-hidden>{t(STR.more)(rest)}</span><Box component="span" sx={HIDDEN}>{t(STR.morePhotos)(rest)}</Box>
            </Box>
          )}
        </Box>
      ))}
    </Box>
  );
};

// Offer Table (1.29.0, página "Ofertas imperdibles" de alquilerargentina.com):
// las ofertas de último momento en una tabla. Columnas: Localidad, Noches,
// Ingreso, Egreso, Capacidad, Precio, Fotos y la acción ("¡Lo quiero!",
// Button Primary Small). Desktop: <table> con borde button-outline-border y
// radius 8 como AATable, encabezado 12/16 Bold text-secondary sobre
// background-default, filas de 72 con divisor border-subtle y hover
// button-outline-hover; `stickyHeader` deja el encabezado fijo (con
// `stickyTop` de offset, ej. el alto del header). Mobile: una card por
// oferta (fotos, localidad, fechas · noches · personas, precio y acción).
// rows: [{ id, location, nights, checkIn, checkOut, guests, price,
// previousPrice, photos: [{src}], photoCount, href/to/onClick }]. Las
// fechas y el precio llegan formateados. Paginación opcional con
// `pageCount` + `page` + `onPageChange`.
export const AAOfferTable = ({
  rows = [],
  breakpoint = "auto",
  caption,
  actionLabel,
  onAction,
  linkComponent,
  stickyHeader = false,
  stickyTop = 0,
  page,
  pageCount,
  onPageChange,
  emptyText,
  sx,
}) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const wide = useMediaQuery("(min-width:900px)", { noSsr: true });
  const mobile = breakpoint === "mobile" || (breakpoint === "auto" && !wide);
  const label = actionLabel ?? t(STR.action);
  const action = (r) => {
    const link = r.href ? { component: "a", href: r.href } : r.to && linkComponent ? { component: linkComponent, to: r.to } : {};
    return (
      <Button variant="contained" color="primary" size="small" {...link} onClick={() => { r.onClick?.(r); onAction?.(r); }}
        aria-label={t(STR.actionAria)(label, r.location, r.checkIn, r.checkOut)} sx={{ whiteSpace: "nowrap", flexShrink: 0 }}>
        {label}
      </Button>
    );
  };
  const pager = pageCount > 1 && (
    <Box sx={{ display: "flex", justifyContent: "center", pt: "16px" }}>
      <AAPagination count={pageCount} page={page} onChange={(p) => onPageChange?.(p)} />
    </Box>
  );
  const empty = !rows.length && (
    <Typography sx={{ ...tx(14, 20), color: v["text-secondary"], p: "24px", textAlign: "center" }}>{emptyText ?? t(STR.empty)}</Typography>
  );
  if (mobile) {
    return (
      <Box sx={[{ display: "flex", flexDirection: "column", gap: "12px" }, ...(Array.isArray(sx) ? sx : [sx])]}>
        {rows.length > 0 && <Box component="ul" aria-label={caption ?? t(STR.caption)} sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
          {rows.map((r, i) => (
            <Box component="li" key={r.id ?? i} sx={{ border: `1px solid ${v["border-default"]}`, borderRadius: "16px", background: v["background-surface"], p: "15px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <Box sx={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <AAPhotoStrip photos={r.photos} total={r.photoCount} max={2} size={56} />
                <Box sx={{ minWidth: 0 }}>
                  <Typography component="h3" sx={{ m: 0, ...tx(16, 24), fontWeight: 600, color: v["text-primary"] }}>{r.location}</Typography>
                  <Typography sx={{ ...tx(14, 20), color: v["text-secondary"] }}>{r.checkIn} <span aria-hidden>→</span><Box component="span" sx={HIDDEN}>{t(STR.to)}</Box> {r.checkOut}</Typography>
                  <Typography sx={{ ...tx(14, 20), color: v["text-secondary"] }}>{t(STR.nightsN)(r.nights)} · {t(STR.guestsN)(r.guests)}</Typography>
                </Box>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                <AAPrice amount={r.price} previous={r.previousPrice} size="medium" />
                {action(r)}
              </Box>
            </Box>
          ))}
        </Box>}
        {empty}
        {pager}
      </Box>
    );
  }
  const th = { ...tx(12, 16), fontWeight: 700, color: v["text-secondary"], textAlign: "left", px: "16px", py: "12px", background: v["background-default"], borderBottom: `1px solid ${v["border-default"]}`, whiteSpace: "nowrap", ...(stickyHeader && { position: "sticky", top: stickyTop, zIndex: 1 }) };
  const td = { ...tx(14, 20), color: v["text-primary"], px: "16px", height: 72, boxSizing: "border-box", borderTop: `1px solid ${v["border-subtle"]}`, whiteSpace: "nowrap", verticalAlign: "middle" };
  return (
    <Box sx={[{ display: "flex", flexDirection: "column" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box sx={{ position: "relative", border: `1px solid ${v["button-outline-border"]}`, borderRadius: "8px", overflow: stickyHeader ? "visible" : "auto", background: v["background-surface"] }}>
        <Box component="table" sx={{ width: "100%", borderCollapse: "separate", borderSpacing: 0 }}>
          <Box component="caption" sx={HIDDEN}>{caption ?? t(STR.caption)}</Box>
          <thead>
            <tr>
              {[STR.location, STR.nights, STR.checkIn, STR.checkOut, STR.guests, STR.price, STR.photos].map((s, i) => <Box component="th" scope="col" key={i} sx={{ ...th, ...(i === 0 && { borderTopLeftRadius: "8px" }) }}>{t(s)}</Box>)}
              <Box component="th" scope="col" sx={{ ...th, borderTopRightRadius: "8px" }}><Box component="span" sx={HIDDEN}>{label}</Box></Box>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <Box component="tr" key={r.id ?? i} sx={{ "&:hover": { background: v["button-outline-hover"] }, "&:first-of-type td, &:first-of-type th": { borderTop: "none" } }}>
                <Box component="th" scope="row" sx={{ ...td, fontWeight: 600, textAlign: "left" }}>{r.location}</Box>
                <Box component="td" sx={td}>{r.nights}</Box>
                <Box component="td" sx={td}>{r.checkIn}</Box>
                <Box component="td" sx={td}>{r.checkOut}</Box>
                <Box component="td" sx={td}>{r.guests}</Box>
                <Box component="td" sx={td}><AAPrice amount={r.price} previous={r.previousPrice} size="small" /></Box>
                <Box component="td" sx={td}><AAPhotoStrip photos={r.photos} total={r.photoCount} /></Box>
                <Box component="td" sx={{ ...td, textAlign: "right" }}>{action(r)}</Box>
              </Box>
            ))}
          </tbody>
        </Box>
        {empty}
      </Box>
      {pager}
    </Box>
  );
};
