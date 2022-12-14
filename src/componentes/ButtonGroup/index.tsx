import React from 'react';
import ButtonGroupMUI, { ButtonGroupProps } from '@mui/material/ButtonGroup';

export default function ButtonGroup({ children, ...props }: ButtonGroupProps) {
  const propsDefault: ButtonGroupProps = {
    color: 'primary',
    variant: 'outlined',
    size: 'medium',
    ...props,
  };
  return <ButtonGroupMUI {...propsDefault}>{children}</ButtonGroupMUI>;
}
