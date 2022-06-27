import React from 'react';
import Alert from '.';

export default {
  title: 'Alert',
  component: Alert,
};

const Template = (args) => <Alert {...args} />;

export const severityError = Template.bind({});
severityError.args = {
  children: 'Este es el alerta',
  severity: 'error',
};

export const severitySuccess = Template.bind({});
severitySuccess.args = {
  children: 'Este es el alerta',
  severity: 'success',
};

export const variantOutlined = Template.bind({});
variantOutlined.args = {
  children: 'Este es el alerta',
  variant: 'outlined',
  severity: 'success',
};

export const variantFilled = Template.bind({});
variantFilled.args = {
  children: 'Este es el alerta',
  variant: 'filled',
  severity: 'success',
};
