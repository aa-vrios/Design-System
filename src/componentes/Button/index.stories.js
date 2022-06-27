import React from 'react';
import Buttons from './index';

export default {
  title: 'Buttons',
  component: Buttons,
};

const Template = (args) => <Buttons {...args} />;

export const variantContained = Template.bind({});
variantContained.args = {
  variant: 'contained',
  color: 'primary',
  children: 'Button',
};

export const variantOutlined = Template.bind({});
variantOutlined.args = {
  variant: 'outlined',
  color: 'primary',
  children: 'Button',
};

export const variantDisabledOutlined = Template.bind({});
variantDisabledOutlined.args = {
  variant: 'outlined',
  color: 'primary',
  children: 'button',
  disabled: true,
};

export const variantDisabledContained = Template.bind({});
variantDisabledContained.args = {
  variant: 'contained',
  color: 'primary',
  children: 'button',
  disabled: true,
};
