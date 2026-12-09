import React, { useId, useRef, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import {
  BookmarkBorder, DateRangeOutlined, EventAvailableOutlined, EventRepeatOutlined, Favorite, FavoriteBorder,
  ImageOutlined, LocalFireDepartmentOutlined, LocalOfferOutlined, NewReleasesOutlined, Star, WorkspacePremiumOutlined,
} from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AABadge } from "../Badge/Badge";
import { AAIconButton } from "../IconButton/IconButton";
import { Dot } from "../Dot/Dot";
import { useLocale } from "../../i18n/LocaleContext";
import { AAPrice } from "../Booking/Price";

export const STR = {
  gold: { es: "Gold", en: "Gold" },
  featured: { es: "Destacado", en: "Featured" },
  isNew: { es: "Nuevo alojamiento", en: "New accommodation" },
  reviews: { es: (n) => `· ${n} ${n === 1 ? "valoración" : "valoraciones"}`, en: (n) => `· ${n} ${n === 1 ? "review" : "reviews"}` },
  rating: { es: (v, n) => `Puntaje ${v} de 5, ${n} ${n === 1 ? "valoración" : "valoraciones"}`, en: (v, n) => `Rated ${v} out of 5, ${n} ${n === 1 ? "review" : "reviews"}` },
  upTo: { es: (type, n) => `${type} hasta ${n} ${n === 1 ? "persona" : "personas"}`, en: (type, n) => `${type} up to ${n} ${n === 1 ? "person" : "people"}` },
  instant: { es: "Reserva inmediata", en: "Instant booking" },
  online: { es: "Reserva online", en: "Online booking" },
  flexible: { es: "Cancelación flexible", en: "Flexible cancellation" },
  free: { es: "Cancelación gratuita", en: "Free cancellation" },
  lastMinute: { es: "¡Último minuto!", en: "Last minute!" },
  flexibleStay: { es: "Estadía flexible", en: "Flexible stay" },
  onRequest: { es: "Precio a consultar", en: "Price on request" },
  perNight: { es: "por noche", en: "per night" },
  action: { es: "Mostrar precios", en: "Show prices" },
  contact: { es: "Contactar", en: "Contact" },
  contactMobile: { es: "Contactar al alojamiento", en: "Contact the host" },
  book: { es: "Reservar", en: "Book" },
  actionAria: {
    es: "Para ver el precio del alojamiento, elige las fechas de llegada y de salida en el buscador",
    en: "To see the price of the accommodation, choose the arrival and departure dates in the search engine",
  },
  favorite: { es: "Agregar a favoritos", en: "Add to favorites" },
  photo: { es: (n, total) => `Ver foto ${n} de ${total}`, en: (n, total) => `Show photo ${n} of ${total}` },
  photos: { es: "Fotos", en: "Photos" },
  carousel: { es: "carrusel", en: "carousel" },
};

