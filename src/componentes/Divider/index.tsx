import React from 'react';
import { Divider as DividerMui } from '@mui/material';

interface IDividerProps {
  size?: 'fullWidth' | 'inset' | 'middle';
  orientation?: 'horizontal' | 'vertical';
  children?: string;
}

const defaultProps = {
  size: 'fullWidth',
  orientation: 'horizontal',
};

export default function Divider({
  size,
  orientation,
  children,
}: IDividerProps) {
  return (
    <DividerMui orientation={orientation} variant={size} children={children} />
  );
}

Divider.defaultProps = defaultProps;
