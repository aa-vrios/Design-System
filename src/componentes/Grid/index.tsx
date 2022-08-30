import React from 'react';
import { Grid as GridMUI } from '@mui/material'; //cambio el nombre para que no choque con el de mi componente
import type { GridProps } from '@mui/material/Grid';

export default function Grid({ children, ...props }: GridProps) {
  return <GridMUI {...props}>{children}</GridMUI>;
}
