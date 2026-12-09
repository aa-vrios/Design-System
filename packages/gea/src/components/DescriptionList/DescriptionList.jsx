import React from "react";
import { Box, Button } from "@mui/material";
import { WarningAmberOutlined, ErrorOutlineOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { AAScrollArea } from "../ScrollArea/ScrollArea";
import { useComfortable } from "../../lib/Density";

export const STR = {
  edit: { es: "Editar", en: "Edit" },
  editLabel: { es: (title) => `Editar ${title}`, en: (title) => `Edit ${title}` },
  empty: { es: "Sin completar", en: "Not filled in" },
  complete: { es: "Completar", en: "Complete" },
  completeLabel: { es: (title) => `Completar ${title}`, en: (title) => `Complete ${title}` },
  incomplete: { es: "Falta completar", en: "Missing" },
  error: { es: "Con error", en: "Has an error" },
};

const HIDDEN = { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" };
// status por ítem (1.28.5): "incomplete" (warning) o "error". El valor (o
// "Sin completar") va en ese tono con su ícono, y la acción dice "Completar"
// en vez de "Editar" (completeLabel / it.actionLabel). El estado también se
// anuncia (texto oculto), no solo con color.
const STATUS = {
  incomplete: { color: "chip-warning-ghost-text", icon: WarningAmberOutlined, iconColor: "icon-warning", bg: "chip-warning-filled-soft-bg", text: "chip-warning-filled-soft-text", sr: "incomplete" },
  error: { color: "alert-error-text", icon: ErrorOutlineOutlined, iconColor: "icon-error", bg: "alert-error-bg", text: "alert-error-text", sr: "error" },
};

// Description List — set 1678:1024 de la página "Description List"
// (1678:889), leído 2026-11-07: Breakpoint (Desktop 720 = 2 columnas; Mobile
// 343 = 1), con filas "Base Component _ Description Row" (1678:888).
//   Card background-surface, borde 1px border-default, radius card-radius
//   (16), sin padding: las filas van de borde a borde.
//   Fila: alto 60, padding 12/16, gap 12, borde inferior 1px border-subtle;
//   título Caption/Medium/Regular text-secondary, valor Body/Medium/SemiBold
//   14/20 text-primary en una línea con elipsis (gap 2) y Button Link Small
//   "Editar" (aria-label "Editar <título>"). Sin valor: "Sin completar"
//   Body/Medium/Regular text-tertiary.
// Semántica: <dl> con <dt> (título) y <dd> (valor y acción) por fila.
// Divisor (1.28.3): la línea inferior de cada fila es un ::after que se
// estira hacia la derecha y la card lo recorta. Así, en 2 columnas con una
// cantidad impar de filas, la última línea cruza toda la card y no queda a
// la mitad (antes era el border-bottom de la celda).
const COLUMNS = {
  1: "1fr",
  2: "1fr 1fr",
  responsive: "repeat(auto-fill, minmax(300px, 1fr))",
};

export const AADescriptionList = ({
  items = [],
  columns = "responsive",
  maxHeight,
  linkComponent,
  emptyValue,
  actionLabel,
  completeLabel,
  // summary (1.28.5): aviso arriba de las filas ("Te faltan 3 datos").
  // summaryTone: "warning" | "error"; sin pasarlo, error si algún ítem
  // tiene status "error" y si no warning.
  summary,
  summaryTone,
  // moreLabel (1.28.5): con maxHeight, "Ver N más" debajo de las filas.
  moreLabel,
  "aria-label": ariaLabel,
  id,
}) => {
  const v = tokens.v;
  const { t } = useLocale();
  // comfortable (1.28.5): título 14/20, valor 16/24 y fila de 76.
  const comfortable = useComfortable();
  const card = { border: `1px solid ${v["border-default"]}`, borderRadius: "16px", overflow: "hidden", background: v["background-surface"] };
  const sTone = STATUS[summaryTone === "error" || (!summaryTone && items.some((it) => it.status === "error")) ? "error" : "incomplete"];
  const SummaryIcon = sTone.icon;
  // Con maxHeight (1.28.5) la lista va en AAScrollArea: degradé cuando hay
  // filas ocultas y, con moreLabel, "Ver N más".
  const framed = Boolean(summary || maxHeight);
  const list = (
    <Box
      component="dl"
      id={id}
      aria-label={ariaLabel}
      sx={{
        m: 0, p: 0, display: "grid", gridTemplateColumns: COLUMNS[columns] ?? COLUMNS.responsive,
        ...(framed ? { overflow: "hidden" } : card), overflowX: "hidden",
      }}
    >
      {items.map((it, i) => {
        const empty = it.value === undefined || it.value === null || it.value === "";
        const title = typeof it.title === "string" ? it.title : "";
        const hasAction = Boolean(it.href || it.to || it.onClick);
        const st = STATUS[it.status];
        const StIcon = st?.icon;
        const linkProps = it.href || it.to
          ? { component: linkComponent ?? "a", ...(it.href && { href: it.href }), ...(it.to && { to: it.to }) }
          : {};
        return (
          <Box key={it.key ?? i} data-row
            sx={{
              display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", columnGap: "12px", rowGap: "2px", alignContent: "center", alignItems: "center",
              // Alto fijo 60 como el master (el texto, 38, se centra y pisa el padding).
              height: comfortable ? 76 : 60, boxSizing: "border-box", p: "12px 16px", position: "relative",
              "&::after": { content: '""', position: "absolute", left: 0, bottom: 0, width: "100vw", height: "1px", background: v["border-subtle"], pointerEvents: "none" },
            }}>
            <Box component="dt" sx={{ gridColumn: 1, m: 0, fontSize: comfortable ? 14 : 12, lineHeight: comfortable ? "20px" : "16px", letterSpacing: "0.3px", color: v["text-secondary"], overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {it.title}
            </Box>
            <Box component="dd" title={!empty && typeof it.value === "string" ? it.value : undefined}
              sx={{ gridColumn: 1, m: 0, fontSize: comfortable ? 16 : 14, lineHeight: comfortable ? "24px" : "20px", letterSpacing: "0.1px", fontWeight: empty ? 400 : 600, color: v[st ? st.color : empty ? "text-tertiary" : "text-primary"], overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", ...(st && { display: "flex", alignItems: "center", gap: "4px" }) }}>
              {st && <StIcon aria-hidden sx={{ fontSize: 16, flexShrink: 0, color: v[st.iconColor] }} />}
              {st && <Box component="span" sx={HIDDEN}>{t(STR[st.sr])}: </Box>}
              {st ? <Box component="span" sx={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{empty ? (it.emptyValue ?? emptyValue ?? t(STR.empty)) : it.value}</Box>
                : empty ? (it.emptyValue ?? emptyValue ?? t(STR.empty)) : it.value}
            </Box>
            {hasAction && (
              <Box component="dd" sx={{ gridColumn: 2, gridRow: "1 / span 2", m: 0, display: "flex" }}>
                <Button variant="link" size="small" onClick={it.onClick} aria-label={it.actionAriaLabel ?? t(STR[st ? "completeLabel" : "editLabel"])(title).trim()} {...linkProps}>
                  {it.actionLabel ?? (st ? completeLabel ?? t(STR.complete) : actionLabel ?? t(STR.edit))}
                </Button>
              </Box>
            )}
          </Box>
        );
      })}
    </Box>
  );
  if (!framed) return list;
  return (
    <Box sx={card}>
      {summary && (
      <Box sx={{ display: "flex", alignItems: "flex-start", gap: "8px", p: "12px 16px", background: v[sTone.bg], color: v[sTone.text], fontSize: 14, lineHeight: "20px", fontWeight: 600, borderBottom: `1px solid ${v["border-subtle"]}` }}>
        <SummaryIcon aria-hidden sx={{ fontSize: 20, flexShrink: 0, color: v[sTone.text] }} />
        <Box component="p" sx={{ m: 0 }}>{summary}</Box>
      </Box>
      )}
      {maxHeight
        ? <AAScrollArea maxHeight={maxHeight} itemSelector="[data-row]" moreLabel={moreLabel} sx={moreLabel ? { pb: "8px" } : undefined}>{list}</AAScrollArea>
        : list}
    </Box>
  );
};
