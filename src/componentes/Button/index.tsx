import React from 'react';
import { Button } from '@mui/material';
import type { ButtonProps } from '@mui/material';

export default function Buttons(props: ButtonProps) {
  const propsDefault: ButtonProps = {
    color: 'primary',
    ...props,
  };
  return <Button {...propsDefault} />;
}
