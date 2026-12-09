import React, { useState } from "react";
import { Box, Typography, Button, Select, MenuItem } from "@mui/material";
import { usePagination } from "@mui/material";
import { ChevronLeft, ChevronRight, MoreHoriz, ExpandMore } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AAIconButton } from "../IconButton/IconButton";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";

export const STR = {
  pagination: { es: "Paginación", en: "Pagination" },
  prev: { es: "Página anterior", en: "Previous page" },
  next: { es: "Página siguiente", en: "Next page" },
  page: { es: "Página", en: "Page" },
  morePages: { es: "Más páginas", en: "More pages" },
  rowsPerPage: { es: "Filas por página", en: "Rows per page" },
  of: { es: "de", en: "of" },
  results: { es: "Resultados", en: "Results" },
};

// Pagination — página "Pagination" del Figma (revisado 2026-10-15):
//   "Pagination_Base Component" (936:8014), 2 estilos:
//     Default: [‹] 1 2 3 4 5 [⋯] 10 [›] — gap 4. Cada número es una
//              instancia real de Button Small Ghost (28×28, texto Button S
//              Bold 10/18); la página actual es el estado Active de Ghost
//              (fondo brand-primary-subtle, texto brand-primary-active).
//              Flechas y "⋯" son Icon Button Small Ghost (28, ícono 16).
//     Table:   "Rows per page" + selector (Autocomplete Ghost Small) ·
//              "11-20 of 100" + ‹ › — gap 12. Textos 11/14 Regular.
//   "Pagitation" (936:8750, sic): la barra que va al pie de una tabla —
//     fondo background-surface, borde superior border-default, padding 20,
//     Position Left/Center/Right.
// Los números y la elipsis se calculan con usePagination de MUI (mismo
// algoritmo que su <Pagination>), con la estética del DS.
export const PageButton = ({ selected, children, ...props }) => {
  const tx = useTextSize(); // comfortable (1.28.7): texto mínimo 14/20.
  const t = tokens;
  return (
    <Button
      variant="text"
      color="primary"
      size="small"
      aria-current={selected ? "page" : undefined}
      {...props}
      sx={{
        minWidth: 28, width: "auto", height: 28, px: "8px",
        ...tx(10, 18), fontWeight: 700, letterSpacing: "0.3px",
        ...(selected && {
          background: t.v["brand-primary-subtle"], color: t.v["brand-primary-active"],
          "&:hover": { background: t.v["brand-primary-subtle"], color: t.v["brand-primary-active"] },
        }),
      }}
    >
      {children}
    </Button>
  );
};

export const AAPagination = ({ count = 10, page, defaultPage = 1, onChange, siblingCount = 1, boundaryCount = 1, ariaLabel }) => {
  const { t } = useLocale();
  const [inner, setInner] = useState(defaultPage);
  const current = page ?? inner;
  const { items } = usePagination({
    count, page: current, siblingCount, boundaryCount,
    onChange: (_, p) => { if (page === undefined) setInner(p); onChange?.(p); },
  });
  return (
    <Box component="nav" aria-label={ariaLabel ?? t(STR.pagination)}>
      <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "flex", alignItems: "center", gap: "4px" }}>
        {items.map(({ page: p, type, selected, disabled, onClick }, i) => (
          <li key={i}>
            {type === "previous" || type === "next" ? (
              <AAIconButton
                size="small" variant="ghost" icon={type === "previous" ? ChevronLeft : ChevronRight}
                disabled={disabled} onClick={onClick} aria-label={t(type === "previous" ? STR.prev : STR.next)}
              />
            ) : type.endsWith("ellipsis") ? (
              // En el master la elipsis es un Icon Button: acá salta 5
              // páginas (mismo comportamiento que el "…" de MUI al clickearlo).
              <AAIconButton size="small" variant="ghost" icon={MoreHoriz} onClick={onClick} aria-label={t(STR.morePages)} />
            ) : type === "page" ? (
              <PageButton selected={selected} onClick={onClick} aria-label={`${t(STR.page)} ${p}`}>{p}</PageButton>
            ) : null}
          </li>
        ))}
      </Box>
    </Box>
  );
};

// Estilo "Table": filas por página + rango + anterior/siguiente.
export const AATablePagination = ({ total = 100, page = 1, rowsPerPage = 10, rowsPerPageOptions = [5, 10, 25], onPageChange, onRowsPerPageChange }) => {
  const tx = useTextSize();
  const t = tokens;
  const { t: tr } = useLocale();
  const pages = Math.max(1, Math.ceil(total / rowsPerPage));
  const from = total === 0 ? 0 : (page - 1) * rowsPerPage + 1;
  const to = Math.min(total, page * rowsPerPage);
  const text = { ...tx(11, 14), fontWeight: 400, color: t.text.primary, whiteSpace: "nowrap" };
  const selectId = React.useId();
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
        <Typography component="label" htmlFor={selectId} sx={text}>{tr(STR.rowsPerPage)}</Typography>
        {/* Autocomplete Ghost Small en el master. Se usa el Select de MUI
            (listbox accesible con teclado) con la estética Ghost: sin borde,
            texto 10/18 y chevron brand de 16 (instancia Size=Small del
            master). */}
        <Select
          id={selectId}
          value={rowsPerPage}
          onChange={(e) => onRowsPerPageChange?.(Number(e.target.value))}
          variant="standard"
          disableUnderline
          SelectDisplayProps={{ "aria-label": tr(STR.rowsPerPage) }}
          IconComponent={(props) => <ExpandMore {...props} sx={{ fontSize: 16, color: `${t.brand.border} !important` }} />}
          sx={{
            height: 32, px: "12px", borderRadius: "4px", ...tx(10, 18),
            "&:hover": { background: t.brand.soft },
            "&.Mui-focused": { background: t.brand.light },
            "& .MuiSelect-select": { pr: "20px !important", py: 0, lineHeight: "18px", minHeight: 0, background: "transparent !important" },
            // 1.29.1: la flecha a 12 del borde, como el texto del otro lado
            // (MUI la deja en right: 0, pegada al borde).
            "& .MuiSelect-icon": { right: "12px", top: "calc(50% - 8px)" },
          }}
        >
          {rowsPerPageOptions.map((n) => <MenuItem key={n} value={n} sx={{ fontSize: tx(12, 16).fontSize }}>{n}</MenuItem>)}
        </Select>
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
        <Typography sx={text} aria-live="polite">{`${from}-${to} ${tr(STR.of)} ${total}`}</Typography>
        <Box sx={{ display: "flex", gap: "4px" }}>
          <AAIconButton size="small" variant="ghost" icon={ChevronLeft} disabled={page <= 1} onClick={() => onPageChange?.(page - 1)} aria-label={tr(STR.prev)} />
          <AAIconButton size="small" variant="ghost" icon={ChevronRight} disabled={page >= pages} onClick={() => onPageChange?.(page + 1)} aria-label={tr(STR.next)} />
        </Box>
      </Box>
    </Box>
  );
};

// Barra de pie ("Pagitation" en el master): contenedor con la paginación.
export const AAPaginationBar = ({ position = "right", children }) => (
  <Box
    sx={{
      background: tokens.background.surface, borderTop: `1px solid ${tokens.border.default}`,
      p: "20px", display: "flex",
      justifyContent: position === "left" ? "flex-start" : position === "center" ? "center" : "flex-end",
    }}
  >
    {children}
  </Box>
);
