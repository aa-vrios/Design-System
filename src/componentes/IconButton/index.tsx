import React from 'react';
import { Button } from '@mui/material';
import type { ButtonProps } from '@mui/material';

export default function IconLabelButtons(props: ButtonProps) {
  const propsButtons: ButtonProps = {
    ...props,
  };
  return <Button {...propsButtons} />;
}
