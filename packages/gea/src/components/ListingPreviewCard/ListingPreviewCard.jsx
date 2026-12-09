import React, { useEffect, useId, useRef, useState } from "react";
import { Box, Typography } from "@mui/material";
import { keyframes } from "@mui/material/styles";
import { ImageOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AAChip } from "../Chip/Chip";
import { AACheckItem } from "../Marketing/Marketing";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";

export const STR = {
  name: { es: "Nombre del alojamiento", en: "Listing name" },
  meta: { es: "Tipo · Ubicación", en: "Type · Location" },
  price: { es: "$ —", en: "$ —" },
  perNight: { es: "por noche", en: "per night" },
};

// Listing Preview Card — set 1679:563 de la página Cards (139:416), leído
// 2026-11-07: Layout (Vertical 343: foto 343 × 192 arriba + cuerpo padding
// 16, gap 12; Compact 360: foto 104 × 104 radius-md al lado, padding 12, gap
// 12, chips abajo) × State (Default, Placeholder) + Show Benefits.
//   Card background-surface, borde 1px border-default, radius card-radius
//   (16). Sin foto: background-subtle con el ícono image 32 icon-tertiary.
//   Info (gap 4): nombre Title/Small/Bold 16/24, meta Caption/Medium/Regular
//   text-secondary, precio Label/Large/SemiBold + "por noche" Caption
//   text-secondary (gap 4, en la base del texto).
//   Comodidades: Chip Small Outline Soft Primary (gap 6). Beneficios: Check
//   Item (gap 6).
//   Placeholder: si falta un dato, su texto guía en text-tertiary
//   ("Nombre del alojamiento", "Tipo · Ubicación", "$ —").
// benefitsTitle (1.28.2, pedido de Gandalf; Figma: Has Benefits Title):
// título Subtitle 2 (14/20 Bold text-primary) 8 arriba de los beneficios,
// que van en una <ul> con aria-labelledby. benefitsEmpty: texto 12/18
// text-tertiary cuando showBenefits y no hay beneficios todavía.
// highlightOnChange: destello suave 400 ms después del último cambio (sin
// destello con prefers-reduced-motion).
const flash = keyframes`
  0% { opacity: 0; }
  30% { opacity: 1; }
  100% { opacity: 0; }
`;
const LAYOUT = {
  vertical: { width: 343 },
  compact: { width: 360 },
};