// Search Result Card — set 1699:723 (página Cards). Card de un alojamiento en los resultados del buscador
// (relevada de alquilerargentina.com/Córdoba/Villa-Carlos-Paz/, 2026-11-08) y
// armada con piezas del DS. Misma información y estructura que la web:
//   Fotos (carrusel con puntos) con, arriba a la izquierda, el Badge Gold o
//   Destacado y, arriba a la derecha, Favorito. Nombre (h3), localidad,
//   puntaje ("4,9 · 107 valoraciones") o "Nuevo alojamiento" (o nada),
//   tipo y capacidad ("Cabaña hasta 4 personas"), y los Badges de reserva
//   (inmediata u online) y cancelación flexible. Acción "Mostrar precios".
//   Desktop: fila (foto 256 | info | acción 236 al pie), alto 192.
//   Mobile: columna (foto 200, info, divisor y botón a todo el ancho).
// Con fechas (relevado 2026-11-08 en 12 búsquedas y 436 cards: destinos,
// fechas y huéspedes distintos, 3 páginas): precio arriba de la acción
// ("$120.000" 20/28 Bold + "por noche, 6 personas"; en mobile en una fila) o
// "Precio a consultar"; la acción pasa a "Contactar" (mobile: "Contactar al
// alojamiento") o "Reservar"; puede sumar una promo ("¡Último minuto!",
// "Estadía flexible") antes del puntaje y la cancelación puede ser gratuita.
// Las fotos y los puntos usan la posición como key: la misma foto puede
// repetirse (1.28.3).
// Piezas: AABadge Large (Gold: Filled Soft Warning + workspace_premium;
// Destacado: Filled Soft Primary + bookmark; Reserva inmediata: Filled Soft
// Success; Reserva online: Filled Soft Primary; Cancelación flexible: Ghost
// Primary), AAIconButton Small Secondary (favorite, toggle), Dot Medium en
// los puntos (en Figma: Base Component _ Photo Pagination 1704:715, con
// Base Component _ Photo Dot 1704:714) y el Button Primary Medium.
// Desktop angosto (1.29.0): la fila completa necesita 720 px (foto
// 256 + info + acción 236). Si la card de desktop queda más angosta (grilla,
// panel lateral), SIGUE horizontal: la foto baja a 200 (160 debajo de 480) y
// la acción pasa abajo de la info, en la misma columna, en vez de aplastarla.
// La card vertical es solo la de mobile (breakpoint="mobile").
const NARROW = "@container aa-src (max-width: 719.98px)";
const TIGHT = "@container aa-src (max-width: 479.98px)";
const BOOKING = {
  instant: { tone: "success", label: "instant" },
  online: { tone: "primary", label: "online" },
};
const PROMO = {
  lastMinute: { tone: "warning", icon: LocalFireDepartmentOutlined, label: "lastMinute" },
  flexibleStay: { tone: "primary", icon: LocalOfferOutlined, label: "flexibleStay" },
};
const CANCELLATION = {
  flexible: { icon: EventRepeatOutlined, label: "flexible" },
  free: { icon: DateRangeOutlined, label: "free" },
};
const ACTION = {
  showPrices: "action",
  contact: "contact",
  book: "book",
};
const BADGE = {
  gold: { tone: "warning", icon: WorkspacePremiumOutlined, label: "gold" },
  featured: { tone: "primary", icon: BookmarkBorder, label: "featured" },
};

