import React from 'react';
import { Typography as TypographyMUI, TypographyProps } from '@mui/material';

function Typography(props: TypographyProps) {
  return <TypographyMUI data-testid="typography" {...props} />;
}

export default Typography;
