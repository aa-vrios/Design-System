import React from 'react';
import { Typography as TypographyMUI } from '@mui/material';
import type { TypographyProps } from '@mui/material';

export default function Typography(props: TypographyProps) {
  const propsDefault: TypographyProps = {
    ...props,
  };
  return <TypographyMUI data-testid="typography" {...propsDefault} />;
}
