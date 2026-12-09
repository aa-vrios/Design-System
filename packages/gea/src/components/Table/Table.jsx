import React, { useMemo, useState } from "react";
import { Box, Stack, Typography, Checkbox } from "@mui/material";
import {
  SwapVert, ArrowUpward, ArrowDownward, FilterAlt, Add, DeleteOutlined, MoreVert, HomeWorkOutlined,
} from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AAIconButton } from "../IconButton/IconButton";
import { AABadge } from "../Badge/Badge";
import { AAChip } from "../Chip/Chip";
import { AASearchBar } from "../Search/Search";
import { AATablePagination, AAPaginationBar } from "../Pagination/Pagination";
import { useLocale } from "../../i18n/LocaleContext";
import { useComfortable } from "../../lib/Density";
import { slots } from "../../lib/muiCompat";

export const STR = {
  properties: { es: "Propiedades", en: "Properties" },
  search: { es: "Buscar", en: "Search" },
  filter: { es: "Filtrar", en: "Filter" },
  selectAll: { es: "Seleccionar todas las filas", en: "Select all rows" },
  selectRow: { es: "Seleccionar fila", en: "Select row" },
  add: { es: "Agregar", en: "Add" },
  remove: { es: "Eliminar", en: "Delete" },
  more: { es: "Más opciones", en: "More options" },
  actions: { es: "Acciones", en: "Actions" },
  cols: {
    es: { name: "Propiedad", city: "Ciudad", status: "Estado", nights: "Noches", price: "Precio/noche" },
    en: { name: "Property", city: "City", status: "Status", nights: "Nights", price: "Price/night" },
  },
  status: {
    es: { active: "Publicada", paused: "Pausada", draft: "Borrador" },
    en: { active: "Listed", paused: "Paused", draft: "Draft" },
  },
  isNew: { es: "Nueva", en: "New" },
  noResults: { es: "No hay resultados para tu búsqueda", en: "No results for your search" },
  selected: { es: "seleccionadas", en: "selected" },
};

// Table — página "Table" del Figma (revisado 2026-10-15):
//   Master "Table" (925:5286): borde 1px button-outline-border, radius 8.
//     Booleanos: Has Header, Has Pagination; texto: Title.
//   Header: fondo background-surface, borde inferior border-default,
//     padding 20. Título = Icon Semantic XL (32, brand) + Label 18/24 Bold
//     text-secondary, gap 8. Filtros = Search bar (360) + Icon Button
//     Medium Primary (filtro), gap 12.
//   Celdas = "Base Component _ Table Cell" (911:1049): alto 48, padding 12,
//     gap 4. Status (Default/Hover) × Header × Subtle × Has CTA.
//     Booleanos: Has Check, Can Sort, Has Label, Has Badge, Has Chip.
//       Header:  fondo background-default (Hover: background-subtle),
//                texto Table Header 12/16 Bold, ícono de orden 16 tertiary.
//       Cuerpo:  fondo background-surface; Subtle (filas alternas) =
//                button-outline-hover; Hover = button-outline-active.
//                Texto Table Cell 12/18 Regular text-primary.
//       Badge:   Badge Small Filled · Chip: Chip Small Filled.
//       CTA:     3 Icon Button Small Ghost (gap 4).
//   Pie: barra de Pagination estilo Table, Position Right.
// La primera fila del cuerpo es "Subtle" (zebra que arranca en par).
// whiteSpace nowrap: la celda del master es de una sola línea (alto fijo
// 48); si no entra, la tabla scrollea en horizontal en vez de partir filas.
export const cellBase = { height: 48, boxSizing: "border-box", px: "12px", py: 0, textAlign: "left", verticalAlign: "middle", borderBottom: "none", whiteSpace: "nowrap" };
// comfortable (1.28.7): 12/18 → 14/20.
export const text = (t, comfortable = false) => ({ ...(comfortable ? { fontSize: 14, lineHeight: "20px" } : { fontSize: 12, lineHeight: "18px" }), fontWeight: 400, color: t.text.primary, letterSpacing: "0.2px" });

