import React from 'react';
import { styled } from '@mui/material';
import DividerMui, { DividerProps } from '@mui/material/Divider';

export enum SIZE {
  FULLWIDTH = 'fullWidth',
  INSET = 'inset',
  MIDDLE = 'middle',
}

export enum ORIENTATION {
  HORIZONTAL = 'horizontal',
  VERTICAL = 'vertical',
}

interface IDividerProps extends DividerProps {
  orientation?: ORIENTATION;
  size?: SIZE;
  children?: string;
  margin?: string;
}
interface IStyledDivider {
  margin: IDividerProps['margin'];
}

const StyledDivider = styled(DividerMui)<IStyledDivider>(
  ({ margin }) => `
  margin: ${margin};
`,
);

export default function Divider({
  orientation,
  size,
  children,
  margin,
}: IDividerProps) {
  return (
    <StyledDivider
      orientation={orientation}
      variant={size}
      children={children}
      margin={margin}
      flexItem={orientation === ORIENTATION.VERTICAL}
    />
  );
}
//the vertical divider works fine, but has to be inside a container and set flex display to be shown
