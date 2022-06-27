import React from 'react';
import Input from '.';

export default {
  title: 'Input',
  component: Input,
};

const Template = (args) => <Input {...args} />;

export const Default = Template.bind({});
Default.args = {
  variant: 'outlined',
  label: 'Label',
  error: false,
  onChange: null,
  validation: '',
  inputProps: {},
  value: '',
  disabled: false,
};

export const conError = Template.bind({});
conError.args = {
  variant: 'outlined',
  label: 'Label',
  error: true,
  onChange: null,
  validation: '',
  inputProps: {},
  value: '',
  helperText: 'Requerido',
  disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = {
  variant: 'outlined',
  label: 'Label',
  error: false,
  onChange: null,
  validation: '',
  inputProps: {},
  value: '',
  helperText: null,
  disabled: true,
};

export const conValue = Template.bind({});
conValue.args = {
  variant: 'outlined',
  label: 'Label',
  error: false,
  onChange: null,
  validation: '',
  inputProps: {},
  value: 'Value',
  helperText: null,
};

export const conHelperTextSinError = Template.bind({});
conHelperTextSinError.args = {
  variant: 'outlined',
  label: 'Label',
  error: false,
  onChange: null,
  validation: '',
  inputProps: {},
  value: 'Value',
  helperText: 'Helper Text',
};
