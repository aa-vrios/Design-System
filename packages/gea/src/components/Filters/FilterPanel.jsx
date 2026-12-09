import React, { useId } from "react";
import { Box, Button, Checkbox, FormControlLabel, Switch, Typography } from "@mui/material";
import { TuneOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { AAQuantityStepper } from "../QuantityStepper/QuantityStepper";
import { AASlider } from "../Slider/Slider";
import { AATextField } from "../TextField/TextField";
import { AADrawer } from "../Drawer/Drawer";

export const STR = {
  title: { es: "Filtros", en: "Filters" },
  apply: { es: (n) => (n === undefined ? "Aplicar" : `Aplicar (${n})`), en: (n) => (n === undefined ? "Apply" : `Apply (${n})`) },
  clear: { es: "Borrar filtros", en: "Clear filters" },
  min: { es: "Mínimo", en: "Minimum" },
  max: { es: "Máximo", en: "Maximum" },
  popular: { es: "Filtros populares", en: "Popular filters" },
};

// Filter Panel (1.28.8, auditoría de alquilerargentina.com): los filtros de
// la búsqueda.
//   Desktop ("card"): card de 328 con borde 1px border-default, radius 16;
//   título "Filtros" (Title/Medium) y secciones separadas por divisores
//   border-subtle (padding 16). Pie fijo (sticky) con Aplicar (N) (Primary
//   Medium) y Borrar filtros (Link).
//   Mobile ("sheet"): el mismo contenido en un AADrawer a pantalla completa
//   (anchor left) con el pie fijo.
// Las secciones son componentes sueltos que van como children:
//   AAFilterHighlight: fila destacada con ícono y switch (fondo
//   background-soft-default-primary, borde brand-primary, radius 8), ej.
//   "Filtros populares".
//   AAFilterSection: título 16/24 SemiBold + contenido.
//   AAFilterCheckboxGroup: lista de checkboxes (options [{value, label,
//   count}]; value = array).
//   AAFilterCounter: fila "Baños — 0 +" (AAQuantityStepper Small).
//   AAFilterToggle: fila con label y Switch (ej. "Ofertas").
//   AAPriceRangeFilter: Mínimo / Máximo (AATextField Small) + AASlider de
//   rango; `format` para mostrar los montos.
export const AAFilterPanel = ({
  variant = "card",
  open = false,
  onClose,
  title,
  children,
  onApply,
  onClear,
  resultCount,
  applyLabel,
  clearLabel,
  width = 328,
  sx,
}) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const titleId = useId();
  const footer = (
    <Box sx={{ display: "flex", alignItems: "center", gap: "16px", justifyContent: "space-between" }}>
      <Button variant="contained" color="primary" size="medium" onClick={onApply} sx={{ flex: variant === "sheet" ? 1 : undefined }}>
        {applyLabel ?? t(STR.apply)(resultCount)}
      </Button>
      {onClear && <Button variant="link" size="medium" onClick={onClear}>{clearLabel ?? t(STR.clear)}</Button>}
    </Box>
  );
  const body = <Box sx={{ display: "flex", flexDirection: "column" }}>{children}</Box>;
  if (variant === "sheet") {
    return <AADrawer open={open} onClose={onClose} anchor="left" breakpoint="mobile" width="100%" title={title ?? t(STR.title)} footer={footer}>{body}</AADrawer>;
  }
  return (
    <Box component="section" aria-labelledby={titleId}
      sx={[{ width, maxWidth: "100%", boxSizing: "border-box", border: `1px solid ${v["border-default"]}`, borderRadius: "16px", background: v["background-surface"], display: "flex", flexDirection: "column" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Typography id={titleId} component="h2" sx={{ m: 0, p: "24px 16px 8px", ...tx(20, 28), fontWeight: 600, color: v["text-primary"] }}>{title ?? t(STR.title)}</Typography>
      <Box sx={{ px: "16px" }}>{body}</Box>
      <Box sx={{ position: "sticky", bottom: 0, background: v["background-surface"], borderTop: `1px solid ${v["border-subtle"]}`, p: "16px", borderRadius: "0 0 16px 16px" }}>{footer}</Box>
    </Box>
  );
};

// Divisor entre secciones: cualquier sección (o toggle) después de otra.
const sectionSx = (v) => ({ py: "16px", "[data-filter-section] + &": { borderTop: `1px solid ${v["border-subtle"]}` } });

export const AAFilterSection = ({ title, children, sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const id = useId();
  return (
    <Box role="group" aria-labelledby={title ? id : undefined} data-filter-section sx={[{ ...sectionSx(v), display: "flex", flexDirection: "column", gap: "8px" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {title && <Typography id={id} component="h3" sx={{ m: 0, ...tx(16, 24), fontWeight: 600, color: v["text-primary"] }}>{title}</Typography>}
      {children}
    </Box>
  );
};

export const AAFilterHighlight = ({ icon: Icon = TuneOutlined, label, checked = false, onChange, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  return (
    <Box sx={[{ my: "8px" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <FormControlLabel labelPlacement="start" control={<Switch checked={checked} onChange={(e) => onChange?.(e.target.checked)} />}
        label={<Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: "8px" }}><Icon aria-hidden sx={{ fontSize: 20, color: v["icon-action-primary"] }} />{label ?? t(STR.popular)}</Box>}
        sx={{ m: 0, width: "100%", boxSizing: "border-box", justifyContent: "space-between", p: "12px 12px 12px 16px", borderRadius: "8px", border: `1px solid ${v["brand-primary"]}`, background: v["background-soft-default-primary"], "& .MuiFormControlLabel-label": { ...tx(16, 24), fontWeight: 600, color: v["text-primary"] } }} />
    </Box>
  );
};

export const AAFilterCheckboxGroup = ({ options = [], value = [], onChange }) => {
  const v = tokens.v;
  const tx = useTextSize();
  const toggle = (val, on) => onChange?.(on ? [...value, val] : value.filter((x) => x !== val));
  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      {options.map((o) => (
        <FormControlLabel key={o.value} control={<Checkbox checked={value.includes(o.value)} onChange={(e) => toggle(o.value, e.target.checked)} disabled={o.disabled} />}
          label={<Box component="span" sx={{ display: "inline-flex", gap: "4px" }}>{o.label}{o.count !== undefined && <Box component="span" sx={{ color: v["text-tertiary"] }}>({o.count})</Box>}</Box>}
          sx={{ m: 0, ml: "-8px", minHeight: 40, "& .MuiFormControlLabel-label": { ...tx(16, 24), color: v["text-primary"] } }} />
      ))}
    </Box>
  );
};

export const AAFilterCounter = ({ label, value, defaultValue = 0, onChange, min = 0, max = 10 }) => {
  const v = tokens.v;
  const tx = useTextSize();
  return (
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", minHeight: 40 }}>
      <Typography sx={{ ...tx(16, 24), color: v["text-primary"] }}>{label}</Typography>
      <AAQuantityStepper size="small" value={value} defaultValue={defaultValue} onChange={onChange} min={min} max={max} label={label} />
    </Box>
  );
};

export const AAFilterToggle = ({ label, checked = false, onChange, sx }) => {
  const v = tokens.v;
  const tx = useTextSize();
  return (
    <Box data-filter-section sx={[{ ...sectionSx(v) }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <FormControlLabel labelPlacement="start" control={<Switch checked={checked} onChange={(e) => onChange?.(e.target.checked)} />} label={label}
        sx={{ m: 0, width: "100%", justifyContent: "space-between", "& .MuiFormControlLabel-label": { ...tx(16, 24), fontWeight: 600, color: v["text-primary"] } }} />
    </Box>
  );
};

export const AAPriceRangeFilter = ({ min = 0, max = 100, step = 1, value, onChange, format = (n) => String(n), minLabel, maxLabel, ariaLabel }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const val = value ?? [min, max];
  const parse = (s) => Number(String(s).replace(/[^\d]/g, "")) || 0;
  const set = (lo, hi) => onChange?.([Math.max(min, Math.min(lo, hi)), Math.min(max, Math.max(lo, hi))]);
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
        <AATextField size="medium" width="100%" label={minLabel ?? t(STR.min)} placeholder={minLabel ?? t(STR.min)} value={format(val[0])} onValueChange={(s) => set(parse(s), val[1])} />
        <AATextField size="medium" width="100%" label={maxLabel ?? t(STR.max)} placeholder={maxLabel ?? t(STR.max)} value={format(val[1])} onValueChange={(s) => set(val[0], parse(s))} />
      </Box>
      <Box sx={{ px: "8px" }}>
        <AASlider layout="center" min={min} max={max} step={step} value={val} onChange={(n) => onChange?.(n)} getAriaLabel={(i) => (i === 0 ? t(STR.min) : t(STR.max))} ariaLabel={ariaLabel} valueText={format} width="100%" />
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", ...tx(14, 20), color: v["text-secondary"] }}>
        <span>{format(min)}</span><span>{format(max)}</span>
      </Box>
    </Box>
  );
};
