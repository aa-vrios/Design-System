import React from 'react';
import { styled } from '@mui/material';
import StepperMui, { StepperProps } from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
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
          {Number(index) === (errorProps ? errorProps[0] : false) ? (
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
