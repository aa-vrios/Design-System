import React, { useId, useMemo, useState } from "react";
import { Box } from "@mui/material";
import { SwapVert, ArrowUpward, ArrowDownward, FileDownloadOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize } from "../../lib/Density";
import { aaFormatNumber } from "../../lib/format";
import { AADelta } from "./Delta";

export const STR = {
  total: { es: "Total", en: "Total" },
  csv: { es: "CSV", en: "CSV" },
  csvLabel: { es: (t) => `Descargar ${t || "la tabla"} en CSV`, en: (t) => `Download ${t || "the table"} as CSV` },
  showAll: { es: (n) => `Ver todas (${n})`, en: (n) => `Show all (${n})` },
  showLess: { es: "Ver menos", en: "Show less" },
  empty: { es: "No hay datos para mostrar.", en: "No data to show." },
  sortBy: { es: (l) => `Ordenar por ${l}`, en: (l) => `Sort by ${l}` },
};

const HIDDEN = { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" };

const numeric = (c) => c.type === "number" || c.type === "bar" || c.type === "delta" || c.align === "right";

// Valor de una columna: accessor por `value(row)` o por `key`.
const raw = (c, row) => (c.value ? c.value(row) : row[c.key]);

// Fila de totales automática: suma (o promedio) de las columnas que lo piden.
const autoTotals = (columns, rows) => {
  const out = {};
  for (const c of columns) {
    if (!c.total) continue;
    const vals = rows.map((r) => Number(raw(c, r))).filter((n) => !Number.isNaN(n));
    out[c.key] = typeof c.total === "function" ? c.total(rows) : c.total === "avg" ? (vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null) : vals.reduce((a, b) => a + b, 0);
  }
  return out;
};

const csvCell = (s) => {
  const x = s == null ? "" : String(s);
  return /[",;\n]/.test(x) ? `"${x.replace(/"/g, '""')}"` : x;
};

/*
 * Data Table (1.29.0, familia Data; relevada de la Central de Datos de AA):
 * tabla de lectura para tableros y reportes. Para la tabla de gestión con
 * selección, búsqueda y acciones por fila, seguir usando AATable.
 *   Mismo estilo que el master Table: borde 1px button-outline-border,
 *   radius 8; encabezado background-default con texto 12/16 Bold
 *   text-primary y orden con ícono 16 (SwapVert / flecha); celdas 12/18
 *   (14/20 en comfortable) text-primary, alto 40 (`dense`) o 48, divisor
 *   border-subtle; números alineados a la derecha con cifras tabulares.
 *   Fila de totales: fondo background-default, texto Bold, borde superior
 *   border-default.
 * columns: [{ key, label, type ("text" | "number" | "bar" | "delta"),
 *   value(row), format(v, row), render(row), align, width, sortable (true),
 *   total ("sum" | "avg" | fn(rows)), max (para "bar"), unit/good (para
 *   "delta"), sticky (primera columna fija) }]
 *   "bar": barra data-series-1 de 6 en riel data-track con el valor al lado.
 *   "delta": AADelta (unit, good).
 * rows, getRowId, title (visible, h3 14/20 SemiBold, nombra la tabla),
 * caption (nombre accesible si no hay título), totals (true: automática; o
 * un objeto con los valores), defaultSort ({ key, dir }), onSortChange,
 * stickyHeader (la tabla scrollea adentro de su caja, alto máximo
 * `maxHeight` 480, con el encabezado fijo arriba; stickyTop), stickyFirstColumn, maxRows (muestra N filas y
 * "Ver todas (N)"), exportCsv (true o nombre de archivo: botón CSV con los
 * valores sin formato), actions (nodo a la derecha del título, ej.
 * AASegmentedControl), emptyText, dense, minWidth (640).
 * Mobile: la tabla se desplaza adentro de su caja; con stickyFirstColumn la
 * primera columna queda fija.
 */
export const AADataTable = ({
  columns = [],
  rows = [],
  getRowId = (r, i) => r.id ?? i,
  title,
  caption,
  totals,
  totalsLabel,
  defaultSort,
  onSortChange,
  stickyHeader = false,
  stickyTop = 0,
  maxHeight = 480,
  stickyFirstColumn = false,
  maxRows,
  exportCsv,
  actions,
  emptyText,
  dense = false,
  minWidth = 640,
  sx,
}) => {
  const v = tokens.v;
  const { t, locale } = useLocale();
  const tx = useTextSize();
  const id = useId();
  const [sort, setSort] = useState(defaultSort ?? { key: null, dir: "desc" });
  const [expanded, setExpanded] = useState(false);
  const fmtNum = (n) => aaFormatNumber(n, { locale });

  const sorted = useMemo(() => {
    if (!sort.key) return rows;
    const c = columns.find((x) => x.key === sort.key);
    if (!c) return rows;
    return [...rows].sort((a, b) => {
      const x = raw(c, a), y = raw(c, b);
      const cmp = typeof x === "number" && typeof y === "number" ? x - y : String(x ?? "").localeCompare(String(y ?? ""), locale === "en" ? "en" : "es", { numeric: true });
      return sort.dir === "asc" ? cmp : -cmp;
    });
  }, [rows, sort, columns, locale]);

  const visible = maxRows && !expanded ? sorted.slice(0, maxRows) : sorted;
  const totalRow = totals === true ? autoTotals(columns, rows) : totals || null;
  const maxOf = (c) => c.max ?? Math.max(0, ...rows.map((r) => Number(raw(c, r)) || 0));

  const toggle = (c) => {
    const next = sort.key === c.key ? { key: c.key, dir: sort.dir === "desc" ? "asc" : "desc" } : { key: c.key, dir: numeric(c) ? "desc" : "asc" };
    setSort(next); onSortChange?.(next);
  };

  const downloadCsv = () => {
    const head = columns.map((c) => csvCell(c.label)).join(",");
    const body = sorted.map((r) => columns.map((c) => csvCell(raw(c, r))).join(","));
    if (totalRow) body.push(columns.map((c, i) => csvCell(i === 0 && totalRow[c.key] == null ? (totalsLabel ?? t(STR.total)) : totalRow[c.key])).join(","));
    const blob = new Blob(["﻿" + [head, ...body].join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `${typeof exportCsv === "string" ? exportCsv : title || "tabla"}.csv`.replace(/\.csv\.csv$/, ".csv");
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  };

  const cellH = dense ? 40 : 48;
  const base = { height: cellH, boxSizing: "border-box", px: "12px", py: 0, verticalAlign: "middle", whiteSpace: "nowrap", borderBottom: `1px solid ${v["border-subtle"]}` };
  const stickyCol = (i, bg) => (stickyFirstColumn && i === 0 ? { position: "sticky", left: 0, zIndex: 1, background: bg, boxShadow: `1px 0 0 ${v["border-subtle"]}` } : {});

  const cell = (c, r) => {
    if (c.render) return c.render(r);
    const val = raw(c, r);
    if (c.type === "delta") return <AADelta value={val} unit={c.unit} good={c.good} decimals={c.decimals ?? 1} />;
    const shown = c.format ? c.format(val, r) : typeof val === "number" ? fmtNum(val) : val ?? "—";
    if (c.type === "bar") {
      const pct = Math.max(0, Math.min(100, ((Number(val) || 0) / (maxOf(c) || 1)) * 100));
      return (
        <Box sx={{ display: "flex", alignItems: "center", gap: "8px", justifyContent: "flex-end" }}>
          <Box aria-hidden sx={{ flex: 1, minWidth: 64, height: 6, borderRadius: "3px", background: v["data-track"], overflow: "hidden" }}>
            <Box sx={{ width: `${pct}%`, height: "100%", background: v[c.color ?? "data-series-1"] ?? c.color }} />
          </Box>
          <Box component="span" sx={{ minWidth: 32, textAlign: "right" }}>{shown}</Box>
        </Box>
      );
    }
    return shown;
  };

  const headerBar = (title || actions || exportCsv) && (
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap", px: "16px", py: "12px", borderBottom: `1px solid ${v["border-default"]}`, background: v["background-surface"] }}>
      {title ? <Box component="h3" id={`${id}-t`} sx={{ m: 0, ...tx(14, 20), fontWeight: 600, color: v["text-primary"] }}>{title}</Box> : <span />}
      <Box sx={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
        {actions}
        {exportCsv && (
          <Box component="button" type="button" onClick={downloadCsv} aria-label={t(STR.csvLabel)(title)}
            sx={{ all: "unset", boxSizing: "border-box", display: "inline-flex", alignItems: "center", gap: "4px", height: 32, px: "10px", borderRadius: "6px", border: `1px solid ${v["border-default"]}`, cursor: "pointer", fontFamily: "inherit", ...tx(12, 16), fontWeight: 600, color: v["button-outline-text"],
              "&:hover": { background: v["button-outline-hover"] }, "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "2px" } }}>
            <FileDownloadOutlined aria-hidden sx={{ fontSize: 16 }} />{t(STR.csv)}
          </Box>
        )}
      </Box>
    </Box>
  );

  return (
    <Box sx={[{ border: `1px solid ${v["button-outline-border"]}`, borderRadius: "8px", background: v["background-surface"], overflow: "hidden", minWidth: 0 }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {headerBar}
      <Box sx={{ position: "relative", overflow: stickyHeader ? "auto" : undefined, overflowX: "auto", maxHeight: stickyHeader ? maxHeight : undefined, contain: "inline-size" }}>
        <Box component="table" aria-labelledby={title ? `${id}-t` : undefined} sx={{ width: "100%", minWidth, borderCollapse: "separate", borderSpacing: 0 }}>
          {!title && caption && <Box component="caption" sx={HIDDEN}>{caption}</Box>}
          <thead>
            <tr>
              {columns.map((c, i) => {
                const isSorted = sort.key === c.key;
                const Icon = !isSorted ? SwapVert : sort.dir === "asc" ? ArrowUpward : ArrowDownward;
                const align = numeric(c) ? "right" : c.align ?? "left";
                return (
                  <Box component="th" key={c.key} scope="col"
                    aria-sort={c.sortable === false ? undefined : isSorted ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}
                    sx={{ ...base, height: dense ? 36 : 40, background: v["background-default"], borderBottom: `1px solid ${v["border-default"]}`, textAlign: align, width: c.width, ...tx(12, 16), fontWeight: 700, color: v["text-primary"], letterSpacing: "0.4px",
                      ...(stickyHeader && { position: "sticky", top: stickyTop, zIndex: 2 }), ...stickyCol(i, v["background-default"]), ...(stickyHeader && stickyFirstColumn && i === 0 && { zIndex: 3 }) }}>
                    {c.sortable === false ? c.label : (
                      <Box component="button" type="button" onClick={() => toggle(c)}
                        sx={{ all: "unset", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "2px", flexDirection: align === "right" ? "row-reverse" : "row", fontFamily: "inherit", borderRadius: "4px",
                          "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "2px" } }}>
                        {c.label}
                        <Icon aria-hidden sx={{ fontSize: 16, color: isSorted ? v["button-outline-border"] : v["text-tertiary"] }} />
                      </Box>
                    )}
                  </Box>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 && (
              <tr><Box component="td" colSpan={columns.length} sx={{ ...base, ...tx(14, 20), color: v["text-secondary"], textAlign: "center", whiteSpace: "normal" }}>{emptyText ?? t(STR.empty)}</Box></tr>
            )}
            {visible.map((r, ri) => (
              <Box component="tr" key={getRowId(r, ri)} sx={{ "&:hover td, &:hover th": { background: v["button-outline-hover"] } }}>
                {columns.map((c, i) => {
                  const Tag = i === 0 ? "th" : "td";
                  return (
                    <Box component={Tag} key={c.key} scope={i === 0 ? "row" : undefined}
                      sx={{ ...base, ...tx(12, 18), fontWeight: i === 0 ? 600 : 400, color: v["text-primary"], textAlign: numeric(c) ? "right" : c.align ?? "left", fontVariantNumeric: numeric(c) ? "tabular-nums" : "normal", background: v["background-surface"], ...stickyCol(i, v["background-surface"]) }}>
                      {cell(c, r)}
                    </Box>
                  );
                })}
              </Box>
            ))}
          </tbody>
          {totalRow && visible.length > 0 && (
            <tfoot>
              <tr>
                {columns.map((c, i) => {
                  const Tag = i === 0 ? "th" : "td";
                  const val = totalRow[c.key];
                  const shown = i === 0 && val == null ? (totalsLabel ?? t(STR.total)) : val == null ? "" : c.type === "delta" ? <AADelta value={val} unit={c.unit} good={c.good} /> : c.format ? c.format(val, totalRow) : typeof val === "number" ? fmtNum(val) : val;
                  return (
                    <Box component={Tag} key={c.key} scope={i === 0 ? "row" : undefined}
                      sx={{ ...base, borderBottom: "none", borderTop: `1px solid ${v["border-default"]}`, background: v["background-default"], ...tx(12, 18), fontWeight: 700, color: v["text-primary"], textAlign: numeric(c) ? "right" : c.align ?? "left", fontVariantNumeric: "tabular-nums", ...stickyCol(i, v["background-default"]) }}>
                      {shown}
                    </Box>
                  );
                })}
              </tr>
            </tfoot>
          )}
        </Box>
      </Box>
      {maxRows && sorted.length > maxRows && (
        <Box sx={{ display: "flex", justifyContent: "center", p: "8px", borderTop: `1px solid ${v["border-subtle"]}` }}>
          <Box component="button" type="button" onClick={() => setExpanded((x) => !x)} aria-expanded={expanded}
            sx={{ all: "unset", cursor: "pointer", px: "12px", py: "6px", borderRadius: "6px", fontFamily: "inherit", ...tx(14, 20), fontWeight: 600, color: v["button-outline-text"],
              "&:hover": { background: v["button-outline-hover"] }, "&:focus-visible": { outline: `2px solid ${v["border-focus"]}`, outlineOffset: "2px" } }}>
            {expanded ? t(STR.showLess) : t(STR.showAll)(sorted.length)}
          </Box>
        </Box>
      )}
    </Box>
  );
};
