import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import InputPassword from './index';

export default {
  title: 'InputPassword',
  component: InputPassword,
} as ComponentMeta<typeof InputPassword>;

const Template: ComponentStory<typeof InputPassword> = (args) => (
  <InputPassword {...args} />
);

const props = {
  label: 'Label',
  value: 'password',
  helperText: {
    error: 'Error Helper Text',
    text: 'Helper Text',
    disabled: 'Currently not available',
  },
  onChange: console.log,
};

export const Standard = Template.bind({});
Standard.args = {
  variant: 'outlined',
  label: props.label,
  value: props.value,
  onChange: props.onChange,
};

export const Small = Template.bind({});
Small.args = {
  variant: 'outlined',
  label: props.label,
  value: props.value,
  size: 'small',
  onChange: props.onChange,
};

export const HelperText = Template.bind({});
HelperText.args = {
  variant: 'outlined',
  helperText: props.helperText.text,
  label: props.label,
  value: props.value,
  onChange: props.onChange,
};

export const Error = Template.bind({});
Error.args = {
  variant: 'outlined',
  error: true,
  label: props.label,
  helperText: props.helperText.error,
  value: props.value,
  onChange: props.onChange,
};

export const Disabled = Template.bind({});
Disabled.args = {
  variant: 'outlined',
  disabled: true,
  label: props.label,
  helperText: props.helperText.disabled,
  value: props.value,
  onChange: props.onChange,
};
