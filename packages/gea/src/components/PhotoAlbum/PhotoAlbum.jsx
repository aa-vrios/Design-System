import React, { useId, useState } from "react";
import { Box, Typography } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { AABadge } from "../Badge/Badge";
import { AATabs } from "../Tab/Tab";
import { AAFileUploader } from "../FileUploader/FileUploader";
import { AAHelperText } from "../TextField/TextField";
import { AAPhotoThumbnail, SIZES } from "./PhotoThumbnail";
import { AAScrollArea } from "../ScrollArea/ScrollArea";
import { useLocale } from "../../i18n/LocaleContext";

export const STR = {
  count: { es: (n) => `${n} ${n === 1 ? "foto" : "fotos"}`, en: (n) => `${n} ${n === 1 ? "photo" : "photos"}` },
  moved: { es: (to, total) => `Foto movida a la posición ${to} de ${total}`, en: (to, total) => `Photo moved to position ${to} of ${total}` },
  error: { es: "Sube al menos 1 foto", en: "Upload at least 1 photo" },
  photo: { es: (n) => `Foto ${n}`, en: (n) => `Photo ${n}` },
};

// Photo Album — set 1667:408 de la página "Photo Album" (1664:4), leído
// 2026-11-06: Breakpoint (Desktop 720, thumbnails Large 160, grilla gap 12;
// Mobile 343, thumbnails Medium 96, grilla gap 8: 3 por fila) × State (Default, Error), Has Tabs, Title, Count.
//   Card: background-surface, borde 1px border-default (Error: fondo
//   alert-error-bg desde 2026-12-01 y borde alert-error-border), radius card-radius (16), padding card-padding (16)
//   en Desktop y padding-md (12) en Mobile, gap card-gap (12).
//   Orden: Tabs (Small, opcional) → Header (título Title/Small/Bold 16/24
//   text-primary + Badge Medium Filled Soft Secondary con la cantidad, gap 8)
//   → Grid de Photo Thumbnail (flex-wrap, gap 12) → File Uploader a todo el
//   ancho → en Error, Helper Text tone error.
// 1.28.1: con fotos en la grilla, el File Uploader pasa a variant="compact"
// (fila de 64 en vez de 186 / 226) para que el álbum entre sin scroll
// interno; vacío sigue el grande. `uploaderProps.variant` lo fuerza.
// coverLayout="featured" (1.28.4, pedido de Gandalf): la portada va primera
// y ocupa 2 × 2 celdas (Large 332 / Medium 200, borde brand-primary de 2);
// las demás siguen a su lado en una grilla de celdas fijas. Va primera también
// en el DOM, así el orden de lectura y de foco coincide con lo que se ve.
// Las acciones (mover, quitar, portada) usan la posición real en `photos`.
// Reorden: arrastrando un thumbnail sobre otro (drag nativo HTML5) o con
// Mover antes / Mover después; se anuncia con aria-live.
export const PADDING = { desktop: 16, mobile: 12 };
const SIZE = { desktop: "large", mobile: "medium" };

