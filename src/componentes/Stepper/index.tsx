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

function Stepper({ activeStep, steps, ...props }: IStepper) {
  return (
    <StepperMui activeStep={activeStep} {...props}>
      {steps.map((label) => (
        <Step key={label}>
          <StyledStepLabel>
            <Typography variant="subtitle2">{label}</Typography>
          </StyledStepLabel>
        </Step>
      ))}
    </StepperMui>
  );
}

export default Stepper;
