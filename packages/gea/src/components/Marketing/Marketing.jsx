import React, { useId } from "react";
import { Box, Radio } from "@mui/material";
import { CheckCircleOutlined, LocationOnOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AABadge } from "../Badge/Badge";
import { AACountUp } from "../Motion/Motion";
import { useTextSize } from "../../lib/Density";
import { slots } from "../../lib/muiCompat";

// Piezas de landing — página "Marketing" del Figma (2026-10-25), armadas a
// partir del flujo "Publicar" para que no se construyan desde cero en cada
// diseño. Todas usan variables y estilos del DS:
//   Check Item  (1359:15)  ícono check_circle 20 + Body/Medium/Regular.
//   Stat Card   (1360:18)  número + descripción, Card (apilado) o Inline.
//   Stat Group  (1360:63)  encabezado de zona + 3 Stat Card Inline.
//   Feature Card (1361:48) ícono / ícono en círculo / número + título + texto.
//   Plan Card   (1362:167) plan con qué incluye, botón y estado destacado.
//   Info Banner (1367:129) aviso destacado: medio, Badge, título y texto.
// Medidas (2026-10-26, atadas a variables en Figma): radio radius-xl 16 y
// padding padding-2xl 28 en todas las cards (en CSS, 28 menos el borde);
// Info Banner con gap-xl 24.
// Las sombras son los estilos Shadow/Card, Shadow/Card Raised, Shadow/Bar Top
// (barra fija superior) y Shadow/Bar Bottom (barra fija inferior) del Figma.

const V = tokens.v;
const font = "'Plus Jakarta Sans', sans-serif";
// Estilos de texto del Figma usados acá.
const TYPE = {
  h2: { fontSize: 32, lineHeight: "40px", fontWeight: 700 },
  h3: { fontSize: 28, lineHeight: "36px", fontWeight: 700 },
  h5: { fontSize: 20, lineHeight: "28px", fontWeight: 700 },
  h6: { fontSize: 18, lineHeight: "24px", fontWeight: 700 },
  bodyM: { fontSize: 14, lineHeight: "20px", fontWeight: 400, letterSpacing: "0.1px" },
  bodyMSemi: { fontSize: 14, lineHeight: "20px", fontWeight: 600, letterSpacing: "0.1px" },
  bodySSemi: { fontSize: 12, lineHeight: "18px", fontWeight: 600, letterSpacing: "0.2px" },
};
export const SHADOW = { card: "0 8px 24px rgba(20,20,20,0.10)", raised: "0 12px 40px rgba(20,20,20,0.18)", barTop: "0 4px 12px rgba(0,0,0,0.12)", barBottom: "0 -4px 12px rgba(0,0,0,0.12)" };
const T = ({ variant, color, sx, component = "span", id, children }) => {
  const tx = useTextSize(); // comfortable (1.28.7): texto mínimo 14/20.
  const ty = TYPE[variant] ?? {};
  const size = typeof ty.fontSize === "number" && ty.fontSize < 14 ? tx(ty.fontSize, parseFloat(ty.lineHeight)) : {};
  return <Box component={component} id={id} sx={{ display: "block", m: 0, fontFamily: font, ...ty, ...size, color, ...sx }}>{children}</Box>;
};
const outline = { background: V["background-default"], border: `1px solid ${V["border-subtle"]}` };

/** Ítem de lista con check. tone: "primary" | "secondary". */
export const AACheckItem = ({ children, tone = "primary", sx }) => (
  <Box component="li" sx={[{ display: "flex", alignItems: "flex-start", gap: "12px", listStyle: "none" }, ...(Array.isArray(sx) ? sx : [sx])]}>
    <CheckCircleOutlined aria-hidden sx={{ fontSize: 20, flexShrink: 0, color: V[tone === "secondary" ? "chip-secondary-outline-icon" : "icon-action-primary"] }} />
    <T variant="bodyM" color={V["text-primary"]}>{children}</T>
  </Box>
);

/** Lista de Check Items (ul semántica, gap 12). */
// gap: 12 por defecto (master 1359:15); la Plan Card compacta usa 8.
export const AACheckList = ({ items = [], tone, gap = 12, sx }) => (
  <Box component="ul" sx={[{ m: 0, p: 0, display: "flex", flexDirection: "column", gap: `${gap}px` }, ...(Array.isArray(sx) ? sx : [sx])]}>
    {items.map((it, i) => <AACheckItem key={i} tone={tone}>{it}</AACheckItem>)}
  </Box>
);

