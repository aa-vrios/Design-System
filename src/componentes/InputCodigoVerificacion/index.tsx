import React from 'react';
import ReactInputVerificationCode, {
  ReactInputVerificationCodeProps,
} from 'react-input-verification-code';
import { styled } from '@mui/material';
import {
  customStylesDisabled,
  customStylesOnError,
  defaultStyles,
} from './style';

interface IInputCodigoVerificacion extends ReactInputVerificationCodeProps {
  disabled?: boolean;
  error?: boolean;
  value?: string;
  length?: number;
  id?: string;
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
  id,
  ...propsDefault
}: IInputCodigoVerificacion) {
  return (
    <StyledDiv id={id} error={error ? 1 : 0} disabled={disabled}>
      <ReactInputVerificationCode {...propsDefault} />
    </StyledDiv>
  );
}

export default InputCodigoVerificacion;