export const AAPhotoAlbum = ({
  title,
  count,
  countLabel,
  photos,
  children,
  onReorder,
  onRemove,
  onReplace,
  onSetCover,
  onSelectChange,
  thumbnailProps = {},
  coverLayout = "default",
  tabs,
  uploaderProps = {},
  hideUploader = false,
  error = false,
  errorText,
  maxHeight,
  // moreLabel (1.28.5): con maxHeight, "Ver N más" debajo de la grilla (true
  // = texto por defecto; o un texto, o (n) => texto).
  moreLabel,
  breakpoint = "desktop",
  width = "100%",
  id,
}) => {
  const v = tokens.v;
  const { t: tr } = useLocale();
  const uid = useId();
  const errId = `${id ?? uid}-error`;
  const [dragFrom, setDragFrom] = useState(null);
  const [dragOver, setDragOver] = useState(null);
  const [announce, setAnnounce] = useState("");
  const total = photos?.length ?? count ?? 0;
  const n = count ?? total;
  const badge = typeof countLabel === "function" ? countLabel(n) : countLabel ?? tr(STR.count)(n);
  const pad = PADDING[breakpoint] ?? PADDING.desktop;

  const move = (from, to) => {
    if (!onReorder || to < 0 || to >= total || from === to) return;
    onReorder(from, to);
    setAnnounce(tr(STR.moved)(to + 1, total));
  };

  const featured = coverLayout === "featured" && Boolean(photos);
  const coverIndex = featured ? photos.findIndex((p) => p.cover) : -1;
  // Orden de pintado: con portada destacada, la portada primero.
  const order = photos ? photos.map((_, i) => i) : [];
  if (coverIndex > 0) { order.splice(coverIndex, 1); order.unshift(coverIndex); }
  const thumb = (p, i) => (
    <AAPhotoThumbnail
      key={p.id ?? i}
      size={SIZE[breakpoint] ?? "large"}
      featured={featured && i === coverIndex}
      alt={p.alt ?? tr(STR.photo)(i + 1)}
      src={p.src}
      cover={p.cover}
      selected={p.selected}
      loading={p.loading}
      error={p.error}
      errorText={p.errorText}
      warning={p.warning}
      warningText={p.warningText}
      disabled={p.disabled}
      canMoveBefore={i > 0}
      canMoveAfter={i < total - 1}
      onMoveBefore={onReorder ? () => move(i, i - 1) : undefined}
      onMoveAfter={onReorder ? () => move(i, i + 1) : undefined}
      onRemove={onRemove ? () => onRemove(p, i) : undefined}
      onReplace={onReplace ? () => onReplace(p, i) : undefined}
      onSetCover={onSetCover ? () => onSetCover(p, i) : undefined}
      onSelectChange={onSelectChange ? (checked) => onSelectChange(p, checked, i) : undefined}
      draggable={Boolean(onReorder) && !p.loading && !p.disabled}
      dragging={dragFrom === i}
      onDragStart={(e) => { setDragFrom(i); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", String(i)); }}
      onDragEnd={() => { setDragFrom(null); setDragOver(null); }}
      onDragOver={(e) => { if (dragFrom === null) return; e.preventDefault(); e.dataTransfer.dropEffect = "move"; if (dragOver !== i) setDragOver(i); }}
      onDrop={(e) => { if (dragFrom === null) return; e.preventDefault(); move(dragFrom, i); setDragFrom(null); setDragOver(null); }}
      {...thumbnailProps}
      {...p.props}
    />
  );
  // [nodo, posición en photos] en el orden en que se pintan.
  const cells = photos ? order.map((i) => [thumb(photos[i], i), i]) : React.Children.toArray(children).map((c, i) => [c, i]);
  const hasGrid = photos ? photos.length > 0 : React.Children.count(children) > 0;
  const tabProps = tabs && { idPrefix: tabs.idPrefix ?? `${id ?? uid}-tab`.replace(/:/g, "") };

  const body = (
    <>
      <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <Typography component="h3" sx={{ flex: 1, minWidth: 0, m: 0, fontSize: 16, lineHeight: "24px", fontWeight: 700, letterSpacing: "0.1px", color: v["text-primary"] }}>
          {title}
        </Typography>
        <AABadge size="medium" variant="primary" tone="secondary" sx={{ flexShrink: 0 }}>{badge}</AABadge>
      </Box>
      {hasGrid && (() => {
        const gridSx = {
          ...(featured
            ? { display: "grid", gridTemplateColumns: `repeat(auto-fill, ${SIZES[SIZE[breakpoint] ?? "large"]}px)`, gridAutoRows: `${SIZES[SIZE[breakpoint] ?? "large"]}px` }
            : { display: "flex", flexWrap: "wrap" }),
          gap: breakpoint === "mobile" ? "8px" : "12px",
        };
        const items = cells.map(([child, i]) => (
          <Box role="listitem" key={child?.key ?? i} sx={{
            display: "flex", borderRadius: `${tokens.radius.md}px`, outline: dragOver === i && dragFrom !== i ? `2px dashed ${v["action-primary"]}` : "none", outlineOffset: "2px",
            ...(featured && i === coverIndex && { gridColumn: "span 2", gridRow: "span 2" }),
          }}>
            {child}
          </Box>
        ));
        // Con maxHeight (1.28.5): AAScrollArea con degradé cuando hay fotos
        // ocultas y, con moreLabel, "Ver N más".
        return maxHeight
          ? <AAScrollArea maxHeight={maxHeight} itemSelector='[role="listitem"]' moreLabel={moreLabel} innerProps={{ role: "list", sx: gridSx }}>{items}</AAScrollArea>
          : <Box role="list" sx={gridSx}>{items}</Box>;
      })()}
      {!hideUploader && (
        <AAFileUploader
          width="100%"
          variant={hasGrid ? "compact" : "default"}
          error={error}
          {...uploaderProps}
        />
      )}
      {error && <AAHelperText tone="error" id={errId}>{errorText ?? tr(STR.error)}</AAHelperText>}
      <Box aria-live="polite" sx={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" }}>{announce}</Box>
    </>
  );

  return (
    <Box
      id={id}
      component="section"
      aria-label={typeof title === "string" ? title : undefined}
      aria-describedby={error ? errId : undefined}
      data-breakpoint={breakpoint}
      sx={{
        position: "relative", width, maxWidth: "100%", boxSizing: "border-box",
        display: "flex", flexDirection: "column", gap: "12px", p: `${pad}px`,
        borderRadius: "16px", background: error ? v["alert-error-bg"] : v["background-surface"],
        border: `1px solid ${error ? v["alert-error-border"] : v["border-default"]}`,
      }}
    >
      {tabs ? (
        <>
          <AATabs size="small" {...tabs} {...tabProps} />
          <Box role="tabpanel" id={`${tabProps.idPrefix}-panel-${tabs.value}`} aria-labelledby={`${tabProps.idPrefix}-${tabs.value}`} sx={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {body}
          </Box>
        </>
      ) : body}
    </Box>
  );
};