export const AAListingPreviewCard = ({
  name,
  type,
  location,
  price,
  photo,
  photoAlt = "",
  amenities = [],
  benefits = [],
  showBenefits = true,
  benefitsTitle,
  benefitsEmpty,
  layout = "vertical",
  width,
  highlightOnChange = true,
  placeholders = {},
  "aria-label": ariaLabel,
  id,
}) => {
  const tx = useTextSize(); // comfortable (1.28.7): texto mínimo 14/20.
  const v = tokens.v;
  const { t } = useLocale();
  const compact = layout === "compact";
  const meta = [type, location].filter(Boolean).join(" · ");
  const amount = price && typeof price === "object" ? price.amount : price;
  const unit = (price && typeof price === "object" && price.label) || t(STR.perNight);
  const ph = (k) => placeholders[k] ?? t(STR[k]);
  const [broken, setBroken] = useState(false);
  const [lastPhoto, setLastPhoto] = useState(photo);
  if (photo !== lastPhoto) { setLastPhoto(photo); setBroken(false); }

  // Destello 400 ms después del último cambio de contenido.
  const signature = JSON.stringify([name, type, location, amount, unit, photo, amenities, benefits]);
  // Se compara con la última firma vista (no con un "primer render"): el
  // modo estricto de React monta, desmonta y vuelve a correr el efecto, y con
  // una bandera eso contaba como un cambio y destellaba al cargar.
  const lastSignature = useRef(signature);
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    if (lastSignature.current === signature) return undefined;
    lastSignature.current = signature;
    if (!highlightOnChange) return undefined;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = setTimeout(() => setPulse((n) => n + 1), 400);
    return () => clearTimeout(timer);
  }, [signature, highlightOnChange]);

  const text = (value, key, sx) => (
    <Typography component="span" sx={{ ...sx, color: value ? sx.color : v["text-tertiary"], overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", display: "block" }}>
      {value || ph(key)}
    </Typography>
  );
  const info = (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: 0, flex: compact ? 1 : undefined }}>
      {text(name, "name", { fontSize: 16, lineHeight: "24px", fontWeight: 700, letterSpacing: "0.1px", color: v["text-primary"] })}
      {text(meta, "meta", { ...tx(12, 16), letterSpacing: "0.3px", color: v["text-secondary"] })}
      <Box sx={{ display: "flex", alignItems: "baseline", gap: "4px", minWidth: 0 }}>
        {text(amount, "price", { fontSize: 14, lineHeight: "20px", fontWeight: 600, letterSpacing: "0.2px", color: v["text-primary"] })}
        {amount ? <Typography component="span" sx={{ ...tx(12, 16), letterSpacing: "0.3px", color: v["text-secondary"], whiteSpace: "nowrap" }}>{unit}</Typography> : null}
      </Box>
    </Box>
  );
  const photoBox = (
    <Box sx={{
      flexShrink: 0, overflow: "hidden", background: v["background-subtle"], display: "flex", alignItems: "center", justifyContent: "center",
      ...(compact ? { width: 104, height: 104, borderRadius: `${tokens.radius.md}px` } : { width: "100%", height: 192 }),
    }}>
      {photo && !broken
        ? <Box component="img" src={photo} alt={photoAlt} onError={() => setBroken(true)} sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        : <ImageOutlined aria-hidden sx={{ fontSize: 32, color: v["icon-tertiary"] }} />}
    </Box>
  );
  const chips = amenities.length > 0 && (
    <Box role="list" sx={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
      {amenities.map((a, i) => (
        <Box role="listitem" key={typeof a === "string" ? a : i} sx={{ display: "flex" }}>
          <AAChip size="small" variant="outlineSoft" tone="primary" label={a} />
        </Box>
      ))}
    </Box>
  );
  const uid = useId();
  const benefitsId = `${id ?? `aa-lpc-${uid.replace(/:/g, "")}`}-benefits`;
  const hasBenefits = benefits.length > 0;
  const perks = showBenefits && (hasBenefits || benefitsEmpty) && (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      {benefitsTitle && (
        <Typography id={benefitsId} component="span" sx={{ fontSize: 14, lineHeight: "20px", fontWeight: 700, letterSpacing: "0.1px", color: v["text-primary"] }}>{benefitsTitle}</Typography>
      )}
      {hasBenefits ? (
        <Box component="ul" aria-labelledby={benefitsTitle ? benefitsId : undefined} sx={{ m: 0, p: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
          {benefits.map((b, i) => <AACheckItem key={typeof b === "string" ? b : i}>{b}</AACheckItem>)}
        </Box>
      ) : (
        <Typography component="span" sx={{ ...tx(12, 18), letterSpacing: "0.2px", color: v["text-tertiary"] }}>{benefitsEmpty}</Typography>
      )}
    </Box>
  );

  return (
    <Box
      id={id}
      component="article"
      aria-label={ariaLabel ?? (name || ph("name"))}
      data-layout={compact ? "compact" : "vertical"}
      data-pulse={pulse}
      sx={{
        width: width ?? (LAYOUT[layout] ?? LAYOUT.vertical).width, maxWidth: "100%", boxSizing: "border-box",
        border: `1px solid ${v["border-default"]}`, borderRadius: "16px", overflow: "hidden",
        background: v["background-surface"], display: "flex", flexDirection: "column",
        ...(compact && { p: "12px", gap: "12px" }),
        position: "relative",
      }}
    >
      {/* Destello: capa que se vuelve a montar en cada cambio (key). */}
      {pulse > 0 && (
        <Box key={pulse} aria-hidden data-flash sx={{
          position: "absolute", inset: 0, borderRadius: "inherit", pointerEvents: "none", zIndex: 1, opacity: 0,
          boxShadow: `inset 0 0 0 3px ${v["action-primary"]}`,
          animation: `${flash} 700ms ease-out`,
          "@media (prefers-reduced-motion: reduce)": { animation: "none" },
        }} />
      )}
      {compact ? (
        <>
          <Box sx={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>{photoBox}{info}</Box>
          {chips}
          {perks}
        </>
      ) : (
        <>
          {photoBox}
          <Box sx={{ p: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>{info}{chips}{perks}</Box>
        </>
      )}
    </Box>
  );
};
