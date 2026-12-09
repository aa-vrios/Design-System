import React, { useId } from "react";
import { Box, Dialog, Typography, useMediaQuery } from "@mui/material";
import { PhotoLibraryOutlined, ShareOutlined, FavoriteBorder, Favorite, Close } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { AAIconButton } from "../IconButton/IconButton";
import { slots } from "../../lib/muiCompat";

export const STR = {
  gallery: { es: "Ver galería", en: "View gallery" },
  galleryTitle: { es: "Galería", en: "Gallery" },
  share: { es: "Compartir", en: "Share" },
  favorite: { es: "Guardar en favoritos", en: "Save to favorites" },
  favorited: { es: "Quitar de favoritos", en: "Remove from favorites" },
  close: { es: "Cerrar", en: "Close" },
  counter: { es: (i, n) => `Foto ${i} de ${n}`, en: (i, n) => `Photo ${i} of ${n}` },
};

const overlayBtn = (v) => ({
  display: "inline-flex", alignItems: "center", gap: "8px", p: "6px 12px", borderRadius: "8px", border: "none", cursor: "pointer",
  background: v["background-scrim"], color: v["text-inverse"], fontFamily: "inherit", fontSize: 14, lineHeight: "20px",
  "&:hover": { background: v["bg-transparent-dark-tertiary"] }, "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "2px" },
});

