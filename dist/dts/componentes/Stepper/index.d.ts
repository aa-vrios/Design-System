/// <reference types="react" />
import { StepperProps } from '@mui/material/Stepper';
interface IStepper extends StepperProps {
  activeStep: number;
  errorProps?: [number, string];
  steps: string[];
}
declare function Stepper({
  activeStep,
  errorProps,
  steps,
  ...props
}: IStepper): JSX.Element;
export default Stepper;
