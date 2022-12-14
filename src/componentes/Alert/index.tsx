import React from 'react';
import AlertMUI, { AlertProps } from '@mui/material/Alert'; //cambio el nombre para que no choque con el de mi componente

export default function Alert(props: AlertProps) {
  return <AlertMUI {...props}></AlertMUI>;
}
