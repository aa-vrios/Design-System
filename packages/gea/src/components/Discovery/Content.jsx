import React, { useId, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { ChevronLeft, ChevronRight, FormatQuote, PersonOutlined, CalendarTodayOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { AAIconButton } from "../IconButton/IconButton";
import { AAAvatar } from "../Avatar/Avatar";
import { gridColumns } from "../../lib/layout";

export const STR = {
  prev: { es: "Anterior", en: "Previous" },
  next: { es: "Siguiente", en: "Next" },
  goTo: { es: (n) => `Ir al testimonio ${n}`, en: (n) => `Go to testimonial ${n}` },
  of: { es: (i, n) => `Testimonio ${i} de ${n}`, en: (i, n) => `Testimonial ${i} of ${n}` },
  step: { es: (n) => `Paso ${n}`, en: (n) => `Step ${n}` },
};

const focus = (v) => ({ "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "2px" } });

// Testimonial Slider (1.28.8, auditoría de alquilerargentina.com: "Lo que
// dicen nuestros anfitriones" en Publicar). Card de radius 16 con sombra
// card y dos paneles: a la izquierda (fondo inverse-brand-surface con
// inverse-text, padding 48; la web usa negro) título 32/40, texto 20/28 y
// la acción (Secondary Large); a la derecha el testimonio actual (comillas, cita 18/28, avatar +
// nombre + rol), flechas (Icon Button) y puntos. En mobile los paneles se
// apilan. items: [{ quote, name, role, photo, media }] — `media` reemplaza
// la cita (ej. un video).
export const AATestimonialSlider = ({ title, text, action, items = [], breakpoint = "desktop", sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const [i, setI] = useState(0);
  const id = useId();
  const mobile = breakpoint === "mobile";
  const n = items.length;
  const it = items[i] ?? {};
  const go = (k) => setI(((k % n) + n) % n);
  return (
    <Box component="section" aria-labelledby={id} aria-roledescription="carrusel"
      sx={[{ display: "flex", flexWrap: "wrap", borderRadius: "16px", overflow: "hidden", boxShadow: "0 8px 24px rgba(20,20,20,0.10)", background: v["background-surface"] }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {/* Desktop: 1,3 : 1 (bases 312/240 en la misma proporción); si la caja
          es más angosta que 552 pasan a una columna (1.29.0). */}
      <Box sx={{ flex: mobile ? "1 1 100%" : "1.3 1 312px", minWidth: 0, background: v["inverse-brand-surface"], color: v["inverse-text"], p: mobile ? "32px 24px" : "48px", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "16px", minHeight: mobile ? 0 : 360 }}>
        <Typography id={id} component="h2" sx={{ m: 0, fontSize: mobile ? 24 : 32, lineHeight: mobile ? "32px" : "40px", fontWeight: 600 }}>{title}</Typography>
        {text && <Typography sx={{ ...tx(mobile ? 16 : 20, mobile ? 24 : 28) }}>{text}</Typography>}
        {action && <Button variant="secondary" color="primary" size="large" onClick={action.onClick} href={action.href} sx={{ alignSelf: "flex-start", mt: "8px" }}>{action.label}</Button>}
      </Box>
      <Box sx={{ flex: mobile ? "1 1 100%" : "1 1 240px", minWidth: 0, p: mobile ? "24px" : "40px", display: "flex", flexDirection: "column", gap: "20px", justifyContent: "space-between" }}>
        <Box role="group" aria-roledescription="diapositiva" aria-label={t(STR.of)(i + 1, n)} aria-live="polite" sx={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {it.media ?? (
            <>
              <FormatQuote aria-hidden sx={{ fontSize: 40, color: v["icon-action-primary"] }} />
              <Typography component="blockquote" sx={{ m: 0, ...tx(18, 28), color: v["text-primary"] }}>{it.quote}</Typography>
            </>
          )}
          {it.name && (
            <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
              {it.photo ? <AAAvatar size="medium" type="image" photo={it.photo} /> : <AAAvatar size="medium" type="initials" initials={it.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase()} />}
              <Box>
                <Typography sx={{ ...tx(16, 24), fontWeight: 600, color: v["text-primary"] }}>{it.name}</Typography>
                {it.role && <Typography sx={{ ...tx(14, 20), color: v["text-secondary"] }}>{it.role}</Typography>}
              </Box>
            </Box>
          )}
        </Box>
        {n > 1 && (
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
            <AAIconButton variant="secondary" size="medium" icon={ChevronLeft} aria-label={t(STR.prev)} onClick={() => go(i - 1)} />
            <Box sx={{ display: "flex", gap: "8px" }}>
              {items.map((_, k) => (
                <Box key={k} component="button" type="button" aria-label={t(STR.goTo)(k + 1)} aria-current={k === i || undefined} onClick={() => go(k)}
                  sx={{ all: "unset", cursor: "pointer", width: 10, height: 10, borderRadius: "50%", background: k === i ? v["action-primary"] : v["border-default"], ...focus(v) }} />
              ))}
            </Box>
            <AAIconButton variant="secondary" size="medium" icon={ChevronRight} aria-label={t(STR.next)} onClick={() => go(i + 1)} />
          </Box>
        )}
      </Box>
    </Box>
  );
};

// Article Card (Escapadas y blog): foto 16:9 arriba, cuerpo (padding 16):
// `tags` opcionales (chips 12/16 Bold en mayúsculas sobre action-primary),
// título 20/28 SemiBold (3 líneas máx.), bajada 16/24 text-secondary (4
// líneas) y `meta` (ej. "hace 1 semana", 14/20 text-tertiary). Card con
// borde 1px border-default, radius 16; toda la card es un link.
// variant="overlay" (1.28.8, slider principal del blog): la foto ocupa toda
// la card (alto 450, `height`) con un degradé oscuro abajo, y encima las
// etiquetas, el título (Heading 32/40 Bold en text-inverse) y la fecha.
export const AAArticleCard = ({ title, excerpt, image, imageSrcSet, imageSizes, imageAlt = "", tags = [], meta, href, to, linkComponent, variant = "card", height = 450, sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const Link = linkComponent ?? "a";
  if (variant === "overlay") {
    return (
      <Box component="article" sx={[{ position: "relative", height, overflow: "hidden", borderRadius: "16px", background: v["background-subtle"], "&:focus-within": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "2px" }, "&:hover img": { transform: "scale(1.03)" } }, ...(Array.isArray(sx) ? sx : [sx])]}>
        {image && <Box component="img" src={image} srcSet={imageSrcSet} sizes={imageSizes ?? "(min-width: 900px) 820px, 100vw"} alt={imageAlt} sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transition: "transform 300ms ease" }} />}
        <Box aria-hidden sx={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(0,0,0,0.7) 100%)" }} />
        <Box sx={{ position: "absolute", left: 0, right: 0, bottom: 0, p: "24px 32px", display: "flex", flexDirection: "column", gap: "8px" }}>
          {tags.length > 0 && (
            <Box sx={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {tags.map((tg) => <Box key={tg} component="span" sx={{ px: "8px", borderRadius: "999px", background: v["action-primary"], color: v["text-inverse"], ...tx(12, 20), fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.3px" }}>{tg}</Box>)}
            </Box>
          )}
          <Typography component="h3" sx={{ m: 0, fontSize: 32, lineHeight: "40px", fontWeight: 700, color: v["text-inverse"] }}>
            <Box component={Link} href={href} to={to} sx={{ color: "inherit", textDecoration: "none", outline: "none", "&::after": { content: '""', position: "absolute", inset: 0 } }}>{title}</Box>
          </Typography>
          {meta && <Typography sx={{ ...tx(14, 20), fontWeight: 600, color: v["text-inverse"] }}>{meta}</Typography>}
        </Box>
      </Box>
    );
  }
  const clamp = (n) => ({ display: "-webkit-box", WebkitLineClamp: n, WebkitBoxOrient: "vertical", overflow: "hidden" });
  return (
    <Box component="article" sx={[{ border: `1px solid ${v["border-default"]}`, borderRadius: "16px", overflow: "hidden", background: v["background-surface"], display: "flex", flexDirection: "column", position: "relative", "&:hover img": { transform: "scale(1.03)" }, "&:focus-within": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "2px" } }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box sx={{ aspectRatio: "16 / 9", overflow: "hidden", background: v["background-subtle"] }}>
        {image && <Box component="img" src={image} srcSet={imageSrcSet} sizes={imageSizes ?? "(min-width: 900px) 33vw, 100vw"} alt={imageAlt} loading="lazy" sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 300ms ease" }} />}
      </Box>
      <Box sx={{ p: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
        {tags.length > 0 && (
          <Box sx={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {tags.map((tg) => <Box key={tg} component="span" sx={{ px: "8px", borderRadius: "999px", background: v["action-primary"], color: v["text-inverse"], ...tx(12, 20), fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.3px" }}>{tg}</Box>)}
          </Box>
        )}
        <Typography component="h3" sx={{ m: 0, ...tx(20, 28), fontWeight: 600, color: v["text-primary"], ...clamp(3) }}>
          {/* El link cubre toda la card (pseudo-elemento) para que se pueda tocar en cualquier lado. */}
          <Box component={Link} href={href} to={to} sx={{ color: "inherit", textDecoration: "none", outline: "none", "&::after": { content: '""', position: "absolute", inset: 0 } }}>{title}</Box>
        </Typography>
        {excerpt && <Typography sx={{ ...tx(16, 24), color: v["text-secondary"], ...clamp(4) }}>{excerpt}</Typography>}
        {meta && <Typography sx={{ ...tx(14, 20), color: v["text-tertiary"] }}>{meta}</Typography>}
      </Box>
    </Box>
  );
};

// Step Section (Ayuda: "Cómo buscar alojamiento"): una fila por paso con la
// ilustración (`media`: imagen o nodo, 50 %) y el texto: "Paso 1" 18/28
// text-secondary, título 24/32 SemiBold y descripción 16/24. `reverse`
// alterna el lado; en mobile la imagen va arriba.
export const AAStepSection = ({ step, title, children, media, reverse = false, breakpoint = "desktop", stepLabel, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const mobile = breakpoint === "mobile";
  const id = useId();
  return (
    <Box component="section" aria-labelledby={id} sx={[{ display: "grid", gridTemplateColumns: mobile ? "1fr" : gridColumns(2, 280, 48), gap: mobile ? "16px" : "48px", alignItems: "center" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box sx={{ order: mobile ? 0 : reverse ? 1 : 0, "& img": { width: "100%", height: "auto", display: "block" } }}>{media}</Box>
      <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {step !== undefined && <Typography sx={{ ...tx(18, 28), color: v["text-secondary"] }}>{stepLabel ?? t(STR.step)(step)}</Typography>}
        <Typography id={id} component="h2" sx={{ m: 0, ...tx(24, 32), fontWeight: 600, color: v["text-primary"] }}>{title}</Typography>
        <Box sx={{ ...tx(16, 24), color: v["text-primary"] }}>{children}</Box>
      </Box>
    </Box>
  );
};

// Article Meta (blog): fecha y autor de la nota en una franja con fondo
// background-subtle, radius 8, padding 12/16; ícono 20 + 14/20 por dato.
export const AAArticleMeta = ({ date, author, sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const item = (Icon, text) => text && <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><Icon aria-hidden sx={{ fontSize: 20, color: v["icon-secondary"] }} />{text}</Box>;
  return (
    <Box sx={[{ display: "flex", flexWrap: "wrap", gap: "20px", p: "12px 16px", borderRadius: "8px", background: v["background-subtle"], ...tx(14, 20), color: v["text-primary"] }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {item(CalendarTodayOutlined, date)}
      {item(PersonOutlined, author)}
    </Box>
  );
};

// Prose (blog, términos y condiciones, ayuda): estilos para texto largo que
// viene del CMS (HTML o JSX). h2 24/32 SemiBold, h3 20/28 SemiBold,
// párrafos y listas 16/24 (Body/Large) text-primary con 16 entre bloques, links
// subrayados en action-primary, negritas en 700, imágenes a lo ancho con
// radius 16 y blockquote con borde brand. Ancho de lectura `maxWidth` (720).
// El texto ya va en 16 (lectura), así que comfortable no lo cambia.
export const AAProse = ({ children, maxWidth = 720, sx }) => {
  const v = tokens.v;
  return (
    <Box sx={[{
      maxWidth, color: v["text-primary"], fontSize: 16, lineHeight: "24px",
      "& > * + *": { mt: "16px" },
      "& h2": { fontSize: 24, lineHeight: "32px", fontWeight: 600, mt: "40px", mb: 0 },
      "& h3": { fontSize: 20, lineHeight: "28px", fontWeight: 600, mt: "32px", mb: 0 },
      "& p": { m: 0 }, "& ul, & ol": { m: 0, pl: "24px" }, "& li + li": { mt: "8px" },
      "& a": { color: v["action-primary"], textDecoration: "underline", textUnderlineOffset: "2px" },
      "& strong, & b": { fontWeight: 700 },
      "& img": { width: "100%", height: "auto", borderRadius: "16px", display: "block" },
      "& blockquote": { m: 0, pl: "16px", borderLeft: `4px solid ${v["brand-primary"]}`, color: v["text-secondary"] },
    }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {children}
    </Box>
  );
};
