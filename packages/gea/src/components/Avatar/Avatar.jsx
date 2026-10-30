import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import { PersonOutlineOutlined, Verified } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";
import photoAndrea from "../../assets/avatars/andrea.png";
import photoCaroline from "../../assets/avatars/caroline.png";
import photoDaisy from "../../assets/avatars/daisy.png";
import photoJane from "../../assets/avatars/jane.png";
import photoJim from "../../assets/avatars/jim.png";
import photoJohn from "../../assets/avatars/john.png";
import photoLiu from "../../assets/avatars/liu.png";
import photoMark from "../../assets/avatars/mark.png";

// Type=Image — 3er tipo real (nodo 11:409, verificado vía API), faltaba
// por completo. Usa el sub-componente "Avatar Photos" (nodo 715:612, 8
// fotos con nombre real: Andrea/Caroline/Daisy/Jane/Jim/John/Liu/Mark),
// exportadas vía la API de imágenes de Figma y guardadas como assets del
// proyecto — no un placeholder inventado.
export const PHOTOS = {
  Andrea: photoAndrea, Caroline: photoCaroline, Daisy: photoDaisy, Jane: photoJane,
  Jim: photoJim, John: photoJohn, Liu: photoLiu, Mark: photoMark,
};
export const PHOTO_NAMES = Object.keys(PHOTOS);

export const STR = {
  model1: { es: "Model 1 — 2 líneas, badge sobre el avatar", en: "Model 1 — 2 lines, badge over the avatar" },
  model2: { es: "Model 2 — 1 línea, badge al lado del nombre", en: "Model 2 — 1 line, badge next to the name" },
  owner: { es: "Propietaria · Córdoba", en: "Owner · Córdoba" },
  guestSince: { es: "Huésped desde 2024", en: "Guest since 2024" },
  host: { es: "Anfitriona", en: "Host" },
  activeListings: { es: "2 alojamientos activos", en: "2 active listings" },
  // "Avatar (icono)"/"Initials" y "User Name" estaban en una mezcla fija de
  // español/inglés sin pasar por acá — encontrado auditando por qué el
  // toggle de idioma no cambiaba todo el texto de esta página.
  avatarIconType: { es: "Avatar (ícono)", en: "Avatar (icon)" },
  initialsType: { es: "Iniciales", en: "Initials" },
  imageType: { es: "Foto", en: "Photo" },
  userName: { es: "Nombre de Usuario", en: "User Name" },
};

/*
 * Avatar — réplica del Figma (página "Avatar"):
 * círculo con bg brand-subtle #d9eff2 y contenido en brand-primary #5faab0.
 * Tokens (reconciliados contra el archivo de Semantic Tokens — measurements
 * — avatar-sm/md/lg, avatar-icon-*, avatar-font-size-*): avatar-sm 32 /
 * avatar-md 40 / avatar-lg 48; ícono 18 / 20 / 24 (antes 16/20/24, small
 * estaba mal); iniciales en 14 / 16 / 18 (antes 12/13/14, los 3 tamaños
 * estaban mal), Plus Jakarta Sans. Tipos: Avatar (icono de persona) | Initials.
 */
// Master 11:409 (2026-10-15, regla "manda el master"): íconos 16/20/24 e
// iniciales 12/16 · 13/18 · 14/20 Regular (las variables avatar-font-size
// 14/16/18 e icon 18/20/24 no coinciden con lo dibujado).
export const SIZES = {
  small:  { outer: 32, icon: 16, font: 12, lh: 16, ls: 0.3 },
  medium: { outer: 40, icon: 20, font: 13, lh: 18, ls: 0.2 },
  large:  { outer: 48, icon: 24, font: 14, lh: 20, ls: 0.2 },
};

export function AAAvatar({ size = "medium", type = "avatar", initials = "MM", photo = "Andrea" }) {
  const s = SIZES[size] || SIZES.medium;
  if (type === "image") {
    return (
      <Box
        component="img"
        src={PHOTOS[photo] || PHOTOS.Andrea}
        alt={photo}
        sx={{ width: s.outer, height: s.outer, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }}
      />
    );
  }
  return (
    <Box
      sx={{
        width: s.outer,
        height: s.outer,
        // "50%" en vez de 999: un número plano en sx se multiplica por
        // theme.shape.borderRadius (mismo bug ya visto en Autocomplete/
        // Badge) — acá no se notaba porque 999×4=3996px sigue siendo un
        // círculo perfecto, pero es un valor de layout roto igual.
        borderRadius: "50%",
        backgroundColor: tokens.tint.bg,
        color: tokens.v["button-outline-text"],
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontWeight: 400,
        fontSize: s.font,
        lineHeight: `${s.lh}px`,
        letterSpacing: `${s.ls}px`,
        flexShrink: 0,
      }}
    >
      {type === "initials" ? initials : <PersonOutlineOutlined sx={{ fontSize: s.icon }} />}
    </Box>
  );
}