// Listing Gallery (1.28.8, auditoría de alquilerargentina.com): la foto de
// portada de la ficha.
//   Desktop: foto a lo ancho (alto 475, `height`), radius 16, con el botón
//   "Ver galería" (ícono + texto, fondo oscuro al 64 %) abajo a la derecha.
//   Mobile: foto de borde a borde (alto 250, sin radius), contador "1/24"
//   abajo a la derecha y Compartir / Favorito (Icon Button sobre blanco)
//   arriba a la derecha. Toda la foto abre la galería (`onOpen`).
export const AAListingGallery = ({
  photos = [],
  breakpoint = "desktop",
  height,
  onOpen,
  onShare,
  favorite,
  onFavoriteChange,
  galleryLabel,
  sx,
}) => {
  const v = tokens.v;
  const { t } = useLocale();
  const mobile = breakpoint === "mobile";
  const cover = photos[0];
  return (
    <Box sx={[{ position: "relative", width: "100%", height: height ?? (mobile ? 250 : 475), borderRadius: mobile ? 0 : "16px", overflow: "hidden", background: v["background-subtle"] }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {cover && (
        <Box component="button" type="button" onClick={onOpen} aria-label={`${galleryLabel ?? t(STR.gallery)} (${photos.length})`}
          sx={{ all: "unset", cursor: "pointer", display: "block", width: "100%", height: "100%", "&:focus-visible": { outline: `3px solid ${v["border-focus"]}`, outlineOffset: "-3px" } }}>
          <Box component="img" src={cover.src} srcSet={cover.srcSet} sizes={cover.sizes ?? "(min-width: 900px) 1200px, 100vw"} alt={cover.alt ?? ""} sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </Box>
      )}
      {mobile ? (
        <>
          <Box sx={{ position: "absolute", top: 16, right: 16, display: "flex", gap: "8px" }}>
            {onShare && <WhiteIcon icon={ShareOutlined} label={t(STR.share)} onClick={onShare} />}
            {onFavoriteChange && <WhiteIcon icon={favorite ? Favorite : FavoriteBorder} label={t(STR[favorite ? "favorited" : "favorite"])} pressed={favorite} onClick={() => onFavoriteChange(!favorite)} />}
          </Box>
          {photos.length > 0 && (
            <Box aria-hidden sx={{ position: "absolute", right: 16, bottom: 16, px: "8px", borderRadius: "8px", background: v["background-scrim"], color: v["text-inverse"], fontSize: 14, lineHeight: "24px" }}>
              1 / {photos.length}
            </Box>
          )}
        </>
      ) : (
        <Box component="button" type="button" onClick={onOpen} sx={{ ...overlayBtn(v), position: "absolute", right: 16, bottom: 16 }}>
          <PhotoLibraryOutlined aria-hidden sx={{ fontSize: 20 }} />{galleryLabel ?? t(STR.gallery)}
        </Box>
      )}
    </Box>
  );
};

const WhiteIcon = ({ icon: Icon, label, onClick, pressed }) => {
  const v = tokens.v;
  return (
    <Box component="button" type="button" aria-label={label} aria-pressed={pressed} onClick={onClick}
      sx={{ all: "unset", cursor: "pointer", width: 36, height: 36, borderRadius: "8px", background: v["background-surface"], display: "inline-flex", alignItems: "center", justifyContent: "center", color: pressed ? v["icon-error"] : v["icon-primary"], "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "2px" } }}>
      <Icon aria-hidden sx={{ fontSize: 22 }} />
    </Box>
  );
};

// Gallery Modal: la galería completa. Las fotos van agrupadas (`groups`:
// [{ title: "Tipología 1", photos: [...] }]) o en una sola lista
// (`photos`). Grilla de 2 columnas (1 en mobile), la primera de cada grupo a
// lo ancho, gap 8, radius 8. Desktop: diálogo de 960 con scroll propio;
// mobile: pantalla completa. Título "Galería" (Title/Medium) y cerrar.
export const AAGalleryModal = ({ open = false, onClose, title, groups, photos = [], breakpoint = "auto" }) => {
  const v = tokens.v;
  const { t } = useLocale();
  const tx = useTextSize();
  const narrow = useMediaQuery("(max-width:599px)", { noSsr: true });
  const mobile = breakpoint === "mobile" || (breakpoint === "auto" && narrow);
  const titleId = useId();
  const list = groups ?? [{ title: null, photos }];
  return (
    <Dialog open={open} onClose={onClose} fullScreen={mobile} maxWidth={false} aria-labelledby={titleId}
      {...slots({ paper: { sx: { width: mobile ? "100%" : 960, maxWidth: "100%", borderRadius: mobile ? 0 : "16px", background: v["background-surface"] } } }, { paper: "PaperProps" })}>
      <Box sx={{ position: "sticky", top: 0, zIndex: 1, background: v["background-surface"], display: "flex", alignItems: "center", justifyContent: "space-between", p: "16px 24px", borderBottom: `1px solid ${v["border-subtle"]}` }}>
        <Typography id={titleId} component="h2" sx={{ m: 0, ...tx(20, 28), fontWeight: 600, color: v["text-primary"] }}>{title ?? t(STR.galleryTitle)}</Typography>
        <AAIconButton variant="ghost" size="medium" icon={Close} aria-label={t(STR.close)} onClick={onClose} />
      </Box>
      <Box sx={{ p: mobile ? "16px" : "24px", display: "flex", flexDirection: "column", gap: "32px" }}>
        {list.map((g, gi) => (
          <Box component="section" key={g.key ?? gi} aria-label={g.title ?? undefined} sx={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {g.title && <Typography component="h3" sx={{ m: 0, ...tx(16, 24), fontWeight: 600, color: v["text-primary"] }}>{g.title}</Typography>}
            <Box sx={{ display: "grid", gridTemplateColumns: mobile ? "1fr" : "1fr 1fr", gap: "8px" }}>
              {g.photos.map((p, i) => (
                <Box key={p.src + i} component="img" src={p.src} srcSet={p.srcSet} sizes={p.sizes ?? "(min-width: 600px) 50vw, 100vw"} alt={p.alt ?? ""} loading="lazy"
                  sx={{ width: "100%", aspectRatio: i === 0 && !mobile ? "16 / 7" : "4 / 3", gridColumn: i === 0 && !mobile ? "1 / -1" : undefined, objectFit: "cover", borderRadius: "8px", display: "block" }} />
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Dialog>
  );
};