// La caja del Checkbox mide 40 en el master (padding propio); se le resta
// el margen vertical para no agrandar la fila de 48.
export const CellCheckbox = (props) => (
  <Checkbox size="small" {...props} sx={{ p: "11px", my: "-8px", ml: "-12px", mr: "-8px" }} />
);

export const AATable = ({
  title,
  icon: TitleIcon = HomeWorkOutlined,
  columns,
  rows,
  hasHeader = true,
  hasPagination = true,
  selectable = true,
  rowActions = true,
  pageSize: initialPageSize = 5,
  getRowId = (r) => r.id,
  searchKeys = [],
}) => {
  const comfortable = useComfortable(); // comfortable (1.28.7): texto mínimo 14/20.
  const t = tokens;
  const { t: tr } = useLocale();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState({ key: null, dir: "asc" });
  const [selected, setSelected] = useState(new Set());
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [hoverCol, setHoverCol] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let r = q ? rows.filter((row) => searchKeys.some((k) => String(row[k]).toLowerCase().includes(q))) : rows;
    if (sort.key) {
      const col = columns.find((c) => c.key === sort.key);
      const val = col?.sortValue ?? ((row) => row[sort.key]);
      r = [...r].sort((a, b) => {
        const va = val(a), vb = val(b);
        const cmp = typeof va === "number" ? va - vb : String(va).localeCompare(String(vb));
        return sort.dir === "asc" ? cmp : -cmp;
      });
    }
    return r;
  }, [rows, query, sort, columns, searchKeys]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, pages);
  const visible = hasPagination ? filtered.slice((safePage - 1) * pageSize, safePage * pageSize) : filtered;
  const visibleIds = visible.map(getRowId);
  const allChecked = visibleIds.length > 0 && visibleIds.every((id) => selected.has(id));
  const someChecked = visibleIds.some((id) => selected.has(id));

  const toggleSort = (key) => setSort((s) => ({ key, dir: s.key === key && s.dir === "asc" ? "desc" : "asc" }));
  const toggleRow = (id) => setSelected((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const toggleAll = () => setSelected((s) => { const n = new Set(s); visibleIds.forEach((id) => (allChecked ? n.delete(id) : n.add(id))); return n; });

  return (
    <Box sx={{ border: `1px solid ${t.v["button-outline-border"]}`, borderRadius: "8px", overflow: "hidden", background: t.background.surface }}>
      {hasHeader && (
        <Box sx={{ background: t.background.surface, borderBottom: `1px solid ${t.border.default}`, p: "20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", flexWrap: "wrap" }}>
          <Stack direction="row" sx={{ alignItems: "center", gap: "8px" }}>
            <TitleIcon sx={{ fontSize: 32, color: t.brand.border }} />
            <Typography component="h3" sx={{ fontSize: 18, lineHeight: "24px", fontWeight: 700, color: t.text.secondary }}>
              {title ?? tr(STR.properties)}
            </Typography>
          </Stack>
          <Stack direction="row" sx={{ alignItems: "center", gap: "12px", flex: "0 1 412px", minWidth: 0 }}>
            <AASearchBar width="100%" value={query} onChange={(v) => { setQuery(v); setPage(1); }} placeholder={tr(STR.search)} />
            <AAIconButton size="medium" variant="primary" icon={FilterAlt} aria-label={tr(STR.filter)} />
          </Stack>
        </Box>
      )}
      {/* contain: inline-size (1.28.4): el ancho mínimo de la tabla (640) no
          estira la card ni la página en mobile; la tabla se desplaza acá adentro. */}
      <Box sx={{ position: "relative", overflowX: "auto", contain: "inline-size" }}>
        <Box component="table" sx={{ width: "100%", borderCollapse: "collapse", minWidth: 640 }}>
          <Box component="thead">
            <Box component="tr">
              {columns.map((col, ci) => {
                const sorted = sort.key === col.key;
                const SortIcon = !sorted ? SwapVert : sort.dir === "asc" ? ArrowUpward : ArrowDownward;
                return (
                  <Box
                    component="th"
                    key={col.key}
                    scope="col"
                    aria-sort={sorted ? (sort.dir === "asc" ? "ascending" : "descending") : col.sortable === false ? undefined : "none"}
                    onMouseEnter={() => setHoverCol(col.key)}
                    onMouseLeave={() => setHoverCol(null)}
                    sx={{ ...cellBase, background: hoverCol === col.key ? t.background.subtle : t.background.default, transition: "background-color 150ms ease" }}
                  >
                    <Stack direction="row" sx={{ alignItems: "center", gap: "4px" }}>
                      {selectable && ci === 0 && (
                        <CellCheckbox
                          checked={allChecked}
                          indeterminate={!allChecked && someChecked}
                          onChange={toggleAll}
                          {...slots({ input: { "aria-label": tr(STR.selectAll) } }, { input: "inputProps" })}
                        />
                      )}
                      {col.sortable === false ? (
                        <Typography sx={{ fontSize: comfortable ? 14 : 12, lineHeight: comfortable ? "20px" : "16px", fontWeight: 700, letterSpacing: "0.4px", color: t.text.primary }}>{col.label}</Typography>
                      ) : (
                        <Box
                          component="button"
                          type="button"
                          onClick={() => toggleSort(col.key)}
                          sx={{
                            all: "unset", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "2px", pr: "16px",
                            fontSize: comfortable ? 14 : 12, lineHeight: comfortable ? "20px" : "16px", fontWeight: 700, letterSpacing: "0.4px", color: t.text.primary, fontFamily: "inherit",
                            borderRadius: "4px", "&:focus-visible": { outline: `2px solid ${t.brand.border}`, outlineOffset: "2px" },
                          }}
                        >
                          {col.label}
                          <SortIcon sx={{ fontSize: 16, color: sorted ? t.brand.border : t.text.tertiary }} />
                        </Box>
                      )}
                    </Stack>
                  </Box>
                );
              })}
              {rowActions && (
                <Box component="th" scope="col" sx={{ ...cellBase, background: t.background.default, width: "1px", position: "relative" }}>
                  <Box component="span" sx={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>{tr(STR.actions)}</Box>
                </Box>
              )}
            </Box>
          </Box>
          <Box component="tbody">
            {visible.length === 0 && (
              <Box component="tr">
                <Box component="td" colSpan={columns.length + (rowActions ? 1 : 0)} sx={{ ...cellBase, ...text(t, comfortable), color: t.text.secondary, textAlign: "center" }}>
                  {tr(STR.noResults)}
                </Box>
              </Box>
            )}
            {visible.map((row, ri) => {
              const id = getRowId(row);
              const subtle = ri % 2 === 0;
              return (
                <Box
                  component="tr"
                  key={id}
                  aria-selected={selectable ? selected.has(id) : undefined}
                  sx={{
                    background: subtle ? t.v["button-outline-hover"] : t.background.surface,
                    transition: "background-color 150ms ease",
                    "&:hover": { background: t.v["button-outline-active"] },
                  }}
                >
                  {columns.map((col, ci) => (
                    <Box component={ci === 0 ? "th" : "td"} scope={ci === 0 ? "row" : undefined} key={col.key} sx={{ ...cellBase, ...text(t, comfortable) }}>
                      <Stack direction="row" sx={{ alignItems: "center", gap: "4px" }}>
                        {selectable && ci === 0 && (
                          <CellCheckbox checked={selected.has(id)} onChange={() => toggleRow(id)} {...slots({ input: { "aria-label": `${tr(STR.selectRow)}: ${row[col.key]}` } }, { input: "inputProps" })} />
                        )}
                        {col.render ? col.render(row) : row[col.key]}
                      </Stack>
                    </Box>
                  ))}
                  {rowActions && (
                    <Box component="td" sx={{ ...cellBase, width: "1px", whiteSpace: "nowrap" }}>
                      <Stack direction="row" sx={{ gap: "4px", justifyContent: "flex-end" }}>
                        <AAIconButton size="small" variant="ghost" icon={Add} aria-label={`${tr(STR.add)}: ${row[columns[0].key]}`} />
                        <AAIconButton size="small" variant="ghost" icon={DeleteOutlined} aria-label={`${tr(STR.remove)}: ${row[columns[0].key]}`} />
                        <AAIconButton size="small" variant="ghost" icon={MoreVert} aria-label={`${tr(STR.more)}: ${row[columns[0].key]}`} />
                      </Stack>
                    </Box>
                  )}
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>
      {hasPagination && (
        <AAPaginationBar position="right">
          <AATablePagination
            total={filtered.length}
            page={safePage}
            rowsPerPage={pageSize}
            rowsPerPageOptions={[5, 10, 25]}
            onPageChange={setPage}
            onRowsPerPageChange={(n) => { setPageSize(n); setPage(1); }}
          />
        </AAPaginationBar>
      )}
    </Box>
  );
};

// Datos de ejemplo: el listado de propiedades de un anfitrión.
export const PROPS = [
  { id: 1, name: "Cabaña del Bosque", city: "Villa La Angostura", status: "active", nights: 18, price: 120000, isNew: true },
  { id: 2, name: "Loft Palermo Soho", city: "CABA", status: "active", nights: 22, price: 95000 },
  { id: 3, name: "Casa de Mar", city: "Mar del Plata", status: "paused", nights: 6, price: 140000 },
  { id: 4, name: "Depto. Puerto Madero", city: "CABA", status: "active", nights: 25, price: 160000 },
  { id: 5, name: "Refugio Cerro Catedral", city: "Bariloche", status: "draft", nights: 0, price: 180000, isNew: true },
  { id: 6, name: "Casa Quinta Pilar", city: "Pilar", status: "active", nights: 9, price: 110000 },
  { id: 7, name: "Monoambiente Nueva Córdoba", city: "Córdoba", status: "paused", nights: 3, price: 45000 },
  { id: 8, name: "Cabaña Los Alerces", city: "Esquel", status: "active", nights: 14, price: 88000 },
  { id: 9, name: "Dúplex Chacras", city: "Mendoza", status: "active", nights: 11, price: 99000 },
  { id: 10, name: "Casa en Cafayate", city: "Salta", status: "draft", nights: 0, price: 76000 },
  { id: 11, name: "PH San Telmo", city: "CABA", status: "active", nights: 20, price: 82000 },
  { id: 12, name: "Chalet Villa Gesell", city: "Villa Gesell", status: "paused", nights: 4, price: 105000 },
];
export const STATUS_TONE = { active: "success", paused: "warning", draft: "disabled" };

export const useColumns = () => {
  const { t, locale } = useLocale();
  const c = STR.cols[locale];
  const st = STR.status[locale];
  const fmt = new Intl.NumberFormat(locale === "es" ? "es-AR" : "en-US");
  return [
    {
      key: "name", label: c.name,
      render: (r) => (
        <>
          {r.name}
          {r.isNew && <AABadge size="small" variant="solid" tone="primary">{t(STR.isNew)}</AABadge>}
        </>
      ),
    },
    { key: "city", label: c.city },
    {
      key: "status", label: c.status,
      render: (r) => <AAChip size="small" variant="filled" tone={STATUS_TONE[r.status] === "disabled" ? "neutral" : STATUS_TONE[r.status]} label={st[r.status]} />,
      sortValue: (r) => st[r.status],
    },
    { key: "nights", label: c.nights },
    { key: "price", label: c.price, render: (r) => `AR$ ${fmt.format(r.price)}` },
  ];
};
