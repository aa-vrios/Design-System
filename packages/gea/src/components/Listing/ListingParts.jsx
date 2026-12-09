import React, { useId, useLayoutEffect, useRef, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { ExpandMore, VerifiedUserOutlined, WorkspacePremiumOutlined, AutoAwesomeOutlined, ThumbUpOutlined, ThumbDownOutlined, ThumbUp, ThumbDown, LocationOnOutlined, OpenInNew, MapOutlined, WrongLocationOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { AAAvatar } from "../Avatar/Avatar";
import { AARating } from "../Feedback/Feedback";
import { AASpinner } from "../Spinner/Spinner";

export const STR = {
  more: { es: "Mostrar más", en: "Show more" },
  less: { es: "Mostrar menos", en: "Show less" },
  hostedBy: { es: (n) => `Te recibirá ${n}`, en: (n) => `Hosted by ${n}` },
  verified: { es: "Verificado", en: "Verified" },
  ratings: { es: (n) => (n === 1 ? "1 valoración" : `${n} valoraciones`), en: (n) => (n === 1 ? "1 rating" : `${n} ratings`) },
  starsOf: { es: (s, n) => `${s} estrellas: ${n}`, en: (s, n) => `${s} stars: ${n}` },
  aiNote: { es: "Resumen creado con Inteligencia Artificial", en: "Summary created with AI" },
  helpful: { es: "¿Te resultó útil?", en: "Was this helpful?" },
  yes: { es: "Sí, me resultó útil", en: "Yes, helpful" },
  no: { es: "No me resultó útil", en: "Not helpful" },
  openMaps: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
  mapEmpty: { es: "Ingresá una dirección para ver el mapa", en: "Enter an address to see the map" },
  mapError: { es: "No encontramos esa dirección. Revisala o elegí una opción de la lista.", en: "We couldn't find that address. Check it or pick an option from the list." },
};

// Highlights Bar (1.28.8, auditoría de alquilerargentina.com): la franja de
// distintivos de la ficha (Destacado, Reserva inmediata, Gold, Reserva
// online). Ítems con ícono 20 (color propio o icon-action-primary) + 16/24,
// gap 40 entre ítems, centrados, divisores border-subtle arriba y abajo,
// padding 16. En mobile, wrap.
export const AAHighlightsBar = ({ items = [], sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  return (
    <Box component="ul" sx={[{ listStyle: "none", m: 0, p: "16px 0", display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: "40px", rowGap: "12px", borderTop: `1px solid ${v["border-subtle"]}`, borderBottom: `1px solid ${v["border-subtle"]}` }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {items.map((it, i) => {
        const Icon = it.icon;
        return (
          <Box component="li" key={it.key ?? i} sx={{ display: "inline-flex", alignItems: "center", gap: "8px", ...tx(16, 24), color: v["text-primary"] }}>
            {Icon && <Icon aria-hidden sx={{ fontSize: 22, color: it.color ?? v["icon-action-primary"] }} />}
            {it.label}
          </Box>
        );
      })}
    </Box>
  );
};

// Expandable Text: descripción recortada a `lines` líneas con "Mostrar más" /
// "Mostrar menos" (Link con chevron). El botón solo aparece si el texto
// realmente se corta. Texto 16/24 text-primary; respeta los saltos de línea.
export const AAExpandableText = ({ children, lines = 4, moreLabel, lessLabel, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const [open, setOpen] = useState(false);
  const [clamped, setClamped] = useState(false);
  const ref = useRef(null);
  const id = useId();
  useLayoutEffect(() => {
    const el = ref.current;
    if (el && !open) setClamped(el.scrollHeight > el.clientHeight + 1);
  }, [children, lines, open]);
  return (
    <Box sx={sx}>
      <Box ref={ref} id={id} sx={{ ...tx(16, 24), color: v["text-primary"], whiteSpace: "pre-line", ...(open ? {} : { display: "-webkit-box", WebkitLineClamp: lines, WebkitBoxOrient: "vertical", overflow: "hidden" }) }}>
        {children}
      </Box>
      {(clamped || open) && (
        <Button variant="link" size="medium" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} sx={{ mt: "8px" }}
          endIcon={<ExpandMore sx={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 150ms" }} />}>
          {open ? lessLabel ?? t(STR.less) : moreLabel ?? t(STR.more)}
        </Button>
      )}
    </Box>
  );
};

// Host Card: "Te recibirá Andrea". Card con borde 1px border-default,
// radius 16. Cabecera (padding 16): AAAvatar Medium (foto o inicial) +
// nombre 16/24 SemiBold + antigüedad 14/20 text-secondary, y "Verificado"
// (ícono + 14/20 action-primary) a la derecha. `badge` opcional: recuadro
// de Anfitrión estrella (fondo background-subtle, ícono
// workspace_premium, título 14/20 SemiBold + texto). `stats` al pie
// ([{label, value}]): filas 14/20 con el valor en Bold, divisor arriba.
export const AAHostCard = ({ name, photo, since, verified = false, badge, stats = [], breakpoint = "desktop", sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const mobile = breakpoint === "mobile";
  const initials = (name ?? "").trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const verifiedEl = verified && (
    <Box sx={{ display: "inline-flex", alignItems: "center", gap: "4px", ...tx(14, 20), color: v["action-primary"] }}>
      <VerifiedUserOutlined aria-hidden sx={{ fontSize: 20 }} />{t(STR.verified)}
    </Box>
  );
  return (
    <Box component="section" aria-label={t(STR.hostedBy)(name)} sx={[{ border: `1px solid ${v["border-default"]}`, borderRadius: "16px", background: v["background-surface"], overflow: "hidden" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box sx={{ p: "16px", display: "flex", alignItems: "center", gap: "12px" }}>
        {photo ? <AAAvatar size="medium" type="image" photo={photo} /> : <AAAvatar size="medium" type="initials" initials={initials} />}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography component="h3" sx={{ m: 0, ...tx(16, 24), fontWeight: 600, color: v["text-primary"] }}>{t(STR.hostedBy)(name)}</Typography>
          {since && <Typography sx={{ ...tx(14, 20), color: v["text-secondary"] }}>{since}</Typography>}
          {mobile && verifiedEl}
        </Box>
        {!mobile && verifiedEl}
      </Box>
      {badge && (
        <Box sx={{ mx: "16px", mb: "16px", p: "12px", borderRadius: "8px", background: v["background-subtle"], display: "flex", gap: "8px" }}>
          <WorkspacePremiumOutlined aria-hidden sx={{ fontSize: 20, color: v["icon-warning"], flexShrink: 0 }} />
          <Box>
            <Typography sx={{ ...tx(14, 20), fontWeight: 600, color: v["text-primary"] }}>{badge.title}</Typography>
            {badge.description && <Typography sx={{ ...tx(14, 20), color: v["text-secondary"] }}>{badge.description}</Typography>}
          </Box>
        </Box>
      )}
      {stats.length > 0 && (
        <Box component="dl" sx={{ m: 0, p: "12px 16px", borderTop: `1px solid ${v["border-subtle"]}`, display: "flex", flexDirection: "column", gap: "8px" }}>
          {stats.map((s, i) => (
            <Box key={i} sx={{ display: "flex", justifyContent: "space-between", gap: "12px", ...tx(14, 20) }}>
              <Box component="dt" sx={{ color: v["text-secondary"] }}>{s.label}</Box>
              <Box component="dd" sx={{ m: 0, fontWeight: 700, color: v["text-primary"] }}>{s.value}</Box>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

// Rating Breakdown: el bloque "Valoraciones" de la ficha. Promedio 48/56
// (con el decimal del idioma), AARating sm y "28 valoraciones" debajo; a la
// derecha, barras del 5 al 1 (alto 8, radius 4, relleno rating-star /
// warning y fondo background-subtle) con el número a la izquierda.
// `distribution`: { 5: 24, 4: 4, 3: 0, 2: 0, 1: 0 }.
export const AARatingBreakdown = ({ value = 0, total = 0, distribution = {}, sx }) => {
  const v = tokens.v;
  const { t, locale } = useLocale();
  const tx = useTextSize();
  const max = Math.max(1, ...Object.values(distribution));
  const avg = value.toLocaleString(locale === "en" ? "en-US" : "es-AR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return (
    <Box sx={[{ display: "flex", alignItems: "center", gap: "32px", flexWrap: "wrap" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
        <Typography sx={{ fontSize: 48, lineHeight: "56px", fontWeight: 600, color: v["text-primary"] }}>{avg}</Typography>
        <AARating size="sm" value={value} readOnly />
        <Typography sx={{ ...tx(12, 16), color: v["text-secondary"] }}>{t(STR.ratings)(total)}</Typography>
      </Box>
      <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, flex: 1, minWidth: 200, maxWidth: 280, display: "flex", flexDirection: "column", gap: "4px" }}>
        {[5, 4, 3, 2, 1].map((s) => {
          const n = distribution[s] ?? 0;
          return (
            <Box component="li" key={s} aria-label={t(STR.starsOf)(s, n)} sx={{ display: "grid", gridTemplateColumns: "12px 1fr", alignItems: "center", gap: "8px", ...tx(14, 20), color: v["text-primary"] }}>
              <span aria-hidden>{s}</span>
              <Box aria-hidden sx={{ height: 8, borderRadius: "4px", background: v["background-subtle"], overflow: "hidden" }}>
                <Box sx={{ height: "100%", width: `${(n / max) * 100}%`, background: v["icon-warning"], borderRadius: "4px" }} />
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

// AI Summary Card: "Qué dicen los turistas de…". Fondo background-subtle,
// radius 16, padding 24. Título 20/28 SemiBold; viñetas con el tema en
// Bold ("Ubicación privilegiada:") y el texto; pie con "Resumen creado con
// Inteligencia Artificial" (auto_awesome + 12/16 text-secondary) y "¿Te
// resultó útil?" con pulgares (toggle buttons, `feedback`: "up" | "down").
export const AAAISummaryCard = ({ title, items = [], note, feedback, onFeedback, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const id = useId();
  const thumb = (dir, Icon, IconOn, label) => (
    <Box component="button" type="button" aria-label={label} aria-pressed={feedback === dir} onClick={() => onFeedback?.(feedback === dir ? null : dir)}
      sx={{ all: "unset", cursor: "pointer", width: 40, height: 40, borderRadius: "8px", display: "inline-flex", alignItems: "center", justifyContent: "center", color: v["icon-action-primary"], "&:hover": { background: v["background-soft-default-primary"] }, "&:focus-visible": { outline: `2px solid ${v["border-focus"]}` } }}>
      {feedback === dir ? <IconOn aria-hidden /> : <Icon aria-hidden />}
    </Box>
  );
  return (
    <Box component="section" aria-labelledby={title ? id : undefined} sx={[{ background: v["background-subtle"], borderRadius: "16px", p: "24px", display: "flex", flexDirection: "column", gap: "16px" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {title && <Typography id={id} component="h3" sx={{ m: 0, ...tx(20, 28), fontWeight: 600, color: v["text-primary"] }}>{title}</Typography>}
      <Box component="ul" sx={{ m: 0, pl: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
        {items.map((it, i) => (
          <Box component="li" key={i} sx={{ ...tx(16, 24), color: v["text-primary"] }}>
            {it.topic && <Box component="strong" sx={{ fontWeight: 700 }}>{it.topic}: </Box>}{it.text}
          </Box>
        ))}
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
        <Box sx={{ display: "inline-flex", alignItems: "center", gap: "6px", ...tx(12, 16), color: v["text-secondary"] }}>
          <AutoAwesomeOutlined aria-hidden sx={{ fontSize: 20, color: v["icon-action-primary"] }} />{note ?? t(STR.aiNote)}
        </Box>
        {onFeedback && (
          <Box role="group" aria-label={t(STR.helpful)} sx={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
            <Typography aria-hidden sx={{ ...tx(14, 20), fontWeight: 600, color: v["text-primary"], mr: "8px" }}>{t(STR.helpful)}</Typography>
            {thumb("up", ThumbUpOutlined, ThumbUp, t(STR.yes))}
            {thumb("down", ThumbDownOutlined, ThumbDown, t(STR.no))}
          </Box>
        )}
      </Box>
    </Box>
  );
};

// Location Map: "Ubicación de …". Dirección con pin (16/24), el mapa como
// `map` (un iframe, imagen estática o el componente de mapa del proyecto: el
// DS no trae motor de mapas) en una caja de alto 360 (`height`) con radius
// 16, y "Abrir en Google Maps" (Link) debajo si hay `mapsUrl`.
// variant="field" (1.28.12, pedido de Gandalf: el mapa del campo de
// dirección): solo la caja, sin título ni link. Borde 1px border-default,
// radius del campo (`size`: medium 6, large 8), alto `height` (120; Gandalf
// usa de 80 a 200). Estados: sin `map` muestra `emptyText` ("Ingresá una
// dirección para ver el mapa") con ícono map en text-secondary sobre
// background-subtle; `loading` muestra un spinner (aria-busy). `attached`
// lo pega debajo de un AAAutocomplete / AATextField: sin borde arriba y sin
// radio arriba, para que se lean como una sola caja (el campo de arriba va
// con `sx` de radio solo arriba, o dentro del mismo contenedor).
// 1.28.13: `error` (dirección no encontrada): borde de error y, sin `map`,
// ícono wrong_location + `errorText` sobre fondo alert-error-bg (2026-12-01). Con `attached`, el borde toma el color
// del campo (button-outline-border, como el Autocomplete Primary) y sigue su
// estado solo: si el elemento de arriba es un AAAutocomplete con
// `attachedBottom`, el mapa pasa a 2px de marca con foco y a rojo con
// `error` (selector de hermano, sin estado compartido).
export const AALocationMap = ({ title, address, map, mapsUrl, height, variant = "section", emptyText, loading = false, attached = false, size = "medium", mapLabel, error = false, errorText, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const id = useId();
  if (variant === "field") {
    const r = size === "large" ? 8 : 6;
    const empty = !map && !loading;
    const notFound = empty && error;
    const errBorder = v["button-outline-error-border"];
    const edge = error ? errBorder : attached ? tokens.brand.outline : v["border-default"];
    return (
      <Box role={empty || loading ? "status" : undefined} aria-busy={loading || undefined} aria-label={map && mapLabel ? mapLabel : undefined} data-state={loading ? "loading" : notFound ? "error" : empty ? "empty" : "map"}
        sx={[{
          position: "relative", height: height ?? 120, boxSizing: "border-box", overflow: "hidden", background: notFound ? v["alert-error-bg"] : v["background-subtle"],
          border: `1px solid ${edge}`, borderTop: attached ? "none" : undefined,
          ...(attached && {
            // El campo de arriba manda: foco = 2px (como su borde), error = rojo.
            "[data-aa-attached]:focus-within + &": { borderWidth: "0 2px 2px", borderColor: error ? errBorder : tokens.brand.outline, ...(empty && { px: "15px" }) },
            "[data-aa-attached='error'] + &": { borderColor: errBorder },
          }),
          borderRadius: attached ? `0 0 ${r}px ${r}px` : `${r}px`,
          display: "flex", alignItems: "center", justifyContent: "center",
          // Master 1774:334: padding 16 a los costados (el master incluye el borde
          // en el layout: el contenido arranca en 17) y gap 8; con mapa, a sangre.
          ...(empty && { gap: "8px", px: "16px", ...tx(14, 20), color: v["text-secondary"], textAlign: "center" }),
          "& iframe, & img": { width: "100%", height: "100%", border: 0, display: "block", objectFit: "cover" },
        }, ...(Array.isArray(sx) ? sx : [sx])]}>
        {loading ? <AASpinner size="lg" />
          : empty ? (
            <>
              {notFound
                ? <WrongLocationOutlined aria-hidden sx={{ fontSize: 24, color: tokens.error.main, flexShrink: 0 }} />
                : <MapOutlined aria-hidden sx={{ fontSize: 24, color: v["icon-secondary"], flexShrink: 0 }} />}
              <span>{notFound ? (errorText ?? t(STR.mapError)) : (emptyText ?? t(STR.mapEmpty))}</span>
            </>
          ) : map}
      </Box>
    );
  }
  return (
    <Box component="section" aria-labelledby={title ? id : undefined} sx={[{ display: "flex", flexDirection: "column", gap: "12px" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {title && <Typography id={id} component="h2" sx={{ m: 0, ...tx(24, 32), fontWeight: 600, color: v["text-primary"] }}>{title}</Typography>}
      {address && <Box sx={{ display: "flex", alignItems: "center", gap: "6px", ...tx(16, 24), color: v["text-primary"] }}><LocationOnOutlined aria-hidden sx={{ fontSize: 22 }} />{address}</Box>}
      <Box sx={{ height: height ?? 360, borderRadius: "16px", overflow: "hidden", background: v["background-subtle"], "& iframe, & img": { width: "100%", height: "100%", border: 0, display: "block", objectFit: "cover" } }}>{map}</Box>
      {mapsUrl && (
        <Button variant="link" size="medium" component="a" href={mapsUrl} target="_blank" rel="noopener noreferrer" endIcon={<OpenInNew />} sx={{ alignSelf: "flex-start" }}>
          {t(STR.openMaps)}
        </Button>
      )}
    </Box>
  );
};

// Booking Summary Card: el resumen del alojamiento en el checkout. Foto 16:7
// (radius 8, "Ver galería" opcional), nombre 20/28 SemiBold, ubicación
// 14/20 text-secondary, puntaje (estrella + valor), divisor y la unidad
// (14/20 SemiBold) con sus datos (12/16). Card con sombra card, radius 16,
// padding 16. Va arriba del AAPriceBreakdown.
export const AABookingSummaryCard = ({ name, location, photo, photoAlt = "", rating, unit, unitDetails, children, sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  return (
    <Box sx={[{ borderRadius: "16px", background: v["background-surface"], boxShadow: "0 8px 24px rgba(20,20,20,0.10)", p: "16px", display: "flex", flexDirection: "column", gap: "12px" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {photo && <Box component="img" src={photo} alt={photoAlt} sx={{ width: "100%", aspectRatio: "16 / 7", objectFit: "cover", borderRadius: "8px", display: "block" }} />}
      <Box>
        <Typography component="h2" sx={{ m: 0, ...tx(20, 28), fontWeight: 600, color: v["text-primary"] }}>{name}</Typography>
        {location && <Typography sx={{ ...tx(14, 20), color: v["text-secondary"] }}>{location}</Typography>}
        {rating && <Box sx={{ display: "flex", alignItems: "center", gap: "4px", mt: "4px" }}><AARating size="xs" value={1} max={1} readOnly /><Typography sx={{ ...tx(14, 20), fontWeight: 600 }}>{rating}</Typography></Box>}
      </Box>
      {(unit || unitDetails) && (
        <Box sx={{ borderTop: `1px solid ${v["border-subtle"]}`, pt: "12px" }}>
          {unit && <Typography sx={{ ...tx(14, 20), fontWeight: 600, color: v["text-primary"] }}>{unit}</Typography>}
          {unitDetails && <Typography sx={{ ...tx(12, 16), color: v["text-secondary"] }}>{unitDetails}</Typography>}
        </Box>
      )}
      {children}
    </Box>
  );
};
