import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Stepper from './index';

export default {
  title: 'Stepper',
  component: Stepper,
} as ComponentMeta<typeof Stepper>;
const steps = ['Resumen', 'Tus Datos', 'Confirmar'];

const Template: ComponentStory<typeof Stepper> = (args) => (
  <Stepper {...args} />
);

export const DefaultStepper = Template.bind({});
DefaultStepper.args = {
  activeStep: 1,
  steps: steps,
  alternativeLabel: true,
};
export const VerticalStepper = Template.bind({});
VerticalStepper.args = {
  activeStep: 2,
  steps: steps,
  orientation: 'vertical',
};
export const FullStepper = Template.bind({});
FullStepper.args = {
  activeStep: 3,
  steps: steps,
};
export const StartStepper = Template.bind({});
StartStepper.args = {
  activeStep: 0,
  steps: steps,
};
export const StartStepperError = Template.bind({});
StartStepperError.args = {
  activeStep: 2,
  errorProps: [2, 'Mensaje de error'],
  steps: steps,
  alternativeLabel: true,
};
