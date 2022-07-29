import React from 'react';
import Buttons from './index';

export default {
  title: 'Buttons',
  component: Buttons,
};

const Template = (args) => <Buttons {...args} />;

export const VariantContained = Template.bind({});
VariantContained.args = {
  variant: 'contained',
  color: 'primary',
  children: 'Button',
};

export const VariantOutlined = Template.bind({});
VariantOutlined.args = {
  variant: 'outlined',
  color: 'primary',
  children: 'Button',
};

export const VariantDisabledOutlined = Template.bind({});
VariantDisabledOutlined.args = {
  variant: 'outlined',
  color: 'primary',
  children: 'button',
  disabled: true,
};

export const VariantDisabledContained = Template.bind({});
VariantDisabledContained.args = {
  variant: 'contained',
  color: 'primary',
  children: 'button',
  disabled: true,
};
