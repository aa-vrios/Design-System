import React from 'react';
import { Divider as DividerMui, styled } from '@mui/material';

interface IDividerProps {
  size?: 'fullWidth' | 'inset' | 'middle';
  orientation?: 'horizontal' | 'vertical';
  margin?: string;
  children?: string;
}

const StyledDivider = styled(DividerMui)<IDividerProps>(
  ({ margin }) => `
  margin: ${margin};
`,
);

const defaultProps = {
  size: 'fullWidth',
  orientation: 'horizontal',
  margin: '0 0 0 0',
};

export default function Divider({
  size,
  orientation,
  margin,
  children,
}: IDividerProps) {
  return (
    <StyledDivider
      orientation={orientation}
      variant={size}
      margin={margin}
      children={children}
    />
  );
}

Divider.defaultProps = defaultProps;
