import React from 'react';
import PaginationMui, { PaginationProps } from '@mui/material/Pagination';

export default function Pagination(props: PaginationProps) {
  return <PaginationMui variant="outlined" shape="rounded" {...props} />;
}
