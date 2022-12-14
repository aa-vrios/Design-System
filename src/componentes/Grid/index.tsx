import React from 'react';
import GridMUI, { GridProps } from '@mui/material/Grid'; //cambio el nombre para que no choque con el de mi componente

export default function Grid({ children, ...props }: GridProps) {
  return <GridMUI {...props}>{children}</GridMUI>;
}
