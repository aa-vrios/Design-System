import React, { useId, useState } from "react";
import { Box, Button, Dialog, Typography, useMediaQuery } from "@mui/material";
import { Close } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { AAIconButton } from "../IconButton/IconButton";
import { gridColumns } from "../../lib/layout";
import { slots } from "../../lib/muiCompat";

export const STR = {
  title: { es: "Servicios que ofrece", en: "What this place offers" },
  modalTitle: { es: "¿Qué ofrece este alojamiento?", en: "What does this place offer?" },
  showAll: { es: "Mostrar todos", en: "Show all" },
  close: { es: "Cerrar", en: "Close" },
  unavailable: { es: "No disponible", en: "Not available" },
};

// Amenity Grid (1.28.8, auditoría de alquilerargentina.com): "Servicios
// que ofrece" en la ficha. Grilla de 6 columnas (3 en mobile) con ícono 28
// icon-secondary y nombre 16/24 centrado; muestra `max` (6) y "Mostrar
// todos" (Link) abre el AAAmenitiesModal con todas las categorías.
// items: [{ key, label, icon }]. categories (para el modal): [{ title,
// icon, items: [{ label, detail, available }] }].
export const AAAmenityGrid = ({ title, items = [], max = 6, categories, breakpoint = "desktop", showAllLabel, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const [open, setOpen] = useState(false);
  const id = useId();
  const mobile = breakpoint === "mobile";
  const total = categories ? categories.reduce((n, c) => n + c.items.length, 0) : items.length;
  return (
    <Box component="section" aria-labelledby={title !== null ? id : undefined} sx={[{ display: "flex", flexDirection: "column", gap: "16px" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {title !== null && <Typography id={id} component="h2" sx={{ m: 0, ...tx(24, 32), fontWeight: 600, color: v["text-primary"] }}>{title ?? t(STR.title)}</Typography>}
      <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gridTemplateColumns: gridColumns(mobile ? 3 : 6, mobile ? 80 : 96, 16), gap: "16px" }}>
        {items.slice(0, max).map((it, i) => {
          const Icon = it.icon;
          return (
            <Box component="li" key={it.key ?? i} sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", textAlign: "center", ...tx(16, 24), color: v["text-primary"] }}>
              {Icon && <Icon aria-hidden sx={{ fontSize: 28, color: v["icon-secondary"] }} />}
              {it.label}
            </Box>
          );
        })}
      </Box>
      {(total > max || categories) && (
        <Button variant="link" size="medium" onClick={() => setOpen(true)} sx={{ alignSelf: "flex-start" }}>
          {showAllLabel ?? t(STR.showAll)}
        </Button>
      )}
      <AAAmenitiesModal open={open} onClose={() => setOpen(false)} categories={categories ?? [{ title: null, items: items.map((i) => ({ label: i.label })) }]} />
    </Box>
  );
};

// Amenities Modal: diálogo de 560 (pantalla completa en mobile) con las
// categorías: ícono 20 icon-action-primary + título 16/24 SemiBold, y la
// lista (14/20; `detail` después de un guion). Los no disponibles
// (`available: false`) van tachados en text-tertiary con "No disponible"
// para lectores de pantalla.
export const AAAmenitiesModal = ({ open = false, onClose, title, categories = [], breakpoint = "auto" }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const narrow = useMediaQuery("(max-width:599px)", { noSsr: true });
  const mobile = breakpoint === "mobile" || (breakpoint === "auto" && narrow);
  const id = useId();
  return (
    <Dialog open={open} onClose={onClose} fullScreen={mobile} aria-labelledby={id} scroll="paper"
      {...slots({ paper: { sx: { width: mobile ? "100%" : 560, maxWidth: "100%", borderRadius: mobile ? 0 : "16px" } } }, { paper: "PaperProps" })}>
      <Box sx={{ position: "sticky", top: 0, zIndex: 1, background: v["background-surface"], display: "flex", alignItems: "center", justifyContent: "space-between", p: "16px 24px", borderBottom: `1px solid ${v["border-subtle"]}` }}>
        <Typography id={id} component="h2" sx={{ m: 0, ...tx(20, 28), fontWeight: 600, color: v["text-primary"] }}>{title ?? t(STR.modalTitle)}</Typography>
        <AAIconButton variant="ghost" size="medium" icon={Close} aria-label={t(STR.close)} onClick={onClose} />
      </Box>
      <Box sx={{ position: "relative", p: "8px 24px 24px", overflowY: "auto" }}>
        {categories.map((c, ci) => {
          const Icon = c.icon;
          return (
            <Box component="section" key={c.key ?? ci} aria-label={c.title ?? undefined} sx={{ py: "16px", borderTop: ci ? `1px solid ${v["border-subtle"]}` : "none" }}>
              {c.title && (
                <Box sx={{ display: "flex", alignItems: "center", gap: "8px", mb: "8px" }}>
                  {Icon && <Icon aria-hidden sx={{ fontSize: 20, color: v["icon-action-primary"] }} />}
                  <Typography component="h3" sx={{ m: 0, ...tx(16, 24), fontWeight: 600, color: v["text-primary"] }}>{c.title}</Typography>
                </Box>
              )}
              <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                {c.items.map((it, i) => {
                  const off = it.available === false;
                  return (
                    <Box component="li" key={i} sx={{ ...tx(14, 20), color: v[off ? "text-tertiary" : "text-primary"], textDecoration: off ? "line-through" : "none" }}>
                      {it.label}{it.detail ? ` – ${it.detail}` : ""}
                      {off && <Box component="span" sx={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}> ({t(STR.unavailable)})</Box>}
                    </Box>
                  );
                })}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Dialog>
  );
};
