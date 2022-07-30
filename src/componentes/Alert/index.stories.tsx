import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Alert from '.';

export default {
  title: 'Alert',
  component: Alert,
} as ComponentMeta<typeof Alert>;

const Template: ComponentStory<typeof Alert> = (args) => <Alert {...args} />;

export const SeverityError = Template.bind({});
SeverityError.args = {
  children: 'Este es el alerta',
  severity: 'error',
};

export const SeveritySuccess = Template.bind({});
SeveritySuccess.args = {
  children: 'Este es el alerta',
  severity: 'success',
};

export const VariantOutlined = Template.bind({});
VariantOutlined.args = {
  children: 'Este es el alerta',
  variant: 'outlined',
  severity: 'success',
};

export const VariantFilled = Template.bind({});
VariantFilled.args = {
  children: 'Este es el alerta',
  variant: 'filled',
  severity: 'success',
};
