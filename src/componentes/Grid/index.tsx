import React from 'react';
import { Grid as GridMUI } from '@mui/material'; //cambio el nombre para que no choque con el de mi componente
import { Paper } from '@mui/material';
import type { GridProps } from '@mui/material/Grid';

export default function Grid(props: GridProps) {
  return (
    <GridMUI {...props}>
      <GridMUI>
        <Paper>Test 1</Paper>
        <Paper>Test 2</Paper>
        <Paper>Test 3</Paper>
        <Paper>Test 4</Paper>
      </GridMUI>
    </GridMUI>
  );
}
