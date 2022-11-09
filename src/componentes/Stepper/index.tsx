import React from 'react';
import {
  Stepper as StepperMui,
  Step,
  StepLabel,
  StepperProps,
  styled,
} from '@mui/material';
import Typography from '../Typography';
import themeAA from '../../styles/theme';

interface IStepper extends StepperProps {
  activeStep: number;
  errorProps?: [number, string];
  steps: string[];
}
const StyledStepLabel = styled(StepLabel)`
  & .MuiStepLabel-iconContainer .Mui-active,
  .MuiStepLabel-iconContainer .Mui-completed {
    color: ${themeAA.palette.primary.main};
  }
  & .MuiStepLabel-labelContainer .MuiStepLabel-alternativeLabel {
    margin-top: 4px;
  }
`;

const StyledStepLabelError = styled(StepLabel)`
  & .MuiStepLabel-iconContainer .Mui-active,
  .MuiStepLabel-iconContainer .Mui-completed {
    color: rgb(211, 47, 47);
  }
  & .MuiStepLabel-labelContainer .MuiStepLabel-alternativeLabel {
    margin-top: 4px;
  }
`;

function Stepper({ activeStep, errorProps, steps, ...props }: IStepper) {
  return (
    <StepperMui activeStep={activeStep} {...props}>
      {steps.map((label, index) => (
        <Step key={label}>
          {Number(index) === Number(errorProps ? errorProps[0] : null) ? (
            <StyledStepLabelError error>
              {errorProps ? errorProps[1] : 'error'}
            </StyledStepLabelError>
          ) : (
            <StyledStepLabel>{label}</StyledStepLabel>
          )}
        </Step>
      ))}
    </StepperMui>
  );
}

export default Stepper;
