import React from 'react';
import { Link as LinkMUI, LinkProps } from '@mui/material'; //cambio el nombre para que no choque con el de mi componente

export default function Link(props: LinkProps) {
  return <LinkMUI data-testid="link" {...props} />;
}
