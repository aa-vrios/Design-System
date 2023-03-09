import React from 'react';
import PaginationMui, { PaginationProps } from '@mui/material/Pagination';
import { ThemeProvider } from '@mui/material';
import themeAA from '../../styles/theme';

export default function Pagination(props: PaginationProps) {
  return (
    <ThemeProvider theme={themeAA}>
      <PaginationMui variant="outlined" shape="rounded" {...props} />
    </ThemeProvider>
  );
}
