import React from 'react';
import Button, { ButtonProps } from '@mui/material/Button';

export default function Buttons(props: ButtonProps) {
  const propsDefault: ButtonProps = {
    color: 'primary',
    ...props,
  };
  return <Button {...propsDefault} />;
}
