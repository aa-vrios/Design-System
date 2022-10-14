import * as React from 'react';
import { ButtonGroup as ButtonGroupMUI } from '@mui/material';
import type { ButtonGroupProps } from '@mui/material/ButtonGroup';

export default function ButtonGroup({ children, ...props }: ButtonGroupProps) {
  const propsDefault: ButtonGroupProps = {
    color: 'primary',
    variant: 'outlined',
    size: 'medium',
    ...props,
  };
  return <ButtonGroupMUI {...propsDefault}>{children}</ButtonGroupMUI>;
}
