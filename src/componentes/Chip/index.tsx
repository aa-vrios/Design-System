import React from 'react';
import { Chip } from '@mui/material';
import type { ChipProps } from '@mui/material';

export default function Chips(props: ChipProps) {
  const propsDefault: ChipProps = {
    ...props,
  };
  return <Chip {...propsDefault} />;
}
