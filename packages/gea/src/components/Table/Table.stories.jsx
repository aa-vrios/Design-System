// Historias de Storybook. El componente vive en ./Table.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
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
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  cellBase,
  text,
  CellCheckbox,
  AATable,
  PROPS,
  STATUS_TONE,
  useColumns,
} from "./Table";

export default {
  title: "Data Display/Table",
  tags: ["autodocs"],
  excludeStories: ["AATable"],
  parameters: {
    docs: {
      description: {
        component: `${figmaLinkMarkdown("925:5286")} · [Table Cell en Figma →](https://www.figma.com/design/TWzG4DJssyGQBPeNoDak7J/AA---Design-System-V2-2026?node-id=911-1049&m=dev)

Tabla de datos con encabezado (título + búsqueda + filtro), orden por columna (\`aria-sort\`), selección de filas (checkbox con estado indeterminado), acciones por fila y paginación. Es una \`<table>\` semántica real: \`<th scope="col">\` en el encabezado y \`<th scope="row">\` en la primera celda de cada fila. Compone los componentes reales del DS: Search bar, Icon Button, Checkbox, Badge, Chip y Pagination.`,
      },
    },
  },
};

export const Default = () => {
  const columns = useColumns();
  return <AATable columns={columns} rows={PROPS} searchKeys={["name", "city"]} />;
};
Default.storyName = "Propiedades del anfitrión (completa)";

export const WithoutHeaderAndPagination = () => {
  const columns = useColumns();
  return <AATable columns={columns} rows={PROPS.slice(0, 4)} hasHeader={false} hasPagination={false} selectable={false} rowActions={false} />;
};
WithoutHeaderAndPagination.storyName = "Mínima (Has Header / Has Pagination = No)";

export const Playground = ({ hasHeader, hasPagination, selectable, rowActions, title }) => {
  const columns = useColumns();
  return <AATable columns={columns} rows={PROPS} searchKeys={["name", "city"]} hasHeader={hasHeader} hasPagination={hasPagination} selectable={selectable} rowActions={rowActions} title={title || undefined} />;
};
Playground.argTypes = {
  title: { control: "text" },
  hasHeader: { control: "boolean" },
  hasPagination: { control: "boolean" },
  selectable: { control: "boolean" },
  rowActions: { control: "boolean" },
};
Playground.args = { title: "", hasHeader: true, hasPagination: true, selectable: true, rowActions: true };
