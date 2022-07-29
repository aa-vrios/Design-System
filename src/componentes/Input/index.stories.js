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

export const ConError = Template.bind({});
ConError.args = {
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

export const ConValue = Template.bind({});
ConValue.args = {
  variant: 'outlined',
  label: 'Label',
  error: false,
  onChange: null,
  validation: '',
  inputProps: {},
  value: 'Value',
  helperText: null,
};

export const ConHelperTextSinError = Template.bind({});
ConHelperTextSinError.args = {
  variant: 'outlined',
  label: 'Label',
  error: false,
  onChange: null,
  validation: '',
  inputProps: {},
  value: 'Value',
  helperText: 'Helper Text',
};
