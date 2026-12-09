import React, { useId, useState } from "react";
import { Box, Typography } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { AAChipGroup } from "../Chip/ChipGroup";
import { AAAccordion } from "../Accordion/Accordion";
import { AAHelperText } from "../TextField/TextField";
import { useLocale } from "../../i18n/LocaleContext";

export const STR = {
  featured: { es: "Las más elegidas", en: "Most popular" },
  error: { es: "Elige al menos 1 comodidad", en: "Choose at least 1 amenity" },
  badge: {
    es: (count, total) => (count > 0 ? `${count} ${count === 1 ? "elegida" : "elegidas"}` : `${total} opciones`),
    en: (count, total) => (count > 0 ? `${count} selected` : `${total} options`),
  },
};

// Amenity Picker — set 1669:2046 de la página "Amenity Picker" (1669:1120),
// leído 2026-11-06: Breakpoint (Desktop 482, chips Large 36; Mobile 343,
// chips XL 44) × State (Default, Error), Featured Label.
//   Columna gap 24: (1) Featured: label Label/Large/SemiBold text-primary +
//   12 + Chip Group (wrap, gap 8) de Chip Outline Soft Primary; elegida =
//   Filled con tilde, como el resto del DS (1.28.1: el State Active sin
//   tilde casi no se distinguía de lo no elegido).
//   (2) Categories: un Accordion por categoría (cerrado, Default, gap 8) con
//   su ícono, título y badge ("2 elegidas" / "8 opciones"); adentro, las
//   opciones como Chip Group multiple (mismo estilo que las destacadas:
//   chips grandes y fáciles de tocar en vez de checks).
//   (3) Error: Helper Text tone error.
// `value` es uno solo: una opción destacada que también está en una
// categoría queda marcada en los dos lugares.
const CHIP_SIZE = {
  desktop: "large",
  mobile: "xlarge",
};
const hidden = { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" };

export const AAAmenityPicker = ({
  featured = [],
  categories = [],
  value = [],
  onChange,
  featuredLabel,
  badgeText,
  breakpoint = "desktop",
  size,
  error = false,
  errorText,
  maxHeight,
  disabled = false,
  "aria-label": ariaLabel,
  id,
}) => {
  const v = tokens.v;
  const { t } = useLocale();
  const uid = useId();
  const base = id ?? uid;
  const chipSize = size ?? CHIP_SIZE[breakpoint] ?? "large";
  const accBreakpoint = breakpoint === "mobile" ? "mobile" : "desktop";
  const selected = Array.isArray(value) ? value : [];
  const [announce, setAnnounce] = useState("");
  const badge = (count, total) => (badgeText ?? t(STR.badge))(count, total);

  // Cada grupo cambia solo sus opciones; el resto del value se conserva.
  const changeGroup = (options, label) => (next) => {
    const keys = new Set(options.map((o) => o.value));
    const rest = selected.filter((x) => !keys.has(x));
    const merged = [...rest, ...next.filter((x) => !rest.includes(x))];
    onChange?.(merged);
    if (label) setAnnounce(`${label}: ${badge(next.length, options.length)}`);
  };

  const groupProps = { multiple: true, size: chipSize, tone: "primary", disabled };
  const featuredId = `${base}-featured`;
  const errId = `${base}-error`;

  return (
    <Box
      id={id}
      role="group"
      aria-label={ariaLabel}
      aria-describedby={error ? errId : undefined}
      sx={{ display: "flex", flexDirection: "column", gap: "24px", position: "relative", ...(maxHeight && { maxHeight, overflowY: "auto" }) }}
    >
      {featured.length > 0 && (
        <Box sx={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <Typography id={featuredId} component="span" sx={{ fontSize: 14, lineHeight: "20px", fontWeight: 600, letterSpacing: "0.2px", color: v["text-primary"] }}>
            {featuredLabel ?? t(STR.featured)}
          </Typography>
          <AAChipGroup {...groupProps} aria-labelledby={featuredId} options={featured}
            value={selected.filter((x) => featured.some((o) => o.value === x))}
            onChange={changeGroup(featured)} />
        </Box>
      )}
      {categories.length > 0 && (
        <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {categories.map((c) => {
            const opts = c.options ?? [];
            const count = opts.filter((o) => selected.includes(o.value)).length;
            return (
              <AAAccordion key={c.key ?? c.title} title={c.title} icon={c.icon} hasIcon={Boolean(c.icon)} badge={badge(count, opts.length)} breakpoint={accBreakpoint} defaultExpanded={c.defaultExpanded}>
                <AAChipGroup {...groupProps} aria-label={c.title} options={opts}
                  value={selected.filter((x) => opts.some((o) => o.value === x))}
                  onChange={changeGroup(opts, c.title)} />
              </AAAccordion>
            );
          })}
        </Box>
      )}
      {error && <AAHelperText tone="error" id={errId}>{errorText ?? t(STR.error)}</AAHelperText>}
      <Box aria-live="polite" sx={hidden}>{announce}</Box>
    </Box>
  );
};
