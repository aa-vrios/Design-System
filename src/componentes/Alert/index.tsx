import React from 'react';
import { Alert as AlertMUI } from '@mui/material'; //cambio el nombre para que no choque con el de mi componente
import type { AlertProps } from '@mui/lab';

export default function Alert(props: AlertProps) {
  const propsDefault: AlertProps = {
    ...props,
  };
  return <AlertMUI {...propsDefault}></AlertMUI>;
}
