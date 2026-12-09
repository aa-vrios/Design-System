import React from "react";
import { Box } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { AACountBadge } from "../Badge/CountBadge";
import { useTextSize } from "../../lib/Density";

export const STR = { nav: { es: "Navegación principal", en: "Main navigation" } };

// Bottom Navigation (1.29.0, BottomNavigation de MUI): barra fija
// al pie de la pantalla en mobile con 3 a 5 destinos principales.
//   items: [{ key, label, icon, activeIcon?, href?, badge? (número o true
//   para un punto), badgeLabel? }], value (key activa), onChange(key),
//   showLabels: "always" (default) | "selected" (Figma: Has Label del
//   ítem), linkComponent (Link del
//   router) y position: "fixed" | "static" (default, el layout decide).
//   Alto 64 + safe-area, fondo background-surface, borde superior
//   border-subtle. Ítem: ícono 24 (Outlined; Filled en el activo) y texto
//   12/16; activo: ícono e indicador de 32×4 arriba en brand-primary y
//   texto SemiBold en button-outline-text (brand-primary no llega a 4,5:1);
//   inactivo icon-secondary / text-secondary. Área táctil mínima 48.
// Accesible: <nav> con lista de enlaces (o botones) y aria-current="page"
// en el activo; el contador se lee con su badgeLabel.
export const AABottomNavigation = ({ items = [], value, onChange, showLabels = "always", linkComponent, position = "static", ariaLabel, sx }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  return (
    <Box component="nav" aria-label={ariaLabel ?? t(STR.nav)}
      sx={[{
        position, bottom: position === "fixed" ? 0 : undefined, left: 0, right: 0, zIndex: 1100,
        background: v["background-surface"], borderTop: `1px solid ${v["border-subtle"]}`,
        pb: "env(safe-area-inset-bottom)",
      }, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}>
      <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none", display: "flex", height: 64 }}>
        {items.map((it) => {
          const active = it.key === value;
          const Icon = active && it.activeIcon ? it.activeIcon : it.icon;
          const Comp = it.href ? linkComponent ?? "a" : "button";
          const linkProps = it.href ? (linkComponent ? { to: it.href, href: it.href } : { href: it.href }) : { type: "button" };
          const icon = Icon ? <Icon aria-hidden sx={{ fontSize: 24, color: active ? v["brand-primary"] : "inherit" }} /> : null;
          return (
            <Box component="li" key={it.key} sx={{ flex: 1, minWidth: 0, display: "flex" }}>
              <Box component={Comp} {...linkProps} aria-current={active ? "page" : undefined}
                onClick={() => onChange?.(it.key)}
                sx={{
                  position: "relative", flex: 1, minWidth: 48, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px",
                  border: 0, background: "transparent", cursor: "pointer", textDecoration: "none", px: "4px",
                  color: active ? v["button-outline-text"] : v["text-secondary"], fontFamily: '"Plus Jakarta Sans", sans-serif',
                  "&:hover": { background: v["button-ghost-hover"] },
                  "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "-2px" },
                  "&::before": active ? { content: '""', position: "absolute", top: 0, left: "50%", width: 32, height: 4, ml: "-16px", borderRadius: "0 0 4px 4px", background: v["brand-primary"] } : undefined,
                }}>
                {it.badge ? <AACountBadge dot={it.badge === true} count={it.badge === true ? 0 : it.badge} overlap="circular" label={it.badgeLabel}>{icon}</AACountBadge> : icon}
                {(showLabels === "always" || active) ? (
                  <Box component="span" sx={{ ...tx(12, 16), fontWeight: active ? 600 : 400, maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{it.label}</Box>
                ) : (
                  <Box component="span" sx={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>{it.label}</Box>
                )}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};
