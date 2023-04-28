import React from 'react';
import Button, { ButtonProps } from '@mui/material/Button';
import { styled } from '@mui/material';

const StyledButton = styled(Button)(() => ({
  '&.MuiButton-outlined': {
    border: '2px solid',
  },
}));

export default function Buttons(props: ButtonProps) {
  const propsDefault: ButtonProps = {
    color: 'primary',
    ...props,
  };
  return <StyledButton {...propsDefault} />;
}
