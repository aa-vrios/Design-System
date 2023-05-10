import React, { ForwardedRef, forwardRef } from 'react';
import ButtonMui, { ButtonProps } from '@mui/material/Button';
import { styled } from '@mui/material';

const StyledButton = styled(ButtonMui)(() => ({
  '&.MuiButton-outlined': {
    border: '2px solid',
  },
}));

const Button = forwardRef(
  (
    { children, ...props }: ButtonProps,
    ref: ForwardedRef<HTMLButtonElement>,
  ) => (
    <StyledButton ref={ref} {...props}>
      {children}
    </StyledButton>
  ),
);

export default Button;
