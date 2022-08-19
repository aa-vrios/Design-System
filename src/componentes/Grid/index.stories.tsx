import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Grid from '.';

export default {
  title: 'Grid-Javi',
  component: Grid,
} as ComponentMeta<typeof Grid>;

const Template: ComponentStory<typeof Grid> = (args) => <Grid {...args} />;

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