export const AASearchResultCard = ({
  name,
  location,
  photos = [],
  badge = "none",
  rating,
  isNew = false,
  type,
  guests,
  summary,
  booking = "none",
  cancellation = "none",
  promo = "none",
  price,
  priceOnRequest = false,
  action = "showPrices",
  favorite = false,
  onFavoriteChange,
  favoriteLabel,
  actionLabel,
  actionAriaLabel,
  onAction,
  href,
  breakpoint = "desktop",
  headingLevel = "h3",
  width,
  labels = {},
  id,
}) => {
  const v = tokens.v;
  const { t } = useLocale();
  const L = (k) => labels[k] ?? t(STR[k]);
  const uid = useId();
  const base = id ?? `aa-src-${uid.replace(/:/g, "")}`;
  const mobile = breakpoint === "mobile";
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const total = photos.length;
  const b = BADGE[badge];
  const bk = BOOKING[booking];
  const pr = PROMO[promo];
  const cx = CANCELLATION[cancellation];
  const amount = price && typeof price === "object" ? price.amount : price;
  const priceLabel = (price && typeof price === "object" && price.label) || L("perNight");
  // price.previous (1.28.11): precio anterior tachado, con AAPrice.
  const previous = price && typeof price === "object" ? price.previous : undefined;
  const actionKey = action === "contact" && mobile ? "contactMobile" : ACTION[action] ?? "action";
  const showHint = action === "showPrices";
  const line = summary ?? (type && guests ? t(STR.upTo)(type, guests) : type);

  const goTo = (i) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo?.({ left: i * el.clientWidth, behavior: "smooth" });
    setActive(i);
  };
  const onScroll = () => {
    const el = track.current;
    if (el && el.clientWidth) setActive(Math.round(el.scrollLeft / el.clientWidth));
  };

  const photo = (
    <Box
      role="group"
      aria-roledescription={t(STR.carousel)}
      aria-label={`${L("photos")}: ${name ?? ""}`.trim()}
      sx={{
        position: "relative", flexShrink: 0, overflow: "hidden", background: v["background-subtle"],
        ...(mobile ? { width: "100%", height: 200 } : { width: 256, alignSelf: "stretch", gridRow: "1 / span 2", [NARROW]: { width: 200 }, [TIGHT]: { width: 160 } }),
      }}
    >
      {/* En absoluto: las fotos no definen el alto de la card (192 en desktop). */}
      <Box ref={track} onScroll={onScroll} sx={{
        position: "absolute", inset: 0, display: "flex", overflowX: "auto", scrollSnapType: "x mandatory",
        scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" },
      }}>
        {total ? photos.map((p, i) => (
          <Box key={i} component="img" src={p.src} alt={p.alt ?? ""} loading={i === 0 ? "eager" : "lazy"} draggable={false}
            aria-hidden={i === active ? undefined : true}
            sx={{ flex: "0 0 100%", width: "100%", height: "100%", objectFit: "cover", scrollSnapAlign: "start", display: "block" }} />
        )) : (
          <Box sx={{ flex: "0 0 100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ImageOutlined aria-hidden sx={{ fontSize: 32, color: v["icon-tertiary"] }} />
          </Box>
        )}
      </Box>
      {b && (
        <AABadge size="medium" variant="primary" tone={b.tone} icon={b.icon} sx={{ position: "absolute", top: 8, left: 8 }}>{L(b.label)}</AABadge>
      )}
      <Box sx={{ position: "absolute", top: 8, right: 8 }}>
        <AAIconButton size="small" variant="secondary" icon={FavoriteBorder} activeIcon={Favorite} selected={favorite}
          aria-label={favoriteLabel ?? L("favorite")} onClick={() => onFavoriteChange?.(!favorite)} />
      </Box>
      {total > 1 && (
        <Box sx={{ position: "absolute", bottom: 4, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <Box sx={{ display: "flex", px: "4px", borderRadius: "999px", background: v["background-scrim"] }}>
            {photos.map((p, i) => (
              <Box key={i} component="button" type="button" onClick={() => goTo(i)}
                aria-label={t(STR.photo)(i + 1, total)} aria-current={i === active ? "true" : undefined}
                // 1.29.1: área táctil de 24 × 24 (WCAG 2.5.8) sin agrandar la píldora:
                // el botón sobresale 4px arriba y abajo.
                sx={{ width: 24, height: 24, my: "-4px", p: 0, border: 0, background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "999px", "&:focus-visible": { outline: `2px solid ${v["inverse-text"]}`, outlineOffset: "-2px" } }}>
                <Dot size={i === active ? "medium" : "small"} tone="primary" style={i === active ? "full" : "outlineSoft"} />
              </Box>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );

  const text = (sx) => ({ m: 0, fontSize: 14, lineHeight: "20px", letterSpacing: "0.1px", color: v["text-primary"], ...sx });
  const info = (
    <Box sx={{ flex: 1, minWidth: 0, p: "16px", display: "flex", flexDirection: "column", ...(mobile ? {} : { gridColumn: 3, gridRow: 1, [NARROW]: { pb: 0 } }) }}>
      <Typography component={headingLevel} id={`${base}-name`} sx={text({ fontSize: 16, lineHeight: "24px", fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" })}>{name}</Typography>
      {location && <Typography component="p" sx={text({ mt: "4px", color: v["text-secondary"] })}>{location}</Typography>}
      {/* Promo: 12 debajo de la localidad, como en la web. */}
      {pr && <AABadge size="medium" variant="secondary" tone={pr.tone} icon={pr.icon} sx={{ mt: "12px" }}>{L(pr.label)}</AABadge>}
      <Box sx={{ mt: mobile ? "12px" : "auto", display: "flex", flexDirection: "column", gap: "4px", ...(mobile ? {} : { [NARROW]: { mt: "12px" } }) }}>
        {rating ? (
          <Box role="img" aria-label={t(STR.rating)(rating.value, rating.count)} sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <Star aria-hidden sx={{ fontSize: 20, color: v["icon-warning"] }} />
            <Box component="span" aria-hidden sx={text({ fontWeight: 700 })}>{rating.value}</Box>
            {rating.count != null && <Box component="span" aria-hidden sx={text({ color: v["text-secondary"] })}>{t(STR.reviews)(rating.count)}</Box>}
          </Box>
        ) : isNew ? (
          <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <NewReleasesOutlined aria-hidden sx={{ fontSize: 20, color: v["icon-warning"] }} />
            <Box component="span" sx={text({ fontWeight: 700 })}>{L("isNew")}</Box>
          </Box>
        ) : null}
        {line && <Typography component="p" sx={text()}>{line}</Typography>}
        {(bk || cx) && (
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none", mt: "4px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px" }}>
            {bk && <li><AABadge size="medium" variant="primary" tone={bk.tone} icon={EventAvailableOutlined}>{L(bk.label)}</AABadge></li>}
            {cx && <li><AABadge size="medium" variant="ghost" tone="primary" icon={cx.icon}>{L(cx.label)}</AABadge></li>}
          </Box>
        )}
      </Box>
    </Box>
  );

  const priceBlock = previous && amount && !priceOnRequest ? (
    <AAPrice amount={amount} previous={previous} caption={priceLabel} size="large" layout={mobile ? "inline" : "stacked"} sx={{ mb: mobile ? "12px" : 0 }} />
  ) : (amount || priceOnRequest) && (
    <Box sx={{ display: "flex", flexDirection: mobile ? "row" : "column", alignItems: mobile ? "baseline" : "flex-start", flexWrap: "wrap", columnGap: "4px", mb: mobile ? "12px" : 0 }}>
      <Typography component="p" sx={text({ fontSize: 20, lineHeight: "28px", fontWeight: 700 })}>{priceOnRequest ? L("onRequest") : amount}</Typography>
      {!priceOnRequest && <Typography component="p" sx={text({ color: v["text-secondary"] })}>{priceLabel}</Typography>}
    </Box>
  );
  const actionBox = (
    <Box sx={mobile
      ? { position: "relative", p: "16px", borderTop: `1px solid ${v["border-subtle"]}` }
      : { position: "relative", width: 236, flexShrink: 0, p: "16px", borderLeft: `1px solid ${v["border-subtle"]}`, display: "flex", flexDirection: "column", justifyContent: priceBlock ? "space-between" : "flex-end",
        gridColumn: 4, gridRow: "1 / span 2",
        [NARROW]: { width: "auto", gridColumn: 3, gridRow: 2, borderLeft: 0, justifyContent: "flex-end", gap: "12px" } }}>
      {priceBlock}
      {/* La web pisa el texto con un aria-label; acá el texto visible es el
          nombre (WCAG 2.5.3) y la aclaración va como descripción. */}
      <Button variant="contained" size="medium" fullWidth onClick={onAction} href={href}
        aria-describedby={showHint ? `${base}-name ${base}-hint` : `${base}-name`}>
        {actionLabel ?? L(actionKey)}
      </Button>
      {showHint && <Box component="span" id={`${base}-hint`} sx={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" }}>
        {actionAriaLabel ?? L("actionAria")}
      </Box>}
    </Box>
  );

  return (
    <Box
      id={id}
      component="article"
      aria-labelledby={`${base}-name`}
      data-breakpoint={breakpoint}
      sx={{
        width: width ?? (mobile ? 358 : "100%"), maxWidth: "100%", boxSizing: "border-box", overflow: "hidden",
        border: `1px solid ${v["border-default"]}`, borderRadius: "16px", background: v["background-surface"],
        ...(mobile ? { display: "flex", flexDirection: "column" } : { containerType: "inline-size", containerName: "aa-src" }),
      }}
    >
      {mobile ? (<>
        {photo}
        <Box aria-hidden sx={{ height: "1px", background: v["border-subtle"] }} />
        {info}
        {actionBox}
      </>) : (
        <Box sx={{ display: "grid", gridTemplateColumns: "auto 1px minmax(0, 1fr) auto", gridTemplateRows: "1fr auto", minHeight: 190 }}>
          {photo}
          <Box aria-hidden sx={{ width: "1px", gridRow: "1 / span 2", background: v["border-subtle"] }} />
          {info}
          {actionBox}
        </Box>
      )}
    </Box>
  );
};
