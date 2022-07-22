import React from 'react';
import { Link as LinkMUI } from '@mui/material'; //cambio el nombre para que no choque con el de mi componente
import type { LinkProps } from '@mui/material';

export default function Link(props: LinkProps) {
  const propsDefault: LinkProps = {
    ...props,
  };
  return <LinkMUI data-testid="link" {...propsDefault} />;
}
