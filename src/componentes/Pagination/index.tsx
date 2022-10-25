import React from 'react';
import { Pagination as PaginationMui } from '@mui/material';
import type { PaginationProps } from '@mui/material';

export default function Pagination(props: PaginationProps) {
  const propsDefault: PaginationProps = {
    shape: 'rounded',
    ...props,
  };

  return <PaginationMui {...propsDefault} />;
}
