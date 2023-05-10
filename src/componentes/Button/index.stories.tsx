import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Button from './index';

export default {
  title: 'Button',
  component: Button,
} as ComponentMeta<typeof Button>;

const Template: ComponentStory<typeof Button> = (args) => <Button {...args} />;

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