// Avatar List Item — nodo 22:1152 del Figma, verificado vía API (16
// variantes: Layout Model1/Model2 × Size XS/S/M/L × Text Weight Regular/
// SemiBold). Dos layouts reales, NO uno solo con badge opcional:
//   Model 1 ("stacked"): 2 líneas (nombre + texto de soporte), el badge de
//     verificado (si lo hay) se superpone sobre el propio avatar, pegado a
//     su esquina inferior derecha (right:0, bottom:0 exactos, sin offset).
//   Model 2 ("inline"): 1 sola línea (nombre), el badge va al lado del
//     nombre con 4px de gap constante — no hay texto de soporte en este
//     layout en el archivo real.
// El avatar en XS y Small mide lo MISMO (32px) — solo el texto se achica un
// escalón más en XS; Medium/Large sí escalan el avatar (40/48).
export const LIST_SIZES = {
  extraSmall: { avatarSize: "small",  name: 14, nameLh: 20, sub: 8,  subLh: 12, subWeight: 300, badgeStacked: 12, badgeInline: 16, gapStacked: 8, gapInline: 4 },
  small:      { avatarSize: "small",  name: 16, nameLh: 24, sub: 10, subLh: 14, badgeStacked: 12, badgeInline: 16, gapStacked: 8, gapInline: 4 },
  medium:     { avatarSize: "medium", name: 18, nameLh: 24, sub: 11, subLh: 16, badgeStacked: 16, badgeInline: 20, gapStacked: 8, gapInline: 8 },
  large:      { avatarSize: "large",  name: 20, nameLh: 28, sub: 12, subLh: 16, badgeStacked: 20, badgeInline: 24, gapStacked: 8, gapInline: 8 },
};
export const AVATAR_PX = { small: 32, medium: 40, large: 48 };

// Badge de verificado: contra el render de Figma es una insignia dentada
// (rosette) azul con el check recortado en blanco adentro — un solo ícono,
// no un círculo blanco + check separado (así lo tenía yo antes, mal leído
// de la data JSON). Coincide con el ícono `Verified` de MUI. Oculto por
// defecto, opt-in vía `verified`, igual que el resto de slots del DS.
// Se ve mal en Model 1 (badge sobre el avatar) sin esto: muestreando el
// render real de Figma en el borde del badge aparece un anillo blanco entre
// el teal del avatar y el azul del badge — sin ese respiro el ícono se ve
// pegado/comiéndose las iniciales de atrás en vez de "flotar" sobre ellas.
export const VerifiedBadge = ({ size }) => (
  <Box
    sx={{
      width: size, height: size, borderRadius: "50%", background: tokens.background.surface,
      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
    }}
  >
    <Verified sx={{ fontSize: size - 2, color: tokens.info.main }} />
  </Box>
);

export function AAAvatarListItem({
  name = "User Name",
  supportingText,
  initials,
  photo,
  size = "small",
  layout = "stacked",
  verified = false,
  weight = "regular",
  // "Has Avatar" del master (22:1152): permite el ítem solo con texto.
  hasAvatar = true,
}) {
  const s = LIST_SIZES[size] || LIST_SIZES.small;
  const avatarPx = AVATAR_PX[s.avatarSize];
  const fw = weight === "semibold" ? 600 : 400;
  const autoInitials = name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  // alignItems como prop bare de Stack no aplica (bug recurrente de MUI
  // Stack en este DS) — sin esto el avatar quedaba "normal" (stretch) en
  // vez de centrado contra el nombre/ícono de verificación.
  return (
    <Stack direction="row" sx={{ alignItems: "center", gap: `${layout === "stacked" ? s.gapStacked : s.gapInline}px` }}>
      {hasAvatar && (
        <Box sx={{ position: "relative", width: avatarPx, height: avatarPx, flexShrink: 0 }}>
          {photo
            ? <AAAvatar size={s.avatarSize} type="image" photo={photo} />
            : <AAAvatar size={s.avatarSize} type="initials" initials={initials || autoInitials} />}
          {layout === "stacked" && verified && (
            <Box sx={{ position: "absolute", right: 0, bottom: 0 }}>
              <VerifiedBadge size={s.badgeStacked} />
            </Box>
          )}
        </Box>
      )}
      {layout === "stacked" ? (
        <Box sx={{ minWidth: 0 }}>
          <Stack direction="row" sx={{ alignItems: "center", gap: "4px" }}>
            <Typography sx={{ fontSize: s.name, lineHeight: `${s.nameLh}px`, fontWeight: fw, color: tokens.text.primary }}>
              {name}
            </Typography>
            {/* Sin avatar, el badge de verificado no tiene dónde apoyarse:
                pasa al lado del nombre, como en el layout inline. */}
            {!hasAvatar && verified && <VerifiedBadge size={s.badgeInline} />}
          </Stack>
          {supportingText && (
            <Typography sx={{ fontSize: s.sub, lineHeight: `${s.subLh}px`, fontWeight: s.subWeight ?? 400, color: tokens.text.tertiary }}>
              {supportingText}
            </Typography>
          )}
        </Box>
      ) : (
        <Stack direction="row" sx={{ alignItems: "center", gap: "4px", minWidth: 0 }}>
          <Typography sx={{ fontSize: s.name, lineHeight: `${s.nameLh}px`, fontWeight: fw, color: tokens.text.primary }}>
            {name}
          </Typography>
          {verified && <VerifiedBadge size={s.badgeInline} />}
        </Stack>
      )}
    </Stack>
  );
}
