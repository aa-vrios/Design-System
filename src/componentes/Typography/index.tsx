import React from 'react';
import TypographyMUI, { TypographyProps } from '@mui/material/Typography';

function Typography(props: TypographyProps) {
  return <TypographyMUI data-testid="typography" {...props} />;
}

export default Typography;