/** Dato destacado. layout: "card" | "inline"; size: "medium" (número H3 28, padding 24: grillas angostas) | "large" (número H2 32, padding 28). */
// animated: el número cuenta desde 0 al entrar en pantalla (AACountUp).
// align: "start" (default) | "center" (Figma: Align=Center; ej. grilla de
// "¿Por qué Alquiler Argentina?"). Centra también en vertical: si la card
// se estira (height 100% en una grilla de alto parejo) el contenido queda al
// medio, no arriba.
export const AAStatCard = ({ value, label, layout = "card", size = "medium", animated = false, align = "start", sx }) => {
  const center = align === "center";
  const shown = animated && (typeof value === "string" || typeof value === "number") ? <AACountUp value={value} /> : value;
  if (layout === "inline") return (
    <Box sx={[{ display: "flex", alignItems: "baseline", gap: "6px", flexWrap: "wrap", justifyContent: center ? "center" : "flex-start", alignContent: center ? "center" : "normal", textAlign: center ? "center" : "left" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <T variant={size === "large" ? "h5" : "h6"} color={V["button-outline-text"]}>{shown}</T>
      <T variant="bodyM" color={V["text-secondary"]}>{label}</T>
    </Box>
  );
  return (
    <Box sx={[{ ...outline, borderRadius: "16px", p: size === "large" ? "27px" : "23px", display: "flex", flexDirection: "column", gap: "8px", boxSizing: "border-box", alignItems: center ? "center" : "stretch", justifyContent: center ? "center" : "flex-start", textAlign: center ? "center" : "left" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <T variant={size === "large" ? "h2" : "h3"} color={V["button-outline-text"]}>{shown}</T>
      <T variant="bodyM" color={V["text-primary"]}>{label}</T>
    </Box>
  );
};

/** Grupo de datos de una zona. direction: "vertical" (tarjeta) | "horizontal" (tira con divisores). */
export const AAStatGroup = ({ header, stats = [], direction = "vertical", animated = false, align = "start", sx }) => {
  const horiz = direction === "horizontal";
  return (
    <Box sx={[{ ...outline, borderRadius: "16px", boxSizing: "border-box", display: "flex", flexDirection: horiz ? "row" : "column", alignItems: horiz ? "center" : "flex-start", gap: horiz ? "32px" : "10px", p: "27px", flexWrap: horiz ? "wrap" : "nowrap" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {header && (
        <Box sx={{ display: "flex", alignItems: "center", gap: horiz ? "4px" : "8px" }}>
          <LocationOnOutlined aria-hidden sx={{ fontSize: 20, color: V["icon-action-primary"] }} />
          <T variant="bodyMSemi" color={V["text-primary"]}>{header}</T>
        </Box>
      )}
      {stats.map((s, i) => (
        <React.Fragment key={i}>
          {horiz && <Box aria-hidden sx={{ width: "1px", height: 32, background: V["border-subtle"], flexShrink: 0 }} />}
          <AAStatCard layout="inline" size={horiz ? "large" : "medium"} value={s.value} label={s.label} animated={animated} align={align} />
        </React.Fragment>
      ))}
    </Box>
  );
};

/**
 * Tarjeta de beneficio o de paso.
 * type: "icon" | "iconCircle" | "step"; variant: "outline" | "elevated" | "onBrand";
 * layout: "vertical" | "horizontal" (solo step); tone: "primary" | "secondary" (círculo del ícono).
 */
export const AAFeatureCard = ({ type = "icon", variant = "outline", layout = "vertical", tone = "primary", icon: Icon = LocationOnOutlined, number = 1, title, description, sx }) => {
  const step = type === "step"; const horiz = step && layout === "horizontal"; const onBrand = variant === "onBrand";
  const bg = variant === "elevated" ? { background: V["background-surface"], boxShadow: SHADOW.card, border: "1px solid transparent" }
    : onBrand ? { background: V["bg-transparent-dark-primary"], border: "1px solid transparent" } : outline;
  const circle = (size, bgc, child) => <Box sx={{ width: size, height: size, borderRadius: "999px", background: bgc, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{child}</Box>;
  // Step: sobre fondo de marca (onBrand) el círculo es inverse-bg con número
  // inverse-brand-text; en Elevated y Outline (card clara) pasa a
  // chip-primary-filled-bg con número text-inverse (2026-10-27).
  const lead = step ? (onBrand
    ? circle(horiz ? 36 : 40, V["inverse-bg"], <T variant="bodyMSemi" color={V["inverse-brand-text"]}>{number}</T>)
    : circle(horiz ? 36 : 40, V["chip-primary-filled-bg"], <T variant="bodyMSemi" color={V["text-inverse"]}>{number}</T>))
    : type === "iconCircle" ? circle(64, V[`chip-${tone}-filled-soft-bg`], <Icon aria-hidden sx={{ fontSize: 32, color: V[`chip-${tone}-outline-icon`] }} />)
    : <Icon aria-hidden sx={{ fontSize: 32, color: V["icon-action-primary"] }} />;
  const ink = onBrand ? V["inverse-text"] : null;
  const text = (
    <Box sx={{ display: "flex", flexDirection: "column", gap: horiz ? "4px" : (step ? "12px" : "16px"), minWidth: 0, flex: 1 }}>
      <T component="h3" variant={horiz ? "bodyMSemi" : "h5"} color={ink ?? V["text-primary"]}>{title}</T>
      <T variant="bodyM" color={ink ?? V["text-secondary"]}>{description}</T>
    </Box>
  );
  return (
    <Box sx={[{ ...bg, borderRadius: "16px", boxSizing: "border-box", p: "27px", display: "flex", flexDirection: horiz ? "row" : "column", alignItems: "flex-start", gap: horiz ? "16px" : (step ? "12px" : "16px") }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {lead}{text}
    </Box>
  );
};

/**
 * Tarjeta de plan. featured: borde de marca y Badge "Recomendado".
 * variant: "outline" | "elevated"; items: textos de Check Item; action: nodo (ej. <Button>) opcional.
 */
// price (2026-10-29): { amount: "$86.000", period: "/año", note } debajo del
// nombre (Figma: Has Price). badgeIcon: ícono del Badge destacado.
// density="compact" (1.28.2, pedido de Gandalf: 3 planes en fila en
// pantallas de 720 de alto): padding 28 → 20, gap entre bloques 24 → 16,
// gap interno 16 → 12 y Check Items 12 → 8; el radio queda a 12 del borde.
// Los textos no cambian (el más chico sigue en 12/18).
const PLAN_DENSITY = {
  default: { pad: 28, gap: 24, inner: 16, list: 12, radio: 16 },
  compact: { pad: 20, gap: 16, inner: 12, list: 8, radio: 12 },
};
export const AAPlanCard = ({ density = "default", name, subtitle, price, includesLabel = "Incluye:", items = [], featured = false, badgeLabel = "Recomendado", badgeTone = "primary", badgeVariant = "primary", badgeIcon, variant = "outline", action, checkTone, selectable = false, checked = false, onChange, inputName, value, disabled = false, sx }) => {
  const elevated = variant === "elevated";
  const titleId = useId();
  // Selection (2026-10-26, master 1362:167): Unselected/Selected agregan un
  // Radio (Checkbox & Radio _ Base) arriba a la derecha, a 16 del borde.
  // Selected: fondo button-outline-hover + borde brand-primary de
  // border-width-md (2). Toda la tarjeta es el <label> del radio. Para
  // elegir uno entre varios, envolverlas en un contenedor role="radiogroup"
  // con aria-label y pasarles el mismo inputName.
  const selected = selectable && checked;
  const d = PLAN_DENSITY[density] ?? PLAN_DENSITY.default;
  // Borde dentro de los 28 (master 2026-10-29, stroke fuera del layout): todas
  // las variantes miden 411 y el contenido y el botón quedan a 28 del borde
  // exterior, así en una fila de planes los botones se alinean.
  const bw = featured || selected || elevated ? 2 : 1;
  const border = featured || selected ? `2px solid ${V["brand-primary"]}` : elevated ? "2px solid transparent" : `1px solid ${V["border-subtle"]}`;
  const background = selected ? V["button-outline-hover"] : elevated ? V["background-surface"] : V["background-default"];
  return (
    <Box
      component={selectable ? "label" : "div"}
      sx={[{
        position: "relative", boxSizing: "border-box", borderRadius: "16px", border, background,
        boxShadow: elevated ? (featured ? SHADOW.raised : SHADOW.card) : "none", p: `${d.pad - bw}px`,
        display: "flex", flexDirection: "column", gap: `${d.gap}px`,
        ...(selectable && {
          cursor: disabled ? "not-allowed" : "pointer",
          transition: "background-color var(--motion-duration-short, 100ms) var(--motion-easing-standard, ease), border-color var(--motion-duration-short, 100ms) var(--motion-easing-standard, ease)",
          "&:hover": disabled || selected ? {} : { background: V["button-outline-hover"] },
          "&:has(input:focus-visible)": { outline: `2px solid ${V["brand-primary"]}`, outlineOffset: "4px" },
        }),
      }, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      {featured && (
        <Box sx={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)" }}>
          <AABadge size="large" tone={badgeTone} variant={badgeVariant} icon={badgeIcon}>{badgeLabel}</AABadge>
        </Box>
      )}
      {selectable && (
        <Radio
          checked={checked}
          onChange={(e) => onChange?.(e.target.checked, e)}
          name={inputName}
          value={value}
          disabled={disabled}
          disableRipple
          {...slots({ input: { "aria-labelledby": titleId } }, { input: "inputProps" })}
          sx={{ position: "absolute", top: d.radio - bw, right: d.radio - bw, p: "10px", "&:hover": { background: "transparent" } }}
        />
      )}
      <Box sx={{ display: "flex", flexDirection: "column", gap: `${d.inner}px` }}>
        <T component="h3" variant="h5" color={V["text-primary"]} id={titleId} sx={selectable ? { pr: "40px" } : undefined}>{name}</T>
        {price && (
          <Box sx={{ display: "flex", alignItems: "baseline", gap: "4px", flexWrap: "wrap" }}>
            <T variant="h3" color={V["button-outline-text"]}>{price.amount}</T>
            {price.period && <T variant="bodyM" color={V["text-secondary"]}>{price.period}</T>}
            {price.note && <T variant="bodyM" color={V["text-secondary"]} sx={{ flexBasis: "100%" }}>{price.note}</T>}
          </Box>
        )}
        <T variant="bodyM" color={V["text-secondary"]}>{subtitle}</T>
        <Box aria-hidden sx={{ height: "1px", background: V["border-subtle"] }} />
        <T variant="bodySSemi" color={V["text-secondary"]}>{includesLabel}</T>
        <AACheckList items={items} tone={checkTone} gap={d.list} />
      </Box>
      {/* margin-top auto: con la card estirada (height 100% en una grilla) el
          botón queda siempre al pie, aunque las cards tengan distinta cantidad
          de ítems. Sin estirar no cambia nada. */}
      {action && <Box sx={{ mt: "auto", display: "flex", flexDirection: "column" }}>{action}</Box>}
    </Box>
  );
};

/**
 * Aviso destacado dentro de una sección (ej. un beneficio incluido o una
 * alianza con otra marca). layout: "horizontal" (desktop) | "vertical" (mobile);
 * media: nodo opcional (logo o imagen), va directo sin caja (en Figma, Google Logo
 * de 48 de alto en horizontal y 28 en vertical); badge: texto opcional.
 */
// badgeTone / badgeVariant / badgeIcon: Badge del DS configurable (default
// secondary, como el master).
export const AAInfoBanner = ({ title, description, badge, badgeTone = "primary", badgeVariant = "secondary", badgeIcon, media, layout = "horizontal", sx }) => {
  const horiz = layout === "horizontal";
  return (
    <Box sx={[{ boxSizing: "border-box", borderRadius: "16px", border: `1px solid ${V["brand-primary"]}`, background: V["background-soft-default-primary"], p: "27px", display: "flex", flexDirection: horiz ? "row" : "column", alignItems: horiz ? "center" : "flex-start", gap: "24px" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {media && (
        <Box sx={{ flexShrink: 0, display: "flex", alignItems: "center" }}>{media}</Box>
      )}
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "8px", minWidth: 0, flex: 1 }}>
        {badge && <AABadge size="large" tone={badgeTone} variant={badgeVariant} icon={badgeIcon}>{badge}</AABadge>}
        <T component="h3" variant="h5" color={V["text-primary"]}>{title}</T>
        <T variant="bodyM" color={V["text-secondary"]}>{description}</T>
      </Box>
    </Box>
  );
};
