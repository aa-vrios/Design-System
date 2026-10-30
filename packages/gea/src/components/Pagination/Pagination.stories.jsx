// Historias de Storybook. El componente vive en ./Pagination.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Box, Stack, Typography, Button, Select, MenuItem } from "@mui/material";
import usePagination from "@mui/material/usePagination";
import { ChevronLeft, ChevronRight, MoreHoriz, ExpandMore } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AAIconButton } from "../IconButton/IconButton";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  PageButton,
  AAPagination,
  AATablePagination,
  AAPaginationBar,
} from "./Pagination";

export default {
  title: "Navigation/Pagination",
  tags: ["autodocs"],
  excludeStories: ["AAPagination", "AATablePagination", "AAPaginationBar"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("936:8014")}

Navegación entre páginas de un listado. Se renderiza como \`<nav>\` con una lista; la página actual lleva \`aria-current="page"\` y cada control tiene nombre accesible. El estilo **Table** se usa al pie de [Table](?path=/docs/data-display-table--docs).`,
      },
    },
  },
};

export const Default = () => <AAPagination count={10} />;
Default.storyName = "Default (1 … 10)";

export const Table = () => {
  const [page, setPage] = useState(2);
  const [rows, setRows] = useState(10);
  return <AATablePagination total={100} page={page} rowsPerPage={rows} onPageChange={setPage} onRowsPerPageChange={(r) => { setRows(r); setPage(1); }} />;
};
Table.storyName = "Style = Table";

export const Positions = () => (
  <Stack spacing={2} sx={{ border: `1px solid ${tokens.border.default}`, borderRadius: "8px", overflow: "hidden" }}>
    {["right", "center", "left"].map((pos) => (
      <AAPaginationBar key={pos} position={pos}><AAPagination count={10} /></AAPaginationBar>
    ))}
  </Stack>
);
Positions.storyName = "Barra — Position Right / Center / Left";

export const Playground = ({ count, siblingCount, boundaryCount }) => {
  const [page, setPage] = useState(1);
  return (
    <Stack spacing={1}>
      <AAPagination count={count} page={page} onChange={setPage} siblingCount={siblingCount} boundaryCount={boundaryCount} />
      <Typography variant="caption" aria-live="polite" sx={{ color: "text.secondary" }}>{page} / {count}</Typography>
    </Stack>
  );
};
Playground.argTypes = {
  count: { control: { type: "number", min: 1, max: 50 } },
  siblingCount: { control: { type: "number", min: 0, max: 3 } },
  boundaryCount: { control: { type: "number", min: 0, max: 3 } },
};
Playground.args = { count: 10, siblingCount: 1, boundaryCount: 1 };

// Listado real: resultados de búsqueda de alojamientos, muchas páginas.
export const SearchResults = () => {
  const { t } = useLocale();
  const [page, setPage] = useState(7);
  return (
    <Stack spacing={1} sx={{ alignItems: "center" }}>
      <Typography variant="body2" sx={{ color: "text.secondary" }}>{t(STR.results)}: 342 · {t(STR.page)} {page}/29</Typography>
      <AAPagination count={29} page={page} onChange={setPage} />
    </Stack>
  );
};
SearchResults.storyName = "Resultados de búsqueda (29 páginas)";
