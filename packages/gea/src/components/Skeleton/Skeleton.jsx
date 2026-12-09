import React from "react";
import { Box, keyframes } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";

export const STR = { loading: { es: "Cargando…", en: "Loading…" } };

const pulse = keyframes`0%{opacity:1}50%{opacity:.45}100%{opacity:1}`;
const wave = keyframes`0%{transform:translateX(-100%)}100%{transform:translateX(100%)}`;

// Skeleton (1.29.0, Skeleton de MUI): lugar reservado mientras carga
// el contenido, con la forma del contenido final para que no salte.
//   variant: "text" (alto de la línea, radio 4; `lines` para párrafos, la
//   última al 60 %) | "circular" | "rectangular" (radio 0) | "rounded"
//   (radio 8). width / height. animation: "pulse" (default) | "wave" |
//   false. Fondo background-subtle; la ola usa background-surface al 60 %.
//   Sin animación con prefers-reduced-motion.
// Accesible: decorativo (aria-hidden). El contenedor que carga debe llevar
// aria-busy; AASkeletonGroup lo hace y anuncia "Cargando…" una vez.
export const AASkeleton = ({ variant = "text", width, height, lines = 1, lineHeight = 20, animation = "pulse", sx }) => {
  const v = tokens.v;
  const one = (i, last) => (
    <Box key={i} aria-hidden data-skeleton
      sx={[{
        display: "block", position: "relative", overflow: "hidden", background: v["background-subtle"],
        width: variant === "text" && last && lines > 1 ? "60%" : width ?? (variant === "circular" ? 40 : "100%"),
        height: variant === "text" ? Math.round(lineHeight * 0.7) : height ?? (variant === "circular" ? width ?? 40 : 120),
        my: variant === "text" ? `${Math.round(lineHeight * 0.15)}px` : 0,
        borderRadius: { text: "4px", circular: "50%", rectangular: 0, rounded: "8px" }[variant],
        ...(animation === "pulse" ? { animation: `${pulse} 1.6s ease-in-out 0.4s infinite` } : {}),
        ...(animation === "wave" ? { "&::after": { content: '""', position: "absolute", inset: 0, background: `linear-gradient(90deg, transparent, ${v["background-surface"]}99, transparent)`, animation: `${wave} 1.6s linear 0.4s infinite` } } : {}),
        "@media (prefers-reduced-motion: reduce)": { animation: "none", "&::after": { animation: "none", display: "none" } },
      }, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]} />
  );
  if (variant === "text" && lines > 1) return <Box aria-hidden sx={{ width: width ?? "100%" }}>{Array.from({ length: lines }, (_, i) => one(i, i === lines - 1))}</Box>;
  return one(0, true);
};

export const AASkeletonGroup = ({ loading = true, label, children, sx }) => {
  const { t } = useLocale();
  return (
    <Box aria-busy={loading || undefined} sx={sx}>
      {loading && <Box component="span" role="status" sx={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" }}>{label ?? t(STR.loading)}</Box>}
      {children}
    </Box>
  );
};
