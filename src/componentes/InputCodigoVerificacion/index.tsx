import { styled } from '@mui/material';
import React from 'react';
import ReactInputVerificationCode from 'react-input-verification-code';
import {
  customStylesDisabled,
  customStylesOnError,
  defaultStyles,
} from './style';

interface IInputCodigoVerificacion {
  disabled?: boolean;
  error?: boolean;
  value?: string;
  length?: number;
}

const StyledDiv = styled(`div`)(
  ({ error, disabled }: { error?: number; disabled?: boolean }) => {
    if (error) {
      return customStylesOnError;
    } else if (disabled) {
      return customStylesDisabled;
    }
    return defaultStyles;
  },
);

function InputCodigoVerificacion({
  disabled,
  error,
  ...propsDefault
}: IInputCodigoVerificacion) {
  return (
    <StyledDiv id="test" error={error ? 1 : 0} disabled={disabled}>
      <ReactInputVerificationCode {...propsDefault} />
    </StyledDiv>
  );
}

export default InputCodigoVerificacion;
