import React from 'react';
import { Typography as TypographyMUI, TypographyProps } from '@mui/material';

export default function Typography(props: TypographyProps) {
  return <TypographyMUI data-testid="typography" {...props} />;
}
