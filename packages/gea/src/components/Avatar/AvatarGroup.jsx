import React from "react";
import { Box } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { AAAvatar, SIZES } from "./Avatar";
import { useTextSize } from "../../lib/Density";

export const STR = {
  more: { es: (n) => `y ${n} más`, en: (n) => `and ${n} more` },
  group: { es: (n) => `${n} personas`, en: (n) => `${n} people` },
};

// Avatar Group (1.29.0, AvatarGroup de MUI): avatares superpuestos
// (cada uno encima del siguiente, como MUI; el "+N" queda abajo y centra su
// texto en la parte que se ve)
// con borde de 2px del color de la superficie y, si hay más que `max`, un
// último círculo "+N" (mismo tamaño, fondo background-subtle, texto
// text-secondary 12/16 SemiBold).
//   people: [{ name, initials?, photo? }], max (4), size (Avatar),
//   spacing: "medium" (solapa 25 %) | "small" (solapa 33 %), total (si la
//   cantidad real es mayor que people.length).
// Accesible: role="group" con "N personas"; cada avatar se lee con su
// nombre y el "+N" como "y N más".
export const AAAvatarGroup = ({ people = [], max = 4, size = "medium", spacing = "medium", total, ariaLabel, sx }) => {
  const { t } = useLocale();
  const tx = useTextSize();
  const v = tokens.v;
  const s = SIZES[size] || SIZES.medium;
  const count = total ?? people.length;
  const shown = count > max ? people.slice(0, max - 1) : people.slice(0, max);
  const extra = count - shown.length;
  const overlap = Math.round(s.outer * (spacing === "small" ? 0.33 : 0.25));
  const ring = { borderRadius: "50%", boxShadow: `0 0 0 2px ${v["background-surface"]}`, display: "flex" };
  return (
    <Box role="group" aria-label={ariaLabel ?? t(STR.group)(count)} sx={[{ display: "inline-flex", alignItems: "center", pl: `${overlap}px` }, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}>
      {shown.map((p, i) => (
        <Box key={i} role="img" aria-label={p.name} title={p.name} sx={{ ...ring, ml: `-${overlap}px`, zIndex: shown.length - i + 1 }}>
          <Box aria-hidden sx={{ display: "flex" }}>
            <AAAvatar size={size} type={p.photo ? "image" : "initials"} photo={p.photo} initials={p.initials ?? (p.name ?? "").split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase()} />
          </Box>
        </Box>
      ))}
      {extra > 0 && (
        <Box role="img" aria-label={t(STR.more)(extra)} sx={{ ...ring, ml: `-${overlap}px`, zIndex: 0, width: s.outer, height: s.outer, boxSizing: "border-box", pl: `${overlap}px`, alignItems: "center", justifyContent: "center", background: v["background-subtle"], color: v["text-secondary"], ...tx(12, 16), fontWeight: 600, fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
          <span aria-hidden="true">+{extra}</span>
        </Box>
      )}
    </Box>
  );
};
