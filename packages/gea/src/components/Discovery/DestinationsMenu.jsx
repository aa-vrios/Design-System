import React, { useId, useRef, useState } from "react";
import { Box, Button, Popover, Radio, RadioGroup, FormControlLabel, Typography } from "@mui/material";
import { ExpandMore, SwapVert } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { Card as AAContextMenu, OptionRow as AAMenuOption } from "../Select/Select";
import { AADrawer } from "../Drawer/Drawer";
import { gridColumns } from "../../lib/layout";

export const STR = {
  destinations: { es: "Destinos populares", en: "Popular destinations" },
  sortBy: { es: "Ordenar por:", en: "Sort by:" },
  sort: { es: "Ordenar", en: "Sort" },
};

const focus = (v) => ({ "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "2px" } });

// Destinations Menu (1.28.8, auditoría de alquilerargentina.com): el menú
// "Destinos populares" del header.
//   "panel" (desktop): panel a lo ancho bajo el header (padding 24, fondo
//   background-surface, sombra barTop) con una columna por región: foto
//   16:9 (radius 8), nombre 16/24 SemiBold y sus ciudades (14/20, links);
//   una región puede traer `groups` (ej. "Centro del país" + "Norte").
//   "list" (mobile, dentro del menú lateral): un acordeón por región con las
//   ciudades como links.
// regions: [{ key, title, image, links: [{label, href, to}], groups:
// [{ title, links }] }].
// AADestinationsMenuButton arma el botón del header ("Destinos populares"
// con chevron) y abre el panel en un Popover a lo ancho.
/**
 * Opciones para el Autocomplete de destinos (1.29.0): aplana `regions`
 * ([{ title, links, groups: [{ title, links }] }]) en
 * [{ label, region, href, to }], para usar con
 * `<AAAutocomplete options={…} groupBy={(o) => o.region} />`.
 */
export const aaDestinationOptions = (regions = []) => regions.flatMap((r) => [
  ...(r.links ?? []).map((l) => ({ ...l, region: r.title })),
  ...(r.groups ?? []).flatMap((g) => (g.links ?? []).map((l) => ({ ...l, region: g.title ?? r.title }))),
]);

/**
 * @deprecated Desde la 1.29.0 "Destinos populares" es un `AAAutocomplete`
 * con `aaDestinationOptions(regions)`, `groupBy={(o) => o.region}` y
 * `groupHeaders`. Se
 * mantiene para no romper proyectos.
 */
export const AADestinationsMenu = ({ regions = [], variant = "panel", linkComponent, sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const Link = linkComponent ?? "a";
  const linkSx = { ...tx(14, 20), color: v["text-primary"], textDecoration: "none", borderRadius: "4px", ...focus(v), "&:hover": { color: v["action-primary"], textDecoration: "underline" } };
  const list = (links) => (
    <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
      {links.map((l, i) => <li key={l.key ?? i}><Box component={Link} href={l.href} to={l.to} sx={linkSx}>{l.label}</Box></li>)}
    </Box>
  );
  if (variant === "list") {
    return (
      <Box sx={[{ display: "flex", flexDirection: "column" }, ...(Array.isArray(sx) ? sx : [sx])]}>
        {regions.map((r, i) => <RegionAccordion key={r.key ?? i} region={r} list={list} />)}
      </Box>
    );
  }
  return (
    <Box component="nav" sx={[{ display: "grid", gridTemplateColumns: gridColumns(Math.max(1, regions.length), 140, 24), gap: "24px", p: "24px", boxSizing: "border-box", background: v["background-surface"] }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {regions.map((r, i) => (
        <Box key={r.key ?? i} sx={{ display: "flex", flexDirection: "column", gap: "12px", minWidth: 0 }}>
          {r.image && <Box component="img" src={r.image} alt="" aria-hidden loading="lazy" sx={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "8px", display: "block" }} />}
          {[{ title: r.title, links: r.links ?? [] }, ...(r.groups ?? [])].map((g, gi) => (
            <Box key={gi} sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <Typography component="h3" sx={{ m: 0, ...tx(16, 24), fontWeight: 600, color: v["text-primary"] }}>{g.title}</Typography>
              {list(g.links)}
            </Box>
          ))}
        </Box>
      ))}
    </Box>
  );
};

const RegionAccordion = ({ region, list }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const [open, setOpen] = useState(false);
  const id = useId();
  const groups = [{ title: null, links: region.links ?? [] }, ...(region.groups ?? [])];
  return (
    <Box sx={{ borderBottom: `1px solid ${v["border-subtle"]}` }}>
      <Box component="button" type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}
        sx={{ all: "unset", cursor: "pointer", boxSizing: "border-box", width: "100%", minHeight: 48, px: "16px", display: "flex", alignItems: "center", justifyContent: "space-between", ...tx(16, 24), fontWeight: 600, color: v["text-primary"], ...focus(v) }}>
        {region.title}
        <ExpandMore aria-hidden sx={{ transition: "transform 150ms", transform: open ? "rotate(180deg)" : "none" }} />
      </Box>
      {open && (
        <Box id={id} sx={{ px: "16px", pb: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
          {groups.map((g, i) => (
            <Box key={i} sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {g.title && <Typography sx={{ ...tx(14, 20), fontWeight: 600, color: v["text-secondary"] }}>{g.title}</Typography>}
              {list(g.links)}
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

/**
 * @deprecated Desde la 1.29.0 el header lleva el Autocomplete de destinos
 * (`AAHeader destinationSearch`). Se mantiene para no romper proyectos.
 */
export const AADestinationsMenuButton = ({ regions = [], label, linkComponent }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Box component="button" type="button" ref={ref} aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((o) => !o)}
        sx={{ all: "unset", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "4px", minHeight: 40, px: "8px", borderRadius: "8px", ...tx(16, 24), color: v["text-secondary"], "&:hover": { color: v["text-primary"] }, ...focus(v) }}>
        {label ?? t(STR.destinations)}
        <ExpandMore aria-hidden sx={{ fontSize: 20, transition: "transform 150ms", transform: open ? "rotate(180deg)" : "none" }} />
      </Box>
      <Popover open={open} anchorEl={ref.current} onClose={() => setOpen(false)} anchorOrigin={{ vertical: "bottom", horizontal: "left" }} marginThreshold={0}
        slotProps={{ paper: { sx: { width: "100vw", maxWidth: "100vw", left: "0 !important", borderRadius: 0, boxShadow: "0 4px 12px rgba(0,0,0,0.12)" } } }}>
        <AADestinationsMenu regions={regions} linkComponent={linkComponent} sx={{ maxWidth: 1200, mx: "auto" }} />
      </Popover>
    </>
  );
};

// Sort Control: "Ordenar por: Recomendados". Desktop: label 16/24 + botón
// Secondary Medium con swap_vert y la opción elegida, que abre un menú
// (AAContextMenu con AAMenuOption en un Popover). Mobile ("sheet"): un
// AADrawer desde abajo con "Ordenar" y las opciones como radios.
// options: [{ value, label }].
export const AASortControl = ({ options = [], value, onChange, variant = "menu", open: openProp, onClose, label }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const ref = useRef(null);
  const [openInner, setOpenInner] = useState(false);
  const current = options.find((o) => o.value === value) ?? options[0];
  const pick = (val) => { onChange?.(val); setOpenInner(false); onClose?.(); };
  if (variant === "sheet") {
    return (
      <AADrawer open={Boolean(openProp)} onClose={onClose} anchor="bottom" breakpoint="mobile" title={t(STR.sort)}>
        <RadioGroup value={current?.value ?? ""} onChange={(e) => pick(e.target.value)} aria-label={t(STR.sort)}>
          {options.map((o) => <FormControlLabel key={o.value} value={o.value} control={<Radio />} label={o.label} sx={{ m: 0, minHeight: 48, "& .MuiFormControlLabel-label": { ...tx(16, 24) } }} />)}
        </RadioGroup>
      </AADrawer>
    );
  }
  return (
    <Box sx={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
      <Typography component="span" sx={{ ...tx(16, 24), color: v["text-primary"] }}>{label ?? t(STR.sortBy)}</Typography>
      <Button ref={ref} variant="secondary" color="primary" size="medium" startIcon={<SwapVert />} aria-haspopup="menu" aria-expanded={openInner} onClick={() => setOpenInner(true)}>
        {current?.label}
      </Button>
      <Popover open={openInner} anchorEl={ref.current} onClose={() => setOpenInner(false)} anchorOrigin={{ vertical: "bottom", horizontal: "right" }} transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{ paper: { sx: { mt: "4px", borderRadius: "8px", background: "transparent", boxShadow: "none" } } }}>
        {/* autoFocus del menú (no del DOM): al abrirlo, el foco va al primer
            ítem, como pide el patrón ARIA de menú. */}
        {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
        <AAContextMenu autoFocus onClose={() => setOpenInner(false)} aria-label={t(STR.sort)} width={220}>
          {options.map((o) => (
            <AAMenuOption key={o.value} label={o.label} icon={null} withRadio checked={o.value === current?.value} onClick={() => pick(o.value)} />
          ))}
        </AAContextMenu>
      </Popover>
    </Box>
  );
};

